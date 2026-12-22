/**
 * Simplified browser port of the EV Route Optimizer planner. The formulas and constants come from
 * EnergyModel.kt, ChargingModel.kt and RoutingEngine.kt ("Fastest" mode) in todor147/ev-route-optimizer.
 * Left out: live data, other modes, prices, connector types, calibration. The heuristic is 0, so this is a
 * uniform-cost search rather than A*.
 */
export interface Inputs { batteryKwh: number; startSoc: number; temperatureC: number }
export interface Leg { km: number; speed: number; gain: number; loss: number }
export interface Charger { at: number; name: string; kw: number }
export interface Stop { name: string; km: number; kw: number; arrive: number; leave: number; minutes: number }
export interface Plan { ok: true; stops: Stop[]; driveMin: number; chargeMin: number; arrivalSoc: number; energyKwh: number; km: number }
export interface NoPlan { ok: false }

export const VEHICLE = { baseWhPerKm: 180, maxChargeKw: 120, reserve: 10 } as const;
const SESSION_OVERHEAD_MIN = 3;
const SOC_BUCKET = 5;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function consumptionWhPerKm(base: number, speed: number, gain: number, loss: number, km: number, t: number): number {
  const speedFactor = 0.8 + 0.2 * (clamp(speed, 20, 200) / 60) ** 2;
  const gradient = km > 0 ? ((gain - loss) / (km * 1000)) * 100 : 0;
  const elevation = clamp(1 + gradient * 0.04, 0.8, 1.2);
  const cold = t < 8 ? 1 + (8 - t) * 0.01 : 1;
  const heat = t > 28 ? 1 + (t - 28) * 0.005 : 1;
  const temperature = clamp((1 + Math.abs(t - 20) * 0.008) * cold * heat, 0.9, 1.6);
  const climate = t < 0 ? 28 : t < 8 ? 18 : t > 32 ? 16 : t > 27 ? 10 : 3;
  return base * speedFactor * elevation * temperature + climate * clamp(60 / Math.max(speed, 20), 0.6, 2.4);
}
const energyKwh = (leg: Leg, t: number) =>
  (consumptionWhPerKm(VEHICLE.baseWhPerKm, leg.speed, leg.gain, leg.loss, leg.km, t) * leg.km) / 1000;

export function chargeMinutes(from: number, to: number, kw: number, battery: number, t: number): number {
  if (from >= to || kw <= 0) return 0;
  const power = kw * (t >= 20 ? 1 : Math.max(0.5, 1 - (20 - t) * 0.015));
  let minutes = 0;
  for (let soc = from; soc < to; ) {
    const next = Math.min(soc + 0.5, to);
    const mid = (soc + next) / 2;
    const rate = mid <= 80 ? 1 : 1 - ((mid - 80) / 20) * 0.7;
    minutes += ((((next - soc) / 100) * battery) / Math.max(power * rate, 0.1)) * 60;
    soc = next;
  }
  return minutes;
}

interface State { i: number; soc: number; cost: number; stops: Stop[]; charged: boolean }

export function plan(input: Inputs, legs: readonly Leg[], chargers: readonly Charger[]): Plan | NoPlan {
  const { batteryKwh, startSoc, temperatureC: t } = input;
  const { reserve, maxChargeKw } = VEHICLE;
  const kwh = legs.map((l) => energyKwh(l, t));
  const starts = legs.reduce<number[]>((a, l) => [...a, a[a.length - 1] + l.km], [0]);
  const total = starts[starts.length - 1];
  const seen = new Set<string>();
  const queue: State[] = [{ i: 0, soc: startSoc, cost: 0, stops: [], charged: false }];
  while (queue.length) {
    let best = 0;
    for (let q = 1; q < queue.length; q++) {
      if (queue[q].cost < queue[best].cost || (queue[q].cost === queue[best].cost && queue[q].soc > queue[best].soc)) best = q;
    }
    const s = queue.splice(best, 1)[0];
    if (s.i === legs.length) {
      const chargeMin = s.stops.reduce((a, x) => a + x.minutes, 0);
      return { ok: true, stops: s.stops, chargeMin, driveMin: s.cost - chargeMin, arrivalSoc: s.soc, energyKwh: kwh.reduce((a, b) => a + b, 0), km: total };
    }
    const key = `${s.i}:${Math.floor(s.soc / SOC_BUCKET)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const after = s.soc - (kwh[s.i] / batteryKwh) * 100;
    if (after >= reserve) queue.push({ i: s.i + 1, soc: after, cost: s.cost + (legs[s.i].km / legs[s.i].speed) * 60, stops: s.stops, charged: false });
    if (s.charged || (s.i === 0 && after >= reserve)) continue;
    const restKwh = energyKwh({ km: total - starts[s.i], speed: 80, gain: 0, loss: 0 }, t);
    const needed = clamp((restKwh / batteryKwh) * 100 + reserve + 5, reserve, 95);
    if (needed <= s.soc + 2) continue;
    const targets = new Set([Math.min(needed, 90), 80, 70].map((x) => Math.max(x, 68)));
    for (const c of chargers.filter((x) => x.at === s.i)) {
      for (const target of targets) {
        if (target <= s.soc + 2) continue;
        const minutes = chargeMinutes(s.soc, target, Math.min(c.kw, maxChargeKw), batteryKwh, t) + SESSION_OVERHEAD_MIN;
        queue.push({ i: s.i, soc: target, cost: s.cost + minutes, charged: true, stops: [...s.stops, { name: c.name, km: starts[s.i], kw: c.kw, arrive: s.soc, leave: target, minutes }] });
      }
    }
  }
  return { ok: false };
}

/** Invented sample route: 300 km in 10 km legs. Not a real road and not real chargers. */
const leg = (speed: number, gain = 0, loss = 0): Leg => ({ km: 10, speed, gain, loss });
export const SAMPLE_LEGS: readonly Leg[] = [
  leg(50), leg(80, 40, 10), leg(110), leg(110), leg(110, 60, 20), leg(110), leg(110, 20, 60), leg(110), leg(110), leg(110),
  leg(100, 90, 10), leg(100, 120, 20), leg(100, 20, 130), leg(110), leg(110), leg(110), leg(110, 50, 20), leg(110), leg(110), leg(110, 10, 70),
  leg(110), leg(110), leg(110), leg(80, 60, 20), leg(80, 80, 30), leg(80, 20, 90), leg(110), leg(110), leg(80), leg(50),
];
export const SAMPLE_CHARGERS: readonly Charger[] = [
  { at: 7, name: "Charger A", kw: 50 },
  { at: 12, name: "Charger B", kw: 150 },
  { at: 17, name: "Charger C", kw: 50 },
  { at: 22, name: "Charger D", kw: 150 },
];
export const DEFAULTS: Inputs = { batteryKwh: 60, startSoc: 80, temperatureC: 10 };

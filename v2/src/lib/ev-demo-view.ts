import type { NoPlan, Plan } from "./ev-model";

const time = (minutes: number) => {
  const total = Math.round(minutes);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h ? `${h} h ${m} min` : `${m} min`;
};

/** Text for a plan, shared by the built page and the browser script. */
export function describePlan(p: Plan | NoPlan): { summary: string; stops: string[]; names: string[] } {
  if (!p.ok) {
    return { summary: "No plan works: the car can't reach the end with 10% in reserve. Try more charge or a bigger battery.", stops: [], names: [] };
  }
  const n = p.stops.length;
  const charging = n ? `, ${n} ${n === 1 ? "stop" : "stops"} and ${time(p.chargeMin)} of charging` : " and no charging stops";
  return {
    summary: `${time(p.driveMin)} of driving${charging}. You arrive with ${Math.round(p.arrivalSoc)}%.`,
    stops: p.stops.map((s) => `${s.name}, ${s.km} km, ${s.kw} kW: ${Math.round(s.arrive)}% to ${Math.round(s.leave)}% in ${time(s.minutes)}.`),
    names: p.stops.map((s) => s.name),
  };
}

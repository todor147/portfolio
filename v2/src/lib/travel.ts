import { getCollection, type CollectionEntry } from "astro:content";

export type Trip = CollectionEntry<"travel">;
export type Stop = Trip["data"]["parts"][number]["stops"][number];

export const HANDBOOK_URL = "https://bulgarian-handbook.netlify.app/";

/** Chapter titles of "Bulgaria through time" in the Handbook, by lesson id. Ids stay put when chapters are added. */
export const HANDBOOK_CHAPTERS: Record<string, string> = {
  m18l1: "The Thracians and their gold",
  m18l2: "A country gets its name",
  m18l3: "The horseman on the rock",
  m18l4: "The prince who changed religion",
  m18l5: "Two brothers and an alphabet",
  m18l6: "Simeon and the golden age",
  m18l7: "Samuil’s last battle",
  m18l8: "Tarnovo, the city of the tsars",
  m18l9: "Under Ottoman rule: the monasteries",
  m18l10: "A monk, a book and a school",
  m18l11: "Levski, Botev and the April Uprising",
  m18l12: "Three dates on the calendar",
  m18l13: "1943: a rescue and a loss",
  m18l14: "From 1989 to the euro",
};
export const chapterHref = (id: string) => `${HANDBOOK_URL}#/lesson/${id}`;

/** Trips, newest first. A build stops if an unfinished entry is among them. */
export async function getTrips(): Promise<Trip[]> {
  const trips = (await getCollection("travel")).sort((a, b) => b.data.start.localeCompare(a.data.start));
  if (import.meta.env.PROD) {
    const unfinished = trips.filter(
      (t) => t.data.draft || t.data.parts.some((p) => p.stops.some((s) => s.status === "planned")),
    );
    if (unfinished.length) throw new Error(`Unfinished travel entries: ${unfinished.map((t) => t.id).join(", ")}`);
  }
  return trips;
}

/** Stops to show: skipped ones only appear in a draft. */
export const visibleStops = (trip: Trip, stops: Stop[]) =>
  stops.filter((s) => trip.data.draft || s.status !== "skipped");

/** "5 to 22 July 2026", "30 July to 2 August 2026", "28 December 2025 to 3 January 2026". */
export function formatTripDates(start: string, end: string, withYear = true): string {
  const parts = (iso: string) => {
    const d = new Date(`${iso}T00:00:00Z`);
    return { d: d.getUTCDate(), m: d.toLocaleDateString("en-IE", { month: "long", timeZone: "UTC" }), y: d.getUTCFullYear() };
  };
  const a = parts(start);
  const b = parts(end);
  const tail = withYear ? ` ${b.y}` : "";
  if (start === end) return `${a.d} ${a.m}${tail}`;
  if (a.y !== b.y) return `${a.d} ${a.m}${withYear ? ` ${a.y}` : ""} to ${b.d} ${b.m}${tail}`;
  if (a.m !== b.m) return `${a.d} ${a.m} to ${b.d} ${b.m}${tail}`;
  return `${a.d} to ${b.d} ${b.m}${tail}`;
}
export const tripDays = (start: string, end: string) =>
  Math.round((Date.parse(end) - Date.parse(start)) / 86_400_000) + 1;

/** Consecutive route steps of the same kind joined into lines for the map. */
export function routeLines(trip: Trip) {
  const { places, route } = trip.data;
  const at = (key: string) => {
    const p = places[key];
    if (!p) throw new Error(`${trip.id}: route uses unknown place "${key}"`);
    return { lat: p.lat, lon: p.lon };
  };
  const lines: { dashed: boolean; points: { lat: number; lon: number }[] }[] = [];
  route.forEach((step, i) => {
    if (i === 0) return;
    const dashed = step.by !== "road";
    const last = lines.at(-1);
    if (last && last.dashed === dashed) last.points.push(at(step.to));
    else lines.push({ dashed, points: [at(route[i - 1].to), at(step.to)] });
  });
  return lines;
}

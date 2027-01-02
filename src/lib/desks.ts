/**
 * Preliminary desk estimate. Sources (given by Susanna 2026-12-31):
 * - Senaatti-kiinteistöt, Yhteisten työympäristöjen tilamitoitusperiaatteet ja -ohje, 18.12.2024:
 *   places to work = people present at the peak × 1.25; split 50 % desks, 15 % online/phone desks,
 *   15 % drop-in rooms, 20 % meeting rooms (half of the seats count as places to work).
 * - Kohina, Hybriditoimiston tilaohjelma 5/2023: 40–60 % desks per person, used as a comparison.
 */
export const MARGIN = 1.25;
export const SPLIT = { desk: 0.5, online: 0.15, dropin: 0.15, meeting: 0.2 };
export const COMPARE = [0.4, 0.6];
export interface Group { people: number; peak: number }
// The small subtraction keeps rounding errors from adding a place.
const up = (x: number) => Math.ceil(x - 1e-9);
export function deskEstimate(groups: Group[]) {
  const staff = groups.reduce((a, g) => a + g.people, 0);
  const present = up(groups.reduce((a, g) => a + (g.people * g.peak) / 100, 0));
  const places = present * MARGIN;
  const desk = up(places * SPLIT.desk);
  const online = up(places * SPLIT.online);
  return {
    staff, present, places: up(places), desk, online, desks: desk + online,
    dropin: up(places * SPLIT.dropin),
    seats: up(places * SPLIT.meeting * 2),
    compare: `${up(staff * COMPARE[0])}–${up(staff * COMPARE[1])}`,
  };
}

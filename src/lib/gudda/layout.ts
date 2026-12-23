/**
 * Where everything sits on GUDDA's window, in window units. Two drawings: `wide` for
 * desktop, `tall` for phones and tablets. The timeline moves the same elements between
 * these boxes, which is what makes the story one continuous shot.
 */
export type Box = readonly [x: number, y: number, w: number, h: number];
type Four = readonly [Box, Box, Box, Box];
export type Layout = {
  W: number; H: number;
  search: Box; rows: Four; site: Box; client: Box;
  mail: Box; post: Box; reply: Box; asks: Four; needs: Box; answer: Box;
  jobs: Four; total: Box;
  start: Box; brain: Box; nodes: Four; chip: number; panel: Box; count: Box;
  tiles: Four; big: Box; chart: Box;
  /** Room left for GUDDA inside the final dashboard. */
  hero: Box;
};

const list = (x: number, y: number, w: number, h: number, step: number): Four => [[x, y, w, h], [x, y + step, w, h], [x, y + step * 2, w, h], [x, y + step * 3, w, h]];

export const wide: Layout = {
  W: 720, H: 540,
  search: [24, 60, 672, 46], rows: list(24, 122, 390, 86, 102), site: [434, 122, 262, 392], client: [24, 58, 330, 52],
  mail: [24, 126, 410, 388], post: [454, 126, 242, 300],
  reply: [24, 126, 300, 44], asks: list(24, 184, 300, 46, 58), needs: [444, 126, 252, 196], answer: [404, 424, 292, 50],
  jobs: [[24, 126, 328, 122], [368, 126, 328, 122], [24, 262, 328, 122], [368, 262, 328, 122]], total: [24, 402, 672, 112],
  start: [24, 128, 168, 64], brain: [276, 128, 168, 64], nodes: [[276, 260, 168, 64], [528, 260, 168, 64], [528, 128, 168, 64], [528, 392, 168, 64]], chip: 28,
  panel: [24, 260, 226, 254], count: [276, 392, 168, 98],
  tiles: [[24, 126, 159, 58], [195, 126, 159, 58], [366, 126, 159, 58], [537, 126, 159, 58]], big: [24, 202, 372, 124], chart: [24, 342, 372, 172], hero: [416, 200, 280, 330],
};

export const tall: Layout = {
  W: 360, H: 372,
  search: [10, 36, 340, 34], rows: list(10, 78, 340, 36, 41), site: [10, 245, 340, 118], client: [10, 35, 340, 36],
  mail: [10, 79, 340, 186], post: [10, 273, 340, 90],
  reply: [10, 79, 240, 32], asks: list(10, 117, 240, 31, 36), needs: [10, 301, 340, 62], answer: [106, 262, 244, 32],
  jobs: list(10, 79, 340, 50, 56), total: [10, 305, 340, 58],
  start: [10, 79, 162, 40], brain: [188, 79, 162, 40], nodes: [[188, 157, 162, 40], [188, 235, 162, 40], [10, 157, 162, 40], [10, 235, 162, 40]], chip: 18,
  panel: [10, 305, 222, 58], count: [240, 305, 110, 58],
  tiles: [[10, 79, 166, 36], [184, 79, 166, 36], [10, 121, 166, 36], [184, 121, 166, 36]], big: [10, 167, 188, 84], chart: [10, 259, 188, 104], hero: [200, 160, 156, 208],
};

/** The workflow, in the order the lines are drawn. */
const LINKS = [["start", "brain"], ["brain", 2], ["brain", 0], [0, 1], [1, 3]] as const;

/** Lines between the workflow steps: straight across, or down with one bend. */
export function links(l: Layout): string[] {
  const at = (k: "start" | "brain" | number): Box => (typeof k === "number" ? l.nodes[k] : l[k]);
  return LINKS.map(([a, b]) => {
    const [ax, ay, aw, ah] = at(a), [bx, by, bw] = at(b);
    if (ay === by) return ax < bx ? `M${ax + aw} ${ay + ah / 2}H${bx}` : `M${ax} ${ay + ah / 2}H${bx + bw}`;
    const x1 = ax + aw / 2, x2 = bx + bw / 2, turn = by - (by - ay - ah - l.chip) / 2;
    return x1 === x2 ? `M${x1} ${ay + ah}V${by}` : `M${x1} ${ay + ah}V${turn}H${x2}V${by}`;
  });
}

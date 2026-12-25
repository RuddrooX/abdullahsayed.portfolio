import type { Shape, Spot } from "./shapes";
import { touch } from "./touch";

/** What the reader points at on the proof page: a company in the list, or a campaign. -1 is nothing. */
export const chosen = { company: -1, campaign: -1 };
const near = (x: number, y: number, reach: number) => Math.max(0, 1 - Math.hypot(x - touch.x, y - touch.y) / reach);
const wave = (v: number) => 0.5 + 0.5 * Math.sin(v);

/* 1,155 dots, one for every $100. Each company's money is a run of columns. */
const COLUMNS = 55, ROWS = 21;
/** Dots for each company, in the order of the list */
export const shares: number[] = [];
const starts: number[] = [];
export function setShares(amounts: number[]) {
  shares.splice(0, shares.length, ...amounts.map((amount) => amount / 100));
  starts.splice(0, starts.length, ...shares.map((_, i) => shares.slice(0, i).reduce((a, b) => a + b, 0)));
}
export const deals: Shape = {
  width: COLUMNS, height: ROWS, count: COLUMNS * ROWS, stretch: true, natural: 560,
  place(i, time, _picked, spot: Spot) {
    const column = Math.floor(i / ROWS), row = i % ROWS;
    let owner = 0;
    while (owner < starts.length - 1 && i >= starts[owner] + shares[owner]) owner++;
    // Without a choice, the light moves from one company to the next
    const paid = shares.map((_, k) => k).filter((k) => shares[k]);
    const lit = chosen.company >= 0 ? chosen.company : paid[Math.floor(time / 1900) % paid.length];
    const on = owner === lit, ripple = wave(time * 0.004 - column * 0.35 - row * 0.2);
    spot.x = column + 0.5; spot.y = row + 0.5;
    spot.blue = on ? 0 : 1; spot.light = on ? 0.8 + 0.2 * ripple : 0.5; spot.size = on ? 2.3 + 0.7 * ripple : 1.5;
  },
};

/* 6 campaigns, one small picture for each */
const pictures = [
  ["..#...#...#", ".#...#...#.", ".#...#...#.", "..#...#...#", "...#...#...", "...#...#...", "..#...#...#", ".#...#...#.", ".#...#...#.", "..#...#...#", "...#...#..."], // hair
  ["....###....", "....###....", "....###....", "...#####...", "..#######..", "..#######..", "...#####...", "...#####...", "..#######..", "..#######..", "..#######.."], // bottle
  [".....#.....", "..#.###.#..", ".#...#...#.", "..#..#..#..", ".#.#.#.#.#.", "###########", ".#.#.#.#.#.", "..#..#..#..", ".#...#...#.", "..#.###.#..", ".....#....."], // snow
  ["....###....", "....###....", "....###....", "....###....", "###########", "###########", "###########", "....###....", "....###....", "....###....", "....###...."], // health
  ["...#####...", "..#######..", ".###...###.", "###.....###", "##.......##", "##.......##", "##.......##", "###.....###", ".###...###.", "..#######..", "...#####..."], // circle
  ["..##...##..", ".#########.", "###########", "###########", "###########", ".#########.", ".#########.", ".###...###.", ".###...###.", "..##...##..", "..##...##.."], // tooth
];
const icons = pictures.flatMap((rows, who) => rows.flatMap((row, r) => [...row].flatMap((mark, k) => (mark === "#" ? [{ who, dx: (k - 5) * 6.6, dy: (r - 5) * 6.6 }] : []))));
export const campaigns: Shape = {
  width: 310, height: 190, count: icons.length,
  place(i, time, _picked, spot: Spot) {
    const { who, dx, dy } = icons[i], x = 55 + (who % 3) * 100, y = 47 + Math.floor(who / 3) * 96;
    const turn = (time / 1300) % 6, lit = chosen.campaign >= 0 ? (chosen.campaign === who ? 1 : 0) : Math.max(0, 1 - Math.min(Math.abs(turn - who - 0.5), 6 - Math.abs(turn - who - 0.5)) / 0.8);
    const up = Math.max(lit, near(x, y, 50)), scale = 0.88 + 0.22 * up;
    spot.x = x + dx * scale; spot.y = y + dy * scale + Math.sin(time * 0.0016 + who * 1.3) * 2;
    spot.blue = 1 - up; spot.light = 0.55 + 0.45 * up; spot.size = 1.9 + 0.8 * up;
  },
};

/* 3 swimming pools, one for each pool builder */
const water = [0, 1, 2].flatMap((pool) => Array.from({ length: 13 * 20 }, (_, i) => ({ pool, k: i % 13, r: Math.floor(i / 13) })))
  .filter(({ k, r }) => Math.hypot(Math.max(0, Math.abs(k - 6) - 3), Math.max(0, Math.abs(r - 9.5) - 6.5)) < 3.6);
export const pools: Shape = {
  width: 310, height: 150, count: water.length,
  place(i, time, _picked, spot: Spot) {
    const { pool, k, r } = water[i], edge = Math.hypot(Math.max(0, Math.abs(k - 6) - 3), Math.max(0, Math.abs(r - 9.5) - 6.5)) > 2.55;
    const x = 12 + pool * 105 + k * 6.6, y = 11 + r * 6.7, swell = Math.sin(time * 0.0021 + k * 0.55 + r * 0.35 + pool) + Math.sin(time * 0.0014 - k * 0.3 + r * 0.7), stir = near(x, y, 40);
    spot.x = edge ? x : x + swell * 1.1; spot.y = edge ? y : y + swell * 1.6;
    spot.blue = edge ? 0 : Math.max(0, 1 - Math.max(0, swell - 0.9) * 1.1 - stir); spot.light = edge ? 1 : 0.62 + 0.16 * swell + 0.3 * stir; spot.size = edge ? 2.2 : 2 + 0.35 * swell + stir;
  },
};

/* 7 clients, each with a signed page */
const page = ["#########", "#.......#", "#.ooooo.#", "#.......#", "#.ooooo.#", "#.......#", "#.ooo...#", "#.......#", "#....ww.#", "#...w..w#", "#########"];
const sheet = page.flatMap((row, r) => [...row].flatMap((mark, k) => (mark === "." ? [] : [{ dx: (k - 4) * 6.4, dy: (r - 5) * 6.4, mark }])));
export const pages: Shape = {
  width: 310, height: 184, count: 7 * sheet.length,
  place(i, time, _picked, spot: Spot) {
    const who = Math.floor(i / sheet.length), { dx, dy, mark } = sheet[i % sheet.length], top = who < 4;
    const x = top ? 38 + who * 78 : 77 + (who - 4) * 78, y = top ? 45 : 137, signed = (time / 700) % 9 > who, up = near(x, y, 44);
    spot.x = x + dx; spot.y = y + dy - up * 5 + Math.sin(time * 0.0015 + who) * 1.4;
    spot.blue = mark === "w" || (mark === "#" && signed) ? 0 : 1; spot.light = mark === "w" ? (signed ? 1 : 0) : mark === "#" ? (signed ? 0.95 : 0.5) : 0.6; spot.size = (mark === "w" ? 2.7 : 1.9) + up * 0.6;
  },
};

import land from "@/data/land.json";
import portrait from "@/data/portrait.json";
import scenes from "@/data/scenes.json";

/** Where a dot should be. x and y are in the shape's own units, light is 0 to 1. */
export type Spot = { x: number; y: number; size: number; light: number; blue: boolean; jump: boolean };
export type Shape = {
  width: number; height: number; count: number;
  /** Stretch to fill the space instead of keeping the proportions */
  stretch?: boolean;
  /** The width in pixels where a stretched shape has dots of normal size */
  natural?: number;
  place: (i: number, time: number, picked: number, spot: Spot) => void;
};
type Dot = { x: number; y: number; size: number; light: number; blue?: boolean };

const RAD = Math.PI / 180;
/** The same "random" number between 0 and 1 for the same i, every time */
const chance = (i: number, salt = 1) => { const n = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453; return n - Math.floor(n); };

const fixed = (width: number, height: number, dots: Dot[]): Shape => ({
  width, height, count: dots.length,
  place(i, _time, _picked, spot) { Object.assign(spot, dots[i], { blue: !!dots[i].blue }); },
});

/* ---------- Globe ---------- */

type Point = [number, number, number];
const onSphere = (longitude: number, latitude: number): Point => [
  Math.cos(latitude * RAD) * Math.sin(longitude * RAD), Math.sin(latitude * RAD), Math.cos(latitude * RAD) * Math.cos(longitude * RAD),
];
const TILT = 30 * RAD, REST = -62 * RAD, STEPS = 70;
const dhaka = onSphere(90.4, 23.8);
export const cities: [string, Point][] = [
  ["Dhaka", dhaka], ["London", onSphere(-0.1, 51.5)], ["Buffalo", onSphere(-78.9, 42.9)], ["Wyoming", onSphere(-111, 43.7)], ["Los Angeles", onSphere(-118.2, 34)],
];

/** A point on the raised line between two cities, t from 0 to 1. */
function onLine(a: Point, b: Point, t: number): Point {
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  const from = Math.sin((1 - t) * angle) / Math.sin(angle), to = Math.sin(t * angle) / Math.sin(angle);
  const lift = 1 + 0.3 * Math.sin(Math.PI * t) * Math.min(1, angle / 1.6);
  return [0, 1, 2].map((k) => (a[k] * from + b[k] * to) * lift) as Point;
}
const ground: Point[] = [];
for (let i = 0; i < land.length; i += 2) ground.push(onSphere(land[i], land[i + 1]));
const lines = cities.slice(1).flatMap(([, city], line) => Array.from({ length: STEPS }, (_, k) => ({ line, t: k / (STEPS - 1), point: onLine(dhaka, city, k / (STEPS - 1)) })));

export const globe = { turn: REST, spin: 0, rest: REST };
/** Turns the globe to its angle and gives x, y and how near the point is. */
export function project([x, y, z]: Point): Point {
  const cos = Math.cos(globe.turn), sin = Math.sin(globe.turn), depth = z * cos - x * sin;
  return [1 + x * cos + z * sin, 1 - (y * Math.cos(TILT) - depth * Math.sin(TILT)), y * Math.sin(TILT) + depth * Math.cos(TILT)];
}

const globeShape: Shape = {
  width: 2, height: 2, count: ground.length + lines.length,
  place(i, time, _picked, spot) {
    if (i >= lines.length) {
      const [x, y, z] = project(ground[i - lines.length]);
      const shown = z > -0.12;
      spot.x = x; spot.y = y; spot.blue = false;
      spot.size = shown ? 0.0066 * (0.75 + Math.max(0, z) * 0.55) : 0;
      spot.light = shown ? Math.max(0.12, 0.2 + z * 0.75) : 0;
      return;
    }
    const { line, t, point } = lines[i], [x, y, z] = project(point);
    const behind = (((time * 0.00019 + line * 0.25) % 1) * 1.35) - t, lit = behind >= 0 && behind < 0.32;
    const hidden = z < 0 && Math.hypot(x - 1, y - 1) < 1;
    spot.x = x; spot.y = y; spot.blue = true;
    spot.size = hidden ? 0 : lit && behind < 0.06 ? 0.0155 : 0.0078;
    spot.light = hidden ? 0 : lit ? 1 - behind * 2 : 0.34;
  },
};

/* ---------- Clients ---------- */

const picture = (rows: string[], x: number, y: number, unit: number, size: number): Dot[] =>
  rows.flatMap((row, r) => [...row].flatMap((c, k) => (c === "." ? [] : [{ x: x + k * unit, y: y + r * unit, size, light: c === "o" ? 0.42 : 1, blue: c !== "#" }])));

/** A road with 8 stops, one for each new route, and a bus on it. */
const road: [number, number][] = [[14, 48], [118, 48], [134, 53], [140, 66], [140, 96], [146, 109], [162, 114], [268, 114], [284, 119], [290, 132], [290, 162], [284, 175], [268, 180], [30, 180]];
const lengths = road.map((p, i) => (i ? Math.hypot(p[0] - road[i - 1][0], p[1] - road[i - 1][1]) : 0));
const total = lengths.reduce((a, b) => a + b);
function along(t: number): [number, number] {
  let left = t * total;
  for (let i = 1; i < road.length; i++) {
    if (left <= lengths[i]) { const q = left / lengths[i]; return [road[i - 1][0] + (road[i][0] - road[i - 1][0]) * q, road[i - 1][1] + (road[i][1] - road[i - 1][1]) * q]; }
    left -= lengths[i];
  }
  return road[road.length - 1];
}
const bus = picture(["#############", "#############", "#..##..##..##", "#..##..##..##", "#############", "#############", "..##.....##.."], -27, -36, 4.5, 2);
const ROAD = 170, STOPS = 8, RING = 12;
const busShape: Shape = {
  width: 304, height: 210, count: bus.length + STOPS * RING + ROAD,
  place(i, time, _picked, spot) {
    const swing = 0.5 - 0.5 * Math.cos(time * 0.00023), at = 0.06 + 0.88 * swing;
    if (i < bus.length) {
      const [x, y] = along(at), dot = bus[i];
      Object.assign(spot, dot, { x: x + dot.x, y: y + dot.y });
      return;
    }
    const n = i - bus.length;
    if (n < STOPS * RING) {
      const stop = Math.floor(n / RING), t = 0.04 + (stop / (STOPS - 1)) * 0.92, [x, y] = along(t), turn = (n % RING) / RING * 6.283;
      const passed = Math.abs(at - t) < 0.05 ? 1.35 : 1;
      Object.assign(spot, { x: x + Math.cos(turn) * 8 * passed, y: y + Math.sin(turn) * 8 * passed, size: 1.7, light: 1, blue: false });
      return;
    }
    const t = (n - STOPS * RING) / (ROAD - 1), [x, y] = along(t);
    Object.assign(spot, { x, y, size: 1.6, light: t < at ? 1 : 0.4, blue: true });
  },
};

/** Offices at night with 47 lit windows, one for each lead in a month. */
const windows = [[4, 9], [5, 14], [4, 11], [6, 19], [5, 13], [5, 16], [6, 10]].reduce<{ dots: Dot[]; x: number }>((city, [columns, floors]) => {
  for (let k = 0; k < columns; k++) for (let f = 0; f < floors; f++) city.dots.push({ x: city.x + k * 7, y: 150 - f * 8, size: 2, light: 0.42, blue: true });
  return { dots: city.dots, x: city.x + columns * 7 + 6 };
}, { dots: [], x: 6 });
const lit = windows.dots.map((_, i) => i).sort((a, b) => chance(a, 3) - chance(b, 3)).slice(0, 47);
lit.forEach((i) => Object.assign(windows.dots[i], { size: 3.1, light: 1, blue: false }));

/** 24 people, one for each sale. */
const person = ["..###..", ".#####.", ".#####.", "..###..", ".bbbbb.", "bbbbbbb"];
const people = Array.from({ length: 24 }, (_, i) => picture(person, 6 + (i % 6) * 47, 6 + Math.floor(i / 6) * 42, 5, 2.15)).flat();

/** 5 houses under 43 stars, one star for each guest. */
const house = ["......#......", ".....ooo.....", "....ooooo....", "...ooooooo...", "..ooooooooo..", ".ooooooooooo.", ".oo##ooo##oo.", ".oo##ooo##oo.", ".ooooooooooo.", ".ooooooooooo.", ".oo##oobbboo.", ".oo##oobbboo.", ".oooooobbboo."];
const houses = [
  ...scenes.stars.flatMap(([x, y]) => [[0, 0, 2.1], [3.6, 0, 1.3], [-3.6, 0, 1.3], [0, 3.6, 1.3], [0, -3.6, 1.3]].map(([dx, dy, size]) => ({ x: x + dx, y: y + dy, size, light: 1 }))),
  ...[0, 1, 2, 3, 4].flatMap((i) => picture(house, 10 + i * 62, 134, 4.6, 1.75)),
];

/* ---------- Funnel: 5 tiers, a wide mouth and a narrow spout ---------- */

const TIERS = 5, ROWS = 5, WIDE = 31;
/** Half the width of the funnel at a height from 0 (top) to 1 (bottom) */
const half = (y: number) => (y < 0.62 ? 0.5 - (y / 0.62) * 0.34 : 0.16 - ((y - 0.62) / 0.38) * 0.05);
const wall = Array.from({ length: TIERS * ROWS }, (_, n) => {
  const tier = Math.floor(n / ROWS), row = n % ROWS, y = (tier + 0.1 + row * 0.19) / TIERS;
  const across = Math.max(3, Math.round(half(y) * 2 * WIDE));
  return Array.from({ length: across }, (_, k) => ({ x: 0.5 + (k - (across - 1) / 2) / WIDE, y, tier, row }));
}).flat();
const LEADS = 54, OUT = 5;
/** picked is how far down the funnel the reader is, from 0 to 5 */
const funnel: Shape = {
  width: 1, height: 1, count: wall.length + LEADS + OUT, stretch: true, natural: 300,
  place(i, time, picked, spot) {
    if (i < wall.length) {
      const dot = wall[i], at = Math.min(TIERS - 1, Math.floor(picked)), full = (picked - at) / 0.55 * ROWS;
      const here = dot.tier === at, filled = here && dot.row <= full;
      spot.x = dot.x; spot.y = dot.y;
      spot.blue = !filled;
      spot.light = filled || dot.tier < at ? 1 : here ? 0.7 : 0.36;
      spot.size = filled ? 3.5 : dot.tier < at ? 2.8 : 2.1;
      return;
    }
    const n = i - wall.length, t = (chance(n, 8) + time * 0.00016 * (0.7 + chance(n, 9) * 0.6)) % 1;
    spot.blue = false; spot.jump = t < 0.03;
    if (n < LEADS) { // leads dropping into the mouth
      spot.x = 0.5 + (chance(n, 6) - 0.5) * (1.08 - t * 0.14); spot.y = -0.17 + t * 0.17;
      spot.light = Math.min(1, t * 5) * 0.8; spot.size = 2;
    } else { // customers leaving the spout
      spot.x = 0.5; spot.y = 1 + (((n - LEADS) / OUT + time * 0.00016) % 1) * 0.12;
      spot.jump = spot.y < 1.01; spot.light = 1 - (spot.y - 1) * 7; spot.size = 3;
    }
  },
};

/* ---------- Career: 5 columns that line up with the year buttons ---------- */

const ACROSS = 11, UP = 4;
const steps = [0, 1, 2, 3, 4].flatMap((year) => Array.from({ length: ACROSS * UP * (year + 1) }, (_, k) => ({ year, column: k % ACROSS, row: Math.floor(k / ACROSS) })));
const career: Shape = {
  width: 5, height: 1, count: steps.length, stretch: true,
  place(i, time, picked, spot) {
    const { year, column, row } = steps[i], here = year === picked;
    const wave = Math.sin(time * 0.0016 - column * 0.35 - year * 1.4 + row * 0.25);
    spot.x = year + 0.09 + (column / (ACROSS - 1)) * 0.82;
    spot.y = 0.97 - (row / (UP * 5 - 1)) * 0.92;
    spot.blue = !here;
    spot.light = here ? 1 : year < picked ? 0.85 : 0.36;
    spot.size = (here ? 2.9 : 2) * (1 + 0.14 * wave);
  },
};

/* ---------- Portrait ---------- */

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const face: Dot[] = [...portrait.dots]
  .map((letter, i) => ({ x: (i % portrait.columns) + 0.5, y: Math.floor(i / portrait.columns) + 0.5, size: 0.08 + 0.47 * (ALPHABET.indexOf(letter) / 63), light: 1 }))
  .filter((dot) => dot.size > 0.14)
  .map((dot, i) => ({ dot, order: chance(i, 7) })).sort((a, b) => a.order - b.order).map(({ dot }) => dot);

export const shapes = {
  globe: globeShape,
  shuttle: busShape,
  "obito-digital": fixed(windows.x, 156, windows.dots),
  "wellness-pro-academy": fixed(276, 164, people),
  "elevate-living-estates": fixed(320, 196, houses),
  funnel,
  career,
  portrait: fixed(portrait.columns, portrait.dots.length / portrait.columns, face),
} satisfies Record<string, Shape>;
export type ShapeName = keyof typeof shapes;
export const most = Math.max(...Object.values(shapes).map((shape) => shape.count));

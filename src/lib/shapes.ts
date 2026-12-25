import land from "@/data/land.json";
import scenes from "@/data/scenes.json";

/** Where a dot should be. x and y are in the shape's own units, light is 0 to 1, blue is 0 (white) to 1. */
export type Spot = { x: number; y: number; size: number; light: number; blue: number; jump: boolean };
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

/** Where the pointer is and where the last tap was, in the units of the shape on screen */
export const touch = { x: -999, y: -999, tapX: -999, tapY: -999, tapTime: -9999 };
/** 0 to 1: how close the pointer is */
const near = (x: number, y: number, reach: number) => Math.max(0, 1 - Math.hypot(x - touch.x, y - touch.y) / reach);
/** 0 to 1: a pop that spreads out from the last tap */
function tapped(x: number, y: number, time: number, speed: number) {
  const t = (time - touch.tapTime - Math.hypot(x - touch.tapX, y - touch.tapY) / speed) / 420;
  return t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0;
}
/** Size of something that now and then blinks off, then pops back a little too big before it settles */
function blink(id: number, time: number, period: number) {
  const t = (((time / period + chance(id, 11)) % 1) + 1) % 1 * period;
  if (t < 420) return Math.max(0, 1 - t / 90);
  const u = Math.min(1, (t - 420) / 300) - 1;
  return 1 + 2.9 * u ** 3 + 1.9 * u ** 2;
}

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
      spot.x = x; spot.y = y; spot.blue = 0;
      spot.size = shown ? 0.0066 * (0.75 + Math.max(0, z) * 0.55) : 0;
      spot.light = shown ? Math.max(0.12, 0.2 + z * 0.75) : 0;
      return;
    }
    const { line, t, point } = lines[i], [x, y, z] = project(point);
    const behind = (((time * 0.00019 + line * 0.25) % 1) * 1.35) - t, lit = behind >= 0 && behind < 0.32;
    const hidden = z < 0 && Math.hypot(x - 1, y - 1) < 1;
    spot.x = x; spot.y = y; spot.blue = 1;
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
    const swing = 0.5 - 0.5 * Math.cos(time * 0.0006), at = 0.06 + 0.88 * swing;
    if (i < bus.length) {
      const [x, y] = along(at), dot = bus[i];
      Object.assign(spot, dot, { x: x + dot.x, y: y + dot.y, blue: dot.blue ? 1 : 0 });
      return;
    }
    const n = i - bus.length;
    if (n < STOPS * RING) {
      const stop = Math.floor(n / RING), t = 0.04 + (stop / (STOPS - 1)) * 0.92, [x, y] = along(t), turn = (n % RING) / RING * 6.283;
      const passed = 1 + 0.75 * Math.max(0, 1 - Math.abs(at - t) / 0.06) + 0.6 * near(x, y, 42) + 0.7 * tapped(x, y, time, 0.5);
      Object.assign(spot, { x: x + Math.cos(turn) * 8 * passed, y: y + Math.sin(turn) * 8 * passed, size: 1.7, light: 1, blue: 0 });
      return;
    }
    const t = (n - STOPS * RING) / (ROAD - 1), [x, y] = along(t);
    const flow = Math.max(0, Math.sin(time * 0.007 - t * 70));
    Object.assign(spot, { x, y, size: 1.5 + 0.5 * flow, light: t < at ? 0.7 + 0.3 * flow : 0.4, blue: 1 });
  },
};

/** Offices at night with 47 lit windows, one for each lead in a month. */
const windows = [[4, 9], [5, 14], [4, 11], [6, 19], [5, 13], [5, 16], [6, 10]].reduce<{ dots: Dot[]; x: number }>((city, [columns, floors]) => {
  for (let k = 0; k < columns; k++) for (let f = 0; f < floors; f++) city.dots.push({ x: city.x + k * 7, y: 150 - f * 8, size: 2, light: 0.42, blue: true });
  return { dots: city.dots, x: city.x + columns * 7 + 6 };
}, { dots: [], x: 6 });
// 47 lights, each with its own few windows to move between, so exactly 47 are on at any time
const LIGHTS = 47;
const turns = windows.dots.map((_, i) => i).sort((a, b) => chance(a, 3) - chance(b, 3));
const seat = new Int16Array(turns.length);
turns.forEach((window, order) => { seat[window] = order; });
const skyline: Shape = {
  width: windows.x, height: 156, count: windows.dots.length,
  place(i, time, _picked, spot) {
    const dot = windows.dots[i], light = seat[i] % LIGHTS, rank = Math.floor(seat[i] / LIGHTS), choices = Math.ceil((turns.length - light) / LIGHTS);
    const on = Math.floor(time / 1500 + chance(light, 5) * 9) % choices === rank, glow = Math.max(near(dot.x, dot.y, 34), tapped(dot.x, dot.y, time, 0.35));
    spot.x = dot.x; spot.y = dot.y;
    spot.blue = on ? 0 : 1 - glow * 0.5; spot.light = on ? 1 : 0.42 + glow * 0.58; spot.size = on ? 3.2 : 2 + glow;
  },
};

/** 24 people, one for each sale. */
const person = ["..###..", ".#####.", ".#####.", "..###..", ".bbbbb.", "bbbbbbb"];
const body = picture(person, -15, -12.5, 5, 2.15);
const crowd: Shape = {
  width: 276, height: 164, count: 24 * body.length,
  place(i, time, _picked, spot) {
    const who = Math.floor(i / body.length), dot = body[i % body.length], x = 21 + (who % 6) * 47, y = 18.5 + Math.floor(who / 6) * 42;
    const size = blink(who, time, 3400) + 0.3 * near(x, y, 46) + 0.45 * tapped(x, y, time, 0.4);
    spot.x = x + dot.x * size; spot.y = y + dot.y * size;
    spot.blue = dot.blue ? 1 : 0; spot.light = 1; spot.size = dot.size * size;
  },
};

/** 5 houses under 43 stars, one star for each guest. */
const house = ["......#......", ".....ooo.....", "....ooooo....", "...ooooooo...", "..ooooooooo..", ".ooooooooooo.", ".oo##ooo##oo.", ".oo##ooo##oo.", ".ooooooooooo.", ".ooooooooooo.", ".oo##oobbboo.", ".oo##oobbboo.", ".oooooobbboo."];
const home = picture(house, 0, 134, 4.6, 1.75);
const spark = [[0, 0, 2.1], [3.6, 0, 1.3], [-3.6, 0, 1.3], [0, 3.6, 1.3], [0, -3.6, 1.3]];
const street: Shape = {
  width: 320, height: 196, count: scenes.stars.length * spark.length + 5 * home.length,
  place(i, time, _picked, spot) {
    if (i < scenes.stars.length * spark.length) {
      const star = Math.floor(i / spark.length), [x, y] = scenes.stars[star], [dx, dy, size] = spark[i % spark.length];
      const scale = blink(star + 40, time, 2600) * (1 + 0.22 * Math.sin(time * 0.004 + star * 2.1)) + 0.9 * near(x, y, 38) + tapped(x, y, time, 0.45);
      spot.x = x + dx * scale; spot.y = y + dy * scale; spot.size = size * Math.min(1.7, scale); spot.light = 1; spot.blue = 0;
      return;
    }
    const n = i - scenes.stars.length * spark.length, which = Math.floor(n / home.length), dot = home[n % home.length];
    const left = 10 + which * 62, x = left + dot.x, y = dot.y, someone = Math.max(near(left + 28, 160, 44), tapped(left + 28, 160, time, 0.45));
    Object.assign(spot, dot, { x, y, blue: dot.blue ? 1 : 0 });
    if (dot.blue || y < 140) return;
    // each window has its own switch, and every light in the house comes on for a visitor
    const room = which * 4 + (dot.x > 28 ? 1 : 0) + (y > 172 ? 2 : 0), on = someone > 0.1 || chance(Math.floor(time / 1300 + chance(room, 6)) + room * 17, 9) > 0.42;
    spot.blue = on ? 0 : 1; spot.light = on ? 1 : 0.3; spot.size = on ? 2.3 : 1.5;
  },
};

/* ---------- Rings behind the photo ---------- */

const RINGS = 15, FIRST = 26, MORE = 8;
const rings = Array.from({ length: RINGS }, (_, ring) => Array.from({ length: FIRST + ring * MORE }, (_, k) => ({ ring, turn: (k / (FIRST + ring * MORE)) * Math.PI * 2 }))).flat();
const halo: Shape = {
  width: 2, height: 2, count: rings.length,
  place(i, time, _picked, spot) {
    const { ring, turn } = rings[i], far = ring / (RINGS - 1), pulse = 0.5 + 0.5 * Math.sin(time * 0.0014 - ring * 0.55);
    const angle = turn + time * 0.00004 * (ring % 2 ? 1 : -1), radius = 0.34 + far * 0.64;
    spot.x = 1 + Math.cos(angle) * radius; spot.y = 1 + Math.sin(angle) * radius;
    spot.blue = 1 - pulse * 0.45; spot.light = (1 - far * 0.82) * (0.62 + 0.38 * pulse); spot.size = 0.0085 * (1 - far * 0.45) * (0.85 + 0.3 * pulse);
  },
};

/* ---------- Funnel: 5 tiers, a wide mouth and a narrow spout ---------- */

const TIERS = 5, ROWS = 5, WIDE = 31;
/** Half the width of the funnel at a height from 0 (top) to 1 (bottom) */
const half = (y: number) => (y < 0.62 ? 0.5 - (y / 0.62) * 0.34 : 0.16 - ((y - 0.62) / 0.38) * 0.05);
const wall = Array.from({ length: TIERS * ROWS }, (_, n) => {
  const tier = Math.floor(n / ROWS), row = n % ROWS, y = (tier + 0.1 + row * 0.19) / TIERS;
  const across = Math.max(3, Math.round(half(y) * 2 * WIDE));
  return Array.from({ length: across }, (_, k) => ({ x: 0.5 + (k - (across - 1) / 2) / WIDE, y, tier, row }));
}).flat();
const LEADS = 46, INSIDE = 44, OUT = 5;
const smooth = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };
/** Fills a dot as the reader passes it: dim, then white in its own step, then blue. at and from are in steps. */
function fill(spot: Spot, at: number, step: number, from: number, small: number, big: number) {
  const on = smooth((at - from) / 0.22), past = smooth((at - step - 0.94) / 0.22), here = smooth((at - step + 0.1) / 0.2);
  spot.blue = 1 - on * (1 - past);
  spot.light = 0.34 + 0.24 * here * (1 - on) + 0.66 * on;
  spot.size = small + (big - small) * on * (1 - past * 0.45);
}
/** picked is how far down the funnel the reader is, from 0 to 5 */
const funnel: Shape = {
  width: 1, height: 1, count: wall.length + LEADS + INSIDE + OUT, stretch: true, natural: 300,
  place(i, time, picked, spot) {
    if (i < wall.length) {
      const dot = wall[i];
      spot.x = dot.x; spot.y = dot.y;
      fill(spot, picked + 0.12, dot.tier, dot.tier + dot.row * 0.11, 2.1, 3.5);
      const glow = Math.max(near(0.5, dot.y, 0.11), tapped(dot.x, dot.y, time, 0.0016));
      spot.size *= 1 + 0.14 * Math.sin(time * 0.006 - dot.y * 26) * spot.light + 0.35 * glow;
      spot.light = Math.min(1, spot.light + 0.5 * glow);
      return;
    }
    const n = i - wall.length, reach = Math.min(1, picked / TIERS + 0.06);
    spot.blue = 0;
    if (n < LEADS) { // leads dropping into the mouth
      const t = (chance(n, 8) + time * 0.00052 * (0.7 + chance(n, 9) * 0.6)) % 1;
      spot.x = 0.5 + (chance(n, 6) - 0.5) * (1.08 - t * 0.14); spot.y = -0.17 + t * t * 0.17;
      spot.light = Math.min(1, t * 5) * 0.85; spot.size = 2; spot.jump = t < 0.04;
    } else if (n < LEADS + INSIDE) { // the ones still in, as far down as the reader has scrolled
      const t = (chance(n, 8) + time * 0.00034 * (0.7 + chance(n, 9) * 0.6)) % 1, y = t * reach;
      spot.x = 0.5 + (chance(n, 6) - 0.5) * 1.7 * half(y); spot.y = y;
      spot.light = Math.min(1, t * 8, (1 - t) * 8); spot.size = 2.7; spot.jump = t < 0.03;
    } else { // customers leaving the spout, once the funnel is full
      const down = ((n - LEADS - INSIDE) / OUT + time * 0.0006) % 1, open = smooth((picked - 3.4) / 0.6);
      spot.x = 0.5; spot.y = 1 + down * 0.12; spot.jump = down < 0.08;
      spot.light = open * (1 - down * 0.85) * Math.min(1, down * 8); spot.size = 3.2 * open;
    }
  },
};

/* ---------- Career: 5 columns that line up with the year buttons ---------- */

const ACROSS = 11, UP = 4;
const steps = [0, 1, 2, 3, 4].flatMap((year) => Array.from({ length: ACROSS * UP * (year + 1) }, (_, k) => ({ year, column: k % ACROSS, row: Math.floor(k / ACROSS) })));
/** Each year stacks on the one before. picked goes from 0 to 5. */
const career: Shape = {
  width: 5, height: 1, count: steps.length, stretch: true,
  place(i, _time, picked, spot) {
    const { year, column, row } = steps[i];
    spot.x = year + 0.09 + (column / (ACROSS - 1)) * 0.82;
    spot.y = 0.97 - (row / (UP * 5 - 1)) * 0.92;
    fill(spot, picked + 0.12, year, year + (row / (UP * (year + 1))) * 0.5, 2, 2.9);
  },
};

export const shapes = {
  globe: globeShape,
  shuttle: busShape,
  "obito-digital": skyline,
  "wellness-pro-academy": crowd,
  "elevate-living-estates": street,
  halo,
  funnel,
  career,
} satisfies Record<string, Shape>;
export type ShapeName = keyof typeof shapes;
export const most = Math.max(...Object.values(shapes).map((shape) => shape.count));

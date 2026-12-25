import type { Shape, Spot } from "./shapes";

/** A dot of a solid object. x goes right, y up, z towards the reader. move says which part of the object it belongs to. */
type Bit = { x: number; y: number; z: number; light: number; blue: number; size: number; move: number; t: number };
const bit = (x: number, y: number, z: number, more: Partial<Bit> = {}): Bit => ({ x, y, z, light: 1, blue: 0, size: 1, move: 0, t: 0, ...more });
const chance = (i: number, salt = 1) => { const n = Math.sin(i * 91.7 + salt * 217.3) * 43758.5453; return n - Math.floor(n); };
const smooth = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };
const TURN = Math.PI * 2, GOLDEN = Math.PI * (3 - Math.sqrt(5));
const list = <T>(length: number, make: (i: number) => T) => Array.from({ length }, (_, i) => make(i));

/* 2023: a phone that rings */
const LEAN = -0.62;
const phone: Bit[] = [
  ...list(46, (i) => list(13, (k) => { // the handle, a bent tube
    const u = (i / 45) * 2 - 1, a = ((k + (i % 2) / 2) / 13) * TURN;
    return bit(u * 0.8, 0.3 - 0.2 * u * u + Math.cos(a) * 0.13, Math.sin(a) * 0.17);
  })).flat(),
  ...[-1, 1].flatMap((side) => list(230, (i) => { // the two ends
    const a = i * GOLDEN, face = i > 110, r = face ? 0.29 * Math.sqrt((i - 110) / 120) : 0.29, y = face ? -0.3 : 0.12 - (i / 110) * 0.42;
    return bit(side * 0.72 + Math.cos(a) * r, y, Math.sin(a) * r, { blue: face ? 1 : 0 });
  })),
].map((b) => ({ ...b, x: b.x * Math.cos(LEAN) - b.y * Math.sin(LEAN), y: b.x * Math.sin(LEAN) + b.y * Math.cos(LEAN) }))
  .concat([-1, 1].flatMap((side) => list(3, (ring) => list(16 + ring * 5, (k) => { // sound coming off it
    const a = ((k / (15 + ring * 5)) - 0.5) * 1.35 + 0.95 + (side < 0 ? Math.PI : 0), r = 0.93 + ring * 0.17;
    return bit(Math.cos(a) * r, Math.sin(a) * r, 0, { blue: 1, move: 1, t: ring });
  })).flat()));

/* 2024: a contract that gets signed */
const signature = list(150, (i) => { const t = i / 149; return [-0.46 + t * 0.92 + 0.075 * Math.sin(t * 34), -0.5 + (0.13 - 0.07 * t) * Math.cos(t * 34) * (0.45 + 0.55 * Math.abs(Math.sin(t * 9 + 1)))] as const; });
const curl = (y: number) => 0.13 * Math.cos(y * 2.2);
const contract: Bit[] = [
  ...list(31, (r) => list(23, (k) => {
    const x = (k / 22 - 0.5) * 1.36, y = (0.5 - r / 30) * 1.86, edge = r === 0 || r === 30 || k === 0 || k === 22;
    const title = r > 3 && r < 6 && k > 2 && k < 13, line = r > 7 && r < 19 && r % 2 === 0 && k > 2 && k < (r === 18 ? 13 : 20), rule = r === 27 && k > 2 && k < 20;
    return edge ? bit(x, y, curl(y), { blue: 0.7 }) : title ? bit(x, y, curl(y), { size: 1.25 }) : line ? bit(x, y, curl(y), { blue: 1, light: 0.85 }) : rule ? bit(x, y, curl(y), { blue: 1, light: 0.6, size: 0.7 }) : bit(x, y, curl(y), { blue: 1, light: 0.2, size: 0.6 });
  })).flat(),
  ...signature.map(([x, y], i) => bit(x, y, curl(y) + 0.02, { move: 1, t: i / 149, size: 1.25 })),
  ...list(300, (i) => { // the pen, with its tip at 0,0
    const along = i / 299, a = i * GOLDEN, r = 0.062 * Math.min(1, along / 0.16);
    return bit(along * 0.52 + Math.cos(a) * r, along * 0.78 - Math.cos(a) * r * 0.6, along * 0.5 + Math.sin(a) * r, { move: 2, blue: along > 0.2 && along < 0.86 ? 0.75 : 0 });
  }),
];

/* 2025: the 8 people he led, and him in front */
const human = (dots: number, x: number, z: number, scale: number, blue: number, who: number): Bit[] => list(dots, (i) => {
  const head = i < dots * 0.36, n = head ? i / (dots * 0.36) : (i - dots * 0.36) / (dots * 0.64), a = i * GOLDEN;
  if (head) { const y = 1 - 2 * n, r = Math.sqrt(1 - y * y); return bit(x + Math.cos(a) * r * 0.2 * scale, (0.42 + y * 0.22) * scale, z + Math.sin(a) * r * 0.2 * scale, { blue, move: 1, t: who }); }
  const y = 1 - n, r = Math.sqrt(1 - (y * 0.98) ** 2);
  return bit(x + Math.cos(a) * r * 0.4 * scale, (y * 0.52 - 0.4) * scale, z + Math.sin(a) * r * 0.25 * scale, { blue, move: 1, t: who });
});
const team: Bit[] = [
  ...human(360, 0, 0.62, 1.28, 0, 0),
  ...list(8, (i) => { const row = i < 3 ? 0 : 1, k = row ? i - 3 : i, across = row ? 5 : 3; return human(118, (k - (across - 1) / 2) * (row ? 0.56 : 0.98), row ? -0.72 : -0.12, 0.86, 0.85, i + 1).map((b) => ({ ...b, y: b.y + (row ? 0.34 : 0.05) })); }).flat(),
];

/* 2026: the whole funnel, turning */
const vortex: Bit[] = list(1360, (i) => bit(0, 0, 0, { move: 1, t: (i + 0.5) / 1360, blue: chance(i, 3) > 0.26 ? 1 : 0 }));

/* Now: the clothing brand and the influencer agency */
const inside = (x: number, y: number, shape: number[][]) => {
  let is = false;
  for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) if (shape[i][1] > y !== shape[j][1] > y && x < ((shape[j][0] - shape[i][0]) * (y - shape[i][1])) / (shape[j][1] - shape[i][1]) + shape[i][0]) is = !is;
  return is;
};
const right = [[0.1, 0.8], [0.3, 0.72], [0.58, -0.02], [0.43, -0.08], [0.29, 0.28], [0.33, -0.82]];
const panjabi = [...right, ...[...right].reverse().map(([x, y]) => [-x, y])];
const brands: Bit[] = [-0.075, 0.075].flatMap((z) => [
  ...list(38, (r) => list(28, (k) => ({ x: (k - 13.5) * 0.0445, y: 0.82 - r * 0.0445 }))).flat().filter(({ x, y }) => inside(x, y, panjabi) && !(y > 0.66 && Math.abs(x) < 0.09))
    .map(({ x, y }) => bit(x - 0.62, y, z * (1 + 0.8 * Math.cos(x * 2.6)), { blue: (Math.abs(x) < 0.05 && y > 0.1) || y < -0.76 ? 1 : 0, move: 1 })),
  ...list(20, (r) => list(23, (k) => ({ x: (k - 11) * 0.046, y: (9.5 - r) * 0.046 }))).flat().filter(({ x, y }) => Math.hypot(Math.max(0, Math.abs(x) - 0.36), Math.max(0, Math.abs(y) - 0.29)) < 0.16)
    .map(({ x, y }) => { const play = x > -0.15 && Math.abs(y) < (0.25 - x) * 0.6; return bit(x + 0.68, y, z * 1.2 + (play ? z : 0), { blue: play ? 0 : 1, light: play ? 1 : 0.75, size: play ? 1.3 : 0.95, move: 2 }); }),
]);

const objects = [phone, contract, team, vortex, brands];
const RING = 100;
const COUNT = Math.max(...objects.map((o) => o.length));
// Each object is shuffled, so its dots fly in from everywhere when it forms
const shuffled = objects.map((object, o) => object.map((b, i) => [chance(i, 20 + o), b] as const).sort((a, b) => a[0] - b[0]).map(([, b]) => b));
/** Turned by hand, and turns back by itself */
export const table = { turn: 0, spin: 0 };

const now = { x: 0, y: 0, z: 0, light: 0, blue: 0, size: 0 };
/** Where one dot of an object is at this moment */
function pose(object: number, i: number, time: number) {
  const dots = shuffled[object];
  if (i >= dots.length) { const b = dots[i % dots.length]; Object.assign(now, b); now.size = 0; if (b.move === 2 && object === 1) now.y = 0; return now; }
  const b = dots[i];
  let { x, y, z, light, blue, size } = b;
  if (object === 0) {
    const beat = (time % 2300) / 2300, ringing = beat < 0.48 ? Math.sin((beat / 0.48) * Math.PI) : 0;
    if (b.move) light = 0.12 + 0.88 * ringing * Math.max(0, Math.sin(time * 0.012 - b.t * 1.5));
    else { const shake = Math.sin(time * 0.055) * 0.05 * ringing, c = Math.cos(shake), s = Math.sin(shake); [x, y] = [x * c - y * s, x * s + y * c]; }
  } else if (object === 1) {
    const at = Math.min(1, ((time % 4600) / 4600) * 1.75), [px, py] = signature[Math.round(at * 149)];
    if (b.move === 1) { light = b.t <= at ? 1 : 0.06; size = b.t <= at ? b.size : 0.5; }
    if (b.move === 2) { const lift = smooth((at - 0.97) / 0.03) * 0.12; x += px + lift; y += py + lift; z += curl(py) + 0.04 + lift; }
  } else if (object === 2) {
    const hop = Math.max(0, Math.sin(time * 0.0026 - b.t * 0.62));
    y += hop ** 6 * 0.1; light = 0.8 + 0.2 * hop;
  } else if (object === 3) {
    const t = (b.t + time * 0.000045) % 1, down = t ** 0.8, r = down < 0.62 ? 1.12 - (down / 0.62) * 0.86 : 0.26 - (down - 0.62) * 0.22;
    const a = i * GOLDEN + time * 0.00055 + down * 3.4;
    x = Math.cos(a) * r; z = Math.sin(a) * r; y = 0.95 - down * 1.9;
    light = Math.min(1, t * 14, (1 - t) * 14); size = blue ? 0.95 : 1.4;
  } else y += Math.sin(time * 0.0017 + b.move * 2) * 0.05;
  now.x = x; now.y = y; now.z = z; now.light = light; now.blue = blue; now.size = size;
  return now;
}

/** picked goes from 0 to 5. Around every whole number one object breaks up and becomes the next. */
export const career: Shape = {
  width: 2.6, height: 2.46, count: RING + COUNT,
  place(n, time, picked, spot: Spot) {
    const sway = Math.sin(time * 0.0007) * 0.5 + table.turn;
    let x: number, y: number, z: number, light: number, blue: number, size: number, angle = sway;
    if (n < RING) { // a ring around the object that fills up as the years go by
      const a = (n / RING) * TURN, on = n / RING < picked / 5;
      x = Math.sin(a) * 1.26; z = Math.cos(a) * 1.26; y = -0.92; angle = table.turn * 0.4;
      blue = on ? 0 : 1; light = on ? 1 : 0.4; size = on ? 1.15 : 0.75;
    } else {
      const i = n - RING, near = Math.max(1, Math.min(4, Math.round(picked + 0.1)));
      const e = smooth((picked - near + 0.3 - chance(i, 2) * 0.16) / 0.26);
      ({ x, y, z, light, blue, size } = pose(e < 1 ? near - 1 : near, i, time));
      if (e > 0 && e < 1) {
        const ax = x, ay = y, az = z, al = light, ab = blue, as = size, b = pose(near, i, time), burst = Math.sin(e * Math.PI), far = 1 + burst * (0.25 + chance(i, 5) * 0.75);
        x = (ax + (b.x - ax) * e) * far; y = (ay + (b.y - ay) * e) * (1 + (far - 1) * 0.6); z = (az + (b.z - az) * e) * far;
        light = al + (b.light - al) * e; blue = ab + (b.blue - ab) * e; size = Math.max(burst * 0.7, as + (b.size - as) * e);
        angle += burst * 1.5;
      }
    }
    const c = Math.cos(angle), s = Math.sin(angle), across = x * c + z * s, deep = z * c - x * s;
    const up = y * 0.966 - deep * 0.259, close = deep * 0.966 + y * 0.259, view = 1 / (1 - close * 0.17);
    spot.x = 1.3 + across * view * 0.88; spot.y = 1.12 - up * view * 0.92;
    spot.blue = blue; spot.light = light * Math.max(0.28, Math.min(1, 0.72 + close * 0.42)); spot.size = size * 0.0155 * view;
  },
};

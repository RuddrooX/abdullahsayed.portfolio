"use client";

import { useEffect, useRef } from "react";

const file = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/portrait.bin`;
const RATIO = 900 / 1164;

const vertex = `
attribute vec4 a; attribute float seed;
uniform float form, turn, tilt, time, unit, size; uniform vec2 view; varying float light;
float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
void main() {
  float r1 = hash(seed), r2 = hash(seed + 7.1), r3 = hash(seed + 3.7);
  float t = clamp(form * 1.5 - r1 * .5, 0., 1.); t = t * t * (3. - 2. * t);
  vec3 p = vec3((a.x - .5) * ${RATIO.toFixed(4)}, .5 - a.y, (a.z - .42) * .34);
  float loose = 1. - t;
  p += vec3(r2 - .5, (r3 - .5) * .9 - .35 * loose, r1 - .5) * loose * vec3(2.2, 1.3, .9);
  p.xy += vec2(sin(time * .5 + seed), cos(time * .43 + seed * 1.7)) * (.0011 + .02 * loose);
  float c = cos(turn), s = sin(turn);
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s);
  c = cos(tilt); s = sin(tilt);
  p = vec3(p.x, p.y * c - p.z * s, p.z * c + p.y * s);
  float deep = 1. / (1. - p.z * .42);
  gl_Position = vec4(p.xy * deep * unit / view * 2., 0., 1.);
  gl_PointSize = size * deep * (.75 + .75 * a.w);
  vec2 q = abs(gl_Position.xy);
  light = (.3 + .7 * a.w) * (.35 + .65 * t) * mix(1., smoothstep(1., .55, max(q.x, q.y)), smoothstep(0., .25, loose));
}`;
const fragment = `
precision mediump float; varying float light;
void main() {
  float d = length(gl_PointCoord - .5);
  float edge = smoothstep(.5, .28, d);
  gl_FragColor = vec4(mix(vec3(.45, .62, 1.), vec3(1.), smoothstep(.3, .75, light)), 1.) * edge * light;
}`;

type View = { form: number; turn: number; tilt: number; time: number };
type Painter = { load: (data: Uint16Array) => void; resize: (width: number, height: number, unit: number) => void; draw: (view: View) => void };

/** Draws every particle on the graphics chip. Gives nothing back where that isn't available. */
function onGraphicsChip(canvas: HTMLCanvasElement): Painter | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const at = Object.fromEntries(["form", "turn", "tilt", "time", "unit", "size", "view"].map((name) => [name, gl.getUniformLocation(program, name)]));
  let count = 0;
  const set = (name: string, values: Uint16Array | Float32Array, size: number, type: number, whole: boolean) => {
    const place = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, values as BufferSource, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, size, type, whole, 0, 0);
  };
  return {
    load(data) {
      count = data.length / 4;
      set("a", data, 4, gl.UNSIGNED_SHORT, true);
      set("seed", Float32Array.from({ length: count }, (_, i) => (i * 0.618034) % 97), 1, gl.FLOAT, false);
    },
    resize(width, height, unit) {
      gl.viewport(0, 0, width, height);
      gl.uniform2f(at.view, width, height);
      gl.uniform1f(at.unit, unit);
      gl.uniform1f(at.size, Math.max(1.5, unit / 340));
    },
    draw({ form, turn, tilt, time }) {
      gl.uniform1f(at.form, form);
      gl.uniform1f(at.turn, turn);
      gl.uniform1f(at.tilt, tilt);
      gl.uniform1f(at.time, time);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    },
  };
}

/** The same picture without the graphics chip, with half the particles so it stays quick. */
function onCanvas(canvas: HTMLCanvasElement): Painter {
  const c = canvas.getContext("2d")!;
  let data: Uint16Array = new Uint16Array(), width = 0, height = 0, unit = 1;
  const loose = Float32Array.from({ length: 36000 }, () => Math.random());
  return {
    load(values) { data = values; },
    resize(w, h, u) { [width, height, unit] = [w, h, u]; },
    draw({ form, turn, tilt }) {
      const paths = Array.from({ length: 6 }, () => new Path2D());
      const cos = Math.cos(turn), sin = Math.sin(turn), up = Math.cos(tilt), lean = Math.sin(tilt), size = Math.max(1.3, unit / 330);
      for (let i = 0, n = 0; i < data.length; i += 8, n += 3) {
        let t = Math.max(0, Math.min(1, form * 1.5 - loose[n % 36000] * 0.5));
        t = t * t * (3 - 2 * t);
        const far = 1 - t, bright = data[i + 3] / 65535;
        const x = (data[i] / 65535 - 0.5) * RATIO + (loose[(n + 1) % 36000] - 0.5) * far * 2.2;
        const y = 0.5 - data[i + 1] / 65535 + ((loose[(n + 2) % 36000] - 0.5) * 0.9 - 0.35 * far) * far * 1.3;
        const z = (data[i + 2] / 65535 - 0.42) * 0.34, zz = z * cos - x * sin;
        const deep = unit / (1 - (zz * up + y * lean) * 0.42), r = size * (0.7 + 0.7 * bright);
        paths[Math.min(5, Math.floor((0.3 + 0.7 * bright) * (0.35 + 0.65 * t) * 6))].rect(width / 2 + (x * cos + z * sin) * deep, height / 2 - (y * up - zz * lean) * deep, r, r);
      }
      c.clearRect(0, 0, width, height);
      paths.forEach((path, i) => {
        c.globalAlpha = (i + 1) / 6;
        c.fillStyle = i < 3 ? "#8fb2ff" : "#fff";
        c.fill(path);
      });
    },
  };
}

/** 24,000 particles that gather into a portrait as the page reaches its end. Drag, or move the mouse, to turn it. */
export function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const painter = onGraphicsChip(canvas) ?? onCanvas(canvas);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ready = false, request = 0, seen = false, gone = false;
    let form = still ? 1 : 0, turn = 0, tilt = 0, aimX = 0, aimY = 0, dragging: number | null = null, spun = 0;

    const load = async () => {
      const response = await fetch(file);
      if (!response.ok) return;
      const data = new Uint16Array(await response.arrayBuffer());
      if (gone) return;
      painter.load(data);
      ready = true;
      wake();
    };

    const draw = (time: number) => {
      request = 0;
      if (!seen || !ready) return;
      const box = canvas.getBoundingClientRect();
      const goal = Math.max(0, Math.min(1, (innerHeight - box.top - box.height * 0.12) / (Math.min(box.height, innerHeight) * 0.78)));
      form = still ? 1 : form + (goal - form) * 0.16;
      if (dragging === null) spun *= 0.96;
      turn += ((1 - goal) * -0.9 + aimX * 0.34 + spun - turn) * 0.09;
      tilt += (aimY * 0.13 - tilt) * 0.09;
      painter.draw({ form, turn, tilt, time: still ? 0 : time / 1000 });
      canvas.dataset.form = form.toFixed(2);
      if (!still) wake();
    };
    const wake = () => { request ||= requestAnimationFrame(draw); };

    const size = new ResizeObserver(() => {
      const density = Math.min(2.5, devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * density;
      canvas.height = canvas.clientHeight * density;
      painter.resize(canvas.width, canvas.height, Math.min(canvas.height * 1.02, (canvas.width * 0.98) / RATIO));
      wake();
    });
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      load().catch(() => {}); // the rest of the page works without it
    }, { rootMargin: "1200px" });
    const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); });
    size.observe(canvas);
    near.observe(canvas);
    sight.observe(canvas);

    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") [aimX, aimY] = [(event.clientX / innerWidth) * 2 - 1, (event.clientY / innerHeight) * 2 - 1];
      if (dragging === null) return;
      spun = Math.max(-1, Math.min(1, spun + (event.clientX - dragging) / 220));
      dragging = event.clientX;
    };
    const down = (event: PointerEvent) => { dragging = event.clientX; };
    const up = () => { dragging = null; };
    canvas.addEventListener("pointerdown", down);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => {
      gone = true;
      cancelAnimationFrame(request);
      size.disconnect();
      near.disconnect();
      sight.disconnect();
      canvas.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <canvas ref={ref} role="img" aria-label="Portrait of Abdullah Sayed, arms crossed, made of fine particles that gather as you scroll"
      className="block h-[min(66svh,560px)] w-full cursor-grab touch-pan-y active:cursor-grabbing lg:h-[min(88svh,780px)]" />
  );
}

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

/** 24,000 particles that gather into a portrait as the page reaches its end. Drag, or move the mouse, to turn it. */
export function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let count = 0, request = 0, seen = false, gone = false;
    let form = still ? 1 : 0, turn = 0, tilt = 0, aimX = 0, aimY = 0, dragging: number | null = null, spun = 0;

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const at = Object.fromEntries(["form", "turn", "tilt", "time", "unit", "size", "view"].map((name) => [name, gl.getUniformLocation(program, name)]));

    const load = async () => {
      const data = new Uint16Array(await (await fetch(file)).arrayBuffer());
      if (gone) return;
      const set = (name: string, values: Uint16Array | Float32Array, size: number, type: number, whole: boolean) => {
        const place = gl.getAttribLocation(program, name);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, values as BufferSource, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(place);
        gl.vertexAttribPointer(place, size, type, whole, 0, 0);
      };
      count = data.length / 4;
      set("a", data, 4, gl.UNSIGNED_SHORT, true);
      set("seed", Float32Array.from({ length: count }, (_, i) => (i * 0.618034) % 97), 1, gl.FLOAT, false);
      wake();
    };

    const draw = (time: number) => {
      request = 0;
      if (!seen || !count) return;
      const box = canvas.getBoundingClientRect();
      const goal = Math.max(0, Math.min(1, (innerHeight - box.top - box.height * 0.12) / (Math.min(box.height, innerHeight) * 0.78)));
      form = still ? 1 : form + (goal - form) * 0.16;
      if (dragging === null) spun *= 0.96;
      turn += ((1 - goal) * -0.9 + aimX * 0.34 + spun - turn) * 0.09;
      tilt += (aimY * 0.13 - tilt) * 0.09;
      gl.uniform1f(at.form, form);
      gl.uniform1f(at.turn, turn);
      gl.uniform1f(at.tilt, tilt);
      gl.uniform1f(at.time, still ? 0 : time / 1000);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
      canvas.dataset.form = form.toFixed(2);
      if (!still) wake();
    };
    const wake = () => { request ||= requestAnimationFrame(draw); };

    const size = new ResizeObserver(() => {
      const density = Math.min(2.5, devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * density;
      canvas.height = canvas.clientHeight * density;
      gl.viewport(0, 0, canvas.width, canvas.height);
      const unit = Math.min(canvas.height * 1.02, (canvas.width * 0.98) / RATIO);
      gl.uniform2f(at.view, canvas.width, canvas.height);
      gl.uniform1f(at.unit, unit);
      gl.uniform1f(at.size, Math.max(1.5, unit / 340));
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

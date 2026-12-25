"use client";

import { useEffect, useRef } from "react";
import tones from "@/images/abdullah-tones.webp";
import { program } from "@/lib/painter";

const VERTEX = `attribute vec4 dot; uniform float form, aspect; uniform mediump float radius; uniform vec3 finger; varying float v;
float rnd(float n){ return fract(sin(n*12.9898)*43758.5453); }
void main(){
  float late=dot.w*.45, t=clamp((form-late)/.55,0.,1.), away=1.-t; away=away*away*away;
  float a=rnd(dot.w+1.)*6.283+away*2.4, far=(.25+rnd(dot.w+2.)*.95)*away;
  vec2 p=dot.xy+vec2(cos(a),sin(a)*.8)*far; p.y+=away*.25;
  vec2 d=(p-finger.xy)*vec2(1.,aspect); float l=length(d), push=finger.z*pow(max(0.,1.-l/.17),2.)*.085;
  p+=d/max(l,.001)*push;
  gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.); gl_PointSize=radius*2.+1.; v=dot.z*(1.-away*.55); }`;
const FRAGMENT = `precision mediump float; uniform mediump float radius; varying float v;
void main(){ float a=clamp(radius+.5-length(gl_PointCoord-.5)*(radius*2.+1.),0.,1.)*v; gl_FragColor=vec4(vec3(.94,.96,1.)*a,a); }`;

/** Turns the photo's light and shade into dots: more dots where it is lighter. Gives x, y, light and a random number for each. */
function stipple(image: HTMLImageElement, width: number) {
  const height = Math.round((width * image.naturalHeight) / image.naturalWidth), paper = document.createElement("canvas");
  paper.width = width;
  paper.height = height;
  const c = paper.getContext("2d", { willReadFrequently: true })!;
  c.imageSmoothingQuality = "high";
  c.drawImage(image, 0, 0, width, height);
  const pixels = c.getImageData(0, 0, width, height).data, tone = new Float32Array(width * height), dots: number[] = [];
  for (let i = 0; i < tone.length; i++) tone[i] = (pixels[i * 4] / 255) ** 2 * 0.92;
  const light = tone.slice();
  for (let y = 0; y < height; y++) {
    const way = y % 2 ? -1 : 1;
    for (let k = 0; k < width; k++) {
      const x = way > 0 ? k : width - 1 - k, i = y * width + x, on = tone[i] > 0.5 + (Math.random() - 0.5) * 0.6, left = tone[i] - (on ? 1 : 0);
      if (on) dots.push((x + 0.5 + (Math.random() - 0.5) * 0.7) / width, (y + 0.5 + (Math.random() - 0.5) * 0.7) / height, 0.62 + 0.38 * Math.min(1, light[i] * 1.3), Math.random());
      const ahead = x + way >= 0 && x + way < width, behind = x - way >= 0 && x - way < width;
      if (ahead) tone[i + way] += left * 0.4375;
      if (y + 1 < height) {
        tone[i + width] += left * 0.3125;
        if (behind) tone[i + width - way] += left * 0.1875;
        if (ahead) tone[i + width + way] += left * 0.0625;
      }
    }
  }
  return { dots: new Float32Array(dots), size: width };
}

/** Abdullah in fine dots. They gather as the page reaches him, then hold still so his face stays sharp. */
export function Me() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, still = matchMedia("(prefers-reduced-motion: reduce)");
    const gl = canvas.getContext("webgl", { antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
    const c = gl ? null : canvas.getContext("2d")!;
    const image = new Image();
    let field: ReturnType<typeof stipple> | null = null, made: WebGLProgram, request = 0, form = 0, close = false, gone = false, power = 0, finger: { x: number; y: number } | null = null, spot = { x: 0, y: 0 }, last = 0;
    const set = (name: string, ...v: number[]) => { const at = gl!.getUniformLocation(made, name); if (v.length > 1) gl!.uniform3f(at, v[0], v[1], v[2]); else gl!.uniform1f(at, v[0]); };

    const setup = () => {
      if (!gl || !field) return;
      made = program(gl, VERTEX, FRAGMENT);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, field.dots, gl.STATIC_DRAW);
      const at = gl.getAttribLocation(made, "dot");
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 4, gl.FLOAT, false, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    };

    /** 0 while he is below the screen, 1 once his face is in view */
    const reached = () => { const box = canvas.getBoundingClientRect(); return still.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * 1.02 - box.top) / Math.min(box.height * 0.62, innerHeight * 0.6))); };

    const draw = (time: number) => {
      request = 0;
      if (!field || !close) return;
      const step = last ? Math.min(3, (time - last) / 16.7) : 1, goal = reached();
      last = time;
      form = still.matches ? 1 : form + (goal - form) * (1 - 0.86 ** step);
      if (Math.abs(goal - form) < 0.002) form = goal;
      power += ((finger ? 1 : 0) - power) * (1 - 0.85 ** step);
      if (power < 0.01 && !finger) power = 0;
      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        set("form", form);
        set("aspect", canvas.height / canvas.width);
        set("radius", (canvas.width / field.size) * 0.52);
        set("finger", spot.x, spot.y, power);
        gl.drawArrays(gl.POINTS, 0, field.dots.length / 4);
      } else if (c) { // no WebGL: the finished portrait, without the movement
        const r = (canvas.width / field.size) * 0.5, { dots } = field;
        c.clearRect(0, 0, canvas.width, canvas.height);
        c.fillStyle = "#f0f5ff";
        for (let i = 0; i < dots.length; i += 4) { c.globalAlpha = dots[i + 2]; c.fillRect(dots[i] * canvas.width - r, dots[i + 1] * canvas.height - r, r * 2, r * 2); }
        form = goal; power = 0;
        return;
      }
      if (form !== goal || power) request = requestAnimationFrame(draw); else last = 0;
    };
    const wake = () => { request ||= requestAnimationFrame(draw); };

    const fit = () => {
      const width = Math.round(canvas.clientWidth * Math.max(2, Math.min(3, devicePixelRatio || 1)));
      if (!image.naturalWidth || !width) return;
      if (width !== canvas.width || !field) {
        canvas.width = width;
        canvas.height = Math.round((width * tones.height) / tones.width);
        field = stipple(image, Math.min(tones.width, Math.round(width / 1.36)));
        setup();
      }
      wake();
    };
    image.onload = () => { if (!gone) fit(); };

    const area = new ResizeObserver(fit);
    area.observe(canvas);
    const sight = new IntersectionObserver(([entry]) => {
      close = entry.isIntersecting;
      if (close && !image.src) image.src = tones.src;
      if (close) wake();
    }, { rootMargin: "90% 0px" });
    sight.observe(canvas);

    const point = (event: PointerEvent) => {
      if (still.matches || !gl) return;
      const box = canvas.getBoundingClientRect();
      finger = spot = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
      wake();
    };
    const leave = () => { finger = null; wake(); };
    const scrolled = () => { if (close && gl) wake(); };
    const lost = (event: Event) => event.preventDefault(), back = () => { setup(); wake(); };
    canvas.addEventListener("pointerdown", point);
    canvas.addEventListener("pointermove", point, { passive: true });
    for (const name of ["pointerup", "pointerleave", "pointercancel"]) canvas.addEventListener(name, leave);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", back);
    addEventListener("scroll", scrolled, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(request);
      area.disconnect();
      sight.disconnect();
      removeEventListener("scroll", scrolled);
      canvas.removeEventListener("pointerdown", point);
      canvas.removeEventListener("pointermove", point);
      for (const name of ["pointerup", "pointerleave", "pointercancel"]) canvas.removeEventListener(name, leave);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", back);
    };
  }, []);

  return (
    <canvas ref={ref} role="img" aria-label="Abdullah Sayed in a navy suit, arms crossed, drawn in fine white dots"
      className="mx-auto mt-6 block w-full max-w-[560px] touch-pan-y lg:mt-0" style={{ aspectRatio: `${tones.width} / ${tones.height}` }} />
  );
}

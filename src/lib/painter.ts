/** What to draw: each dot is x, y, radius, light (0 to 1) and blue (0 to 1), one after the other. */
export type Painter = { resize: (width: number, height: number, density: number) => void; paint: (dots: Float32Array, count: number) => void };
export const PARTS = 5;

const VERTEX = `attribute vec3 dot; attribute vec2 tone; uniform vec2 area; uniform float density; varying vec2 v; varying float r;
void main(){ gl_Position=vec4(dot.x/area.x*2.-1.,1.-dot.y/area.y*2.,0.,1.); r=dot.z*density; gl_PointSize=r*2.+2.; v=tone; }`;
const FRAGMENT = `precision mediump float; varying vec2 v; varying float r;
void main(){ float d=length(gl_PointCoord-.5)*(r*2.+2.); float a=clamp(r+.5-d,0.,1.)*v.x; gl_FragColor=vec4(mix(vec3(1.),vec3(.357,.553,1.),v.y)*a,a); }`;

export function program(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const made = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  gl.useProgram(made);
  return made;
}

/** The graphics chip draws the dots, so the phone is free to scroll. */
function withGraphics(canvas: HTMLCanvasElement, gl: WebGLRenderingContext): Painter {
  let area: WebGLUniformLocation | null, dense: WebGLUniformLocation | null, shape: [number, number, number] = [1, 1, 1];
  const setup = () => {
    const made = program(gl, VERTEX, FRAGMENT);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    ([["dot", 3, 0], ["tone", 2, 12]] as const).forEach(([name, parts, offset]) => {
      const at = gl.getAttribLocation(made, name);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, parts, gl.FLOAT, false, PARTS * 4, offset);
    });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    area = gl.getUniformLocation(made, "area");
    dense = gl.getUniformLocation(made, "density");
  };
  const fit = () => { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(area, shape[0], shape[1]); gl.uniform1f(dense, shape[2]); };
  setup();
  canvas.addEventListener("webglcontextlost", (event) => event.preventDefault());
  canvas.addEventListener("webglcontextrestored", () => { setup(); fit(); });
  return {
    resize(...next) { shape = next; fit(); },
    paint(dots, count) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!count) return;
      gl.bufferData(gl.ARRAY_BUFFER, dots.subarray(0, count * PARTS), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, count);
    },
  };
}

const LEVELS = 10, TINTS = 6;
/** White to blue in a few steps */
const tints = Array.from({ length: TINTS + 1 }, (_, i) => { const t = i / TINTS; return `rgb(${Math.round(255 - 164 * t)} ${Math.round(255 - 114 * t)} 255)`; });

/** For devices without WebGL */
function withoutGraphics(canvas: HTMLCanvasElement): Painter {
  const c = canvas.getContext("2d")!;
  return {
    resize(_width, _height, density) { c.setTransform(density, 0, 0, density, 0, 0); },
    paint(dots, count) {
      c.clearRect(0, 0, canvas.width, canvas.height);
      const groups = new Map<number, Path2D>();
      for (let k = 0; k < count * PARTS; k += PARTS) {
        const key = Math.ceil(dots[k + 3] * LEVELS) * 8 + Math.round(dots[k + 4] * TINTS);
        let group = groups.get(key);
        if (!group) groups.set(key, (group = new Path2D()));
        group.moveTo(dots[k] + dots[k + 2], dots[k + 1]);
        group.arc(dots[k], dots[k + 1], dots[k + 2], 0, 6.284);
      }
      for (const [key, group] of groups) {
        c.globalAlpha = Math.min(1, (key >> 3) / LEVELS);
        c.fillStyle = tints[key & 7];
        c.fill(group);
      }
      c.globalAlpha = 1;
    },
  };
}

export function makePainter(canvas: HTMLCanvasElement): Painter {
  const gl = canvas.getContext("webgl", { antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
  return gl ? withGraphics(canvas, gl) : withoutGraphics(canvas);
}

export type Scene = {
  resize: (width: number, height: number) => void;
  /** time in ms, step in 60fps frames */
  draw: (time: number, step: number) => void;
};

/**
 * Runs a canvas scene only while it is on screen, at the right pixel density.
 * With reduced motion it draws single frames instead of animating.
 */
export function runScene(canvas: HTMLCanvasElement, scene: Scene): () => void {
  const context = canvas.getContext("2d")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let request = 0;
  let last = 0;

  const loop = (time: number) => {
    request = 0;
    if (!visible) return;
    scene.draw(time, last ? Math.min(3, (time - last) / 16.7) : 1);
    last = time;
    request = requestAnimationFrame(loop);
  };
  const start = () => {
    if (visible && !request && !still.matches) {
      last = 0;
      request = requestAnimationFrame(loop);
    }
  };
  const once = () => scene.draw(performance.now(), 0);

  const size = new ResizeObserver(() => {
    const density = Math.min(2, devicePixelRatio || 1);
    canvas.width = canvas.clientWidth * density;
    canvas.height = canvas.clientHeight * density;
    context.setTransform(density, 0, 0, density, 0, 0);
    scene.resize(canvas.clientWidth, canvas.clientHeight);
    once();
  });
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (still.matches && visible) once();
    start();
  });
  const redraw = () => still.matches && visible && once();

  size.observe(canvas);
  sight.observe(canvas);
  still.addEventListener("change", start);
  addEventListener("scroll", redraw, { passive: true });
  return () => {
    visible = false;
    cancelAnimationFrame(request);
    size.disconnect();
    sight.disconnect();
    still.removeEventListener("change", start);
    removeEventListener("scroll", redraw);
  };
}

import React, { memo, useEffect, useRef } from 'react';

// The meeting point follows the space between the offer link and platform badges.
function makePainter(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  center: number,
  gap: number,
) {
  const narrow = width < 700;
  const samples = narrow ? 48 : 100;
  const count = narrow ? 36 : 56;
  const span = Math.min(height, narrow ? 290 : 760);
  const edge = (v: number) => Math.pow(Math.abs(v), 1.85);
  const columns = Array.from({ length: samples + 1 }, (_, index) => {
    const v = (2 * index) / samples - 1;
    return { x: (width * index) / samples, v, falloff: edge(v) };
  });
  const streams = ['#2466dc', '#f2660c'].map((color, i) => {
    const stroke = ctx.createLinearGradient(0, 0, width, 0);
    stroke.addColorStop(0, color + (i ? '17' : 'bb'));
    stroke.addColorStop(0.5, color + (narrow ? '77' : '56'));
    stroke.addColorStop(1, color + (i ? 'c2' : '22'));
    return { color, stroke, i };
  });

  return (time: number) => {
    ctx.clearRect(0, 0, width, height);
    for (const { color, stroke, i } of streams) {
      ctx.strokeStyle = stroke;
      for (let k = 0; k <= count; k++) {
        const n = k / count - 0.5;
        const phase = time * 0.36 + i * 2 + n * 0.8;
        const ordinate = (v: number, falloff: number) => {
          const z = phase + 4 * v;
          return (
            center +
            gap * (0.14 * Math.sin(z) + n * 0.45) +
            falloff * span * ((narrow ? -0.02 : -0.205) + 0.26 * Math.sin(z + n * 2) + n * 0.61)
          );
        };
        ctx.lineWidth = k % 6 === 0 ? 1.45 : 0.66;
        ctx.beginPath();
        for (const { x, v, falloff } of columns) ctx.lineTo(x, ordinate(v, falloff));
        ctx.stroke();
        if (k % 5 !== 0) continue;
        const u = (k * 0.183 + time * (0.062 + k * 0.0006) + 0.31 * i) % 1;
        const v = u * 2 - 1;
        const y = ordinate(v, edge(v));
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(width * u, y, k % 10 ? 2.3 : 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
}

export const SilkStreams = memo(function SilkStreams() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const section = el?.parentElement;
    const band = section?.querySelector<HTMLElement>('[data-silk-band]');
    const ctx = el?.getContext('2d');
    if (!el || !band || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let paint: ReturnType<typeof makePainter> | undefined;
    let visible = false;
    let frame = 0;
    let time = 0;
    let last = 0;

    const tick = (now: number) => {
      if (last) time += Math.min(50, now - last) / 1000;
      last = now;
      paint?.(time);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
    };
    const layout = () => {
      const { width, height, top } = el.getBoundingClientRect();
      if (!width || !height) return;
      const slot = band.getBoundingClientRect();
      const center = slot.top - top + slot.height * 0.55;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5, 4096 / width);
      el.width = Math.round(width * scale);
      el.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      // Preserve contrast behind the title, buttons and calculation link.
      el.style.maskImage = `radial-gradient(ellipse ${width < 700 ? '100%' : '52%'} ${center * 0.64}px at 50% ${center * 0.36}px, transparent 38%, rgba(0,0,0,.08) 73%, black 100%)`;
      paint = makePainter(ctx, width, height, center, slot.height + 24);
      paint(time);
    };
    const size = new ResizeObserver(layout);
    size.observe(el);
    size.observe(band);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    view.observe(el);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      size.disconnect();
      view.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      data-silk="streams"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        background:
          'radial-gradient(ellipse at 0% 60%, #2466dc1f, transparent 44%), radial-gradient(ellipse at 100% 60%, #f2660c21, transparent 44%), linear-gradient(#f1f7ff, white, #fff7ef)',
      }}
    />
  );
});

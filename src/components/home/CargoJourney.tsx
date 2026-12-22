import React, { memo, useEffect, useRef } from 'react';
import { journeyProgress } from '../../utils/journeyProgress';
import { paintJourney } from './paintJourney';

// Follow the native page scroll. Do not pin the hero or intercept input.
export const CargoJourney = memo(function CargoJourney() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const section = el?.parentElement;
    const road = section?.querySelector<HTMLElement>('[data-journey-road]');
    const ctx = el?.getContext('2d');
    if (!el || !section || !road || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0,
      height = 0,
      band = 0,
      frame = 0,
      last = -1;
    let visible = true;

    function draw() {
      frame = 0;
      if (!visible || !width || !height) return;
      // Reach Moscow while both the skyline and the road are still visible.
      const bottom = el.getBoundingClientRect().bottom + window.scrollY;
      const progress = reduced.matches ? 0 : journeyProgress(window.scrollY, bottom, window.innerHeight);
      if (last === progress) return;
      last = progress;
      paintJourney(ctx, width, height, band, progress);
    }

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }

    function layout() {
      const box = section.getBoundingClientRect();
      const lane = road.getBoundingClientRect();
      width = Math.round(box.width);
      height = Math.round(lane.bottom - box.top);
      band = lane.height;
      if (!width || height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2, 4096 / width);
      el.style.height = `${height}px`;
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      last = -1;
      cancelAnimationFrame(frame);
      draw();
    }

    const size = new ResizeObserver(layout);
    size.observe(section);
    size.observe(road);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    view.observe(el);
    layout();
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    reduced.addEventListener('change', schedule);
    return () => {
      size.disconnect();
      view.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule);
      reduced.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 w-full" />
  );
});

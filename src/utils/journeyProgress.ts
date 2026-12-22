// Wait for the road to enter the viewport on short displays. Leave enough
// space above the road for the destination skyline and the sticky header.
export function journeyProgress(scroll: number, bottom: number, viewport: number): number {
  const start = Math.max(0, bottom - viewport + 20);
  const finish = bottom - Math.min(280, viewport * 0.45);
  const travel = Math.max(1, finish - start);
  return Math.min(1, Math.max(0, (scroll - start) / travel));
}

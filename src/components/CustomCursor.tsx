import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setRingPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${ringPos.x - 16}px, ${ringPos.y - 16}px, 0)`,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[999] hidden h-8 w-8 rounded-full border border-[#111111]/35 mix-blend-difference invert lg:block"
      />
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${pos.x - 3.5}px, ${pos.y - 3.5}px, 0)`,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[999] hidden h-[7px] w-[7px] rounded-full bg-[#ff6b35] lg:block"
      />
    </>
  );
}

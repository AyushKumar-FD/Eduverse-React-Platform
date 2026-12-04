import { useRef, useState } from 'react';
import { cn } from '../../lib/cn';

/**
 * 21st.dev-style "spotlight" hover: a soft indigo glow follows the pointer.
 * Kept subtle so the DESIGN.md card look (white, hairline, 16–24px radius) stays intact.
 */
export default function SpotlightCard({ className, radius = 'rounded-3xl', children }) {
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, on: false });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    setSpot({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => setSpot((s) => ({ ...s, on: false }))} className={cn('relative', radius, className)}>
      {children}
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 transition-opacity duration-300', radius)}
        style={{ opacity: spot.on ? 1 : 0, background: `radial-gradient(300px circle at ${spot.x}px ${spot.y}px, rgba(79,70,229,0.10), transparent 60%)` }}
      />
    </div>
  );
}

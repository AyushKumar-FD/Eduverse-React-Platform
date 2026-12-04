import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { cn } from '../../lib/cn';

/** 21st.dev-style tilt card: subtle 3D tilt toward the pointer, lifts on hover, flat on touch / reduced motion. */
export default function TiltCard({ className, max = 5, children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);

  if (reduce) return <div className={className}>{children}</div>;

  const move = (e) => {
    if (e.pointerType === 'touch') return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };

  return (
    <div style={{ perspective: 1000 }} className={cn(className)}>
      <motion.div
        ref={ref} onPointerMove={move} onPointerLeave={leave}
        whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

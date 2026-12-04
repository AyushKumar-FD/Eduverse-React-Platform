import { motion, useScroll, useSpring } from 'motion/react';

/** Thin reading-progress bar pinned above the header. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-secondary via-primary-container to-tertiary-container" />;
}

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToId } from '../../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  ['top', 'Welcome'], ['dashboard', 'Your progress'], ['catalog', 'Courses'], ['tools', 'Study suite'],
  ['player', 'Live lesson'], ['certificates', 'Credentials'], ['pricing', 'Plans'], ['reviews', 'Stories'],
];

/** Chapter rail (scrolltide-style pacing cue): shows where you are in the story and jumps between chapters. */
export default function ScrollRail() {
  const [active, setActive] = useState('top');
  useEffect(() => {
    const ctx = gsap.context(() => {
      CHAPTERS.forEach(([id], i) => {
        const el = id === 'top' ? document.getElementById('hero-search-input')?.closest('section') : document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(CHAPTERS[i][0]) });
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <nav aria-label="Page chapters" className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
      {CHAPTERS.map(([id, label]) => (
        <button key={id} onClick={() => scrollToId(id)} aria-label={label} aria-current={active === id} className="group relative flex items-center justify-end w-6 h-6">
          <span className="pointer-events-none absolute right-8 px-2 py-1 rounded-md bg-inverse-surface text-inverse-on-surface font-label-sm text-[11px] whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all">{label}</span>
          <span className="relative w-3 h-3 rounded-full bg-outline-variant group-hover:bg-secondary transition-colors">
            {active === id && <motion.span layoutId="rail-dot" transition={{ type: 'spring', stiffness: 500, damping: 34 }} className="absolute -inset-1 rounded-full bg-secondary ring-4 ring-secondary/25" />}
          </span>
        </button>
      ))}
    </nav>
  );
}

/**
 * Animate UI icon core (API-compatible with `@animate-ui/react/icons`).
 *
 * Same public surface as https://animate-ui.com/docs/icons :
 *   <Bell animateOnHover />
 *   <AnimateIcon animateOnHover asChild><button><Bell /> Label</button></AnimateIcon>
 * Props: size, animation, animate, animateOnHover, animateOnTap, animateOnView,
 *        animateOnViewMargin, animateOnViewOnce, speed, delay, loop, loopDelay,
 *        persistOnAnimateEnd, initialOnAnimateEnd, completeOnStop, initial.
 *
 * Built on `motion`, so it runs with the dependencies already in package.json.
 * To swap in the official icons run `npx shadcn@latest add @animate-ui/icons-lucide-<name>`;
 * the files land at this same path and replace these.
 */
import React, { cloneElement, createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const Ctx = createContext(null);

/** Named whole-icon motion presets. `animation` can be one of these, 'path' or 'path-loop'. */
export const PRESETS = {
  default: { scale: [1, 1.12, 1] },
  pop: { scale: [1, 1.22, 0.95, 1] },
  ring: { rotate: [0, -14, 12, -9, 6, 0] },
  tilt: { rotate: [0, -10, 10, 0] },
  spin: { rotate: [0, 360] },
  'spin-ccw': { rotate: [0, -360] },
  bounce: { y: [0, -3.5, 0, -1.5, 0] },
  'nudge-right': { x: [0, 3.5, 0] },
  'nudge-down': { y: [0, 3, 0] },
  'nudge-up': { y: [0, -3, 0] },
  fly: { x: [0, 3, 0], y: [0, -3, 0] },
  flicker: { scale: [1, 1.14, 0.95, 1.08, 1], rotate: [0, -5, 5, 0] },
  pulse: { scale: [1, 1.18, 1], opacity: [1, 0.7, 1] },
  zap: { scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] },
};
const DUR = { spin: 0.9, 'spin-ccw': 0.9, ring: 0.8, flicker: 0.8 };

/** Shared trigger logic for both <AnimateIcon> and a standalone icon. */
function useTriggers(p) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(!!p.animate);
  const hovered = useRef(false);
  const timer = useRef(0);
  const ref = useRef(null);

  useEffect(() => { setOn(!!p.animate); }, [p.animate]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const start = useCallback(() => {
    clearTimeout(timer.current);
    const go = () => setOn(true);
    p.delay ? (timer.current = setTimeout(go, p.delay * 1000)) : go();
  }, [p.delay]);
  const stop = useCallback(() => { clearTimeout(timer.current); if (!p.persistOnAnimateEnd) setOn(false); }, [p.persistOnAnimateEnd]);

  // animateOnView
  useEffect(() => {
    if (!p.animateOnView || !ref.current || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { start(); if (p.animateOnViewOnce !== false) io.disconnect(); } else if (p.animateOnViewOnce === false) stop();
    }, { rootMargin: p.animateOnViewMargin || '0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [p.animateOnView, p.animateOnViewMargin, p.animateOnViewOnce, start, stop]);

  const handlers = {
    onMouseEnter: (e) => { p.onMouseEnter?.(e); if (p.animateOnHover) { hovered.current = true; start(); } },
    onMouseLeave: (e) => { p.onMouseLeave?.(e); if (p.animateOnHover) { hovered.current = false; stop(); } },
    onPointerDown: (e) => { p.onPointerDown?.(e); if (p.animateOnTap) start(); },
    onPointerUp: (e) => { p.onPointerUp?.(e); if (p.animateOnTap && !hovered.current) stop(); },
    onFocus: (e) => { p.onFocus?.(e); if (p.animateOnHover) start(); },
    onBlur: (e) => { p.onBlur?.(e); if (p.animateOnHover) stop(); },
  };
  return { active: on && !reduce, handlers, ref };
}

const TRIGGER_KEYS = ['animate', 'animateOnHover', 'animateOnTap', 'animateOnView', 'animateOnViewMargin', 'animateOnViewOnce',
  'speed', 'delay', 'loop', 'loopDelay', 'persistOnAnimateEnd', 'initialOnAnimateEnd', 'completeOnStop', 'initial', 'animation'];
const pick = (o) => Object.fromEntries(TRIGGER_KEYS.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]));

/** Parent-level controller: icons inside inherit its props and may override them. */
export function AnimateIcon({ children, asChild, ...rest }) {
  const { active, handlers, ref } = useTriggers(rest);
  const value = { active, props: pick(rest) };
  const child = asChild && React.isValidElement(children)
    ? cloneElement(children, { ...handlers, ref: (n) => { ref.current = n; const r = children.ref; if (typeof r === 'function') r(n); else if (r) r.current = n; } })
    : <span ref={ref} {...handlers} className="inline-flex">{children}</span>;
  return <Ctx.Provider value={value}>{child}</Ctx.Provider>;
}

/** Factory used by every icon file. `shapes` = [['path', {d}], ['circle', {cx,cy,r}], ...] */
export function createIcon(displayName, shapes, defaultAnimation = 'default') {
  function Icon({ size = 28, animation, className, strokeWidth = 2, children: _c, ...props }) {
    const parent = useContext(Ctx);
    const merged = { ...(parent?.props || {}), ...pick(props) };
    const own = useTriggers(parent ? { animate: false } : merged);
    // standalone: own triggers. Inside <AnimateIcon>: parent's state, unless this icon sets its own trigger.
    const hasOwn = ['animate', 'animateOnHover', 'animateOnTap', 'animateOnView'].some((k) => props[k]);
    const own2 = useTriggers(hasOwn ? merged : { animate: false });
    const active = parent && !hasOwn ? parent.active : (hasOwn ? own2.active : own.active);
    const handlers = !parent ? own.handlers : hasOwn ? own2.handlers : {};
    const ref = !parent ? own.ref : own2.ref;

    const anim = animation || merged.animation || defaultAnimation;
    const speed = merged.speed || 1;
    const loop = merged.loop;
    const repeat = loop ? { repeat: Infinity, repeatDelay: merged.loopDelay || 0 } : {};
    const isPath = anim === 'path' || anim === 'path-loop';
    const preset = PRESETS[isPath ? 'default' : anim] || PRESETS[defaultAnimation] || PRESETS.default;
    const dur = (DUR[anim] || 0.55) / speed;
    const pathRepeat = anim === 'path-loop' ? { repeat: Infinity, repeatDelay: merged.loopDelay || 0.3 } : repeat;
    const state = active ? 'active' : 'idle';
    const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', className, 'aria-hidden': true, focusable: 'false' };

    return (
      <svg ref={ref} {...common} {...handlers}>
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={false}
          animate={isPath ? undefined : state}
          variants={{ idle: { scale: 1, rotate: 0, x: 0, y: 0, opacity: 1, transition: { duration: 0.2 } }, active: { ...preset, transition: { duration: dur, ease: 'easeInOut', ...repeat } } }}
        >
          {shapes.map(([tag, attrs], i) => {
            const M = motion[tag];
            return (
              <M key={i} {...attrs} initial={false} animate={isPath ? state : undefined}
                variants={{ idle: { pathLength: 1, opacity: 1 }, active: { pathLength: [0, 1], opacity: [0, 1], transition: { duration: 0.7 / speed, delay: i * 0.06, ease: 'easeInOut', ...pathRepeat } } }} />
            );
          })}
        </motion.g>
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

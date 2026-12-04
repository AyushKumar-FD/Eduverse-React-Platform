import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reducedMotion } from '../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

/*
 * All hooks follow the same contract:
 *  - every tween/trigger is created inside gsap.context() and reverted on cleanup
 *  - they re-run when `theme` changes (the light/dark markup swaps the DOM nodes) but one-shot
 *    entrances remember they already played, so toggling the theme never replays them
 *  - nothing runs under prefers-reduced-motion
 *  - only transform / opacity / width are animated, so there is no layout shift
 */

/** Scroll-triggered entrance for a section's content. */
export function useReveal(ref, theme) {
  const seen = useRef(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || seen.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(el.firstElementChild, {
        opacity: 0, y: 36, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true, onEnter: () => { seen.current = true; } },
      });
    }, el);
    return () => ctx.revert();
  }, [ref, theme]);
}

/** Staggered entrance for bento/grid children. */
export function useStagger(ref, selector, theme) {
  const seen = useRef(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || seen.current) return undefined;
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll(selector);
      if (!items.length) return;
      gsap.from(items, {
        opacity: 0, y: 48, scale: 0.97, duration: 0.8, ease: 'power3.out', stagger: 0.09, clearProps: 'transform,opacity',
        scrollTrigger: { trigger: items[0], start: 'top 88%', once: true, onEnter: () => { seen.current = true; } },
      });
    }, el);
    return () => ctx.revert();
  }, [ref, selector, theme]);
}

/** Progress bars (`data-fill="42"`) grow from 0 when scrolled into view. */
export function useFillBars(ref, theme) {
  const seen = useRef(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || seen.current) return undefined;
    const ctx = gsap.context(() => {
      el.querySelectorAll('[data-fill]').forEach((bar) => {
        gsap.fromTo(bar, { width: '0%' }, {
          width: `${bar.dataset.fill}%`, duration: 1.3, ease: 'power2.out',
          scrollTrigger: { trigger: bar, start: 'top 95%', once: true, onEnter: () => { seen.current = true; } },
        });
      });
    }, el);
    return () => ctx.revert();
  }, [ref, theme]);
}

/** Scrubbed "push-in": the element scales up as its section scrolls into the viewport. */
export function useScrubScale(targetRef, triggerRef, theme) {
  useLayoutEffect(() => {
    const target = targetRef.current;
    const trigger = triggerRef.current;
    if (!target || !trigger || reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(target, { scale: 0.93, transformOrigin: '50% 100%' }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger, start: 'top 92%', end: 'top 35%', scrub: 0.6 },
      });
    }, trigger);
    return () => ctx.revert();
  }, [targetRef, triggerRef, theme]);
}

/** Hero choreography: copy staggers in, the live-class card slides in then floats, blurred orbs drift on scroll. */
export function useHeroIntro(ref, theme) {
  const seen = useRef(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const left = el.querySelector('[data-hero="left"]');
      const right = el.querySelector('[data-hero="right"]');
      if (!left || !right) return;
      if (!seen.current) {
        seen.current = true;
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from(left.children, { opacity: 0, y: 28, duration: 0.7, stagger: 0.09, clearProps: 'transform,opacity' }, 0.15)
          .from(right, { opacity: 0, x: 48, scale: 0.96, duration: 0.9, clearProps: 'transform,opacity' }, 0.3);
      }
      if (right.firstElementChild) {
        gsap.to(right.firstElementChild, { y: -8, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.2 });
      }
      el.querySelectorAll('.blur-3xl').forEach((orb, i) => {
        gsap.to(orb, { yPercent: i % 2 ? -18 : 14, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, [ref, theme]);
}

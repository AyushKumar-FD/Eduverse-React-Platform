// Single place that knows about the Lenis instance so every "scroll to" goes through the same smooth scroller.
let lenis = null;
export const setLenis = (l) => { lenis = l; };
export const getLenis = () => lenis;

export function scrollToId(id) {
  const el = id === 'top' ? null : document.getElementById(id);
  if (lenis) {
    if (id === 'top') lenis.scrollTo(0, { duration: 1.2 });
    else if (el) lenis.scrollTo(el, { offset: -88, duration: 1.3 });
    return;
  }
  if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
  else el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
export const scrollTopNow = () => { if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0); };
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

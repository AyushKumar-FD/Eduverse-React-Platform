import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { INFO_PAGES } from '../data/actions';
import { MY_BASE_XP, rankFor } from '../data/leaderboard';
import { DEFAULT_PROFILE } from '../data/profile';
import { scrollToId, scrollTopNow } from '../lib/scroll';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

// data-path values used by the Stitch navigation → what they do in this app
const CATEGORY = { 'tech-and-ai': 'ai', 'data-science': 'science', 'business-leadership': 'business', 'design-ui-ux': 'design', certifications: 'certs' };
const SEARCH = { 'python-programming': 'Python', 'system-design': 'System Design', 'ux-case-study': 'UX', 'product-management': 'Product Management' };
const SCROLL = { 'explore-catalog': 'catalog', 'live-classes': 'live-classes', community: 'community', 'peer-reviews': 'community', 'my-learning': 'dashboard', leaderboard: 'certificates' };

const routeFromHash = () => (window.location.hash.startsWith('#/profile') ? 'profile' : 'home');

export function AppProvider({ children }) {
  const [route, setRoute] = useState(routeFromHash);
  const [filter, setFilterState] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const [heroDraft, setHeroDraft] = useState('');
  const [enrolled, setEnrolled] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [dialog, setDialog] = useState(null);
  const [xpEarned, setXpEarned] = useState(0);
  const [resumeSignal, setResumeSignal] = useState(0);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const streak = 14;
  const toastId = useRef(0);
  const pending = useRef(null);

  /* ── routing (hash based so it works on any static host) ── */
  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const navigate = useCallback((to) => {
    window.location.hash = to === 'profile' ? '#/profile' : '#/';
  }, []);
  useEffect(() => {
    if (route === 'profile') { scrollTopNow(); return; }
    if (pending.current) {
      const run = pending.current; pending.current = null;
      requestAnimationFrame(() => requestAnimationFrame(run));
    } else scrollTopNow();
  }, [route]);

  /* ── toasts / xp ── */
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((t) => {
    const id = ++toastId.current;
    setToasts((list) => [...list.slice(-2), { tone: 'success', ...t, id }]);
    setTimeout(() => dismissToast(id), t.duration ?? 4800);
  }, [dismissToast]);
  const awardXp = useCallback((n, reason) => {
    setXpEarned((x) => x + n);
    toast({ title: `+${n} XP`, body: reason, tone: 'xp' });
  }, [toast]);

  /* ── search / navigation inside the home page ── */
  const setFilter = useCallback((f) => setFilterState(f), []);
  const onHome = useCallback((fn) => {
    if (routeFromHash() === 'home') fn();
    else { pending.current = fn; navigate('home'); }
  }, [navigate]);

  const runSearch = useCallback((text) => {
    const q = (text || '').trim();
    onHome(() => {
      setQuery(q);
      setFilterState('all');
      scrollToId('catalog');
    });
    if (q) toast({ title: `Searching the catalog for “${q}”`, tone: 'info', duration: 2600 });
  }, [onHome, toast]);

  const pickTag = useCallback((text) => {
    onHome(() => {
      setHeroDraft(text);
      scrollToId('top');
      setTimeout(() => document.getElementById('hero-search-input')?.focus({ preventScroll: true }), 450);
    });
  }, [onHome]);

  const goTo = useCallback((path) => {
    if (path === 'profile') { navigate('profile'); return; }
    if (CATEGORY[path]) { onHome(() => { setFilterState(CATEGORY[path]); setQuery(''); scrollToId('catalog'); }); return; }
    if (SEARCH[path]) { onHome(() => { setQuery(SEARCH[path]); setFilterState('all'); scrollToId('catalog'); }); return; }
    if (SCROLL[path]) { onHome(() => scrollToId(SCROLL[path])); return; }
    if (INFO_PAGES[path]) { setDialog({ type: 'info', path }); return; }
    onHome(() => scrollToId('catalog'));
  }, [navigate, onHome]);

  const enroll = useCallback((id) => {
    if (enrolled.includes(id)) {
      toast({ title: 'Already enrolled', body: 'Find it under My Learning.', tone: 'info' });
      scrollToId('dashboard');
      return;
    }
    setEnrolled((e) => [...e, id]);
    setXpEarned((x) => x + 100);
    toast({ title: 'Enrollment confirmed 🎉', body: 'You earned +100 XP for starting a new course.', tone: 'success', celebrate: true });
  }, [enrolled, toast]);

  const updateProfile = useCallback((patch) => setProfile((p) => ({ ...p, ...patch })), []);

  const value = useMemo(() => ({
    route, navigate, profile, updateProfile,
    filter, setFilter, query, setQuery, sort, setSort, heroDraft, setHeroDraft, pickTag,
    enrolled, enroll,
    toasts, toast, dismissToast, dialog, closeDialog: () => setDialog(null),
    xpEarned, awardXp, streak, myRank: rankFor(MY_BASE_XP + xpEarned),
    resumeSignal,
    resumeLecture: () => onHome(() => { scrollToId('player'); setResumeSignal((n) => n + 1); }),
    goTo, runSearch,
    openDiagnostic: () => setDialog({ type: 'diagnostic' }),
    openAskAI: () => setDialog({ type: 'askAI' }),
    openAction: (kind) => setDialog({ type: 'action', kind }),
    openPlan: (plan, billing) => setDialog({ type: 'plan', plan, billing }),
    openPreview: (id) => setDialog({ type: 'preview', id }),
  }), [route, navigate, profile, updateProfile, filter, setFilter, query, sort, heroDraft, pickTag, enrolled, enroll, toasts, toast, dismissToast, dialog, xpEarned, awardXp, resumeSignal, onHome, goTo, runSearch]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

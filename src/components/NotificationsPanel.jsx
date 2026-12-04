import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';

const ITEMS = [
  { icon: 'live_tv', tone: 'bg-error-container text-error', title: 'Live now: Building Production LLMs from Scratch', time: 'Just now', go: 'live-classes' },
  { icon: 'local_fire_department', tone: 'bg-tertiary-fixed text-tertiary-container', title: 'Keep your 14-day streak – one lesson left today', time: '2h ago', go: 'my-learning' },
  { icon: 'military_tech', tone: 'bg-secondary-fixed text-secondary', title: 'New badge unlocked: Code Ninja', time: 'Yesterday', go: 'leaderboard' },
];

export default function NotificationsPanel({ open, onClose }) {
  const { goTo } = useApp();
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            role="dialog" aria-label="Notifications"
            className="fixed z-50 top-[72px] right-4 lg:right-12 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl bg-surface-container-lowest p-2 shadow-[0_10px_25px_-5px_rgba(30,64,175,0.08),0_8px_10px_-6px_rgba(30,64,175,0.04)] border border-outline-variant/50"
          >
            <p className="px-3 py-2 font-label-md text-label-md text-on-surface">Notifications</p>
            {ITEMS.map((n) => (
              <button key={n.title} onClick={() => { goTo(n.go); onClose(); }} className="w-full flex items-start gap-3 p-3 rounded-xl text-left hover:bg-surface-container-low transition-colors">
                <span className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${n.tone}`}>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>{n.icon}</span>
                </span>
                <span className="flex flex-col">
                  <span className="font-body-sm text-body-sm text-on-surface">{n.title}</span>
                  <span className="font-body-sm text-[12px] text-outline">{n.time}</span>
                </span>
              </button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

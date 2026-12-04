import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import LottieIcon from './LottieIcon';
import MIcon from '../animate-ui/MIcon';

const TONES = {
  success: { icon: 'check_circle', bar: 'border-[#10B981]', ic: 'text-[#10B981]' },
  info: { icon: 'info', bar: 'border-secondary', ic: 'text-secondary' },
  error: { icon: 'error', bar: 'border-error', ic: 'text-error' },
  xp: { icon: 'bolt', bar: 'border-tertiary-container', ic: 'text-tertiary-container' },
};

export default function ToastHost() {
  const { toasts, dismissToast } = useApp();
  return (
    <div aria-live="polite" className="fixed bottom-5 right-4 sm:right-6 z-[80] flex flex-col gap-3 w-[calc(100vw-2rem)] sm:w-96 pointer-events-none">
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const tone = TONES[t.tone] || TONES.success;
          return (
            <motion.div
              key={t.id} layout
              initial={{ opacity: 0, x: 60, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 60, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`pointer-events-auto relative overflow-hidden flex items-start gap-3 p-4 rounded-2xl bg-surface-container-lowest border-l-4 ${tone.bar} shadow-[0_20px_30px_-10px_rgba(15,23,42,0.12),0_10px_15px_-8px_rgba(15,23,42,0.08)]`}
            >
              {t.celebrate && <LottieIcon name="confetti" size={150} className="pointer-events-none absolute -top-10 -left-8" />}
              {t.tone === 'success' && !t.celebrate
                ? <LottieIcon name="check" size={28} />
                : <span className={`material-symbols-outlined text-[24px] ${tone.ic}`} style={{ fontVariationSettings: "'FILL' 1" }}>{tone.icon}</span>}
              <div className="flex-1 min-w-0 relative">
                <p className="font-label-md text-label-md text-on-surface font-bold">{t.title}</p>
                {t.body && <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{t.body}</p>}
              </div>
              <button onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="relative text-outline hover:text-on-surface">
                <MIcon name="close" className="text-[18px]" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

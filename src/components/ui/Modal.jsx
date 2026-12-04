import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../../lib/cn';
import { getLenis } from '../../lib/scroll';
import MIcon from '../animate-ui/MIcon';

/** Accessible modal shell: Esc to close, scroll lock, focus moved into the panel. */
export default function Modal({ open, onClose, label, className, children }) {
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();
    panel.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; getLenis()?.start(); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4 bg-inverse-surface/40 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className={cn('w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl bg-surface-container-lowest p-6 shadow-[0_20px_30px_-10px_rgba(15,23,42,0.12),0_10px_15px_-8px_rgba(15,23,42,0.08)] outline-none', className)}
          >
            <button onClick={onClose} aria-label="Close" className="float-right -mt-1 -mr-1 p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors">
              <MIcon name="close" className="text-[20px]" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

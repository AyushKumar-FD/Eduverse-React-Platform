import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const ITEMS = [
  { q: 'Are EduVerse certificates formally recognized by employers?', a: 'Yes. EduVerse certificates feature verifiable cryptographic hashes and accredited partner badges. Over 800+ top tech and enterprise partners actively recruit and verify candidate qualifications directly from our credentials database.' },
  { q: 'How does the 24/7 AI Doubt Solver work?', a: 'Our specialized AI assistant is indexed specifically against course video timestamps, coding sandbox environments, and course documentation. You can pause any lecture, click “Ask AI”, and receive contextualized hints, debugging advice, or math breakdowns without spoilers.' },
  { q: 'Can I switch between monthly and annual plans at any time?', a: 'Absolutely. You can upgrade, downgrade, or pause your membership directly from your account settings with prorated balances instantly applied.' },
];

export default function Faq() {
  const [open, setOpen] = useState({});
  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full pt-6">
      <div className="text-center flex flex-col gap-1 pb-4">
        <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Got Questions?</span>
        <h3 className="font-headline-lg text-headline-lg text-on-surface font-bold">Frequently Asked Questions</h3>
      </div>
      {ITEMS.map((it, i) => {
        const isOpen = !!open[i];
        return (
          <div key={it.q} className="rounded-2xl bg-surface-container-lowest shadow-sm overflow-hidden">
            <button
              aria-expanded={isOpen} aria-controls={`faq-${i + 1}`} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
              className="w-full p-5 text-left flex items-center justify-between gap-4 font-headline-sm text-headline-sm font-semibold text-on-surface hover:text-secondary transition-colors"
            >
              <span>{it.q}</span>
              <span className={`material-symbols-outlined text-[20px] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>expand_more</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`faq-${i + 1}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="overflow-hidden">
                  <div className="px-5 pb-5 font-body-md text-body-md text-on-surface-variant">{it.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

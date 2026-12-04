import { motion } from 'motion/react';

const OPTS = [['monthly', 'Monthly Billing'], ['annual', 'Annual Billing']];

export default function BillingToggle({ billing, setBilling }) {
  return (
    <div className="mt-4 inline-flex items-center p-1.5 rounded-2xl bg-surface-container-low self-center" role="tablist" aria-label="Billing period">
      {OPTS.map(([id, label]) => {
        const active = billing === id;
        return (
          <button
            key={id} role="tab" aria-selected={active} id={`toggle-${id}`} onClick={() => setBilling(id)}
            className={`relative px-5 py-2 rounded-xl font-label-md text-label-md flex items-center gap-1.5 transition-colors ${active ? 'text-primary' : 'text-on-surface'}`}
          >
            {active && <motion.span layoutId="billing-pill" transition={{ type: 'spring', stiffness: 500, damping: 36 }} className="absolute inset-0 rounded-xl bg-surface-container-lowest shadow-sm" />}
            <span className="relative">{label}</span>
            {id === 'annual' && (
              <span className="relative px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[10px] font-bold">SAVE 30%</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

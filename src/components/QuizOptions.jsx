import { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import LottieIcon from './ui/LottieIcon';

const OPTIONS = [
  { id: 'A', label: 'A) useMemo', ok: false },
  { id: 'B', label: 'B) useEffect', ok: true },
  { id: 'C', label: 'C) useState', ok: false },
  { id: 'D', label: 'D) useRef', ok: false },
];

export default function QuizOptions({ btnClass = 'p-2 rounded-lg text-left font-body-sm text-[12px] transition-colors' }) {
  const { awardXp } = useApp();
  const [picked, setPicked] = useState(null);
  const [rewarded, setRewarded] = useState(false);
  const choice = OPTIONS.find((o) => o.id === picked);

  const pick = (o) => {
    setPicked(o.id);
    if (o.ok && !rewarded) { setRewarded(true); awardXp(50, 'Quick test: React 18'); }
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-1.5 mt-1">
        {OPTIONS.map((o) => {
          const state = picked === o.id ? (o.ok ? '!bg-secondary !text-on-secondary' : '!bg-error !text-white') : '';
          return (
            <motion.button
              key={o.id} whileTap={{ scale: 0.96 }} onClick={() => pick(o)}
              className={`quiz-opt ${btnClass} ${state}`}
            >
              {o.label}
            </motion.button>
          );
        })}
      </div>
      {choice && (
        <motion.span
          key={picked} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
          className={`font-label-sm text-label-sm ${choice.ok ? 'text-secondary' : 'text-error'} flex items-center gap-1 pt-1 font-bold`}
        >
          {choice.ok && <LottieIcon name="check" size={22} />}
          {choice.ok ? '🎉 Correct! useEffect handles synchronization and side effects in React.' : '❌ Incorrect. Hint: Think about lifecycle side-effects.'}
        </motion.span>
      )}
    </>
  );
}

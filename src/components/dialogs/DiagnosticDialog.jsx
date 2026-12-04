import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';
import LottieIcon from '../ui/LottieIcon';

const QUESTIONS = [
  { area: 'Systems', q: 'Which structure gives O(1) average lookup by key?', opts: ['Linked list', 'Hash map', 'Binary heap', 'Stack'], a: 1 },
  { area: 'Frontend', q: 'Which React hook runs side effects after render?', opts: ['useMemo', 'useRef', 'useEffect', 'useId'], a: 2 },
  { area: 'AI', q: 'In attention, what does softmax(QKᵀ/√d) produce?', opts: ['Token embeddings', 'Attention weights', 'Gradients', 'Positional codes'], a: 1 },
];

export default function DiagnosticDialog({ onClose }) {
  const { awardXp, setFilter, goTo } = useApp();
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const finished = i >= QUESTIONS.length;
  const q = QUESTIONS[i];

  const next = () => {
    if (picked === q.a) setScore((s) => s + 1);
    setPicked(null);
    setI((n) => n + 1);
  };
  const verdict = score === 3 ? 'Advanced – jump straight into capstone tracks.' : score === 2 ? 'Intermediate – the AI Engineering track fits you.' : 'Foundations first – start with the free introductory courses.';

  return (
    <div>
      <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Free Skill Diagnostic</span>
      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="h-2 rounded-full bg-outline-variant/50 mt-3 overflow-hidden"><div className="h-full rounded-full bg-secondary transition-all" style={{ width: `${(i / QUESTIONS.length) * 100}%` }} /></div>
            <p className="font-label-sm text-label-sm text-outline mt-3">Question {i + 1} of {QUESTIONS.length} · {q.area}</p>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">{q.q}</h3>
            <div className="mt-4 flex flex-col gap-2">
              {q.opts.map((o, k) => (
                <button key={o} onClick={() => setPicked(k)} className={`text-left p-3.5 rounded-xl border-[1.5px] font-body-md text-body-md transition-colors ${picked === k ? 'border-secondary bg-secondary-fixed/50 text-on-surface' : 'border-outline-variant/60 text-on-surface hover:bg-surface-container-low'}`}>{o}</button>
              ))}
            </div>
            <Button className="w-full mt-5" disabled={picked === null} onClick={next}>{i === QUESTIONS.length - 1 ? 'See my result' : 'Next question'}</Button>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <div className="flex justify-center mt-3"><LottieIcon name="confetti" size={96} /></div>
            <h3 className="font-headline-md text-headline-md text-on-surface font-bold">You scored {score}/{QUESTIONS.length}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">{verdict}</p>
            <div className="grid grid-cols-2 gap-2 mt-5">
              <Button variant="ghost" onClick={onClose}>Close</Button>
              <Button variant="secondary" onClick={() => { awardXp(50, 'Skill diagnostic completed'); setFilter(score === 3 ? 'ai' : 'all'); onClose(); goTo('explore-catalog'); }}>Claim +50 XP</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

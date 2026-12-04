import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import Button from '../ui/Button';
import MIcon from '../animate-ui/MIcon';

// Offline demo tutor: keyword-matched canned answers (no API calls).
const KB = [
  [/attention|transformer|qkv|head/i, 'Multi-head attention runs several scaled dot-product attentions in parallel. Each head projects Q, K and V into a smaller subspace, so the model can focus on different relationships at once. The outputs are concatenated and projected back with W_O.'],
  [/useeffect|react|hook/i, 'useEffect runs after render and is meant for synchronizing with things outside React (subscriptions, timers, fetches). List everything the effect reads in its dependency array, and return a cleanup function.'],
  [/system design|scal|cache|database/i, 'Start from requirements and traffic estimates, sketch the read/write paths, then add caching and partitioning where the numbers demand it. Always call out the trade-offs (consistency vs. latency) explicitly.'],
  [/python|list|dict|pandas/i, 'In Python, prefer comprehensions for simple transforms and pandas vectorised ops over row loops. Share a snippet and I can walk through it line by line.'],
];
const answer = (q) => KB.find(([re]) => re.test(q))?.[1] ?? 'Good question! Tell me which lecture timestamp you are on and what you tried so far – I will give a hint without spoiling the solution.';

export default function AskAIDialog() {
  const [msgs, setMsgs] = useState([{ role: 'ai', text: 'Hi Alex! I’m your 24/7 AI tutor. Ask me anything about the lesson you’re on.' }]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, typing]);

  const send = (text = draft) => {
    const q = text.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { role: 'me', text: q }]);
    setDraft(''); setTyping(true);
    setTimeout(() => { setMsgs((m) => [...m, { role: 'ai', text: answer(q) }]); setTyping(false); }, 800);
  };

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm">AI</div>
        <div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">AI Doubt Solver</h3>
          <p className="font-body-sm text-[12px] text-outline">Demo tutor · offline, scripted answers</p>
        </div>
      </div>
      <div className="mt-4 h-72 overflow-y-auto flex flex-col gap-2 p-3 rounded-2xl bg-surface-container-low">
        {msgs.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl font-body-sm text-body-sm ${m.role === 'me' ? 'self-end bg-secondary text-on-secondary' : 'self-start bg-surface-container-lowest text-on-surface shadow-sm'}`}>{m.text}</motion.div>
        ))}
        {typing && <div className="self-start px-3.5 py-2.5 rounded-2xl bg-surface-container-lowest shadow-sm flex gap-1"><span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" /><span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" /><span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" /></div>}
        <div ref={end} />
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {['Explain multi-head attention', 'When do I use useEffect?'].map((s) => (
          <button key={s} onClick={() => send(s)} className="px-2.5 py-1 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm transition-colors">{s}</button>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3">
        <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Ask a question…" className="flex-1 px-3.5 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40" />
        <Button size="md" onClick={() => send()}><MIcon name="send" className="text-[18px]" /></Button>
      </div>
    </div>
  );
}

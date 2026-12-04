import { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import MIcon from './animate-ui/MIcon';

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const TABS = ['Smart Notes', 'Python REPL', 'Discussion'];

/* ── tiny numeric helpers so the REPL runs real maths without a Python runtime ── */
const matmul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const softmax = (A) => A.map((r) => { const m = Math.max(...r); const e = r.map((v) => Math.exp(v - m)); const s = e.reduce((a, b) => a + b, 0); return e.map((v) => v / s); });
const show = (A) => '[' + A.map((r) => '[' + r.map((v) => v.toFixed(2).padStart(6)).join(' ') + ']').join('\n ') + ']';

const SNIPPETS = [
  {
    id: 'attn', label: 'Scaled dot-product',
    code: `import numpy as np
Q = np.array([[1,0,1,0],[0,1,0,1],[1,1,0,0]])
K = Q.copy()
V = np.arange(12).reshape(3, 4)
scores = Q @ K.T / np.sqrt(4)
w = softmax(scores)
print(np.round(w @ V, 2))`,
    run: () => {
      const Q = [[1, 0, 1, 0], [0, 1, 0, 1], [1, 1, 0, 0]];
      const V = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11]];
      const scores = matmul(Q, T(Q)).map((r) => r.map((v) => v / Math.sqrt(4)));
      return show(matmul(softmax(scores), V));
    },
  },
  {
    id: 'heads', label: 'Split into heads',
    code: `x = np.zeros((3, 8))          # (seq, d_model)
heads = x.reshape(3, 2, 4).transpose(1, 0, 2)
print(heads.shape)`,
    run: () => '(2, 3, 4)',
  },
  {
    id: 'kv', label: 'KV-cache size',
    code: `layers, heads, d_head, seq = 32, 32, 128, 4096
bytes_ = 2 * layers * heads * d_head * seq * 2   # K+V, fp16
print(f"{bytes_ / 2**30:.1f} GiB")`,
    run: () => `${((2 * 32 * 32 * 128 * 4096 * 2) / 2 ** 30).toFixed(1)} GiB`,
  },
];

const SEED_COMMENTS = [
  { id: 1, name: 'Marcus T.', ago: '6m', text: 'Why do we divide by sqrt(d_k) before the softmax?', likes: 12 },
  { id: 2, name: 'Dr. Elena Vance', ago: '4m', badge: 'Instructor', text: 'Without scaling, dot products grow with d_k and push the softmax into regions with tiny gradients.', likes: 34 },
  { id: 3, name: 'Priya R.', ago: '2m', text: 'The KV-cache trick at 08:45 finally made inference cost click for me.', likes: 7 },
];

export default function Workspace({ t, seek }) {
  const { toast } = useApp();
  const [tab, setTab] = useState('Smart Notes');

  /* notes */
  const [notes, setNotes] = useState([
    { id: 1, time: 252, label: 'Core Concept', text: 'Multi-head attention allows the model to jointly attend to information from different representation subspaces.' },
    { id: 2, time: 525, label: 'Mathematical Proof', text: 'Attention(Q, K, V) = softmax((Q*K.T) / sqrt(d_k)) * V', mono: true },
  ]);
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(null);
  const submitNote = () => {
    const text = draft.trim();
    if (!text) return;
    if (editing) setNotes((n) => n.map((x) => (x.id === editing ? { ...x, text } : x)));
    else setNotes((n) => [...n, { id: Date.now(), time: t, label: 'Note', text }].sort((a, b) => a.time - b.time));
    if (!editing) toast({ title: `Note saved at ${fmt(t)}`, tone: 'success', duration: 2200 });
    setDraft(''); setEditing(null);
  };

  /* repl */
  const [snip, setSnip] = useState(SNIPPETS[0]);
  const [out, setOut] = useState('');

  /* discussion */
  const [comments, setComments] = useState(SEED_COMMENTS);
  const [liked, setLiked] = useState({});
  const [reply, setReply] = useState('');
  const post = () => {
    if (!reply.trim()) return;
    setComments((c) => [...c, { id: Date.now(), name: 'Alex Vance', ago: 'now', text: reply.trim(), likes: 0 }]);
    setReply('');
  };

  return (
    <div className="lg:col-span-5 rounded-2xl bg-surface-container-lowest text-on-surface p-5 flex flex-col justify-between shadow-lg">
      <div className="flex items-center justify-between border-b border-surface-container pb-3">
        <div className="flex items-center gap-2" role="tablist">
          {TABS.map((name) => {
            const active = tab === name;
            return (
              <button
                key={name} role="tab" aria-selected={active} onClick={() => setTab(name)}
                className={`relative px-3 py-1.5 rounded-lg font-label-md text-label-md transition-colors ${active ? 'text-on-primary' : 'text-on-surface-variant hover:bg-surface-container'}`}
              >
                {active && <motion.span layoutId="ws-tab" transition={{ type: 'spring', stiffness: 500, damping: 36 }} className="absolute inset-0 rounded-lg bg-primary" />}
                <span className="relative">{name}</span>
              </button>
            );
          })}
        </div>
        <span className="material-symbols-outlined text-outline text-[18px]">tune</span>
      </div>

      {tab === 'Smart Notes' && (
        <>
          <div className="flex-1 py-4 flex flex-col gap-3 overflow-y-auto max-h-[300px]">
            {notes.map((n) => (
              <motion.div key={n.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <button onClick={() => seek(n.time)} title="Jump to this moment" className="font-label-sm text-[11px] text-secondary font-bold hover:underline">{fmt(n.time)} • {n.label}</button>
                  <button aria-label="Edit note" onClick={() => { setEditing(n.id); setDraft(n.text); }} className="text-outline hover:text-on-surface"><MIcon name="edit" className="text-[14px]" /></button>
                </div>
                <p className={`font-body-sm text-body-sm text-on-surface ${n.mono ? 'font-mono text-[12px] bg-surface-container p-2 rounded' : ''}`}>{n.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-3">
            <input
              value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submitNote()}
              className="flex-1 px-3 py-2 rounded-xl bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-secondary"
              placeholder={editing ? 'Editing note…' : 'Type a new timestamped note...'} type="text"
            />
            <button onClick={submitNote} className="px-4 py-2 rounded-xl bg-secondary text-on-secondary font-label-md text-label-md hover:opacity-95 transition-opacity flex items-center gap-1 shrink-0">
              <span className="material-symbols-outlined text-[16px]">{editing ? 'check' : 'add'}</span>
              <span>{editing ? 'Save' : 'Add'}</span>
            </button>
          </div>
        </>
      )}

      {tab === 'Python REPL' && (
        <>
          <div className="flex-1 py-4 flex flex-col gap-3 overflow-y-auto max-h-[300px]">
            <div className="flex flex-wrap gap-1.5">
              {SNIPPETS.map((s) => (
                <button key={s.id} onClick={() => { setSnip(s); setOut(''); }} className={`px-2.5 py-1 rounded-full font-label-sm text-label-sm transition-colors ${snip.id === s.id ? 'bg-secondary text-on-secondary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}>{s.label}</button>
              ))}
            </div>
            <pre className="font-mono text-[12px] text-on-surface bg-surface-container p-3 rounded-xl overflow-x-auto whitespace-pre">{snip.code}</pre>
            {out && <pre className="font-mono text-[12px] text-[#166534] bg-[#DCFCE7] dark:text-emerald-300 dark:bg-emerald-950/60 p-3 rounded-xl overflow-x-auto whitespace-pre">{out}</pre>}
          </div>
          <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-3">
            <span className="font-body-sm text-[12px] text-outline">Demo sandbox – runs a JS port of the snippet.</span>
            <button onClick={() => setOut(snip.run())} className="px-4 py-2 rounded-xl bg-secondary text-on-secondary font-label-md text-label-md hover:opacity-95 flex items-center gap-1 shrink-0">
              <MIcon name="play_arrow" className="text-[16px]" /><span>Run</span>
            </button>
          </div>
        </>
      )}

      {tab === 'Discussion' && (
        <>
          <div className="flex-1 py-4 flex flex-col gap-3 overflow-y-auto max-h-[300px]">
            {comments.map((c) => (
              <motion.div key={c.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-[11px] text-secondary font-bold flex items-center gap-1.5">
                    {c.name}{c.badge && <span className="px-1.5 rounded bg-secondary text-white text-[10px]">{c.badge}</span>}
                    <span className="text-outline font-normal">• {c.ago}</span>
                  </span>
                  <button onClick={() => setLiked((l) => ({ ...l, [c.id]: !l[c.id] }))} className={`flex items-center gap-1 font-label-sm text-[11px] ${liked[c.id] ? 'text-secondary' : 'text-outline hover:text-on-surface'}`}>
                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: liked[c.id] ? "'FILL' 1" : "'FILL' 0" }}>thumb_up</span>{c.likes + (liked[c.id] ? 1 : 0)}
                  </button>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface">{c.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-3">
            <input value={reply} onChange={(e) => setReply(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && post()} className="flex-1 px-3 py-2 rounded-xl bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-secondary" placeholder="Join the discussion..." type="text" />
            <button onClick={post} className="px-4 py-2 rounded-xl bg-secondary text-on-secondary font-label-md text-label-md hover:opacity-95 flex items-center gap-1 shrink-0">
              <MIcon name="send" className="text-[16px]" /><span>Post</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { useReveal, useScrubScale } from '../hooks/useGsap';
import Workspace from './Workspace';
import MIcon from './animate-ui/MIcon';

export const DURATION = 14 * 60 + 28; // 14:28
const SPEED = 1.5;
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const CAPTIONS = [
  [0, 'Last time we built single-head attention.'],
  [120, 'Now we split Q, K and V into multiple heads.'],
  [260, 'Each head attends to a different representation subspace.'],
  [390, 'The key-value tensors are cached to avoid recomputation.'],
  [520, 'Concatenate the heads, then project with W_O.'],
  [720, 'Q&A: why does caching only apply at inference time?'],
];


export default function Player() {
  const { theme } = useTheme();
  const { resumeSignal, toast } = useApp();
  const ref = useRef(null);
  const stageRef = useRef(null);
  const barRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(6 * 60 + 30);
  const [muted, setMuted] = useState(false);
  const [cc, setCc] = useState(false);
  useReveal(ref, theme);
  useScrubScale(stageRef, ref, theme);

  useEffect(() => { if (resumeSignal) setPlaying(true); }, [resumeSignal]);
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setT((x) => {
        const n = x + SPEED * 0.25;
        if (n >= DURATION) { setPlaying(false); return DURATION; }
        return n;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing]);

  const pct = (t / DURATION) * 100;
  const caption = [...CAPTIONS].reverse().find(([s]) => t >= s)?.[1];
  const seek = (sec) => setT(Math.max(0, Math.min(DURATION, sec)));
  const scrub = (e) => {
    const r = barRef.current.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * DURATION);
  };
  return (
theme === 'dark' ? (

<section ref={ref} id="player" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="rounded-3xl bg-surface-container-low border border-outline-variant p-6 lg:p-8 shadow-2xl flex flex-col gap-6">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-outline-variant/60">
<div className="flex flex-col">
<div className="flex items-center gap-2">
<span className="px-2.5 py-0.5 rounded-full bg-primary/20 border border-primary/40 text-indigo-300 font-label-sm text-[11px] font-bold">ACTIVE STUDIO WORKSPACE</span>
<span className="text-outline text-body-sm">Lesson 4.2</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-white font-bold mt-1">Understanding Multi-Head Attention &amp; Key-Value Tensors</h2>
</div>
<div className="flex items-center gap-3">
<span className="px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/60 text-white font-label-sm text-label-sm flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-indigo-400">hd</span>
<span>1080p 60fps</span>
</span>
<span className="px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/60 text-white font-label-sm text-label-sm flex items-center gap-1.5">
<MIcon name="speed" className="text-[16px] text-emerald-400" />
<span>{SPEED}x Speed</span>
</span>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">

<div ref={stageRef} className="lg:col-span-7 flex flex-col rounded-2xl bg-black border border-outline-variant/60 overflow-hidden relative shadow-2xl min-h-[360px] lg:min-h-[440px]">
<div className="relative flex-1 w-full h-full flex items-center justify-center">
<img className="absolute inset-0 w-full h-full object-cover opacity-70" data-alt="Technical code editor screen recording with multi-head attention matrix mathematical formulas and animated Python code blocks in a dark terminal window." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb3tSYHsietsx-myCQh6kip6vshb1l1lkIsWTD63G0LBO1zpMIED_9dh6kSS1aTWJFQVHYhsYh4WDcCaRY0gUqgnaoi0F_R7GccuOzZM06wCLDRlcxVFHQUGy5Ap6AmFS9IBFbxwRDOcj43LeK0KJEFZtP_tOMFsmh3SxxgjkFQSJ_PWlG6Ljk3MeEgFJVcJ2BFdGcISBSQpnxlrwnTVnrdHJB-AGS7-VaxEtFxx8" />
<div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>

<AnimatePresence>{!playing && (<motion.button key="bigplay" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setPlaying(true)} aria-label="Play lesson" className="relative z-10 w-16 h-16 rounded-full bg-primary/90 hover:bg-primary text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 border border-white/20"><MIcon name="play_arrow" className="text-[36px] ml-1" /></motion.button>)}</AnimatePresence>{cc && (<div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-lg bg-black/70 text-white font-body-sm text-[13px] text-center max-w-[90%]">{caption}</div>)}
</div>

<div className="relative z-10 p-4 bg-gradient-to-t from-black via-black/95 to-transparent flex flex-col gap-2.5">

<div ref={barRef} onClick={scrub} role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={DURATION} aria-valuenow={Math.round(t)} className="relative w-full h-2 rounded-full bg-white/20 cursor-pointer group">
<div className="h-full bg-primary rounded-full relative" style={{ width: `${pct}%` }}>
<span className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-md"></span>
</div>

<span className="absolute left-[15%] top-0 w-1 h-2 bg-emerald-400" title="02:10 - Matrix Math"></span>
<span className="absolute left-[45%] top-0 w-1 h-2 bg-white" title="06:30 - Current Spot"></span>
<span className="absolute left-[78%] top-0 w-1 h-2 bg-emerald-400" title="12:00 - Q&amp;A"></span>
</div>
<div className="flex items-center justify-between text-white/80 font-body-sm text-[13px]">
<div className="flex items-center gap-3">
<button onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="hover:text-white"><span className="material-symbols-outlined text-[20px]">{playing ? "pause" : "play_arrow"}</span></button>
<button onClick={() => setMuted((m) => !m)} aria-label="Mute" className="hover:text-white"><span className="material-symbols-outlined text-[20px]">{muted ? "volume_off" : "volume_up"}</span></button>
<span>{fmt(t)} / {fmt(DURATION)}</span>
</div>
<div className="flex items-center gap-3">
<button onClick={() => setCc((c) => !c)} aria-pressed={cc} className="hover:text-white font-label-sm text-[11px] px-1.5 py-0.5 rounded bg-white/10 border border-white/10">CC</button>
<button onClick={() => toast({ title: "Picture-in-picture", body: "Mini-player is not available in this demo.", tone: "info" })} className="hover:text-white"><span className="material-symbols-outlined text-[20px]">branding_watermark</span></button>
<button onClick={() => stageRef.current?.requestFullscreen?.()} aria-label="Fullscreen" className="hover:text-white"><span className="material-symbols-outlined text-[20px]">fullscreen</span></button>
</div>
</div>
</div>
</div>

<Workspace t={t} seek={seek} />
</div>
</div>
</section>

) : (

<section ref={ref} id="player" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="rounded-3xl bg-inverse-surface text-inverse-on-surface p-6 lg:p-8 shadow-2xl flex flex-col gap-6">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
<div className="flex flex-col">
<div className="flex items-center gap-2">
<span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-[11px] font-bold">ACTIVE STUDIO WORKSPACE</span>
<span className="text-outline text-body-sm">Lesson 4.2</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-white font-bold mt-1">Understanding Multi-Head Attention &amp; Key-Value Tensors</h2>
</div>
<div className="flex items-center gap-3">
<span className="px-3 py-1.5 rounded-xl bg-white/10 text-white font-label-sm text-label-sm flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-secondary-fixed">hd</span>
<span>1080p 60fps</span>
</span>
<span className="px-3 py-1.5 rounded-xl bg-white/10 text-white font-label-sm text-label-sm flex items-center gap-1.5">
<MIcon name="speed" className="text-[16px] text-tertiary-fixed" />
<span>{SPEED}x Speed</span>
</span>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">

<div ref={stageRef} className="lg:col-span-7 flex flex-col rounded-2xl bg-black overflow-hidden relative shadow-lg min-h-[360px] lg:min-h-[440px]">
<div className="relative flex-1 w-full h-full flex items-center justify-center">
<img className="absolute inset-0 w-full h-full object-cover opacity-70" data-alt="Technical code editor screen recording with multi-head attention matrix mathematical formulas and animated Python code blocks in a dark terminal window." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb3tSYHsietsx-myCQh6kip6vshb1l1lkIsWTD63G0LBO1zpMIED_9dh6kSS1aTWJFQVHYhsYh4WDcCaRY0gUqgnaoi0F_R7GccuOzZM06wCLDRlcxVFHQUGy5Ap6AmFS9IBFbxwRDOcj43LeK0KJEFZtP_tOMFsmh3SxxgjkFQSJ_PWlG6Ljk3MeEgFJVcJ2BFdGcISBSQpnxlrwnTVnrdHJB-AGS7-VaxEtFxx8" />
<div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>

<AnimatePresence>{!playing && (<motion.button key="bigplay" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setPlaying(true)} aria-label="Play lesson" className="relative z-10 w-16 h-16 rounded-full bg-secondary/90 hover:bg-secondary text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95"><MIcon name="play_arrow" className="text-[36px] ml-1" /></motion.button>)}</AnimatePresence>{cc && (<div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-lg bg-black/70 text-white font-body-sm text-[13px] text-center max-w-[90%]">{caption}</div>)}
</div>

<div className="relative z-10 p-4 bg-gradient-to-t from-black via-black/90 to-transparent flex flex-col gap-2.5">

<div ref={barRef} onClick={scrub} role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={DURATION} aria-valuenow={Math.round(t)} className="relative w-full h-2 rounded-full bg-white/20 cursor-pointer group">
<div className="h-full bg-secondary rounded-full relative" style={{ width: `${pct}%` }}>
<span className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow"></span>
</div>

<span className="absolute left-[15%] top-0 w-1 h-2 bg-tertiary-fixed-dim" title="02:10 - Matrix Math"></span>
<span className="absolute left-[45%] top-0 w-1 h-2 bg-white" title="06:30 - Current Spot"></span>
<span className="absolute left-[78%] top-0 w-1 h-2 bg-tertiary-fixed-dim" title="12:00 - Q&amp;A"></span>
</div>
<div className="flex items-center justify-between text-white/80 font-body-sm text-[13px]">
<div className="flex items-center gap-3">
<button onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="hover:text-white"><span className="material-symbols-outlined text-[20px]">{playing ? "pause" : "play_arrow"}</span></button>
<button onClick={() => setMuted((m) => !m)} aria-label="Mute" className="hover:text-white"><span className="material-symbols-outlined text-[20px]">{muted ? "volume_off" : "volume_up"}</span></button>
<span>{fmt(t)} / {fmt(DURATION)}</span>
</div>
<div className="flex items-center gap-3">
<button onClick={() => setCc((c) => !c)} aria-pressed={cc} className="hover:text-white font-label-sm text-[11px] px-1.5 py-0.5 rounded bg-white/10">CC</button>
<button onClick={() => toast({ title: "Picture-in-picture", body: "Mini-player is not available in this demo.", tone: "info" })} className="hover:text-white"><span className="material-symbols-outlined text-[20px]">branding_watermark</span></button>
<button onClick={() => stageRef.current?.requestFullscreen?.()} aria-label="Fullscreen" className="hover:text-white"><span className="material-symbols-outlined text-[20px]">fullscreen</span></button>
</div>
</div>
</div>
</div>

<Workspace t={t} seek={seek} />
</div>
</div>
</section>

)
  );
}

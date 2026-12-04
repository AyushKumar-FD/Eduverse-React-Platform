import { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { useReveal, useFillBars } from '../hooks/useGsap';
import MIcon from './animate-ui/MIcon';


export default function Dashboard() {
  const { theme } = useTheme();
  const { resumeLecture, toast, streak, xpEarned, myRank } = useApp();
  const ref = useRef(null);
  const [saved, setSaved] = useState(false);
  useReveal(ref, theme);
  useFillBars(ref, theme);
  return (
theme === 'dark' ? (

<section ref={ref} id="dashboard" className="max-w-7xl mx-auto px-6 lg:px-12 py-8 w-full -mt-6">
<div className="rounded-3xl bg-surface-container border border-outline-variant p-6 lg:p-8 shadow-2xl flex flex-col gap-6 backdrop-blur-xl">

<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-outline-variant/60">
<div>
<div className="flex items-center gap-2">
<h2 className="font-headline-lg text-headline-lg text-white">Welcome back, Alex!</h2>
<span className="px-2 py-0.5 rounded-full bg-primary/20 border border-primary/40 text-indigo-300 font-label-sm text-label-sm font-semibold">PRO</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">You are on track to complete your AI Engineering track 4 days ahead of schedule.</p>
</div>

<div className="flex flex-wrap items-center gap-3">

<div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-300 shadow-sm">
<span className="material-symbols-outlined text-[22px] text-amber-400" style={{fontVariationSettings: "\"FILL\" 1"}}>local_fire_department</span>
<div className="flex flex-col">
<span className="font-label-sm text-[11px] uppercase tracking-wider text-amber-400/90 font-bold">Daily Streak</span>
<span className="font-label-lg text-label-lg font-bold text-white">{streak} Days Active</span>
</div>
</div>

<div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 shadow-sm">
<span className="material-symbols-outlined text-[22px] text-indigo-400" style={{fontVariationSettings: "\"FILL\" 1"}}>bolt</span>
<div className="flex flex-col">
<span className="font-label-sm text-[11px] uppercase tracking-wider text-indigo-300 font-bold">Sapphire League</span>
<span className="font-label-lg text-label-lg font-bold text-white">{(2850 + xpEarned).toLocaleString("en-US")} XP (#{myRank})</span>
</div>
</div>

<div className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-surface-container-low border border-outline-variant/60">
<span className="text-outline text-[11px] font-label-sm font-bold mr-1">8 UNLOCKED:</span>
<span className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-xs" title="Fast Learner">⚡</span>
<span className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center text-xs" title="Code Ninja">💻</span>
<span className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center text-xs" title="Streak Master">🔥</span>
</div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">

<div className="lg:col-span-7 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/80 flex flex-col justify-between gap-4 shadow-lg">
<div className="flex items-start justify-between gap-4">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-indigo-400 font-bold uppercase tracking-wider">Currently In Progress</span>
<h3 className="font-headline-md text-headline-md text-white mt-1">Full-Stack Next.js 14 &amp; AI Engineering</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Module 4: Vector Embeddings &amp; Pinecone Vector Search</p>
</div>
<button onClick={() => { setSaved((x) => !x); toast({ title: saved ? "Removed from Saved" : "Lesson saved", body: "Hands-on Lab 4.2 · Vector Search", tone: "success" }); }} className="p-2 rounded-xl text-outline hover:text-white hover:bg-surface-container transition-colors" title="Bookmark lesson">
<span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0" }}>bookmark</span>
</button>
</div>

<div className="flex flex-col gap-2">
<div className="flex justify-between items-center text-label-sm font-label-sm">
<span className="text-white font-semibold">24 of 36 Lessons Completed</span>
<span className="text-indigo-400 font-bold">68%</span>
</div>
<div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden border border-outline-variant/30">
<div className="h-full bg-gradient-to-r from-primary to-indigo-400 rounded-full transition-all duration-500" data-fill="68" style={{width: "68%"}}></div>
</div>
</div>

<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
<div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[18px] text-emerald-400">play_circle</span>
<span>Next up: <strong className="text-white font-medium">Hands-on Lab 4.2 (18 mins)</strong></span>
</div>
<button onClick={resumeLecture} className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary text-white font-label-md text-label-md hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25">
<MIcon name="play_arrow" className="text-[18px]" />
<span>Resume Lecture</span>
</button>
</div>
</div>

<div className="lg:col-span-5 flex flex-col gap-3">
<span className="font-label-sm text-[11px] text-outline font-bold uppercase tracking-wider">Other Active Tracks</span>

<div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/70 hover:bg-surface-container-high transition-colors flex items-center justify-between gap-3">
<div className="flex items-center gap-3 min-w-0">
<div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-indigo-400 text-[20px]">design_services</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-white truncate font-bold">Design Systems in Figma</span>
<span className="font-body-sm text-[12px] text-outline truncate">Next: Variables &amp; Auto-Layout</span>
</div>
</div>
<div className="text-right shrink-0">
<span className="font-label-sm text-label-sm font-bold text-indigo-400">42%</span>
<div className="w-12 h-1.5 rounded-full bg-surface-container mt-1 overflow-hidden">
<div className="h-full bg-indigo-400" data-fill="42" style={{width: "42%"}}></div>
</div>
</div>
</div>

<div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/70 hover:bg-surface-container-high transition-colors flex items-center justify-between gap-3">
<div className="flex items-center gap-3 min-w-0">
<div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-emerald-400 text-[20px]">code</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-white truncate font-bold">DSA in Python</span>
<span className="font-body-sm text-[12px] text-outline truncate">Next: Final Mock Interview</span>
</div>
</div>
<div className="text-right shrink-0">
<span className="font-label-sm text-label-sm font-bold text-emerald-400">89%</span>
<div className="w-12 h-1.5 rounded-full bg-surface-container mt-1 overflow-hidden">
<div className="h-full bg-emerald-400" data-fill="89" style={{width: "89%"}}></div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

) : (

<section ref={ref} id="dashboard" className="max-w-7xl mx-auto px-6 lg:px-12 py-8 w-full -mt-6">
<div className="rounded-3xl bg-surface-container-lowest p-6 lg:p-8 shadow-lg flex flex-col gap-6">

<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6">
<div>
<div className="flex items-center gap-2">
<h2 className="font-headline-lg text-headline-lg text-on-surface">Welcome back, Alex!</h2>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">PRO</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">You are on track to complete your AI Engineering track 4 days ahead of schedule.</p>
</div>

<div className="flex flex-wrap items-center gap-3">

<div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed shadow-sm">
<span className="material-symbols-outlined text-[22px] text-tertiary-container" style={{fontVariationSettings: "\"FILL\" 1"}}>local_fire_department</span>
<div className="flex flex-col">
<span className="font-label-sm text-[11px] uppercase tracking-wider text-on-tertiary-fixed-variant font-bold">Daily Streak</span>
<span className="font-label-lg text-label-lg font-bold">{streak} Days Active</span>
</div>
</div>

<div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-surface-container-high text-primary shadow-sm">
<span className="material-symbols-outlined text-[22px] text-secondary" style={{fontVariationSettings: "\"FILL\" 1"}}>bolt</span>
<div className="flex flex-col">
<span className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">Sapphire League</span>
<span className="font-label-lg text-label-lg font-bold">{(2850 + xpEarned).toLocaleString("en-US")} XP (#{myRank})</span>
</div>
</div>

<div className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-surface-container-low">
<span className="text-outline text-[11px] font-label-sm font-bold mr-1">8 UNLOCKED:</span>
<span className="w-7 h-7 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center text-xs" title="Fast Learner">⚡</span>
<span className="w-7 h-7 rounded-full bg-primary-container text-white flex items-center justify-center text-xs" title="Code Ninja">💻</span>
<span className="w-7 h-7 rounded-full bg-secondary-container text-white flex items-center justify-center text-xs" title="Streak Master">🔥</span>
</div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">

<div className="lg:col-span-7 p-6 rounded-2xl bg-surface-container-low flex flex-col justify-between gap-4">
<div className="flex items-start justify-between gap-4">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Currently In Progress</span>
<h3 className="font-headline-md text-headline-md text-on-surface mt-1">Full-Stack Next.js 14 &amp; AI Engineering</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Module 4: Vector Embeddings &amp; Pinecone Vector Search</p>
</div>
<button onClick={() => { setSaved((x) => !x); toast({ title: saved ? "Removed from Saved" : "Lesson saved", body: "Hands-on Lab 4.2 · Vector Search", tone: "success" }); }} className="p-2 rounded-xl text-outline hover:text-on-surface hover:bg-surface-container transition-colors" title="Bookmark lesson">
<span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0" }}>bookmark</span>
</button>
</div>

<div className="flex flex-col gap-2">
<div className="flex justify-between items-center text-label-sm font-label-sm">
<span className="text-on-surface font-semibold">24 of 36 Lessons Completed</span>
<span className="text-secondary font-bold">68%</span>
</div>
<div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
<div className="h-full bg-secondary rounded-full transition-all duration-500" data-fill="68" style={{width: "68%"}}></div>
</div>
</div>

<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
<div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[18px] text-tertiary-container">play_circle</span>
<span>Next up: <strong className="text-on-surface font-medium">Hands-on Lab 4.2 (18 mins)</strong></span>
</div>
<button onClick={resumeLecture} className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-sm">
<MIcon name="play_arrow" className="text-[18px]" />
<span>Resume Lecture</span>
</button>
</div>
</div>

<div className="lg:col-span-5 flex flex-col gap-3">
<span className="font-label-sm text-[11px] text-outline font-bold uppercase tracking-wider">Other Active Tracks</span>

<div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between gap-3">
<div className="flex items-center gap-3 min-w-0">
<div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-secondary text-[20px]">design_services</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-on-surface truncate font-bold">Design Systems in Figma</span>
<span className="font-body-sm text-[12px] text-on-surface-variant truncate">Next: Variables &amp; Auto-Layout</span>
</div>
</div>
<div className="text-right shrink-0">
<span className="font-label-sm text-label-sm font-bold text-secondary">42%</span>
<div className="w-12 h-1.5 rounded-full bg-surface-container mt-1 overflow-hidden">
<div className="h-full bg-secondary" data-fill="42" style={{width: "42%"}}></div>
</div>
</div>
</div>

<div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between gap-3">
<div className="flex items-center gap-3 min-w-0">
<div className="w-10 h-10 rounded-xl bg-tertiary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-tertiary-container text-[20px]">code</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-on-surface truncate font-bold">DSA in Python</span>
<span className="font-body-sm text-[12px] text-on-surface-variant truncate">Next: Final Mock Interview</span>
</div>
</div>
<div className="text-right shrink-0">
<span className="font-label-sm text-label-sm font-bold text-secondary">89%</span>
<div className="w-12 h-1.5 rounded-full bg-surface-container mt-1 overflow-hidden">
<div className="h-full bg-secondary" data-fill="89" style={{width: "89%"}}></div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

)
  );
}

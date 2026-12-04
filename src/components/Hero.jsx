import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { useHeroIntro } from '../hooks/useGsap';
import { useVoiceSearch } from '../hooks/useVoiceSearch';
import Magnetic from './ui/Magnetic';
import MIcon from './animate-ui/MIcon';


export default function Hero() {
  const { theme } = useTheme();
  const { runSearch, goTo, openDiagnostic, heroDraft, setHeroDraft, pickTag } = useApp();
  const ref = useRef(null);
  const [bubble, setBubble] = useState(true);
  const { listening, toggleVoice } = useVoiceSearch((text) => { setHeroDraft(text); runSearch(text); });
  useHeroIntro(ref, theme);
  return (
theme === 'dark' ? (

<section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-[#090d16] via-[#0d1424] to-[#090d16] py-space-xl lg:py-24 border-b border-outline-variant/30">

<div className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-primary/15 blur-3xl"></div>
<div className="pointer-events-none absolute top-1/3 -right-24 w-[30rem] h-[30rem] rounded-full bg-blue-600/10 blur-3xl"></div>
<div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">

<div data-hero="left" className="lg:col-span-7 flex flex-col gap-space-md">

<div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-indigo-300 shadow-sm backdrop-blur-sm">
<MIcon name="auto_awesome" className="text-[16px] text-primary" />
<span className="font-label-sm text-label-sm tracking-wide">AI-Powered Learning for Next-Gen Leaders &amp; Creators</span>
</div>

<h1 className="font-display-hero text-display-hero text-white tracking-tight">
            Master High-Impact Skills with <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">Real-World Mentorship</span> &amp; Live Labs
          </h1>

<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Learn from industry icons at Google, Meta, and MIT. Build production portfolio projects, get certified, and crack career-defining roles with AI study assistants.
          </p>

<div className="mt-space-xs p-2.5 rounded-2xl bg-surface-container border border-outline-variant/70 shadow-2xl flex flex-col gap-2 backdrop-blur-md">
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
<div className="flex-1 relative flex items-center">
<svg className="absolute left-3.5 w-5 h-5 text-indigo-400 pointer-events-none" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line></svg>
<input className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-container-low text-white font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/60 border border-outline-variant/60 transition-all" id="hero-search-input" value={heroDraft} onChange={(e) => setHeroDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") runSearch(heroDraft); }} placeholder="What do you want to master today? (e.g. Full-Stack AI, Figma, FinTech)" type="text" /><button onClick={toggleVoice} aria-pressed={listening} aria-label="Voice Search" className="group relative p-2.5 mr-1.5 rounded-lg text-outline hover:text-white hover:bg-surface-container-high transition-all flex items-center justify-center shrink-0" title="Voice Search" type="button"><MIcon name="mic" className="text-[20px] transition-transform group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-surface-container-highest text-white text-[10px] font-label-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm border border-outline-variant">Voice Search</span></button>
</div>
<button onClick={() => { if (heroDraft.trim()) runSearch(heroDraft); else document.getElementById("hero-search-input")?.focus(); }} className="px-6 py-3 rounded-xl bg-primary text-white font-label-lg text-label-lg hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20" type="button">
<span>Explore</span>
<MIcon name="arrow_forward" className="text-[18px]" />
</button>
</div>

<div className="flex flex-wrap items-center gap-1.5 px-2 pt-1 pb-1"><div className="flex items-center gap-1.5 shrink-0"><MIcon name="auto_awesome" className="text-[15px] text-indigo-400" /><span className="font-label-sm text-[11px] text-outline font-bold uppercase tracking-wider">Try asking AI:</span></div><div className="flex flex-wrap items-center gap-1.5"><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-white border border-outline-variant/70 font-label-sm text-[12px] transition-all flex items-center gap-1 shadow-sm" onClick={() => pickTag("Explain Quantum Computing simply")} type="button"><span>✨</span><span>Explain Quantum Computing simply</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-white border border-outline-variant/70 font-label-sm text-[12px] transition-all flex items-center gap-1 shadow-sm" onClick={() => pickTag("Build a Next.js 14 AI Chatbot")} type="button"><span>🤖</span><span>Build a Next.js 14 AI Chatbot</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-white border border-outline-variant/70 font-label-sm text-[12px] transition-all flex items-center gap-1 shadow-sm" onClick={() => pickTag("System Design for Uber in 15 mins")} type="button"><span>📊</span><span>System Design for Uber in 15 mins</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-white border border-outline-variant/70 font-label-sm text-[12px] transition-all flex items-center gap-1 shadow-sm" onClick={() => pickTag("Prepare for Google PM interview")} type="button"><span>💡</span><span>Prepare for Google PM interview</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-white border border-outline-variant/70 font-label-sm text-[12px] transition-all flex items-center gap-1 shadow-sm" onClick={() => pickTag("Python data pipeline roadmap")} type="button"><span>🎯</span><span>Python data pipeline roadmap</span></button></div></div>
</div>

<div className="flex flex-wrap items-center gap-space-sm pt-2">
<Magnetic><a onClick={(e) => { e.preventDefault(); goTo("explore-catalog"); }} className="px-6 py-3.5 rounded-xl bg-primary text-white font-label-lg text-label-lg hover:bg-primary-container shadow-lg shadow-primary/30 flex items-center gap-2 transition-transform active:translate-y-0.5" href="#catalog">
<span>Explore 1,200+ Courses</span>
<span className="material-symbols-outlined text-[18px]">trending_flat</span>
</a></Magnetic>
<Magnetic><button onClick={openDiagnostic} className="px-6 py-3.5 rounded-xl bg-surface-container border border-outline-variant/70 text-indigo-300 font-label-lg text-label-lg hover:bg-surface-container-high hover:text-white shadow-sm flex items-center gap-2 transition-colors">
<MIcon name="psychology" className="text-[18px] text-primary" />
<span>Take Free Skill Diagnostic Test</span>
</button></Magnetic>
</div>

<div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 mt-2">
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/50 flex items-center justify-center shrink-0">
<MIcon name="groups" className="text-indigo-400 text-[20px]" />
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-white font-bold">50,000+</span>
<span className="font-body-sm text-[12px] text-outline">Active Students</span>
</div>
</div>
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/50 flex items-center justify-center shrink-0">
<MIcon name="verified" className="text-primary text-[20px]" />
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-white font-bold">1,200+</span>
<span className="font-body-sm text-[12px] text-outline">Accredited Tracks</span>
</div>
</div>
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/50 flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-amber-400 text-[20px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-white font-bold">4.9 ★</span>
<span className="font-body-sm text-[12px] text-outline">35,000+ Reviews</span>
</div>
</div>
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/50 flex items-center justify-center shrink-0">
<MIcon name="rocket_launch" className="text-indigo-400 text-[20px]" />
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-white font-bold">94%</span>
<span className="font-body-sm text-[12px] text-outline">Career Transition</span>
</div>
</div>
</div>
</div>

<div data-hero="right" className="lg:col-span-5 relative mt-6 lg:mt-0">
<div className="relative rounded-3xl bg-surface-container border border-outline-variant p-6 shadow-2xl backdrop-blur-xl">

<div className="flex items-center justify-between pb-4">
<div className="flex items-center gap-2">
<span className="relative flex h-3 w-3">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
<span className="relative inline-flex rounded-full h-3 w-3 bg-error"></span>
</span>
<span className="font-label-sm text-label-sm text-error uppercase tracking-wider font-bold">Live Stream Workshop</span>
</div>
<div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant/50 text-on-surface-variant font-label-sm text-label-sm">
<MIcon name="visibility" className="text-[15px] text-error" />
<span>420 watching</span>
</div>
</div>

<div className="relative w-full h-56 rounded-2xl overflow-hidden bg-black shadow-inner flex flex-col justify-between p-4 border border-outline-variant/50">
<img className="absolute inset-0 w-full h-full object-cover opacity-60" data-alt="Modern high-tech live lecture presentation displaying a female computer science professor standing in a studio with large multi-screen holographic code architectures and neural network graphs in indigo and vibrant blue tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7NBe3sXQj6khj3mlqWfvmGbBXbEhN816X39qMuZKwHyCg0DRSmX-z7OcfzGa06HWHWC-aDjNBaZ39k-rsTuCxBF3wFTlIvWd76azDXzdriExxIUke7KylGXs44UlucuILaXcsvtJS1nM0Npq1yXal-2bsBT4tj3ZV--fP84TIXu07BgqXerp78Y6rx3L6n1oXeTO-L4-qCYq0GePOnyWR8NYzUxncAuIckLQoAxU" />
<div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60"></div>
<div className="relative z-10 flex items-center justify-between">
<span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white font-label-sm text-[11px] font-semibold border border-white/10">
                  Cohort #4 • AI Specialization
                </span>
<div className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/60 text-white font-label-sm text-[11px] border border-white/10">
<span className="material-symbols-outlined text-[13px] text-indigo-400">graphic_eq</span>
<span>Audio HD</span>
</div>
</div>
<div className="relative z-10 flex flex-col">
<span className="text-white font-headline-sm text-headline-sm font-bold line-clamp-1">
                  Building Production LLMs from Scratch
                </span>
<span className="text-on-surface-variant font-body-sm text-body-sm flex items-center gap-1">
<MIcon name="school" className="text-[14px]" /> Dr. Elena Vance • Ex-DeepMind Researcher
                </span>
</div>
</div>

<div className="mt-4 flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-outline-variant/60">
<div className="flex items-center gap-2">
<div className="flex items-end gap-1 h-5">
<span className="w-1 bg-indigo-400 rounded-full animate-pulse h-3"></span>
<span className="w-1 bg-indigo-400 rounded-full animate-pulse h-5"></span>
<span className="w-1 bg-indigo-400 rounded-full animate-pulse h-2"></span>
<span className="w-1 bg-indigo-400 rounded-full animate-pulse h-4"></span>
</div>
<span className="font-body-sm text-[13px] text-white font-medium">Real-Time Interactive Transcript</span>
</div>
<button onClick={() => setBubble((b) => !b)} aria-expanded={bubble} className="px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/40 text-indigo-300 hover:bg-primary hover:text-white font-label-sm text-label-sm transition-colors flex items-center gap-1.5" id="ask-question-btn">
<MIcon name="forum" className="text-[15px]" />
<span>Ask Question</span>
</button>
</div>

<AnimatePresence initial={false}>{bubble && (<motion.div key="bubble" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><div className="mt-3 p-3.5 rounded-xl bg-surface-container-low border-l-4 border-primary border border-outline-variant/60 flex flex-col gap-1.5 transition-all" id="hero-question-bubble">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center font-label-sm text-[10px] font-bold">AI</div>
<span className="font-label-sm text-label-sm text-indigo-300 font-bold">Dr. Vance (Answering Student Marcus)</span>
</div>
<span className="text-outline text-[11px] font-body-sm">Just now</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant italic">
                “Flash attention reduces quadratic memory scaling by tiling the QK matrix directly in SRAM buffers...”
              </p>
</div></motion.div>)}</AnimatePresence>
</div>
</div>
</div>
</div>
</section>

) : (

<section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-surface via-surface-container-low to-surface py-space-xl lg:py-24">

<div className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-secondary-container/10 blur-3xl"></div>
<div className="pointer-events-none absolute top-1/3 -right-24 w-[30rem] h-[30rem] rounded-full bg-primary-container/10 blur-3xl"></div>
<div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">

<div data-hero="left" className="lg:col-span-7 flex flex-col gap-space-md">

<div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant shadow-sm">
<MIcon name="auto_awesome" className="text-[16px] text-secondary" />
<span className="font-label-sm text-label-sm tracking-wide">AI-Powered Learning for Next-Gen Leaders &amp; Creators</span>
</div>

<h1 className="font-display-hero text-display-hero text-on-surface tracking-tight">
            Master High-Impact Skills with <span className="text-secondary">Real-World Mentorship</span> &amp; Live Labs
          </h1>

<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Learn from industry icons at Google, Meta, and MIT. Build production portfolio projects, get certified, and crack career-defining roles with AI study assistants.
          </p>

<div className="mt-space-xs p-2 rounded-2xl bg-surface-container-lowest shadow-md flex flex-col gap-2">
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
<div className="flex-1 relative flex items-center">
<svg className="absolute left-3.5 w-5 h-5 text-secondary pointer-events-none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
<input className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all" id="hero-search-input" value={heroDraft} onChange={(e) => setHeroDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") runSearch(heroDraft); }} placeholder="What do you want to master today? (e.g. Full-Stack AI, Figma, FinTech)" type="text" /><button onClick={toggleVoice} aria-pressed={listening} aria-label="Voice Search" className="group relative p-2.5 mr-1.5 rounded-lg text-outline hover:text-secondary hover:bg-surface-container transition-all flex items-center justify-center shrink-0" title="Voice Search" type="button"><MIcon name="mic" className="text-[20px] transition-transform group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-inverse-surface text-inverse-on-surface text-[10px] font-label-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">Voice Search</span></button>
</div>
<button onClick={() => { if (heroDraft.trim()) runSearch(heroDraft); else document.getElementById("hero-search-input")?.focus(); }} className="px-6 py-3 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-sm" type="button">
<span>Explore</span>
<MIcon name="arrow_forward" className="text-[18px]" />
</button>
</div>

<div className="flex flex-wrap items-center gap-1.5 px-2 pt-1 pb-1"><div className="flex items-center gap-1.5 shrink-0"><MIcon name="auto_awesome" className="text-[15px] text-secondary" /><span className="font-label-sm text-[11px] text-on-surface-variant font-bold uppercase tracking-wider">Try asking AI:</span></div><div className="flex flex-wrap items-center gap-1.5"><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-primary border border-surface-container font-label-sm text-[12px] transition-colors flex items-center gap-1 shadow-sm" onClick={() => pickTag("Explain Quantum Computing simply")} type="button"><span>✨</span><span>Explain Quantum Computing simply</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-primary border border-surface-container font-label-sm text-[12px] transition-colors flex items-center gap-1 shadow-sm" onClick={() => pickTag("Build a Next.js 14 AI Chatbot")} type="button"><span>🤖</span><span>Build a Next.js 14 AI Chatbot</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-primary border border-surface-container font-label-sm text-[12px] transition-colors flex items-center gap-1 shadow-sm" onClick={() => pickTag("System Design for Uber in 15 mins")} type="button"><span>📊</span><span>System Design for Uber in 15 mins</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-primary border border-surface-container font-label-sm text-[12px] transition-colors flex items-center gap-1 shadow-sm" onClick={() => pickTag("Prepare for Google PM interview")} type="button"><span>💡</span><span>Prepare for Google PM interview</span></button><button className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-primary border border-surface-container font-label-sm text-[12px] transition-colors flex items-center gap-1 shadow-sm" onClick={() => pickTag("Python data pipeline roadmap")} type="button"><span>🎯</span><span>Python data pipeline roadmap</span></button></div></div>
</div>

<div className="flex flex-wrap items-center gap-space-sm pt-2">
<Magnetic><a onClick={(e) => { e.preventDefault(); goTo("explore-catalog"); }} className="px-6 py-3.5 rounded-xl bg-secondary text-on-secondary font-label-lg text-label-lg hover:opacity-95 shadow-md flex items-center gap-2 transition-transform active:translate-y-0.5" href="#catalog">
<span>Explore 1,200+ Courses</span>
<span className="material-symbols-outlined text-[18px]">trending_flat</span>
</a></Magnetic>
<Magnetic><button onClick={openDiagnostic} className="px-6 py-3.5 rounded-xl bg-surface-container-lowest text-secondary font-label-lg text-label-lg hover:bg-surface-container-low shadow-sm flex items-center gap-2 transition-colors">
<MIcon name="psychology" className="text-[18px] text-secondary" />
<span>Take Free Skill Diagnostic Test</span>
</button></Magnetic>
</div>

<div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 mt-2">
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0">
<MIcon name="groups" className="text-secondary text-[20px]" />
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">50,000+</span>
<span className="font-body-sm text-[12px] text-on-surface-variant">Active Students</span>
</div>
</div>
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0">
<MIcon name="verified" className="text-primary text-[20px]" />
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">1,200+</span>
<span className="font-body-sm text-[12px] text-on-surface-variant">Accredited Tracks</span>
</div>
</div>
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-on-tertiary-container text-[20px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">4.9 ★</span>
<span className="font-body-sm text-[12px] text-on-surface-variant">35,000+ Reviews</span>
</div>
</div>
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0">
<MIcon name="rocket_launch" className="text-secondary text-[20px]" />
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">94%</span>
<span className="font-body-sm text-[12px] text-on-surface-variant">Career Transition</span>
</div>
</div>
</div>
</div>

<div data-hero="right" className="lg:col-span-5 relative mt-6 lg:mt-0">
<div className="relative rounded-3xl bg-surface-container-lowest p-6 shadow-xl">

<div className="flex items-center justify-between pb-4">
<div className="flex items-center gap-2">
<span className="relative flex h-3 w-3">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
<span className="relative inline-flex rounded-full h-3 w-3 bg-error"></span>
</span>
<span className="font-label-sm text-label-sm text-error uppercase tracking-wider font-bold">Live Stream Workshop</span>
</div>
<div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<MIcon name="visibility" className="text-[15px] text-error" />
<span>420 watching</span>
</div>
</div>

<div className="relative w-full h-56 rounded-2xl overflow-hidden bg-inverse-surface shadow-inner flex flex-col justify-between p-4">
<img className="absolute inset-0 w-full h-full object-cover opacity-60" data-alt="Modern high-tech live lecture presentation displaying a female computer science professor standing in a studio with large multi-screen holographic code architectures and neural network graphs in indigo and vibrant blue tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7NBe3sXQj6khj3mlqWfvmGbBXbEhN816X39qMuZKwHyCg0DRSmX-z7OcfzGa06HWHWC-aDjNBaZ39k-rsTuCxBF3wFTlIvWd76azDXzdriExxIUke7KylGXs44UlucuILaXcsvtJS1nM0Npq1yXal-2bsBT4tj3ZV--fP84TIXu07BgqXerp78Y6rx3L6n1oXeTO-L4-qCYq0GePOnyWR8NYzUxncAuIckLQoAxU" />
<div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-transparent to-transparent"></div>
<div className="relative z-10 flex items-center justify-between">
<span className="px-2.5 py-1 rounded-lg bg-inverse-surface/80 backdrop-blur-md text-on-secondary font-label-sm text-[11px] font-semibold">
                  Cohort #4 • AI Specialization
                </span>
<div className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/60 text-white font-label-sm text-[11px]">
<span className="material-symbols-outlined text-[13px] text-secondary-fixed">graphic_eq</span>
<span>Audio HD</span>
</div>
</div>
<div className="relative z-10 flex flex-col">
<span className="text-white font-headline-sm text-headline-sm font-bold line-clamp-1">
                  Building Production LLMs from Scratch
                </span>
<span className="text-inverse-on-surface/80 font-body-sm text-body-sm flex items-center gap-1">
<MIcon name="school" className="text-[14px]" /> Dr. Elena Vance • Ex-DeepMind Researcher
                </span>
</div>
</div>

<div className="mt-4 flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
<div className="flex items-center gap-2">
<div className="flex items-end gap-1 h-5">
<span className="w-1 bg-secondary rounded-full animate-pulse h-3"></span>
<span className="w-1 bg-secondary rounded-full animate-pulse h-5"></span>
<span className="w-1 bg-secondary rounded-full animate-pulse h-2"></span>
<span className="w-1 bg-secondary rounded-full animate-pulse h-4"></span>
</div>
<span className="font-body-sm text-[13px] text-on-surface font-medium">Real-Time Interactive Transcript</span>
</div>
<button onClick={() => setBubble((b) => !b)} aria-expanded={bubble} className="px-3 py-1.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary hover:text-on-secondary font-label-sm text-label-sm transition-colors flex items-center gap-1.5" id="ask-question-btn">
<MIcon name="forum" className="text-[15px]" />
<span>Ask Question</span>
</button>
</div>

<AnimatePresence initial={false}>{bubble && (<motion.div key="bubble" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><div className="mt-3 p-3.5 rounded-xl bg-surface-container border-l-4 border-secondary flex flex-col gap-1.5 transition-all" id="hero-question-bubble">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-[10px]">AI</div>
<span className="font-label-sm text-label-sm text-primary">Dr. Vance (Answering Student Marcus)</span>
</div>
<span className="text-outline text-[11px] font-body-sm">Just now</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant italic">
                “Flash attention reduces quadratic memory scaling by tiling the QK matrix directly in SRAM buffers...”
              </p>
</div></motion.div>)}</AnimatePresence>
</div>
</div>
</div>
</div>
</section>

)
  );
}

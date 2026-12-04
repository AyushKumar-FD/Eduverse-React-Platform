import { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { useReveal } from '../hooks/useGsap';
import BillingToggle from './BillingToggle';
import Magnetic from './ui/Magnetic';


export default function Pricing() {
  const { theme } = useTheme();
  const { openPlan } = useApp();
  const ref = useRef(null);
  const [billing, setBilling] = useState('annual');
  const annual = billing === 'annual';
  useReveal(ref, theme);
  return (
theme === 'dark' ? (

<section ref={ref} id="pricing" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="flex flex-col items-center gap-8">
<div className="text-center max-w-2xl flex flex-col gap-2">
<span className="font-label-sm text-label-sm text-indigo-400 font-bold uppercase tracking-wider">Flexible Investment in Your Future</span>
<h2 className="font-headline-xl text-headline-xl text-white font-bold">Transparent Plans for Every Ambition</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Cancel anytime. 14-day money-back guarantee with zero hassle.</p>

<BillingToggle billing={billing} setBilling={setBilling} />
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter w-full items-stretch">

<div className="rounded-3xl bg-surface-container border border-outline-variant/70 p-8 shadow-xl flex flex-col justify-between gap-6">
<div className="flex flex-col gap-4">
<span className="font-headline-sm text-headline-sm font-bold text-white">Explorer</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Great for self-learners exploring programming, design, and foundational skills.</p>
<div className="flex items-baseline gap-1">
<span className="font-display-hero text-display-hero font-bold text-white">$0</span>
<span className="font-body-sm text-body-sm text-outline">/ month forever</span>
</div>
<ul className="flex flex-col gap-2.5 pt-4 text-on-surface-variant font-body-sm text-body-sm">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Access to 150+ free introductory tracks</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Access to student community forum</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Standard 720p video quality</span>
</li>
<li className="flex items-center gap-2 text-outline">
<span className="material-symbols-outlined text-[18px]">cancel</span>
<span>No verified credentials</span>
</li>
</ul>
</div>
<button onClick={() => openPlan("explorer", billing)} className="w-full py-3.5 rounded-xl bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-white font-label-lg text-label-lg transition-colors">
            Get Started Free
          </button>
</div>

<div className="rounded-3xl bg-gradient-to-b from-[#162137] to-surface-container p-8 shadow-2xl flex flex-col justify-between gap-6 relative border-2 border-primary shadow-primary/20">
<span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white font-label-sm text-[11px] font-bold tracking-wider shadow-lg shadow-primary/30">
            RECOMMENDED BY 92% STUDENTS
          </span>
<div className="flex flex-col gap-4">
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm font-bold text-indigo-400">Pro Scholar</span>
<span className="material-symbols-outlined text-amber-400 text-[24px]" style={{fontVariationSettings: "\"FILL\" 1"}}>workspace_premium</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">The full suite for dedicated learners seeking career pivots and validated skills.</p>
<div className="flex items-baseline gap-1">
<span className="font-display-hero text-display-hero font-bold text-white" id="pro-price">{annual ? "$19" : "$29"}</span>
<span className="font-body-sm text-body-sm text-outline" id="pro-period">{annual ? "/ mo (billed annually)" : "/ month"}</span>
</div>
<ul className="flex flex-col gap-2.5 pt-4 text-white font-body-sm text-body-sm">
<li className="flex items-center gap-2 font-medium">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Unlimited access to 1,200+ courses &amp; bootcamps</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>24/7 AI Doubt Solver &amp; smart flashcards</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>All accredited digital certificates</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Live weekly webinar cohorts &amp; whiteboarding</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Full downloadable project repos &amp; assets</span>
</li>
</ul>
</div>
<button onClick={() => openPlan("pro", billing)} className="w-full py-3.5 rounded-xl bg-primary text-white font-label-lg text-label-lg hover:bg-primary-container transition-opacity shadow-lg shadow-primary/30">
            Start 14-Day Free Pro Trial
          </button>
</div>

<div className="rounded-3xl bg-surface-container border border-outline-variant/70 p-8 shadow-xl flex flex-col justify-between gap-6">
<div className="flex flex-col gap-4">
<span className="font-headline-sm text-headline-sm font-bold text-white">Career Accelerator</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">For professionals needing personal guidance, resume rewrites, and referral networks.</p>
<div className="flex items-baseline gap-1">
<span className="font-display-hero text-display-hero font-bold text-white" id="accelerator-price">{annual ? "$49" : "$69"}</span>
<span className="font-body-sm text-body-sm text-outline" id="accelerator-period">{annual ? "/ mo (billed annually)" : "/ month"}</span>
</div>
<ul className="flex flex-col gap-2.5 pt-4 text-on-surface-variant font-body-sm text-body-sm">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Everything included in Pro Scholar</span>
</li>
<li className="flex items-center gap-2 font-medium text-white">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Two 1-on-1 private mentor calls per month</span>
</li>
<li className="flex items-center gap-2 font-medium text-white">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Technical resume &amp; portfolio rewrite</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-indigo-400 text-[18px]">check_circle</span>
<span>Direct partner company hiring referrals</span>
</li>
</ul>
</div>
<button onClick={() => openPlan("accelerator", billing)} className="w-full py-3.5 rounded-xl bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-white font-label-lg text-label-lg transition-colors">
            Apply for Accelerator
          </button>
</div>
</div>
</div>
</section>

) : (

<section ref={ref} id="pricing" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="flex flex-col items-center gap-8">
<div className="text-center max-w-2xl flex flex-col gap-2">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Flexible Investment in Your Future</span>
<h2 className="font-headline-xl text-headline-xl text-on-surface font-bold">Transparent Plans for Every Ambition</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Cancel anytime. 14-day money-back guarantee with zero hassle.</p>

<BillingToggle billing={billing} setBilling={setBilling} />
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter w-full items-stretch">

<div className="rounded-3xl bg-surface-container-lowest p-8 shadow-sm flex flex-col justify-between gap-6">
<div className="flex flex-col gap-4">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">Explorer</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Great for self-learners exploring programming, design, and foundational skills.</p>
<div className="flex items-baseline gap-1">
<span className="font-display-hero text-display-hero font-bold text-on-surface">$0</span>
<span className="font-body-sm text-body-sm text-outline">/ month forever</span>
</div>
<ul className="flex flex-col gap-2.5 pt-4 text-on-surface-variant font-body-sm text-body-sm">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Access to 150+ free introductory tracks</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Access to student community forum</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Standard 720p video quality</span>
</li>
<li className="flex items-center gap-2 text-outline">
<span className="material-symbols-outlined text-[18px]">cancel</span>
<span>No verified credentials</span>
</li>
</ul>
</div>
<button onClick={() => openPlan("explorer", billing)} className="w-full py-3.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors">
            Get Started Free
          </button>
</div>

<div className="rounded-3xl bg-surface-container-lowest p-8 shadow-xl flex flex-col justify-between gap-6 relative border-2 border-secondary">
<span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-secondary text-on-secondary font-label-sm text-[11px] font-bold tracking-wider shadow">
            RECOMMENDED BY 92% STUDENTS
          </span>
<div className="flex flex-col gap-4">
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm font-bold text-secondary">Pro Scholar</span>
<span className="material-symbols-outlined text-secondary text-[24px]" style={{fontVariationSettings: "\"FILL\" 1"}}>workspace_premium</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">The full suite for dedicated learners seeking career pivots and validated skills.</p>
<div className="flex items-baseline gap-1">
<span className="font-display-hero text-display-hero font-bold text-on-surface" id="pro-price">{annual ? "$19" : "$29"}</span>
<span className="font-body-sm text-body-sm text-outline" id="pro-period">{annual ? "/ mo (billed annually)" : "/ month"}</span>
</div>
<ul className="flex flex-col gap-2.5 pt-4 text-on-surface font-body-sm text-body-sm">
<li className="flex items-center gap-2 font-medium">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Unlimited access to 1,200+ courses &amp; bootcamps</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>24/7 AI Doubt Solver &amp; smart flashcards</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>All accredited digital certificates</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Live weekly webinar cohorts &amp; whiteboarding</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Full downloadable project repos &amp; assets</span>
</li>
</ul>
</div>
<button onClick={() => openPlan("pro", billing)} className="w-full py-3.5 rounded-xl bg-secondary text-on-secondary font-label-lg text-label-lg hover:opacity-95 transition-opacity shadow-md">
            Start 14-Day Free Pro Trial
          </button>
</div>

<div className="rounded-3xl bg-surface-container-lowest p-8 shadow-sm flex flex-col justify-between gap-6">
<div className="flex flex-col gap-4">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">Career Accelerator</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">For professionals needing personal guidance, resume rewrites, and referral networks.</p>
<div className="flex items-baseline gap-1">
<span className="font-display-hero text-display-hero font-bold text-on-surface" id="accelerator-price">{annual ? "$49" : "$69"}</span>
<span className="font-body-sm text-body-sm text-outline" id="accelerator-period">{annual ? "/ mo (billed annually)" : "/ month"}</span>
</div>
<ul className="flex flex-col gap-2.5 pt-4 text-on-surface-variant font-body-sm text-body-sm">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Everything included in Pro Scholar</span>
</li>
<li className="flex items-center gap-2 font-medium text-on-surface">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Two 1-on-1 private mentor calls per month</span>
</li>
<li className="flex items-center gap-2 font-medium text-on-surface">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Technical resume &amp; portfolio rewrite</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Direct partner company hiring referrals</span>
</li>
</ul>
</div>
<button onClick={() => openPlan("accelerator", billing)} className="w-full py-3.5 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors">
            Apply for Accelerator
          </button>
</div>
</div>
</div>
</section>

)
  );
}

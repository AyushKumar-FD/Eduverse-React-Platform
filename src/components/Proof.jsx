import { useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useReveal } from '../hooks/useGsap';
import Faq from './Faq';


export default function Proof() {
  const { theme } = useTheme();
  const ref = useRef(null);
  useReveal(ref, theme);
  return (
theme === 'dark' ? (

<section ref={ref} id="reviews" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="flex flex-col gap-12">

<div className="flex flex-col gap-6">
<div>
<span className="font-label-sm text-label-sm text-indigo-400 font-bold uppercase tracking-wider">Learner Success</span>
<h2 className="font-headline-xl text-headline-xl text-white font-bold">From EduVerse to Leading Tech Companies</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">

<div className="p-6 rounded-3xl bg-surface-container border border-outline-variant/70 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="flex text-amber-400">
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<p className="font-body-md text-body-md text-white italic">
                “The live labs and AI feedback on code optimization cut my interview prep time in half. I transitioned from QA into a Staff Frontend role in under 4 months.”
              </p>
</div>
<div className="flex items-center gap-3 pt-3 border-t border-outline-variant/50">
<div className="w-10 h-10 rounded-full bg-primary text-white font-bold flex items-center justify-center">DL</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-white font-bold">David Liang</span>
<span className="font-body-sm text-[12px] text-outline">Software Engineer at Google</span>
</div>
</div>
</div>

<div className="p-6 rounded-3xl bg-surface-container border border-outline-variant/70 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="flex text-amber-400">
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<p className="font-body-md text-body-md text-white italic">
                “The Design Systems track was pure gold. The tokenization exercises mirror exactly what top product teams do at scale. Worth 10x the subscription cost.”
              </p>
</div>
<div className="flex items-center gap-3 pt-3 border-t border-outline-variant/50">
<div className="w-10 h-10 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center">MS</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-white font-bold">Maya Santos</span>
<span className="font-body-sm text-[12px] text-outline">Product Designer at Stripe</span>
</div>
</div>
</div>

<div className="p-6 rounded-3xl bg-surface-container border border-outline-variant/70 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="flex text-amber-400">
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<p className="font-body-md text-body-md text-white italic">
                “The gamified streaks kept me showing up every day before work. Having 1-on-1 access to a Staff mentor gave me the confidence to pass my system design loops.”
              </p>
</div>
<div className="flex items-center gap-3 pt-3 border-t border-outline-variant/50">
<div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center">TO</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-white font-bold">Tariq Osei</span>
<span className="font-body-sm text-[12px] text-outline">Cloud Architect at Microsoft</span>
</div>
</div>
</div>
</div>
</div>

<Faq />
</div>
</section>

) : (

<section ref={ref} id="reviews" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="flex flex-col gap-12">

<div className="flex flex-col gap-6">
<div>
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Learner Success</span>
<h2 className="font-headline-xl text-headline-xl text-on-surface font-bold">From EduVerse to Leading Tech Companies</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">

<div className="p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="flex text-tertiary-container">
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<p className="font-body-md text-body-md text-on-surface italic">
                “The live labs and AI feedback on code optimization cut my interview prep time in half. I transitioned from QA into a Staff Frontend role in under 4 months.”
              </p>
</div>
<div className="flex items-center gap-3 pt-3 border-t border-surface-container">
<div className="w-10 h-10 rounded-full bg-secondary text-white font-bold flex items-center justify-center">DL</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">David Liang</span>
<span className="font-body-sm text-[12px] text-outline">Software Engineer at Google</span>
</div>
</div>
</div>

<div className="p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="flex text-tertiary-container">
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<p className="font-body-md text-body-md text-on-surface italic">
                “The Design Systems track was pure gold. The tokenization exercises mirror exactly what top product teams do at scale. Worth 10x the subscription cost.”
              </p>
</div>
<div className="flex items-center gap-3 pt-3 border-t border-surface-container">
<div className="w-10 h-10 rounded-full bg-tertiary-container text-white font-bold flex items-center justify-center">MS</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">Maya Santos</span>
<span className="font-body-sm text-[12px] text-outline">Product Designer at Stripe</span>
</div>
</div>
</div>

<div className="p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="flex text-tertiary-container">
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
</div>
<p className="font-body-md text-body-md text-on-surface italic">
                “The gamified streaks kept me showing up every day before work. Having 1-on-1 access to a Staff mentor gave me the confidence to pass my system design loops.”
              </p>
</div>
<div className="flex items-center gap-3 pt-3 border-t border-surface-container">
<div className="w-10 h-10 rounded-full bg-primary text-white font-bold flex items-center justify-center">TO</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">Tariq Osei</span>
<span className="font-body-sm text-[12px] text-outline">Cloud Architect at Microsoft</span>
</div>
</div>
</div>
</div>
</div>

<Faq />
</div>
</section>

)
  );
}

import { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { useReveal, useStagger } from '../hooks/useGsap';
import QuizOptions from './QuizOptions';
import SpotlightCard from './ui/SpotlightCard';
import MIcon from './animate-ui/MIcon';

const QUIZ_BTN = {"light": "quiz-opt p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-left font-body-sm text-[12px] text-on-surface transition-colors", "dark": "quiz-opt p-2 rounded-lg bg-surface-container-high border border-outline-variant/60 hover:bg-surface-container-highest text-left font-body-sm text-[12px] text-white transition-colors"};
export default function Tools() {
  const { theme } = useTheme();
  const { goTo, setFilter, openAction, openAskAI } = useApp();
  const ref = useRef(null);
  useReveal(ref, theme);
  useStagger(ref, '.lg\\:grid-cols-3 > *', theme);
  return (
theme === 'dark' ? (

<section ref={ref} id="tools" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="flex flex-col gap-8">
<div className="text-center max-w-3xl mx-auto flex flex-col gap-2">
<span className="font-label-sm text-label-sm text-indigo-400 font-bold uppercase tracking-wider">Supercharged Study Suite</span>
<h2 className="font-headline-xl text-headline-xl text-white font-bold">Every Tool You Need to Learn 3x Faster</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Switch seamlessly between live classes, an instant AI mentor, interactive coding workspaces, and mock assessments.</p>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="live-classes" className="h-full rounded-3xl bg-surface-container border border-outline-variant/70 p-6 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-error-container/80 border border-error/30 text-error flex items-center justify-center shadow-lg shadow-error/10">
<span className="material-symbols-outlined text-[24px]">videocam</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold">Live Interactive Classes</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Scheduled cohort lectures with real-time screen-sharing, synchronized live code editing, and two-way voice Q&amp;A.
            </p>
<div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/60 flex flex-col gap-1.5 mt-2">
<span className="font-label-sm text-[11px] text-error font-bold uppercase">Upcoming Today • 5:00 PM EST</span>
<span className="font-label-md text-label-md text-white font-semibold">System Design Whiteboarding: Scalable Chat Apps</span>
<span className="font-body-sm text-[12px] text-outline">184 RSVPs • Lead Arch Vikram Nair</span>
</div>
</div>
<button onClick={() => openAction("liveRoom")} className="w-full py-2.5 rounded-xl bg-error hover:bg-red-600 text-white font-label-md text-label-md transition-colors flex items-center justify-center gap-2 shadow-lg shadow-error/20">
<span className="material-symbols-outlined text-[18px]">meeting_room</span>
<span>Join Live Room</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="ai-solver" className="h-full rounded-3xl bg-surface-container border border-outline-variant/70 p-6 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/10">
<MIcon name="smart_toy" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold">24/7 AI Doubt Solver</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Trained on course transcripts and official documentation. Ask anything and receive instant code visual explanations.
            </p>

<div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/60 flex flex-col gap-2 mt-1">
<div className="p-2 rounded-lg bg-surface-container-high text-white font-body-sm text-[12px] self-end max-w-[85%] border border-outline-variant/40">
                “Why use Vector DB instead of SQL for semantic search?”
              </div>
<div className="p-2 rounded-lg bg-indigo-950/60 border border-primary/40 text-indigo-200 font-body-sm text-[12px] self-start max-w-[95%]">
                🤖 <strong>AI Tutor:</strong> SQL searches for exact keyword matches. Vector embeddings capture high-dimensional conceptual similarity!
              </div>
</div>
</div>
<button onClick={openAskAI} className="w-full py-2.5 rounded-xl bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-white font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px] text-indigo-400">chat_bubble</span>
<span>Ask AI a Question</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="quizzes" className="h-full rounded-3xl bg-surface-container border border-outline-variant/70 p-6 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/10">
<MIcon name="quiz" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold">Interactive Quizzes &amp; Mocks</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Sharpen your instincts with gamified micro-quizzes. Instant feedback with score boosts and streak validation.
            </p>

<div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/60 flex flex-col gap-2 mt-1" id="interactive-quiz-box">
<span className="font-label-sm text-[11px] text-outline font-bold">QUICK TEST: REACT 18</span>
<p className="font-label-md text-label-md text-white font-medium">Which hook manages async side-effects in React?</p>
<QuizOptions btnClass={QUIZ_BTN[theme]} />
</div>
</div>
<button onClick={() => { setFilter("certs"); goTo("explore-catalog"); }} className="w-full py-2.5 rounded-xl bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-white font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px]">sports_score</span>
<span>View Full Mock Catalog</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="resources" className="h-full rounded-3xl bg-surface-container border border-outline-variant/70 p-6 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/10">
<MIcon name="menu_book" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold">Notes, Cheat Sheets &amp; Repos</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Download professionally crafted Notion summaries, PDF cheat-sheets, and starter GitHub boilerplate repositories.
            </p>
<div className="flex flex-col gap-2 mt-1">
<div className="p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/60 flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-rose-400 text-[18px]">picture_as_pdf</span>
<span className="font-label-md text-label-md text-white">Top 100 System Design Questions</span>
</div>
<span className="font-label-sm text-[11px] text-indigo-400 font-bold">PDF (4.2 MB)</span>
</div>
<div className="p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/60 flex items-center justify-between">
<div className="flex items-center gap-2">
<MIcon name="terminal" className="text-emerald-400 text-[18px]" />
<span className="font-label-md text-label-md text-white">Python Data Science Cheat Sheet</span>
</div>
<span className="font-label-sm text-[11px] text-indigo-400 font-bold">Notion Pack</span>
</div>
</div>
</div>
<button onClick={() => openAction("resources")} className="w-full py-2.5 rounded-xl bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-white font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<MIcon name="download" className="text-[18px]" />
<span>Browse 450+ Free Resources</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="mentorship" className="h-full rounded-3xl bg-surface-container border border-outline-variant/70 p-6 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/10">
<span className="material-symbols-outlined text-[24px]">support_agent</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold">1-on-1 Mentorship Calls</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Book private 30-minute career audits, portfolio reviews, and mock technical screenings with vetted engineering leads.
            </p>
<div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/60 flex items-center gap-3 mt-1">
<div className="w-11 h-11 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center font-bold text-indigo-300">
                SK
              </div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-white font-bold">Siddharth Kumar</span>
<span className="font-body-sm text-[12px] text-outline">Senior Staff Engineer • Meta</span>
<span className="font-label-sm text-[11px] text-indigo-400 font-semibold">Available Tomorrow, 3:00 PM</span>
</div>
</div>
</div>
<button onClick={() => openAction("mentor")} className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-label-md text-label-md transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/25">
<MIcon name="calendar_month" className="text-[18px]" />
<span>Book 30-min Strategy Call</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="community" className="h-full rounded-3xl bg-surface-container border border-outline-variant/70 p-6 shadow-xl flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10">
<MIcon name="forum" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold">Peer Study Hub &amp; Forums</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Collaborate in study rooms, share mock interview recordings, and get code reviews from global peers.
            </p>
<div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/60 flex flex-col gap-1.5 mt-1">
<div className="flex items-center gap-1.5 text-amber-400 font-label-sm text-[11px]">
<MIcon name="local_fire_department" className="text-[14px]" />
<span>TRENDING IN COMMUNITY</span>
</div>
<span className="font-label-md text-label-md text-white font-semibold line-clamp-1">How I prepared for Google L5 interview in 3 months</span>
<span className="font-body-sm text-[12px] text-outline">142 replies • 28 shared code solutions</span>
</div>
</div>
<button onClick={() => openAction("lounge")} className="w-full py-2.5 rounded-xl bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-white font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px]">group_add</span>
<span>Join Study Lounge</span>
</button>
</div></SpotlightCard>
</div>
</div>
</section>

) : (

<section ref={ref} id="tools" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="flex flex-col gap-8">
<div className="text-center max-w-3xl mx-auto flex flex-col gap-2">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Supercharged Study Suite</span>
<h2 className="font-headline-xl text-headline-xl text-on-surface font-bold">Every Tool You Need to Learn 3x Faster</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Switch seamlessly between live classes, an instant AI mentor, interactive coding workspaces, and mock assessments.</p>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="live-classes" className="h-full rounded-3xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-error-container text-error flex items-center justify-center">
<span className="material-symbols-outlined text-[24px]">videocam</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Live Interactive Classes</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Scheduled cohort lectures with real-time screen-sharing, synchronized live code editing, and two-way voice Q&amp;A.
            </p>
<div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-1.5 mt-2">
<span className="font-label-sm text-[11px] text-error font-bold uppercase">Upcoming Today • 5:00 PM EST</span>
<span className="font-label-md text-label-md text-on-surface font-semibold">System Design Whiteboarding: Scalable Chat Apps</span>
<span className="font-body-sm text-[12px] text-outline">184 RSVPs • Lead Arch Vikram Nair</span>
</div>
</div>
<button onClick={() => openAction("liveRoom")} className="w-full py-2.5 rounded-xl bg-error text-on-error font-label-md text-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px]">meeting_room</span>
<span>Join Live Room</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="ai-solver" className="h-full rounded-3xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center">
<MIcon name="smart_toy" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">24/7 AI Doubt Solver</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Trained on course transcripts and official documentation. Ask anything and receive instant code visual explanations.
            </p>

<div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-2 mt-1">
<div className="p-2 rounded-lg bg-surface-container text-on-surface font-body-sm text-[12px] self-end max-w-[85%]">
                “Why use Vector DB instead of SQL for semantic search?”
              </div>
<div className="p-2 rounded-lg bg-secondary-fixed/50 text-on-surface font-body-sm text-[12px] self-start max-w-[95%]">
                🤖 <strong>AI Tutor:</strong> SQL searches for exact keyword matches. Vector embeddings capture high-dimensional conceptual similarity!
              </div>
</div>
</div>
<button onClick={openAskAI} className="w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">chat_bubble</span>
<span>Ask AI a Question</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="quizzes" className="h-full rounded-3xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-tertiary-fixed text-tertiary-container flex items-center justify-center">
<MIcon name="quiz" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Interactive Quizzes &amp; Mocks</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Sharpen your instincts with gamified micro-quizzes. Instant feedback with score boosts and streak validation.
            </p>

<div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2 mt-1" id="interactive-quiz-box">
<span className="font-label-sm text-[11px] text-outline font-bold">QUICK TEST: REACT 18</span>
<p className="font-label-md text-label-md text-on-surface">Which hook manages async side-effects in React?</p>
<QuizOptions btnClass={QUIZ_BTN[theme]} />
</div>
</div>
<button onClick={() => { setFilter("certs"); goTo("explore-catalog"); }} className="w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px]">sports_score</span>
<span>View Full Mock Catalog</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="resources" className="h-full rounded-3xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-surface-container text-primary flex items-center justify-center">
<MIcon name="menu_book" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Notes, Cheat Sheets &amp; Repos</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Download professionally crafted Notion summaries, PDF cheat-sheets, and starter GitHub boilerplate repositories.
            </p>
<div className="flex flex-col gap-2 mt-1">
<div className="p-2.5 rounded-xl bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-error text-[18px]">picture_as_pdf</span>
<span className="font-label-md text-label-md text-on-surface">Top 100 System Design Questions</span>
</div>
<span className="font-label-sm text-[11px] text-secondary font-bold">PDF (4.2 MB)</span>
</div>
<div className="p-2.5 rounded-xl bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-2">
<MIcon name="terminal" className="text-primary text-[18px]" />
<span className="font-label-md text-label-md text-on-surface">Python Data Science Cheat Sheet</span>
</div>
<span className="font-label-sm text-[11px] text-secondary font-bold">Notion Pack</span>
</div>
</div>
</div>
<button onClick={() => openAction("resources")} className="w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<MIcon name="download" className="text-[18px]" />
<span>Browse 450+ Free Resources</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="mentorship" className="h-full rounded-3xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-secondary-fixed-dim text-on-secondary-fixed flex items-center justify-center">
<span className="material-symbols-outlined text-[24px]">support_agent</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">1-on-1 Mentorship Calls</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Book private 30-minute career audits, portfolio reviews, and mock technical screenings with vetted engineering leads.
            </p>
<div className="p-3.5 rounded-xl bg-surface-container-low flex items-center gap-3 mt-1">
<div className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center font-bold text-primary">
                SK
              </div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">Siddharth Kumar</span>
<span className="font-body-sm text-[12px] text-on-surface-variant">Senior Staff Engineer • Meta</span>
<span className="font-label-sm text-[11px] text-secondary font-semibold">Available Tomorrow, 3:00 PM</span>
</div>
</div>
</div>
<button onClick={() => openAction("mentor")} className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-colors flex items-center justify-center gap-2 shadow-sm">
<MIcon name="calendar_month" className="text-[18px]" />
<span>Book 30-min Strategy Call</span>
</button>
</div></SpotlightCard>

<SpotlightCard className="h-full" radius="rounded-3xl"><div id="community" className="h-full rounded-3xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between gap-4">
<div className="flex flex-col gap-3">
<div className="w-12 h-12 rounded-2xl bg-tertiary-fixed-dim text-tertiary flex items-center justify-center">
<MIcon name="forum" className="text-[24px]" />
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Peer Study Hub &amp; Forums</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Collaborate in study rooms, share mock interview recordings, and get code reviews from global peers.
            </p>
<div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-1.5 mt-1">
<div className="flex items-center gap-1.5 text-secondary font-label-sm text-[11px]">
<MIcon name="local_fire_department" className="text-[14px]" />
<span>TRENDING IN COMMUNITY</span>
</div>
<span className="font-label-md text-label-md text-on-surface font-semibold line-clamp-1">How I prepared for Google L5 interview in 3 months</span>
<span className="font-body-sm text-[12px] text-on-surface-variant">142 replies • 28 shared code solutions</span>
</div>
</div>
<button onClick={() => openAction("lounge")} className="w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px]">group_add</span>
<span>Join Study Lounge</span>
</button>
</div></SpotlightCard>
</div>
</div>
</section>

)
  );
}

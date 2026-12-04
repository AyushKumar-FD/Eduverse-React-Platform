import { useMemo, useRef } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import meta from '../../data/courseMeta.json';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { useReveal } from '../../hooks/useGsap';
import SpotlightCard from '../ui/SpotlightCard';
import TiltCard from '../ui/TiltCard';
import LottieIcon from '../ui/LottieIcon';
import Button from '../ui/Button';
import * as Cards from './courseCards';
import MIcon from '../animate-ui/MIcon';

const FILTER_UI = {
  "l": {
    "wrap": "flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none",
    "active": "catalog-filter-btn px-4 py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md whitespace-nowrap shadow-sm",
    "inactive": "catalog-filter-btn px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap transition-colors"
  },
  "d": {
    "wrap": "flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none",
    "active": "catalog-filter-btn px-4 py-2 rounded-full bg-primary text-white font-label-md text-label-md whitespace-nowrap shadow-md shadow-primary/25",
    "inactive": "catalog-filter-btn px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/60 text-on-surface-variant font-label-md text-label-md whitespace-nowrap transition-colors"
  }
};

const FILTERS = [
  ['all', 'All Courses'],
  ['ai', 'Tech & AI'],
  ['science', 'Science & Math'],
  ['business', 'Business & Leadership'],
  ['design', 'UI/UX Design'],
  ['certs', 'Exam Prep & Certs'],
];
const CAT_LABEL = { ai: 'Tech & AI', design: 'UI/UX Design', business: 'Business & Finance Leadership', certs: 'Exam Prep & Certs', science: 'Science & Math' };
const STOP = new Set(['and', 'the', 'for', 'of', 'in', 'a', 'me', 'to', 'how']);
const words = (s) => s.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean);

function relevance(course, tokens) {
  const hay = words(`${course.title} ${course.desc} ${CAT_LABEL[course.cat]}`);
  return tokens.reduce((n, t) => n + (hay.some((w) => w.startsWith(t)) ? 1 : 0), 0);
}

export default function Catalog() {
  const { filter, setFilter, query, setQuery, sort, setSort, enrolled, enroll, openPreview } = useApp();
  const { theme } = useTheme();
  const ref = useRef(null);
  useReveal(ref, theme);
  const ui = FILTER_UI[theme === 'dark' ? 'd' : 'l'];

  const list = useMemo(() => {
    const tokens = words(query).filter((t) => t.length > 1 && !STOP.has(t));
    let items = meta
      .filter((c) => filter === 'all' || c.cat === filter)
      .map((c) => ({ ...c, score: tokens.length ? relevance(c, tokens) : 0 }))
      .filter((c) => !tokens.length || c.score > 0);
    if (sort === 'rated') items = items.filter((c) => c.rating >= 4.8);
    // "Newly Released": the exports carry no dates, so later entries in the catalog count as newer
    const idx = (c) => meta.findIndex((m) => m.id === c.id);
    const order = {
      popular: (a, b) => b.reviews - a.reviews,
      rated: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      new: (a, b) => idx(b) - idx(a),
    };
    return items.sort((a, b) => b.score - a.score || order[sort](a, b));
  }, [filter, query, sort]);

  const reset = () => { setFilter('all'); setQuery(''); setSort('popular'); };

  const content = (
    <>
      <div className={ui.wrap} role="tablist" aria-label="Course categories">
        {FILTERS.map(([id, label]) => (
          <motion.button
            key={id} role="tab" aria-selected={filter === id} whileTap={{ scale: 0.95 }} onClick={() => setFilter(id)}
            className={filter === id ? ui.active : ui.inactive}
          >
            {label}
          </motion.button>
        ))}
      </div>

      {query && (
        <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
          <span>{list.length} result{list.length === 1 ? '' : 's'} for</span>
          <button onClick={() => setQuery('')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
            “{query}” <MIcon name="close" className="text-[14px]" />
          </button>
        </div>
      )}

      <LayoutGroup>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mt-2" id="course-cards-container">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((c, i) => {
              const Card = Cards[`Card${c.id}`];
              return (
                <motion.div
                  key={c.id} layout className="h-full"
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, delay: Math.min(i * 0.04, 0.2) }}
                >
                  <TiltCard className="h-full">
                    <SpotlightCard className="h-full">
                      <Card id={c.id} theme={theme} enrolled={enrolled.includes(c.id)} onPreview={openPreview} onEnroll={enroll} />
                    </SpotlightCard>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </LayoutGroup>

      {list.length === 0 && (
        <div className="flex flex-col items-center text-center gap-2 py-10">
          <LottieIcon name="pulse" size={110} loop />
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">No courses match yet</h3>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">Try another category or search term – new programs land every week.</p>
          <Button variant="soft" onClick={reset}>Clear filters</Button>
        </div>
      )}
    </>
  );

  return theme === 'dark' ? (

<section ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full" id="catalog">
<div className="flex flex-col gap-6">

<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
<div>
<span className="font-label-sm text-label-sm text-indigo-400 font-bold uppercase tracking-wider">Curated Curriculum</span>
<h2 className="font-headline-xl text-headline-xl text-white font-bold tracking-tight">Explore Top-Rated Programs</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Master modern tech stacks and career-defining skills taught by verified practitioners.</p>
</div>
<div className="flex items-center gap-2">
<label className="font-label-sm text-label-sm text-outline">Sort By:</label>
<select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-1.5 rounded-lg bg-surface-container border border-outline-variant text-white font-body-sm text-body-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-primary">
<option value="popular">Most Popular</option>
<option value="rated">Highest Rated (4.8+)</option>
<option value="new">Newly Released</option>
</select>
</div>
</div>


{content}
</div>
</section>
  ) : (

<section ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full" id="catalog">
<div className="flex flex-col gap-6">

<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
<div>
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Curated Curriculum</span>
<h2 className="font-headline-xl text-headline-xl text-on-surface font-bold tracking-tight">Explore Top-Rated Programs</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Master modern tech stacks and career-defining skills taught by verified practitioners.</p>
</div>
<div className="flex items-center gap-2">
<label className="font-label-sm text-label-sm text-outline">Sort By:</label>
<select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-body-sm text-body-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-secondary">
<option value="popular">Most Popular</option>
<option value="rated">Highest Rated (4.8+)</option>
<option value="new">Newly Released</option>
</select>
</div>
</div>


{content}
</div>
</section>
  );
}

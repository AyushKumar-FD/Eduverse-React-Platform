import { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import Toggle from '../../components/ui/Toggle';
import Button from '../../components/ui/Button';

/*
 * The Stitch exports only draw the "Personal Information" tab. The other four tabs are composed here from the
 * same card / label / toggle styles so the segmented navigation is fully functional.
 */
const Head = ({ icon, title, sub }) => (
  <div className="flex items-center gap-3 mb-5">
    <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center"><span className="material-symbols-outlined text-[22px]">{icon}</span></div>
    <div><h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{title}</h2><p className="font-body-sm text-body-sm text-on-surface-variant">{sub}</p></div>
  </div>
);
const Row = ({ title, sub, children }) => (
  <div className="flex items-center justify-between gap-4 py-3.5 border-t border-outline-variant/40 first:border-t-0">
    <div className="min-w-0"><p className="font-label-md text-label-md text-on-surface">{title}</p>{sub && <p className="font-body-sm text-[12px] text-outline">{sub}</p>}</div>
    {children}
  </div>
);

function Academic({ cardCls }) {
  const { toast } = useApp();
  const [goal, setGoal] = useState(8);
  const [interests, setInterests] = useState(['LLM Systems', 'Backend']);
  const SKILLS = [['Python', 92], ['Frontend / React', 81], ['Systems design', 74], ['LLM engineering', 68]];
  const ALL = ['LLM Systems', 'Backend', 'Data Science', 'Product', 'Design', 'Cloud'];
  return (
    <section className={cardCls}>
      <Head icon="psychology" title="Academic & Skills" sub="Your current track, verified skill levels and weekly study goal" />
      <div className="p-4 rounded-2xl bg-surface-container-low mb-5">
        <div className="flex items-center justify-between"><span className="font-label-md text-label-md text-on-surface">Full-Stack AI Engineering Fellowship</span><span className="font-code-stat text-code-stat text-secondary">68%</span></div>
        <div className="h-2 rounded-full bg-surface-container-high mt-2 overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: '68%' }} transition={{ duration: 1, ease: 'easeOut' }} className="h-full rounded-full bg-secondary" /></div>
      </div>
      <div className="flex flex-col gap-3 mb-5">
        {SKILLS.map(([n, v]) => (
          <div key={n}>
            <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1"><span>{n}</span><span>{v}</span></div>
            <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} className="h-full rounded-full bg-primary-container" /></div>
          </div>
        ))}
      </div>
      <p className="font-label-md text-label-md text-on-surface mb-2">Interests</p>
      <div className="flex flex-wrap gap-2 mb-5">
        {ALL.map((i) => { const on = interests.includes(i); return (
          <button key={i} onClick={() => setInterests((l) => (on ? l.filter((x) => x !== i) : [...l, i]))} aria-pressed={on} className={`px-3 py-1.5 rounded-full font-label-sm text-label-sm transition-colors ${on ? 'bg-secondary text-on-secondary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}>{i}</button>
        ); })}
      </div>
      <div className="flex items-center justify-between"><label htmlFor="goal" className="font-label-md text-label-md text-on-surface">Weekly study goal</label><span className="font-code-stat text-code-stat text-secondary">{goal} h / week</span></div>
      <input id="goal" type="range" min="2" max="20" value={goal} onChange={(e) => setGoal(+e.target.value)} className="w-full accent-secondary mt-2" />
      <div className="flex justify-end mt-4"><Button onClick={() => toast({ title: 'Study goal saved', body: `${goal} hours per week · ${interests.length} interests`, tone: 'success' })}>Save preferences</Button></div>
    </section>
  );
}

function Security({ cardCls }) {
  const { toast } = useApp();
  const [tfa, setTfa] = useState(true);
  const [sessions, setSessions] = useState([
    { id: 1, device: 'MacBook Pro · Chrome', place: 'San Francisco, CA', now: true },
    { id: 2, device: 'iPhone 15 · EduVerse app', place: 'San Francisco, CA' },
    { id: 3, device: 'Windows · Edge', place: 'Austin, TX' },
  ]);
  const codes = () => {
    const txt = 'EduVerse recovery codes\n' + Array.from({ length: 8 }, () => Math.random().toString(36).slice(2, 7).toUpperCase() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase()).join('\n');
    const url = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'eduverse-recovery-codes.txt' });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 500);
    toast({ title: 'Recovery codes downloaded', body: 'Store them somewhere safe.', tone: 'success' });
  };
  return (
    <section className={cardCls}>
      <Head icon="shield" title="Security & Login" sub="Two-factor authentication, sessions and recovery" />
      <Row title="Two-factor authentication" sub={tfa ? 'Authenticator app enforcing all sessions' : 'Off — your account is less protected'}><Toggle checked={tfa} onChange={(v) => { setTfa(v); toast({ title: v ? '2FA enabled' : '2FA disabled', tone: v ? 'success' : 'error' }); }} label="Two-factor authentication" /></Row>
      <Row title="Password" sub="Updated 45 days ago"><Button size="sm" variant="soft" onClick={() => toast({ title: 'Password reset link sent', tone: 'success' })}>Change</Button></Row>
      <Row title="Recovery codes" sub="Use when you lose your authenticator"><Button size="sm" variant="ghost" onClick={codes}>Download</Button></Row>
      <p className="font-label-md text-label-md text-on-surface mt-5 mb-1">Active sessions</p>
      {sessions.map((s) => (
        <Row key={s.id} title={s.device} sub={`${s.place}${s.now ? ' · This device' : ''}`}>
          {s.now ? <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-[11px]">Current</span>
            : <Button size="sm" variant="ghost" onClick={() => { setSessions((l) => l.filter((x) => x.id !== s.id)); toast({ title: 'Signed out', body: s.device, tone: 'info' }); }}>Sign out</Button>}
        </Row>
      ))}
    </section>
  );
}

function Billing({ cardCls }) {
  const { openPlan, toast } = useApp();
  const INV = [['Nov 2026', '$19.00'], ['Oct 2026', '$19.00'], ['Sep 2026', '$19.00']];
  return (
    <section className={cardCls}>
      <Head icon="credit_card" title="Billing & Subscriptions" sub="Plan, payment method and invoices" />
      <div className="p-4 rounded-2xl bg-secondary-fixed/50 flex items-center justify-between gap-4 mb-4">
        <div><p className="font-label-md text-label-md text-on-surface">Pro Scholar · billed annually</p><p className="font-body-sm text-[12px] text-on-surface-variant">$19 / month · renews Dec 14</p></div>
        <Button size="sm" onClick={() => openPlan('pro', 'annual')}>Change plan</Button>
      </div>
      <Row title="Payment method" sub="Visa ending 4242 · expires 08/28"><Button size="sm" variant="ghost" onClick={() => toast({ title: 'Payment method', body: 'Card updates open a secure checkout in production.', tone: 'info' })}>Update</Button></Row>
      <p className="font-label-md text-label-md text-on-surface mt-5 mb-1">Invoices</p>
      {INV.map(([m, a]) => (
        <Row key={m} title={m} sub={`${a} · Paid`}><Button size="sm" variant="ghost" onClick={() => toast({ title: `Invoice ${m} downloaded`, tone: 'success' })}>PDF</Button></Row>
      ))}
    </section>
  );
}

function Notifications({ cardCls }) {
  const { toast } = useApp();
  const [prefs, setPrefs] = useState({ live: true, streak: true, digest: true, mentor: true, product: false });
  const [freq, setFreq] = useState('weekly');
  const ITEMS = [['live', 'Live class reminders', '10 minutes before a class you reserved'], ['streak', 'Streak nudges', 'When you are about to lose your streak'], ['digest', 'Weekly insights email', 'Curated lessons and leaderboard moves'], ['mentor', 'Mentor replies', 'Answers to your questions and reviews'], ['product', 'Product updates', 'New courses and features']];
  return (
    <section className={cardCls}>
      <Head icon="tune" title="Notifications & Preferences" sub="Choose what reaches you, and how often" />
      {ITEMS.map(([k, t, s]) => <Row key={k} title={t} sub={s}><Toggle checked={prefs[k]} onChange={(v) => setPrefs((p) => ({ ...p, [k]: v }))} label={t} /></Row>)}
      <Row title="Digest frequency"><select value={freq} onChange={(e) => setFreq(e.target.value)} className="px-3 py-2 rounded-xl bg-surface-container-low text-on-surface font-body-sm text-body-sm border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-secondary/40"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></Row>
      <div className="flex justify-end mt-4"><Button variant="soft" onClick={() => toast({ title: 'Test notification', body: 'This is how EduVerse alerts will look.', tone: 'info' })}>Send test notification</Button></div>
    </section>
  );
}

export default function TabPanels({ tab, cardCls }) {
  const View = { academic: Academic, security: Security, billing: Billing, notifications: Notifications }[tab];
  return <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}><View cardCls={cardCls} /></motion.div>;
}

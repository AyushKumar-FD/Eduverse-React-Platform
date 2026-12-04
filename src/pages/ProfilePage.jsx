import { Fragment, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { downloadCertificatePdf } from '../lib/certificatePdf';
import TabPanels from './profile/TabPanels';
import MediaModal from './profile/MediaModal';
import MIcon from '../components/animate-ui/MIcon';

const CARD_LIGHT = "rounded-3xl bg-surface-container-lowest p-6 sm:p-8 shadow-sm space-y-6";
const CARD_DARK = "relative rounded-2xl bg-surface-container/85 backdrop-blur-xl shadow-xl overflow-hidden mb-8";

const ptNow = () => {
  try { return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date()); }
  catch { return '--:--'; }
};
const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export default function ProfilePage() {
  const { theme } = useTheme();
  const { profile, updateProfile, xpEarned, toast, awardXp } = useApp();
  const CARD = theme === 'dark' ? CARD_DARK : CARD_LIGHT;
  const formRef = useRef(null);
  const [tab, setTab] = useState('personal');
  const [formKey, setFormKey] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [liveName, setLiveName] = useState(profile.display);
  const [bioLen, setBioLen] = useState(132);
  const [saveState, setSaveState] = useState('idle');
  const [savedAt, setSavedAt] = useState('Today at 2:15 PM');
  const [ptTime, setPtTime] = useState(ptNow);
  const [media, setMedia] = useState(null); // null | 'avatar' | 'banner'
  const [publicView, setPublicView] = useState(false);
  const [githubLinked, setGithubLinked] = useState(false);
  const [discord, setDiscord] = useState(false);

  useEffect(() => { const id = setInterval(() => setPtTime(ptNow()), 30000); return () => clearInterval(id); }, []);
  useEffect(() => { setLiveName(profile.display); }, [profile.display]);

  const strength = Math.min(100, 85 + (githubLinked ? 15 : 0));
  const avatarStyle = profile.avatarTransform ? { transform: profile.avatarTransform } : undefined;
  const openMedia = (which) => setMedia(which);

  const onFormInput = (e) => {
    setDirty(true);
    const id = e.target.id;
    if (id === 'input-display-name' || id === 'display_name') setLiveName(e.target.value || profile.display);
    if (id === 'input-bio' || id === 'bio_statement') setBioLen(e.target.value.length);
  };
  const focusForm = () => {
    setTab('personal');
    setTimeout(() => { const el = formRef.current?.querySelector('input'); el?.scrollIntoView({ behavior: 'smooth', block: 'center' }); el?.focus({ preventScroll: true }); }, 60);
  };
  const saveForm = () => {
    if (saveState === 'saving') return;
    const root = formRef.current;
    const first = root?.querySelector('#input-first-name, #legal_first_name')?.value.trim();
    const last = root?.querySelector('#input-last-name, #legal_last_name')?.value.trim();
    const display = root?.querySelector('#input-display-name, #display_name')?.value.trim();
    const recovery = root?.querySelector('#recovery_email, input[type="email"]:not([readonly])');
    if (!first || !last) { toast({ title: 'Name required', body: 'First and last name cannot be empty.', tone: 'error' }); return; }
    if (recovery && recovery.value && !/^\S+@\S+\.\S+$/.test(recovery.value)) { toast({ title: 'Check your recovery email', body: 'That address does not look valid.', tone: 'error' }); return; }
    setSaveState('saving');
    setTimeout(() => {
      updateProfile({ first, last, display: display || `${first} ${last}` });
      setSavedAt(`Today at ${clock()}`);
      setDirty(false);
      setSaveState('saved');
      toast({ title: 'Profile saved', body: 'Your changes are live across EduVerse.', tone: 'success' });
      setTimeout(() => setSaveState('idle'), 1800);
    }, 650);
  };
  const cancelForm = () => {
    if (!dirty) { toast({ title: 'Nothing to discard', tone: 'info', duration: 1800 }); return; }
    setFormKey((k) => k + 1); setDirty(false); setLiveName(profile.display); setBioLen(132);
    toast({ title: 'Changes discarded', tone: 'info', duration: 2200 });
  };
  const shareProfile = async () => {
    try { await navigator.clipboard.writeText(window.location.href); } catch { /* clipboard may be blocked */ }
    toast({ title: 'Profile link copied', body: 'Anyone with the link can open your public profile.', tone: 'success' });
  };
  const downloadCard = () => {
    downloadCertificatePdf({ name: profile.display, course: 'AI Learning Fellow - Cohort 04', issued: '2026', id: 'EV-98214-ALX' });
    toast({ title: 'Fellowship card downloaded', tone: 'success' });
  };
  const linkGithub = () => {
    if (githubLinked) { toast({ title: 'GitHub already linked', tone: 'info', duration: 1800 }); return; }
    setGithubLinked(true);
    awardXp(150, 'Linked GitHub — profile strength now 100%');
  };
  const toggleDiscord = () => { setDiscord((d) => !d); toast({ title: discord ? 'Discord unlinked' : 'Discord linked', body: 'Study Hub Voice', tone: discord ? 'info' : 'success' }); };
  const changePassword = () => toast({ title: 'Password reset link sent', body: 'Check your primary email to choose a new password.', tone: 'success' });
  const togglePrivacy = (k, on) => toast({ title: k === 'email' ? (on ? 'Email now public' : 'Email hidden') : (on ? 'Visible to recruiters' : 'Hidden from recruiters'), tone: 'info', duration: 1800 });

  return (
    <>
      <AnimatePresence>
        {publicView && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-secondary text-on-secondary">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-2.5 flex items-center justify-between gap-4 font-label-md text-label-md">
              <span className="flex items-center gap-2"><MIcon name="visibility" className="text-[18px]" />Public view — visitors see your name, headline and badges only.</span>
              <button onClick={() => setPublicView(false)} className="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 transition-colors">Exit preview</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-space-xl">
        {theme === 'dark' ? (
          <div className="flex flex-col w-full">
            <div className="relative w-full overflow-hidden pb-16">

              <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[130px] neon-orb-1"></div>
              <div className="pointer-events-none absolute top-48 right-12 h-80 w-80 rounded-full bg-secondary/15 blur-[120px] neon-orb-2"></div>
              <div className="pointer-events-none absolute top-[700px] left-10 h-72 w-72 rounded-full bg-tertiary/10 blur-[110px] neon-orb-3"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">

                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <nav className="flex items-center gap-2 font-label-md text-label-md text-outline">
                    <a className="hover:text-primary transition-colors flex items-center gap-1.5" href="#">
                      <MIcon name="school" className="text-[16px]" />
                      <span>Dashboard</span>
                    </a>
                    <span className="text-outline-variant font-normal">/</span>
                    <span className="text-outline">Learner Settings</span>
                    <span className="text-outline-variant font-normal">/</span>
                    <span className="text-on-surface font-semibold">User Profile</span>
                  </nav>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high shadow-sm text-tertiary font-label-sm text-label-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
                      </span>
                      <span>All Cloud Credentials Synchronized</span>
                    </div>
                    <span className="font-code-stat text-code-stat text-outline hidden md:inline">UID: #EV-98214-ALX</span>
                  </div>
                </div>

                <section className="relative rounded-2xl bg-surface-container/85 backdrop-blur-xl shadow-xl overflow-hidden mb-8">

                  <div className={`h-32 sm:h-40 w-full relative overflow-hidden ${profile.banner.kind === "gradient" ? profile.banner.value : ""}`} style={profile.banner.kind === "image" ? { backgroundImage: `url(${profile.banner.value})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-sm text-label-sm flex items-center gap-1 shadow-sm">
                        <MIcon name="auto_awesome" className="text-[14px]" />
                        <span>AI Learning Fellow Cohort 04</span>
                      </span>
                    </div>
                  </div>
                  <div className="px-6 sm:px-8 pb-8 pt-0 -mt-14 sm:-mt-16 relative">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">

                      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">

                        <div className="relative group shrink-0">
                          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-2xl bg-surface-container-lowest relative">
                            <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="High quality professional portrait of Alex Vance, a mixed-race male software engineer with short dark curls and warm approachable smile, studio lighting, wearing dark tech apparel, indigo and dark cyan ambient bokeh highlights." src={profile.avatar} style={avatarStyle} />
                            <div onClick={() => openMedia("avatar")} role="button" tabIndex={0} className="absolute inset-0 bg-surface-container-lowest/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" id="avatarOverlayTrigger">
                              <MIcon name="photo_camera" className="text-white text-[24px]" />
                            </div>
                          </div>
                          <button onClick={() => openMedia("avatar")} aria-label="Change profile photo" className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-primary text-on-primary shadow-lg hover:bg-primary-container transition-all flex items-center justify-center group-hover:scale-110" type="button" id="openAvatarModalBtn">
                            <MIcon name="edit" className="text-[16px]" />
                          </button>
                        </div>

                        <div className="flex flex-col gap-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">{liveName}</h1>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-container text-on-surface font-label-sm text-label-sm shadow-sm">
                              <span className="material-symbols-outlined text-[14px] text-tertiary" style={{ fontVariationSettings: "\"FILL\" 1" }}>verified</span>
                              <span>Stanford Fellow</span>
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-surface-container-high text-outline font-label-sm text-label-sm">He / Him</span>
                          </div>
                          <p className="font-body-md text-body-md text-on-surface-variant font-medium">
                            Full-Stack AI Engineering Fellow • Stanford Online Center for Professional Dev
                          </p>
                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 pt-1 font-body-sm text-body-sm text-outline">
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-[15px] text-secondary">location_on</span>
                              <span>San Francisco, CA</span>
                            </span>
                            <span className="text-outline-variant">•</span>
                            <span className="flex items-center gap-1">
                              <MIcon name="schedule" className="text-[15px] text-outline" />
                              <span>{ptTime} (PT)</span>
                            </span>
                            <span className="text-outline-variant">•</span>
                            <span className="inline-flex items-center gap-1.5 text-tertiary font-medium">
                              <span className="h-2 w-2 rounded-full bg-tertiary shadow-sm"></span>
                              <span>Active in LLM Systems Lab</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <a onClick={(e) => { e.preventDefault(); setPublicView(true); }} className="px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-md text-label-md transition-colors flex items-center gap-1.5 shadow-sm" href="#">
                          <MIcon name="visibility" className="text-[18px] text-outline" />
                          <span>Public View</span>
                        </a>
                        <button onClick={shareProfile} className="px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-md text-label-md transition-colors flex items-center gap-1.5 shadow-sm" type="button">
                          <MIcon name="share" className="text-[18px] text-outline" />
                          <span>Share Profile</span>
                        </button>
                        <button onClick={downloadCard} className="px-5 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md transition-all shadow-md shadow-primary/30 flex items-center gap-1.5" type="button">
                          <span className="material-symbols-outlined text-[18px]">badge</span>
                          <span>Fellowship Card</span>
                        </button>
                      </div>
                    </div>

                    <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 rounded-xl bg-surface-container-lowest/80 shadow-inner">
                      <div className="flex items-center gap-3 p-2 rounded-lg bg-surface-container-low/50">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-400 shrink-0">
                          <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "\"FILL\" 1" }}>local_fire_department</span>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-headline-sm text-headline-sm text-on-surface font-bold">14 Days</span>
                          <span className="font-label-sm text-label-sm text-outline truncate">Active Streak</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 rounded-lg bg-surface-container-low/50">
                        <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary shrink-0">
                          <span className="material-symbols-outlined text-[22px]">military_tech</span>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-headline-sm text-headline-sm text-on-surface font-bold">{(2850 + xpEarned).toLocaleString("en-US")} XP</span>
                          <span className="font-label-sm text-label-sm text-secondary truncate">Sapphire Division Tier</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 rounded-lg bg-surface-container-low/50">
                        <div className="w-10 h-10 rounded-xl bg-tertiary/15 flex items-center justify-center text-tertiary shrink-0">
                          <MIcon name="workspace_premium" className="text-[22px]" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-headline-sm text-headline-sm text-on-surface font-bold">4 Badges</span>
                          <span className="font-label-sm text-label-sm text-outline truncate">Verified Micro-Certs</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 rounded-lg bg-surface-container-low/50">
                        <div className="w-10 h-10 rounded-xl bg-secondary-container/30 flex items-center justify-center text-secondary shrink-0">
                          <MIcon name="terminal" className="text-[22px]" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-headline-sm text-headline-sm text-on-surface font-bold">24 Active</span>
                          <span className="font-label-sm text-label-sm text-outline truncate">Modules &amp; Labs</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <div className="w-full mb-8 overflow-x-auto pb-2">
                  <div className="flex items-center gap-2 p-1.5 rounded-xl bg-surface-container-low shadow-sm min-w-max">
                    <button className={tab === "personal" ? "relative px-4 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-label-md text-label-md shadow-sm transition-all flex items-center gap-2" : "px-4 py-2.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all flex items-center gap-2"} onClick={() => setTab("personal")} aria-pressed={tab === "personal"} type="button">
                      <MIcon name="person" className="text-[18px] text-primary" />
                      <span>Personal Information</span>
                      <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"></span>
                    </button>
                    <button className={tab === "academic" ? "relative px-4 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-label-md text-label-md shadow-sm transition-all flex items-center gap-2" : "px-4 py-2.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all flex items-center gap-2"} onClick={() => setTab("academic")} aria-pressed={tab === "academic"} type="button">
                      <MIcon name="psychology" className="text-[18px]" />
                      <span>Academic &amp; Skills</span>
                    </button>
                    <button className={tab === "security" ? "relative px-4 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-label-md text-label-md shadow-sm transition-all flex items-center gap-2" : "px-4 py-2.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all flex items-center gap-2"} onClick={() => setTab("security")} aria-pressed={tab === "security"} type="button">
                      <MIcon name="lock" className="text-[18px]" />
                      <span>Security &amp; Login</span>
                    </button>
                    <button className={tab === "billing" ? "relative px-4 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-label-md text-label-md shadow-sm transition-all flex items-center gap-2" : "px-4 py-2.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all flex items-center gap-2"} onClick={() => setTab("billing")} aria-pressed={tab === "billing"} type="button">
                      <MIcon name="credit_card" className="text-[18px]" />
                      <span>Billing &amp; Subscriptions</span>
                    </button>
                    <button className={tab === "notifications" ? "relative px-4 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-label-md text-label-md shadow-sm transition-all flex items-center gap-2" : "px-4 py-2.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all flex items-center gap-2"} onClick={() => setTab("notifications")} aria-pressed={tab === "notifications"} type="button">
                      <span className="material-symbols-outlined text-[18px]">tune</span>
                      <span>Notifications &amp; Preferences</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-20">

                  <div ref={formRef} onInput={onFormInput} className="lg:col-span-8 flex flex-col gap-8 min-w-0">{tab === "personal" ? (<Fragment key={formKey}>

                    <div className="rounded-2xl bg-surface-container p-6 sm:p-8 shadow-xl relative">
                      <div className="flex items-start justify-between gap-4 pb-6">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">Personal Details</h2>
                          </div>
                          <p className="font-body-sm text-body-sm text-outline">
                            Update your canonical student record, academic directory identity, and public credentials.
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-md bg-surface-container-high text-outline-variant font-label-sm text-label-sm">
                          Step 1 of 3
                        </span>
                      </div>
                      <form className="flex flex-col gap-6 pt-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface flex items-center gap-1.5" htmlFor="legal_first_name">
                              <span>Legal First Name</span>
                              <span className="text-error font-bold">*</span>
                            </label>
                            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="legal_first_name" type="text" defaultValue="Alex" />
                          </div>

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface flex items-center gap-1.5" htmlFor="legal_last_name">
                              <span>Legal Last Name</span>
                              <span className="text-error font-bold">*</span>
                            </label>
                            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="legal_last_name" type="text" defaultValue="Vance" />
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="display_name">Preferred Display Name</label>
                            <span className="font-body-sm text-[12px] text-outline">Shown on forum posts &amp; peer cohorts</span>
                          </div>
                          <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="display_name" type="text" defaultValue="Alex Vance" />
                          <p className="font-body-sm text-[12px] text-outline">Visible to mentors, peer reviewers, and live seminar leaderboards.</p>
                        </div>

                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="bio_statement">Professional Bio &amp; Focus Area</label>
                            <span className="font-code-stat text-code-stat text-outline"><span id="charCount">{bioLen}</span> / 240 chars</span>
                          </div>
                          <textarea maxLength={240} className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner resize-none" id="bio_statement" rows="3" defaultValue={"Full-Stack Engineer transitioning into Applied AI & LLM Systems. Currently exploring vector search, RAG pipelines, and autonomous agents."} />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="pronouns_select">Pronouns</label>
                            <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="pronouns_select" defaultValue={"he"}>
                              <option value="he">He / Him / His</option>
                              <option value="she">She / Her / Hers</option>
                              <option value="they">They / Them / Theirs</option>
                              <option value="custom">Self-describe / Other</option>
                            </select>
                          </div>

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="dob_input">Date of Birth</label>
                            <div className="relative flex items-center">
                              <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="dob_input" type="text" defaultValue="March 14, 1996" />
                              <MIcon name="calendar_month" className="absolute left-3 text-[18px] text-outline pointer-events-none" />
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>

                    <div className="rounded-2xl bg-surface-container p-6 sm:p-8 shadow-xl relative">
                      <div className="flex items-start justify-between gap-4 pb-6">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-secondary"></span>
                            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">Contact &amp; Communication</h2>
                          </div>
                          <p className="font-body-sm text-body-sm text-outline">
                            Channels used for certification credentialing notices, mentor syncs, and emergency system pings.
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-md bg-surface-container-high text-outline-variant font-label-sm text-label-sm">
                          Step 2 of 3
                        </span>
                      </div>
                      <div className="flex flex-col gap-6 pt-6">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                              <span className="material-symbols-outlined text-[20px]">alternate_email</span>
                            </div>
                            <div className="flex flex-col min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-label-md text-label-md text-on-surface font-semibold truncate">alex.vance@eduverse.io</span>
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tertiary-container text-tertiary font-label-sm text-[10px]">
                                  <MIcon name="verified" className="text-[12px]" />
                                  <span>Verified</span>
                                </span>
                              </div>
                              <span className="font-body-sm text-body-sm text-outline">Primary student record &amp; Stanford fellowship channel</span>
                            </div>
                          </div>
                          <button className="px-3.5 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-md text-label-md transition-colors shrink-0" type="button">
                            Change Email
                          </button>
                        </div>

                        <div className="flex flex-col gap-2">
                          <label className="font-label-md text-label-md text-on-surface" htmlFor="recovery_email">Secondary / Recovery Email</label>
                          <div className="relative flex items-center">
                            <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="recovery_email" type="email" defaultValue="a.vance.dev@gmail.com" />
                            <MIcon name="mail" className="absolute left-3 text-[18px] text-outline pointer-events-none" />
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                              <span className="material-symbols-outlined text-[20px]">smartphone</span>
                            </div>
                            <div className="flex flex-col min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">+1 (415) 892-4410</span>
                                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-outline font-label-sm text-[10px]">SMS Enabled</span>
                              </div>
                              <span className="font-body-sm text-body-sm text-outline">Used for critical cohort lab schedules and 2FA authentication</span>
                            </div>
                          </div>

                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input defaultChecked className="sr-only peer" type="checkbox" />
                            <div className="w-11 h-6 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary shadow-inner"></div>
                          </label>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="timezone_select">Primary Timezone</label>
                            <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="timezone_select" defaultValue={"Pacific Time (PT) \u2014 UTC-7 (San Francisco)"}>
                              <option>Pacific Time (PT) — UTC-7 (San Francisco)</option>
                              <option>Eastern Time (ET) — UTC-4 (New York)</option>
                              <option>Central European Time (CET) — UTC+1 (Berlin)</option>
                              <option>India Standard Time (IST) — UTC+5:30 (Bangalore)</option>
                              <option>Japan Standard Time (JST) — UTC+9 (Tokyo)</option>
                            </select>
                          </div>

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="lang_select">Interface &amp; Lecture Language</label>
                            <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="lang_select" defaultValue={"English (US) \u2014 Default"}>
                              <option>English (US) — Default</option>
                              <option>English (UK)</option>
                              <option>Español (Latinoamérica)</option>
                              <option>Français (Canada)</option>
                              <option>Deutsch</option>
                              <option>日本語 (Japanese)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-surface-container p-6 sm:p-8 shadow-xl relative">
                      <div className="flex items-start justify-between gap-4 pb-6">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-tertiary"></span>
                            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">Residential &amp; Lab Logistics Address</h2>
                          </div>
                          <p className="font-body-sm text-body-sm text-outline">
                            Where physical micro-electronics lab kits, GPU testbeds, and hardcopy embossed diplomas are dispatched.
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-md bg-surface-container-high text-outline-variant font-label-sm text-label-sm">
                          Step 3 of 3
                        </span>
                      </div>
                      <div className="flex flex-col gap-5 pt-6">

                        <div className="flex flex-col gap-2">
                          <label className="font-label-md text-label-md text-on-surface" htmlFor="address_street">Street Address</label>
                          <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="address_street" type="text" defaultValue="742 Montgomery St, Suite 400" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="address_apt">Apt / Unit / Floor</label>
                            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="address_apt" type="text" defaultValue="Apt 12B" />
                          </div>

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="address_city">City</label>
                            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="address_city" type="text" defaultValue="San Francisco" />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="address_state">State / Province</label>
                            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="address_state" type="text" defaultValue="California (CA)" />
                          </div>

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="address_zip">ZIP / Postal Code</label>
                            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="address_zip" type="text" defaultValue="94111" />
                          </div>

                          <div className="flex flex-col gap-2">
                            <label className="font-label-md text-label-md text-on-surface" htmlFor="address_country">Country / Region</label>
                            <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all shadow-inner" id="address_country" defaultValue={"United States (USA)"}>
                              <option>United States (USA)</option>
                              <option>Canada</option>
                              <option>United Kingdom</option>
                              <option>Germany</option>
                              <option>Singapore</option>
                            </select>
                          </div>
                        </div>

                        <div className="mt-2 p-4 rounded-xl bg-surface-container-low flex items-start gap-3.5">
                          <input defaultChecked className="mt-1 rounded bg-surface-container-highest text-primary focus:ring-primary/40 focus:ring-offset-0 h-4 w-4 transition-colors" id="dispatch_check" type="checkbox" />
                          <label className="flex flex-col cursor-pointer" htmlFor="dispatch_check">
                            <span className="font-label-md text-label-md text-on-surface font-semibold">Lab Hardware &amp; Diploma Dispatch Opt-In</span>
                            <span className="font-body-sm text-body-sm text-outline">
                              Automatically use this canonical address for complimentary hardware kits, Raspberry Pi lab units, and Stanford embossed physical graduation certificates.
                            </span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="sticky bottom-4 z-30 p-4 sm:p-5 rounded-2xl bg-surface-container-high/95 backdrop-blur-xl shadow-2xl flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-outline font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
                        <span>Last saved: {savedAt}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={cancelForm} className="px-5 py-2.5 rounded-xl bg-surface-container text-outline hover:text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors" type="button">
                          Cancel
                        </button>
                        <button onClick={saveForm} disabled={saveState === "saving"} className="px-7 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md font-semibold transition-all shadow-lg shadow-primary/30 flex items-center gap-2" id="saveChangesBtn" type="button">{saveState === "saving" ? (<><MIcon name="sync" className="text-[18px] animate-spin" /><span>Saving...</span></>) : saveState === "saved" ? (<><MIcon name="done_all" className="text-[18px]" /><span>Saved!</span></>) : (<>
                          <span className="material-symbols-outlined text-[18px]">save</span>
                          <span>Save Changes</span>
                        </>)}</button>
                      </div>
                    </div>
                  </Fragment>) : (<TabPanels tab={tab} cardCls={CARD} />)}</div>

                  <div className="lg:col-span-4 flex flex-col gap-6 w-full">

                    <div className="rounded-2xl bg-surface-container p-6 shadow-xl relative overflow-hidden">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Profile Strength</h3>
                        <span className="px-2.5 py-1 rounded-full bg-tertiary-container text-tertiary font-label-sm text-label-sm font-semibold">
                          {strength}% Rank: Elite
                        </span>
                      </div>
                      <div className="flex items-center gap-5 my-4">

                        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle className="text-surface-container-highest" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                            <motion.circle className="text-primary transition-all duration-1000" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" initial={{ strokeDashoffset: 251.2 }} animate={{ strokeDashoffset: 251.2 * (1 - strength / 100) }} transition={{ duration: 1, ease: "easeOut" }} strokeLinecap="round" strokeWidth="8" />
                          </svg>
                          <div className="absolute flex flex-col items-center justify-center">
                            <span className="font-headline-sm text-headline-sm text-on-surface font-bold">{strength}%</span>
                            <span className="font-label-sm text-[10px] text-outline uppercase tracking-wider">Score</span>
                          </div>
                        </div>
                        <p className="font-body-sm text-body-sm text-outline">
                          Your profile is in the top 12% of Fellows. Complete GitHub sync to achieve 100% verified status.
                        </p>
                      </div>

                      <div className="flex flex-col gap-2.5 pt-3">
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low text-body-sm font-body-sm">
                          <div className="flex items-center gap-2 text-on-surface">
                            <span className="material-symbols-outlined text-[18px] text-tertiary" style={{ fontVariationSettings: "\"FILL\" 1" }}>check_circle</span>
                            <span>Verify Primary Email</span>
                          </div>
                          <span className="text-tertiary font-label-sm text-[11px] font-bold">Done</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low text-body-sm font-body-sm">
                          <div className="flex items-center gap-2 text-on-surface">
                            <span className="material-symbols-outlined text-[18px] text-tertiary" style={{ fontVariationSettings: "\"FILL\" 1" }}>check_circle</span>
                            <span>Upload Profile Photo</span>
                          </div>
                          <span className="text-tertiary font-label-sm text-[11px] font-bold">Done</span>
                        </div>
                        <div role="button" tabIndex={0} onClick={linkGithub} onKeyDown={(e) => e.key === "Enter" && linkGithub()} className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low text-body-sm font-body-sm">
                          <div className="flex items-center gap-2 text-on-surface-variant">
                            <span className="material-symbols-outlined text-[18px] text-outline">{githubLinked ? "check_circle" : "radio_button_unchecked"}</span>
                            <span>Link Personal GitHub</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-primary-container text-on-surface font-label-sm text-[10px] font-bold">+150 XP</span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-surface-container p-6 shadow-xl relative">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Connected Accounts</h3>
                        <MIcon name="sync" className="text-[18px] text-outline" />
                      </div>
                      <div className="flex flex-col gap-3">

                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-on-surface shrink-0">
                              <span className="material-symbols-outlined text-[18px]">code</span>
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-label-md text-label-md text-on-surface font-semibold truncate">GitHub</span>
                              <span className="font-body-sm text-[11px] text-outline">@alexvance-ai</span>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-surface-container text-tertiary font-label-sm text-[11px] font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                            Connected
                          </span>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary shrink-0">
                              <span className="material-symbols-outlined text-[18px]">work</span>
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-label-md text-label-md text-on-surface font-semibold truncate">LinkedIn</span>
                              <span className="font-body-sm text-[11px] text-outline">in/alexvance</span>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-surface-container text-tertiary font-label-sm text-[11px] font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                            Connected
                          </span>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-error-container/40 flex items-center justify-center text-error shrink-0">
                              <span className="material-symbols-outlined text-[18px]">account_balance</span>
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-label-md text-label-md text-on-surface font-semibold truncate">Stanford SSO</span>
                              <span className="font-body-sm text-[11px] text-outline">Active Token</span>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-surface-container-high text-outline font-label-sm text-[10px]">SSO Active</span>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                              <MIcon name="forum" className="text-[18px]" />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-label-md text-label-md text-on-surface font-semibold truncate">Discord</span>
                              <span className="font-body-sm text-[11px] text-outline">Study Hub Voice</span>
                            </div>
                          </div>
                          <button onClick={toggleDiscord} className="px-3 py-1 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-sm text-label-sm transition-colors" type="button">{discord ? "Linked" : "Link Hub"}</button>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-surface-container p-6 shadow-xl relative">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Security Posture</h3>
                        <span className="material-symbols-outlined text-[18px] text-tertiary">shield</span>
                      </div>
                      <div className="flex flex-col gap-4">

                        <div className="p-3.5 rounded-xl bg-tertiary-container/20 flex items-start gap-3">
                          <MIcon name="verified_user" className="text-tertiary text-[20px] shrink-0 mt-0.5" />
                          <div className="flex flex-col">
                            <span className="font-label-md text-label-md text-on-surface font-bold">Two-Factor Auth Active</span>
                            <span className="font-body-sm text-[12px] text-outline">Secured with Hardware FIDO2 + Authenticator App</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                          <div className="flex flex-col">
                            <span className="font-label-md text-label-md text-on-surface font-medium">Password Status</span>
                            <span className="font-body-sm text-[11px] text-outline">Updated 45 days ago</span>
                          </div>
                          <button onClick={(e) => { e.preventDefault(); changePassword(); }} className="px-3 py-1 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-sm text-label-sm transition-colors" type="button">
                            Change
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-surface-container p-6 shadow-xl relative">
                      <h3 className="font-title-lg text-title-lg text-on-surface font-bold mb-4">Privacy &amp; Discovery</h3>
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col pr-2">
                            <span className="font-label-md text-label-md text-on-surface">Public to Recruiters</span>
                            <span className="font-body-sm text-[11px] text-outline">Stanford partner companies can view lab code</span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input onChange={(e) => togglePrivacy("recruiters", e.target.checked)} defaultChecked className="sr-only peer" type="checkbox" />
                            <div className="w-10 h-5 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary shadow-inner"></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col pr-2">
                            <span className="font-label-md text-label-md text-on-surface">Show Email Publicly</span>
                            <span className="font-body-sm text-[11px] text-outline">Allow other fellows to send direct peer invites</span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input onChange={(e) => togglePrivacy("email", e.target.checked)} className="sr-only peer" type="checkbox" />
                            <div className="w-10 h-5 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary shadow-inner"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col w-full">
            <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-8 space-y-8">

              <div className="relative w-full rounded-3xl bg-surface-container-lowest p-6 sm:p-8 lg:p-10 shadow-sm overflow-hidden transition-all duration-300" id="profile-hero-card"><div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${profile.banner.kind === "gradient" ? profile.banner.value : ""}`} style={profile.banner.kind === "image" ? { backgroundImage: `url(${profile.banner.value})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />

                <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-surface-container-high/60 blur-3xl pointer-events-none"></div>
                <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-secondary-fixed/30 blur-2xl pointer-events-none"></div>
                <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 z-10">

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 min-w-0">

                    <div className="relative shrink-0 group">
                      <img alt="Alex Vance profile portrait" className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shadow-md transition-transform duration-200" id="hero-main-avatar" src={profile.avatar} style={avatarStyle} />
                      <button onClick={() => openMedia("avatar")} aria-label="Upload new avatar" className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-md hover:bg-primary-container transition-transform transform active:scale-95" title="Update profile picture" type="button">
                        <MIcon name="photo_camera" className="text-[18px]" />
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5 min-w-0">
                      <div className="flex items-center flex-wrap gap-2.5">
                        <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight" id="hero-display-name">{liveName}</h1>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
                          <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                          Verified Fellow
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold">
                          He / Him
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant font-normal">
                        Full-Stack AI Engineering Fellow • Stanford Online
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-on-surface-variant font-body-sm text-body-sm">
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px] text-outline">location_on</span>
                          San Francisco, CA
                        </span>
                        <span className="text-outline-variant font-normal">•</span>
                        <span className="inline-flex items-center gap-1">
                          <MIcon name="schedule" className="text-[16px] text-outline" />
                          <span id="sf-time">{ptTime}</span> (PT)
                        </span>
                        <span className="text-outline-variant font-normal">•</span>
                        <span className="inline-flex items-center gap-1 text-primary font-label-sm text-label-sm font-semibold">
                          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                          Active Now
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
                    <button onClick={() => openMedia("banner")} className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors shadow-sm" id="open-banner-btn" type="button">
                      <MIcon name="palette" className="text-[18px] text-on-surface-variant" />
                      <span>Customize Visuals</span>
                    </button>
                    <button onClick={() => setPublicView(true)} className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors shadow-sm" type="button">
                      <MIcon name="visibility" className="text-[18px] text-on-surface-variant" />
                      <span>Public View</span>
                    </button>
                    <button onClick={shareProfile} className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors shadow-sm" type="button">
                      <MIcon name="share" className="text-[18px] text-on-surface-variant" />
                      <span>Share</span>
                    </button>
                    <button onClick={focusForm} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary font-label-md text-label-md shadow hover:bg-primary-container transition-all active:translate-y-0.5" type="button">
                      <MIcon name="edit" className="text-[18px]" />
                      <span>Edit Profile</span>
                    </button>
                  </div>
                </div>

                <div className="mt-8 pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 bg-surface-container-low/70 rounded-2xl p-4 sm:p-5">

                  <div className="flex items-center gap-3.5 p-2 rounded-xl">
                    <div className="w-11 h-11 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary-container shadow-sm">
                      <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-1">
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">14</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Days</span>
                      </div>
                      <span className="font-label-sm text-[12px] text-outline font-semibold">Active Streak</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 p-2 rounded-xl">
                    <div className="w-11 h-11 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant shadow-sm">
                      <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-1">
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">{(2850 + xpEarned).toLocaleString("en-US")}</span>
                        <span className="font-label-sm text-label-sm text-secondary font-semibold">XP</span>
                      </div>
                      <span className="font-label-sm text-[12px] text-outline font-semibold">Sapphire League</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 p-2 rounded-xl">
                    <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shadow-sm">
                      <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-1">
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">4</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Badges</span>
                      </div>
                      <span className="font-label-sm text-[12px] text-outline font-semibold">Certs Earned</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 p-2 rounded-xl">
                    <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shadow-sm">
                      <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-1">
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">24</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Active</span>
                      </div>
                      <span className="font-label-sm text-[12px] text-outline font-semibold">Modules &amp; Labs</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full overflow-x-auto pb-1 scrollbar-none">
                <div className="inline-flex items-center p-1.5 rounded-2xl bg-surface-container-low min-w-full sm:min-w-0 shadow-sm gap-1">
                  <button className={tab === "personal" ? "flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md font-bold shadow-sm transition-all" : "flex items-center gap-2 px-5 py-2.5 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all"} onClick={() => setTab("personal")} aria-pressed={tab === "personal"} type="button">
                    <MIcon name="person" className="text-[19px]" />
                    <span>Personal Information</span>
                  </button>
                  <button className={tab === "academic" ? "flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md font-bold shadow-sm transition-all" : "flex items-center gap-2 px-5 py-2.5 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all"} onClick={() => setTab("academic")} aria-pressed={tab === "academic"} type="button">
                    <MIcon name="psychology" className="text-[19px]" />
                    <span>Academic &amp; Skills</span>
                  </button>
                  <button className={tab === "security" ? "flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md font-bold shadow-sm transition-all" : "flex items-center gap-2 px-5 py-2.5 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all"} onClick={() => setTab("security")} aria-pressed={tab === "security"} type="button">
                    <span className="material-symbols-outlined text-[19px]">shield</span>
                    <span>Security &amp; Login</span>
                  </button>
                  <button className={tab === "billing" ? "flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md font-bold shadow-sm transition-all" : "flex items-center gap-2 px-5 py-2.5 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all"} onClick={() => setTab("billing")} aria-pressed={tab === "billing"} type="button">
                    <MIcon name="credit_card" className="text-[19px]" />
                    <span>Billing &amp; Subscriptions</span>
                  </button>
                  <button className={tab === "notifications" ? "flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md font-bold shadow-sm transition-all" : "flex items-center gap-2 px-5 py-2.5 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all"} onClick={() => setTab("notifications")} aria-pressed={tab === "notifications"} type="button">
                    <span className="material-symbols-outlined text-[19px]">notifications_active</span>
                    <span>Notifications &amp; Preferences</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                <div ref={formRef} onInput={onFormInput} className="lg:col-span-8 flex flex-col gap-8">{tab === "personal" ? (<Fragment key={formKey}>

                  <section className="rounded-3xl bg-surface-container-lowest p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex items-center justify-between pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-[22px]">badge</span>
                        </div>
                        <div>
                          <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">Personal Details</h2>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">Update your canonical student record and public identity</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-outline cursor-pointer hover:text-primary transition-colors" title="Personal info policy">info</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold" htmlFor="input-first-name">Legal First Name</label>
                        <div className="relative">
                          <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" id="input-first-name" type="text" defaultValue="Alex" />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold" htmlFor="input-last-name">Legal Last Name</label>
                        <div className="relative">
                          <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" id="input-last-name" type="text" defaultValue="Vance" />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <div className="flex items-center justify-between">
                          <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold" htmlFor="input-display-name">Preferred Display Name</label>
                          <span className="font-label-sm text-[11px] text-outline">Visible to mentors &amp; study groups</span>
                        </div>
                        <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" id="input-display-name" type="text" defaultValue="Alex Vance" />
                      </div>

                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <div className="flex items-center justify-between">
                          <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold" htmlFor="input-bio">Professional Bio &amp; Focus Area</label>
                          <span className="font-label-sm text-[11px] text-outline" id="bio-counter">{bioLen} / 240 characters</span>
                        </div>
                        <textarea maxLength={240} className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all resize-none shadow-inner" id="input-bio" rows="3" defaultValue={"Full-Stack Engineer transitioning into Applied AI & LLM Systems. Currently exploring vector search, RAG pipelines, and autonomous agents."} />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Pronouns</label>
                        <select className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all appearance-none cursor-pointer shadow-inner" defaultValue={"he-him"}>
                          <option value="he-him">He / Him / His</option>
                          <option value="she-her">She / Her / Hers</option>
                          <option value="they-them">They / Them / Theirs</option>
                          <option value="prefer-not">Prefer not to say</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Date of Birth</label>
                        <div className="relative">
                          <input className="w-full pl-4 pr-11 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="text" defaultValue="March 14, 1996" />
                          <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-outline text-[20px] pointer-events-none">calendar_today</span>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-3xl bg-surface-container-lowest p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex items-center justify-between pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant">
                          <span className="material-symbols-outlined text-[22px]">contact_mail</span>
                        </div>
                        <div>
                          <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">Contact &amp; Communication</h2>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">Channels used for certification notices, cohort pairing, and lab dispatches</p>
                        </div>
                      </div>
                      <MIcon name="lock" className="text-outline cursor-pointer hover:text-primary transition-colors" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Primary EduVerse Email</label>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <div className="relative flex-1">
                            <input className="w-full pl-11 pr-28 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md cursor-default shadow-inner" readOnly="" type="email" defaultValue="alex.vance@eduverse.io" />
                            <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-outline text-[20px]">alternate_email</span>
                            <div className="absolute right-3 top-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-[11px] font-bold">
                              <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                              Verified
                            </div>
                          </div>
                          <button className="px-4 py-3 rounded-xl bg-surface-container-low text-on-surface hover:bg-surface-container font-label-md text-label-md transition-colors shrink-0" type="button">
                            Change Email
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Secondary / Recovery Email</label>
                        <div className="relative">
                          <input className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="email" defaultValue="a.vance.dev@gmail.com" />
                          <MIcon name="mail" className="absolute left-3.5 top-3.5 text-outline text-[20px]" />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Phone Number &amp; SMS Dispatch</label>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <div className="relative flex-1">
                            <input className="w-full pl-11 pr-28 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="tel" defaultValue="+1 (415) 892-4410" />
                            <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-outline text-[20px]">phone</span>
                            <div className="absolute right-3 top-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-[11px] font-bold">
                              <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                              Verified
                            </div>
                          </div>
                          <div className="flex items-center justify-between sm:justify-start gap-3 px-3 py-2 rounded-xl bg-surface-container-low">
                            <span className="font-label-sm text-[12px] text-on-surface font-semibold">SMS Alerts</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input defaultChecked className="sr-only peer" type="checkbox" />
                              <div className="w-10 h-6 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Primary Timezone</label>
                        <div className="relative">
                          <select className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all appearance-none cursor-pointer shadow-inner" defaultValue={"Pacific Time (PT) \u2014 UTC-7"}>
                            <option>Pacific Time (PT) — UTC-7</option>
                            <option>Eastern Time (ET) — UTC-4</option>
                            <option>Central European Time (CET) — UTC+1</option>
                            <option>Singapore Time (SGT) — UTC+8</option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-outline text-[20px] pointer-events-none">public</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Interface Language</label>
                        <div className="relative">
                          <select className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all appearance-none cursor-pointer shadow-inner" defaultValue={"English (US)"}>
                            <option>English (US)</option>
                            <option>Spanish (Español)</option>
                            <option>German (Deutsch)</option>
                            <option>Japanese (日本語)</option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-outline text-[20px] pointer-events-none">translate</span>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-3xl bg-surface-container-lowest p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex items-center justify-between pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-[22px]">home_pin</span>
                        </div>
                        <div>
                          <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">Residential &amp; Lab Logistics Address</h2>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">Where physical micro-electronics lab kits and hardcopy diplomas are shipped</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-[11px] font-semibold">
                        <span className="material-symbols-outlined text-[13px]">local_shipping</span>
                        Verified Address
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                      <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-2">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Street Address</label>
                        <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="text" defaultValue="742 Montgomery St, Suite 400" />
                      </div>

                      <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Apt / Unit / Floor</label>
                        <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="text" defaultValue="Apt 12B" />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">City</label>
                        <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="text" defaultValue="San Francisco" />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">State / Province</label>
                        <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="text" defaultValue="California (CA)" />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">ZIP / Postal Code</label>
                        <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all shadow-inner" type="text" defaultValue="94111" />
                      </div>

                      <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
                        <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Country / Region</label>
                        <select className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 focus:outline-none transition-all appearance-none cursor-pointer shadow-inner" defaultValue={"United States (USA)"}>
                          <option>United States (USA)</option>
                          <option>Canada</option>
                          <option>United Kingdom</option>
                          <option>Germany</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="flex items-start gap-3 p-4 rounded-2xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors">
                        <input defaultChecked className="mt-1 w-5 h-5 rounded-md text-secondary focus:ring-0 cursor-pointer accent-secondary shrink-0" type="checkbox" />
                        <div className="flex flex-col">
                          <span className="font-label-md text-label-md text-on-surface font-semibold">Lab Hardware &amp; Diploma Dispatch Opt-In</span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant">Use this canonical address for complimentary hardware kits (e.g. Edge TPU microcontrollers) and physical embossed graduation certificates.</span>
                        </div>
                      </label>
                    </div>
                  </section>

                  <div className="sticky bottom-6 z-20 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-surface-container-lowest shadow-xl backdrop-blur-md border border-surface-container">
                    <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-[18px] text-outline">history</span>
                      <span>Last saved: <strong className="text-on-surface font-medium" id="last-saved-time">Today at 2:15 PM</strong></span>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button onClick={cancelForm} className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors" type="button">
                        Cancel
                      </button>
                      <button onClick={saveForm} disabled={saveState === "saving"} className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-on-primary font-label-md text-label-md shadow hover:bg-primary-container transition-all active:translate-y-0.5" id="save-btn" type="button">{saveState === "saving" ? (<><MIcon name="sync" className="text-[18px] animate-spin" /><span>Saving...</span></>) : saveState === "saved" ? (<><MIcon name="done_all" className="text-[18px]" /><span>Saved!</span></>) : (<>
                        <span className="material-symbols-outlined text-[18px]">check</span>
                        <span>Save Changes</span>
                      </>)}</button>
                    </div>
                  </div>
                </Fragment>) : (<TabPanels tab={tab} cardCls={CARD} />)}</div>

                <div className="lg:col-span-4 flex flex-col gap-6">

                  <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-[11px] text-outline font-bold uppercase tracking-wider">Profile Strength</span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold">
                        {strength}% Complete
                      </span>
                    </div>

                    <div className="relative flex items-center justify-center py-2">
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle className="text-surface-container" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeWidth="9"></circle>
                          <motion.circle className="text-secondary" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeDasharray="263.89" initial={{ strokeDashoffset: 263.89 }} animate={{ strokeDashoffset: 263.89 * (1 - strength / 100) }} transition={{ duration: 1, ease: "easeOut" }} strokeLinecap="round" strokeWidth="9" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-headline-md text-headline-md font-bold text-on-surface">{strength}%</span>
                          <span className="font-label-sm text-[11px] text-on-surface-variant font-semibold">Rank: Elite</span>
                        </div>
                      </div>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-center">
                      Complete your profile to unlock <strong className="text-primary font-semibold">Verified Mentor Office Hours</strong> and high-tier lab compute credits.
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-low text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        <span className="font-label-md text-label-md flex-1 line-through text-outline">Verify Primary Email</span>
                      </div>
                      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-low text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        <span className="font-label-md text-label-md flex-1 line-through text-outline">Upload Profile Photo</span>
                      </div>
                      <a onClick={(e) => { e.preventDefault(); linkGithub(); }} className="flex items-center justify-between p-2 rounded-xl bg-surface-container-high/60 hover:bg-surface-container-high text-primary transition-colors" href="#">
                        <div className="flex items-center gap-2.5">
                          <span className="material-symbols-outlined text-[20px]">{githubLinked ? "check_circle" : "radio_button_unchecked"}</span>
                          <span className="font-label-md text-label-md font-semibold">Link Personal GitHub</span>
                        </div>
                        <span className="font-label-sm text-[11px] font-bold text-secondary">+150 XP</span>
                      </a>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm space-y-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Connected Accounts</h3>
                      <span className="material-symbols-outlined text-outline text-[20px]">hub</span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      OAuth identities for automatic cohort matching, portfolio syncing, and single sign-on.
                    </p>
                    <div className="space-y-3">

                      <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-surface-container-highest flex items-center justify-center text-on-surface font-bold">
                            <span className="material-symbols-outlined text-[20px]">code</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-md text-label-md text-on-surface font-bold">GitHub</span>
                            <span className="font-body-sm text-[12px] text-on-surface-variant">@alexvance-ai</span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-surface-container text-primary font-label-sm text-[11px] font-bold">Connected</span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center text-primary font-bold">
                            <span className="material-symbols-outlined text-[20px]">work</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-md text-label-md text-on-surface font-bold">LinkedIn</span>
                            <span className="font-body-sm text-[12px] text-on-surface-variant">in/alexvance</span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-surface-container text-primary font-label-sm text-[11px] font-bold">Connected</span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface font-bold">
                            <span className="material-symbols-outlined text-[20px]">domain</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-md text-label-md text-on-surface font-bold">Stanford SSO</span>
                            <span className="font-body-sm text-[12px] text-on-surface-variant">Active Token</span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-surface-container text-primary font-label-sm text-[11px] font-bold">SSO Active</span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-surface-container flex items-center justify-center text-on-surface-variant font-bold">
                            <MIcon name="forum" className="text-[20px]" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-md text-label-md text-on-surface font-bold">Discord</span>
                            <span className="font-body-sm text-[12px] text-outline">Study Hub Voice</span>
                          </div>
                        </div>
                        <button onClick={toggleDiscord} className="px-3 py-1 rounded-xl bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-fixed-dim font-label-sm text-[11px] font-bold transition-colors" type="button">{discord ? "Linked" : "Link Hub"}</button>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Security Posture</h3>
                      <span className="inline-flex items-center gap-1 text-primary font-label-sm text-label-sm font-bold">
                        <span className="material-symbols-outlined text-[16px]">lock_clock</span>
                        High
                      </span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-surface-container-low flex items-start gap-3">
                      <MIcon name="verified_user" className="text-primary text-[22px] shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-label-md text-label-md text-on-surface font-bold">2-Factor Auth (2FA)</span>
                        <span className="font-body-sm text-[12px] text-on-surface-variant">Authenticator App (TOTP) is enforcing security on all sessions.</span>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-surface-container-low flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-on-surface font-bold">Password Status</span>
                        <span className="font-body-sm text-[12px] text-on-surface-variant">Updated 45 days ago</span>
                      </div>
                      <a onClick={(e) => { e.preventDefault(); changePassword(); }} className="font-label-sm text-label-sm text-primary hover:underline font-bold" href="#">Change</a>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm space-y-4">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Privacy &amp; Discovery</h3>
                    <div className="space-y-4">

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-col">
                          <span className="font-label-md text-label-md text-on-surface font-semibold">Public to Recruiters</span>
                          <span className="font-body-sm text-[12px] text-on-surface-variant">Allow top tech hiring partners to find your profile</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer shrink-0">
                          <input onChange={(e) => togglePrivacy("recruiters", e.target.checked)} defaultChecked className="sr-only peer" type="checkbox" />
                          <div className="w-10 h-6 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-2">
                        <div className="flex flex-col">
                          <span className="font-label-md text-label-md text-on-surface font-semibold">Show Email Publicly</span>
                          <span className="font-body-sm text-[12px] text-on-surface-variant">Mask primary email on shared certificates</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer shrink-0">
                          <input onChange={(e) => togglePrivacy("email", e.target.checked)} className="sr-only peer" type="checkbox" />
                          <div className="w-10 h-6 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <MediaModal open={media} onClose={() => setMedia(null)} theme={theme} />
    </>
  );
}

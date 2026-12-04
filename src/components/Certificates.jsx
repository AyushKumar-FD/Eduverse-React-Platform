import { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { useReveal } from '../hooks/useGsap';
import { downloadCertificatePdf } from '../lib/certificatePdf';
import LeaderboardRows from './LeaderboardRows';
import MIcon from './animate-ui/MIcon';


export default function Certificates() {
  const { theme } = useTheme();
  const { toast } = useApp();
  const ref = useRef(null);
  useReveal(ref, theme);
  const shareCert = async () => {
    const url = 'https://eduverse.example/verify/EV-99420-AIX';
    try { await navigator.clipboard.writeText(url); } catch { /* clipboard may be blocked */ }
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank', 'noopener');
    toast({ title: 'Verification link copied', body: 'Paste it into your LinkedIn Licenses & Certifications section.', tone: 'success' });
  };
  const downloadCert = () => {
    downloadCertificatePdf({ name: 'Alex Vance', course: 'Full-Stack AI Systems Engineering', issued: 'October 2024', id: 'EV-99420-AIX' });
    toast({ title: 'Certificate downloaded', body: 'EduVerse-Certificate-EV-99420-AIX.pdf', tone: 'success' });
  };
  return (
theme === 'dark' ? (

<section ref={ref} id="certificates" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">

<div className="lg:col-span-6 rounded-3xl bg-surface-container border border-outline-variant/70 p-6 lg:p-8 shadow-xl flex flex-col justify-between gap-6">
<div>
<span className="font-label-sm text-label-sm text-indigo-400 font-bold uppercase tracking-wider">Accredited Credentials</span>
<h2 className="font-headline-lg text-headline-lg text-white font-bold mt-1">Official Industry-Recognized Certificates</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Every track awards an encrypted digital certificate verified via unique cryptographic hashes, shareable directly to LinkedIn and hiring recruiters.
          </p>
</div>

<div className="relative p-6 rounded-2xl bg-gradient-to-br from-[#0c1322] to-[#141e33] border border-primary/30 shadow-2xl flex flex-col justify-between gap-6">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold shadow">EV</div>
<span className="font-headline-sm text-headline-sm font-bold text-white">EduVerse Certified</span>
</div>
<span className="font-label-sm text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold">ACCREDITED</span>
</div>
<div className="flex flex-col text-center py-2">
<span className="font-body-sm text-body-sm text-outline uppercase tracking-widest">Certificate of Completion</span>
<h4 className="font-headline-md text-headline-md font-bold text-white mt-1">Alex Vance</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">has successfully mastered the specialization</p>
<span className="font-label-lg text-label-lg font-bold text-indigo-400 mt-1">Full-Stack AI Systems Engineering</span>
</div>
<div className="flex items-center justify-between text-outline font-label-sm text-[11px] pt-2 border-t border-outline-variant/40">
<div className="flex flex-col text-left">
<span>Issue Date: October 2024</span>
<span>Credential ID: EV-99420-AIX</span>
</div>

<div className="w-12 h-12 bg-white rounded-lg p-1 shadow-sm flex flex-col items-center justify-center border border-surface-container">
<span className="material-symbols-outlined text-[28px] text-slate-900">qr_code_2</span>
</div>
</div>
</div>

<div className="flex flex-wrap items-center gap-3">
<button onClick={shareCert} className="flex-1 py-3 rounded-xl bg-primary text-white font-label-md text-label-md hover:bg-primary-container transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/25">
<MIcon name="share" className="text-[18px]" />
<span>Share to LinkedIn</span>
</button>
<button onClick={downloadCert} className="py-3 px-5 rounded-xl bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-white font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<MIcon name="download" className="text-[18px]" />
<span>Download PDF</span>
</button>
</div>
</div>

<div className="lg:col-span-6 rounded-3xl bg-surface-container border border-outline-variant/70 p-6 lg:p-8 shadow-xl flex flex-col justify-between gap-6">
<div className="flex items-center justify-between">
<div>
<span className="font-label-sm text-label-sm text-indigo-400 font-bold uppercase tracking-wider">Weekly Competition</span>
<h2 className="font-headline-lg text-headline-lg text-white font-bold mt-1">Diamond League Ranks</h2>
</div>
<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-label-sm text-label-sm font-bold">
<MIcon name="timer" className="text-[16px] text-amber-400" />
<span>Ends in 18h 42m</span>
</div>
</div>

<LeaderboardRows />
<div className="p-3 rounded-xl bg-surface-container-high border border-outline-variant text-on-surface-variant font-body-sm text-body-sm text-center">
          Top 10 promote to <strong className="text-white">Master Tier</strong> next Monday at 00:00 UTC. Keep learning to stay in the zone!
        </div>
</div>
</div>
</section>

) : (

<section ref={ref} id="certificates" className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl w-full">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">

<div className="lg:col-span-6 rounded-3xl bg-surface-container-lowest p-6 lg:p-8 shadow-sm flex flex-col justify-between gap-6">
<div>
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Accredited Credentials</span>
<h2 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-1">Official Industry-Recognized Certificates</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Every track awards an encrypted digital certificate verified via unique cryptographic hashes, shareable directly to LinkedIn and hiring recruiters.
          </p>
</div>

<div className="relative p-6 rounded-2xl bg-gradient-to-br from-surface to-surface-container border-2 border-secondary/20 shadow-md flex flex-col justify-between gap-6">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold">EV</div>
<span className="font-headline-sm text-headline-sm font-bold text-primary">EduVerse Certified</span>
</div>
<span className="font-label-sm text-[10px] px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-bold">ACCREDITED</span>
</div>
<div className="flex flex-col text-center py-2">
<span className="font-body-sm text-body-sm text-outline uppercase tracking-widest">Certificate of Completion</span>
<h4 className="font-headline-md text-headline-md font-bold text-on-surface mt-1">Alex Vance</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">has successfully mastered the specialization</p>
<span className="font-label-lg text-label-lg font-bold text-secondary mt-1">Full-Stack AI Systems Engineering</span>
</div>
<div className="flex items-center justify-between text-outline font-label-sm text-[11px] pt-2">
<div className="flex flex-col text-left">
<span>Issue Date: October 2024</span>
<span>Credential ID: EV-99420-AIX</span>
</div>

<div className="w-12 h-12 bg-white rounded-lg p-1 shadow-sm flex flex-col items-center justify-center border border-surface-container">
<span className="material-symbols-outlined text-[28px] text-on-surface">qr_code_2</span>
</div>
</div>
</div>

<div className="flex flex-wrap items-center gap-3">
<button onClick={shareCert} className="flex-1 py-3 rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors flex items-center justify-center gap-2 shadow-sm">
<MIcon name="share" className="text-[18px]" />
<span>Share to LinkedIn</span>
</button>
<button onClick={downloadCert} className="py-3 px-5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-2">
<MIcon name="download" className="text-[18px]" />
<span>Download PDF</span>
</button>
</div>
</div>

<div className="lg:col-span-6 rounded-3xl bg-surface-container-lowest p-6 lg:p-8 shadow-sm flex flex-col justify-between gap-6">
<div className="flex items-center justify-between">
<div>
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Weekly Competition</span>
<h2 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-1">Diamond League Ranks</h2>
</div>
<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold">
<MIcon name="timer" className="text-[16px] text-tertiary-container" />
<span>Ends in 18h 42m</span>
</div>
</div>

<LeaderboardRows />
<div className="p-3 rounded-xl bg-surface-container-high text-on-surface font-body-sm text-body-sm text-center">
          Top 10 promote to <strong>Master Tier</strong> next Monday at 00:00 UTC. Keep learning to stay in the zone!
        </div>
</div>
</div>
</section>

)
  );
}

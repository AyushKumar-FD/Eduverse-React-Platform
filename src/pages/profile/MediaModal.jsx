import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { AVATAR_PRESETS, BANNER_THEMES, DEFAULT_AVATAR, DEFAULT_BANNER } from '../../data/profile';
import { getLenis } from '../../lib/scroll';
import MIcon from '../../components/animate-ui/MIcon';

/*
 * Edit profile picture & banner. One component, two skins: class sets mirror the light export
 * (eduverse_user_profile_account_settings_2 "Edit Visuals & Media") and the dark export
 * (eduverse_edit_profile_picture_banner_modal_dark_mode "Update Profile Media").
 */
const SKIN = {
  light: {
    backdrop: 'bg-inverse-surface/50 backdrop-blur-sm',
    panel: 'rounded-3xl bg-surface-container-lowest shadow-[0_20px_30px_-10px_rgba(15,23,42,0.18)] border border-surface-container',
    header: 'px-6 py-5 border-b border-surface-container',
    title: 'Edit Visuals & Media', sub: 'Personalize your student identity and public presence', icon: 'perm_media',
    tabs: 'px-6 border-b border-surface-container',
    tabOn: 'border-b-2 border-primary text-primary font-bold', tabOff: 'border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-medium',
    foot: 'px-6 py-4 border-t border-surface-container bg-surface-container-low/60',
    drop: 'border-2 border-dashed border-outline-variant hover:border-secondary bg-surface-container-low', ghost: 'bg-surface-container hover:bg-surface-container-high text-on-surface',
    avatarTab: 'Profile Avatar', bannerTab: 'Cover Banner',
  },
  dark: {
    backdrop: 'bg-surface-container-lowest/80 backdrop-blur-md',
    panel: 'rounded-2xl bg-surface border border-outline-variant/70 shadow-2xl',
    header: 'px-6 py-4 border-b border-outline-variant/50 bg-surface-container-low',
    title: 'Update Profile Media', sub: 'Customize your public avatar and header banner', icon: 'photo_camera',
    tabs: 'px-6 border-b border-outline-variant/40 bg-surface-container-lowest/50',
    tabOn: 'border-b-2 border-primary text-primary font-semibold', tabOff: 'border-b-2 border-transparent text-outline hover:text-on-surface',
    foot: 'px-6 py-4 border-t border-outline-variant/50 bg-surface-container-low',
    drop: 'border border-dashed border-outline-variant hover:border-primary/60 bg-surface-container-low/60', ghost: 'bg-surface-container-high hover:bg-surface-bright text-on-surface border border-outline-variant/60',
    avatarTab: 'Profile Picture', bannerTab: 'Banner Header',
  },
};

function readFile(file, cb, toast) {
  if (!file) return;
  if (!file.type.startsWith('image/')) { toast({ title: 'Images only', body: 'Choose a PNG, JPG or WebP file.', tone: 'error' }); return; }
  if (file.size > 5 * 1024 * 1024) { toast({ title: 'File too large', body: 'Please keep images under 5 MB.', tone: 'error' }); return; }
  const r = new FileReader();
  r.onload = (e) => cb(e.target.result);
  r.readAsDataURL(file);
}

/** Bake zoom / rotate / flip into a square 512px image. Cross-origin images may taint the canvas → caller falls back to a CSS transform. */
function bake(src, { zoom, rotate, flip }) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const N = 512; const c = document.createElement('canvas'); c.width = c.height = N;
        const g = c.getContext('2d');
        const k = Math.max(N / img.width, N / img.height) * zoom;
        g.translate(N / 2, N / 2); g.rotate((rotate * Math.PI) / 180); g.scale(flip ? -1 : 1, 1);
        g.drawImage(img, (-img.width * k) / 2, (-img.height * k) / 2, img.width * k, img.height * k);
        resolve(c.toDataURL('image/jpeg', 0.9));
      } catch (e) { reject(e); }
    };
    img.onerror = reject;
    img.src = src;
  });
}

export default function MediaModal({ open, onClose, theme }) {
  const { profile, updateProfile, toast } = useApp();
  const K = SKIN[theme === 'dark' ? 'dark' : 'light'];
  const [tab, setTab] = useState('avatar');
  const [src, setSrc] = useState(profile.avatar);
  const [zoom, setZoom] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [flip, setFlip] = useState(false);
  const [banner, setBanner] = useState(profile.banner);
  const [applying, setApplying] = useState('idle');
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    setTab(open); setSrc(profile.avatar); setZoom(1); setRotate(0); setFlip(false); setBanner(profile.banner); setApplying('idle');
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();
    setTimeout(() => panel.current?.focus(), 30);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; getLenis()?.start(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const resetPos = () => { setZoom(1); setRotate(0); setFlip(false); };
  const resetAll = () => { setSrc(DEFAULT_AVATAR); resetPos(); setBanner(DEFAULT_BANNER); };
  const transform = `scale(${zoom}) rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`;

  const apply = async () => {
    setApplying('busy');
    let avatar = src; let avatarTransform = null;
    try { avatar = await bake(src, { zoom, rotate, flip }); } catch { avatarTransform = transform; }
    updateProfile({ avatar, avatarTransform, banner });
    setApplying('done');
    toast({ title: 'Profile media updated', body: 'Your new look is live in the header and on your profile.', tone: 'success', celebrate: true });
    setTimeout(onClose, 450);
  };

  const drop = (handler) => ({
    onDragOver: (e) => e.preventDefault(),
    onDrop: (e) => { e.preventDefault(); handler(e.dataTransfer.files?.[0]); },
  });
  const pickAvatar = (f) => readFile(f, (d) => { setSrc(d); resetPos(); }, toast);
  const pickBanner = (f) => readFile(f, (d) => setBanner({ kind: 'image', value: d }), toast);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="media" className={`fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto ${K.backdrop}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-lenis-prevent
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={K.title}
            initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className={`relative w-full max-w-2xl overflow-hidden flex flex-col outline-none ${K.panel}`}
          >
            <div className={`flex items-center justify-between ${K.header}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center"><span className="material-symbols-outlined text-[22px]">{K.icon}</span></div>
                <div><h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">{K.title}</h3><p className="font-body-sm text-[12px] text-outline">{K.sub}</p></div>
              </div>
              <button onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container transition-colors"><MIcon name="close" className="text-[22px]" /></button>
            </div>

            <div className={`flex gap-2 pt-3 ${K.tabs}`} role="tablist">
              {[['avatar', 'account_circle', K.avatarTab], ['banner', 'image', K.bannerTab]].map(([id, icon, label]) => (
                <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`flex items-center gap-2 pb-3 px-3 font-label-md text-label-md transition-all ${tab === id ? K.tabOn : K.tabOff}`}>
                  <span className="material-symbols-outlined text-[18px]">{icon}</span>{label}
                </button>
              ))}
            </div>

            <div className="p-6 max-h-[60vh] overflow-y-auto" data-lenis-prevent>
              {tab === 'avatar' ? (
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                    <div className="flex flex-col items-center p-6 rounded-2xl bg-surface-container-low border border-outline-variant/40">
                      <div className="relative w-40 h-40 rounded-full overflow-hidden ring-4 ring-secondary/30 shadow-xl bg-surface-container">
                        <img src={src} alt="Avatar preview" className="w-full h-full object-cover transition-transform duration-200" style={{ transform }} />
                      </div>
                      <p className="mt-3 font-body-sm text-[12px] text-outline">Live preview</p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div>
                        <div className="flex items-center justify-between"><label htmlFor="zoom" className="font-label-md text-label-md text-on-surface">Zoom &amp; Crop</label><span className="font-code-stat text-[12px] text-secondary">{Math.round(zoom * 100)}%</span></div>
                        <input id="zoom" type="range" min="1" max="2" step="0.05" value={zoom} onChange={(e) => setZoom(+e.target.value)} className="w-full mt-2 accent-secondary" />
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setRotate((r) => (r + 90) % 360)} className={`flex-1 px-3 py-2 rounded-xl font-label-md text-[13px] flex items-center justify-center gap-1.5 transition-colors ${K.ghost}`}><span className="material-symbols-outlined text-[18px]">rotate_right</span>Rotate 90°</button>
                        <button onClick={() => setFlip((f) => !f)} className={`flex-1 px-3 py-2 rounded-xl font-label-md text-[13px] flex items-center justify-center gap-1.5 transition-colors ${K.ghost}`}><span className="material-symbols-outlined text-[18px]">flip</span>Flip</button>
                      </div>
                      <button onClick={resetPos} className={`px-3 py-2 rounded-xl font-label-md text-[13px] flex items-center justify-center gap-1.5 transition-colors ${K.ghost}`}><MIcon name="restart_alt" className="text-[18px]" />Reset position</button>
                    </div>
                  </div>
                  <label {...drop(pickAvatar)} className={`relative p-5 rounded-2xl text-center cursor-pointer transition-colors flex flex-col items-center gap-1 ${K.drop}`}>
                    <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => pickAvatar(e.target.files?.[0])} />
                    <span className="material-symbols-outlined text-[26px] text-secondary">cloud_upload</span>
                    <span className="font-label-md text-label-md text-on-surface">Click or drag an image to upload</span>
                    <span className="font-body-sm text-[11px] text-outline">PNG, JPG, WebP up to 5 MB (square recommended)</span>
                  </label>
                  <div>
                    <div className="flex items-center justify-between mb-2"><span className="font-label-md text-label-md text-on-surface">Or choose a preset</span><span className="font-label-sm text-[11px] text-outline">{AVATAR_PRESETS.length} styles</span></div>
                    <div className="grid grid-cols-6 gap-2">
                      {AVATAR_PRESETS.map((p) => (
                        <button key={p.src} onClick={() => { setSrc(p.src); resetPos(); }} aria-label={p.label} aria-pressed={src === p.src} className={`rounded-xl p-1 border-2 transition-transform hover:scale-105 ${src === p.src ? 'border-primary bg-surface-container-high' : 'border-transparent hover:border-secondary bg-surface-container'}`}>
                          <img src={p.src} alt="" className="w-full aspect-square object-cover rounded-lg" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <div>
                    <span className="font-label-md text-label-md text-on-surface">Banner preview</span>
                    <div className={`relative w-full h-36 sm:h-44 mt-2 rounded-2xl overflow-hidden border border-outline-variant/40 flex items-center justify-center p-4 text-white shadow-inner ${banner.kind === 'gradient' ? banner.value : ''}`} style={banner.kind === 'image' ? { backgroundImage: `url(${banner.value})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
                      <div className="text-center drop-shadow"><span className="font-headline-sm text-headline-sm font-bold">{profile.display}</span><p className="font-body-sm text-[12px] opacity-90">Stanford Online AI Fellow • EduVerse</p></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2"><span className="font-label-md text-label-md text-on-surface">Curated theme palettes</span><span className="font-label-sm text-[11px] text-outline">{BANNER_THEMES.length} styles</span></div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {BANNER_THEMES.map((t) => { const on = banner.kind === 'gradient' && banner.value === t.cls; return (
                        <button key={t.id} onClick={() => setBanner({ kind: 'gradient', value: t.cls })} aria-pressed={on} className={`p-2.5 rounded-2xl border-2 bg-surface-container-low flex flex-col gap-2 text-left transition-colors ${on ? 'border-primary' : 'border-transparent hover:border-secondary'}`}>
                          <div className={`h-10 rounded-lg ${t.cls}`} /><span className="font-label-sm text-[12px] text-on-surface">{t.label}</span>
                        </button>
                      ); })}
                    </div>
                  </div>
                  <label {...drop(pickBanner)} className={`relative p-5 rounded-2xl text-center cursor-pointer transition-colors flex flex-col items-center gap-1 ${K.drop}`}>
                    <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => pickBanner(e.target.files?.[0])} />
                    <span className="material-symbols-outlined text-[26px] text-secondary">wallpaper</span>
                    <span className="font-label-md text-label-md text-on-surface">Click or drag a banner image</span>
                    <span className="font-body-sm text-[11px] text-outline">Recommended 1600 × 500 px · PNG, JPG or WebP</span>
                  </label>
                </div>
              )}
            </div>

            <div className={`flex items-center justify-between gap-3 ${K.foot}`}>
              <button onClick={resetAll} className="px-3 py-2 rounded-xl text-outline hover:text-on-surface font-label-md text-label-md flex items-center gap-1.5 transition-colors"><MIcon name="restart_alt" className="text-[18px]" /><span className="hidden sm:inline">Reset to default</span></button>
              <div className="flex items-center gap-2">
                <button onClick={onClose} className={`px-4 py-2 rounded-xl font-label-md text-label-md transition-colors ${K.ghost}`}>Cancel</button>
                <button onClick={apply} disabled={applying !== 'idle'} className="px-5 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md flex items-center gap-1.5 transition-colors disabled:opacity-80">
                  <span className={`material-symbols-outlined text-[18px] ${applying === 'busy' ? 'animate-spin' : ''}`}>{applying === 'busy' ? 'sync' : applying === 'done' ? 'check_circle' : 'check'}</span>
                  {applying === 'busy' ? 'Applying…' : applying === 'done' ? 'Applied!' : 'Save & Apply'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

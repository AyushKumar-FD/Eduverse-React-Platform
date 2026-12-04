import { useState } from 'react';
import { ACTIONS } from '../../data/actions';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';

export default function ActionDialog({ kind, onClose }) {
  const { toast } = useApp();
  const cfg = ACTIONS[kind];
  const [sel, setSel] = useState(cfg.options[0].id);
  const confirm = () => {
    const opt = cfg.options.find((o) => o.id === sel);
    toast({ ...cfg.done(opt), tone: 'success', celebrate: kind === 'mentor' });
    onClose();
  };
  return (
    <div>
      <div className="w-12 h-12 rounded-2xl bg-secondary-fixed text-secondary flex items-center justify-center">
        <span className="material-symbols-outlined text-[24px]">{cfg.icon}</span>
      </div>
      <h3 className="font-headline-md text-headline-md text-on-surface font-bold mt-3">{cfg.title}</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{cfg.subtitle}</p>
      <div className="mt-4 flex flex-col gap-2" role="radiogroup">
        {cfg.options.map((o) => (
          <button
            key={o.id} role="radio" aria-checked={sel === o.id} onClick={() => setSel(o.id)}
            className={`text-left p-3.5 rounded-xl border-[1.5px] transition-colors ${sel === o.id ? 'border-secondary bg-secondary-fixed/50' : 'border-outline-variant/60 hover:bg-surface-container-low'}`}
          >
            <span className="block font-label-md text-label-md text-on-surface">{o.label}</span>
            <span className="block font-body-sm text-[12px] text-outline">{o.meta}</span>
          </button>
        ))}
      </div>
      <Button className="w-full mt-5" onClick={confirm}>{cfg.confirm}</Button>
    </div>
  );
}

import { cn } from '../../lib/cn';

/** Accessible switch, styled like the export's peer-checked toggle (10×6 track, sliding knob). */
export default function Toggle({ checked, onChange, label, className }) {
  return (
    <button
      type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn('relative w-10 h-6 rounded-full transition-colors shrink-0', checked ? 'bg-secondary' : 'bg-surface-container-high border border-outline-variant/60', className)}
    >
      <span className={cn('absolute top-[3px] left-[3px] w-[18px] h-[18px] rounded-full bg-white shadow transition-transform duration-200', checked && 'translate-x-4')} />
    </button>
  );
}

import meta from '../../data/courseMeta.json';
import { syllabi } from '../../data/syllabi';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';

export default function PreviewDialog({ id, onClose }) {
  const { enroll, enrolled } = useApp();
  const c = meta.find((m) => m.id === id);
  const s = syllabi[id];
  const done = enrolled.includes(id);
  return (
    <div>
      <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">Quick Preview</span>
      <h3 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">{c.title}</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{c.desc}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">{s.lead}</span>
        <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">★ {c.rating} ({c.reviews.toLocaleString('en-US')})</span>
      </div>
      <ol className="mt-4 flex flex-col gap-2">
        {s.modules.map((m, i) => (
          <li key={m} className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low">
            <span className="w-7 h-7 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-label-sm text-label-sm">{i + 1}</span>
            <span className="font-body-md text-body-md text-on-surface">{m}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Button variant="ghost" onClick={onClose}>Close</Button>
        <Button variant={done ? 'success' : 'primary'} onClick={() => { enroll(id); onClose(); }}>{done ? 'Enrolled ✓' : `Enroll · $${c.price || 'Free'}`}</Button>
      </div>
    </div>
  );
}

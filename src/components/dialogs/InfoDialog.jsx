import { INFO_PAGES } from '../../data/actions';
import Button from '../ui/Button';

export default function InfoDialog({ path, onClose }) {
  return (
    <div>
      <div className="w-12 h-12 rounded-2xl bg-surface-container text-primary flex items-center justify-center"><span className="material-symbols-outlined text-[24px]">description</span></div>
      <h3 className="font-headline-md text-headline-md text-on-surface font-bold mt-3">{INFO_PAGES[path]}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant mt-2">
        This page was not part of the supplied Stitch screens, so it is a placeholder. Add a route for it (e.g. with React Router) when you design the full page.
      </p>
      <Button className="w-full mt-5" onClick={onClose}>Got it</Button>
    </div>
  );
}

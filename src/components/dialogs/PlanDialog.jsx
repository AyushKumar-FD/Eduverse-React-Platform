import { PLANS } from '../../data/actions';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';

export default function PlanDialog({ plan, billing, onClose }) {
  const { toast } = useApp();
  const p = PLANS[plan];
  const price = p[billing];
  return (
    <div>
      <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">{billing === 'annual' ? 'Annual billing' : 'Monthly billing'}</span>
      <h3 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">{p.name}</h3>
      <p className="mt-2"><span className="font-display-hero text-headline-xl font-bold text-on-surface">${price}</span><span className="font-body-sm text-body-sm text-outline"> / month</span></p>
      <ul className="mt-4 flex flex-col gap-2">
        {p.perks.map((perk) => (
          <li key={perk} className="flex items-center gap-2 font-body-md text-body-md text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px] text-[#10B981]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>{perk}
          </li>
        ))}
      </ul>
      <Button className="w-full mt-5" variant={plan === 'pro' ? 'reward' : 'primary'} onClick={() => { toast({ title: p.name, body: p.done, tone: 'success', celebrate: true }); onClose(); }}>{p.cta}</Button>
    </div>
  );
}

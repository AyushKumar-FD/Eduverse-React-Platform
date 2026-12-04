import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { MY_BASE_XP, RIVALS } from '../data/leaderboard';

const MEDALS = ['🥇', '🥈', '🥉'];
const MEDAL_COLOR = ['text-on-tertiary-container', 'text-outline', 'text-outline', 'text-outline'];

export default function LeaderboardRows() {
  const { xpEarned, streak } = useApp();
  const people = [
    ...RIVALS,
    { name: 'Alex Vance', initials: 'AV', meta: `${streak}-day streak • New York`, xp: MY_BASE_XP + xpEarned, me: true },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="flex flex-col gap-2.5">
      {people.map((p, i) => (
        <motion.div
          key={p.name} layout initial={false} animate={{ scale: p.me ? 1.02 : 1 }} transition={{ type: 'spring', stiffness: 400, damping: 34 }}
          className={`flex items-center justify-between p-3.5 rounded-2xl ${p.me ? 'bg-secondary-fixed text-on-secondary-fixed shadow-md' : 'bg-surface-container-low'}`}
        >
          <div className="flex items-center gap-3">
            <span className={`font-headline-sm text-headline-sm font-bold w-6 text-center ${p.me ? 'text-on-tertiary-fixed-variant' : MEDAL_COLOR[i]}`}>{MEDALS[i] ?? i + 1}</span>
            <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center ${p.me ? 'bg-secondary text-white shadow' : i === 0 ? 'bg-secondary-fixed text-secondary' : 'bg-surface-container text-on-surface'}`}>{p.initials}</div>
            <div className="flex flex-col">
              {p.me ? (
                <div className="flex items-center gap-1.5">
                  <span className="font-label-md text-label-md font-bold">{p.name}</span>
                  <span className="px-1.5 rounded bg-secondary text-white font-label-sm text-[10px]">YOU</span>
                </div>
              ) : (
                <span className="font-label-md text-label-md text-on-surface font-bold">{p.name}</span>
              )}
              <span className={`font-body-sm text-[12px] ${p.me ? 'opacity-80' : 'text-outline'}`}>{p.meta}</span>
            </div>
          </div>
          <div className={`flex items-center gap-1 font-headline-sm text-headline-sm font-bold ${p.me ? '' : 'text-primary'}`}>
            <span>{p.xp.toLocaleString('en-US')}</span>
            <span className={`text-xs ${p.me ? '' : 'text-secondary'}`}>XP</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

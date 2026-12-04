export const RIVALS = [
  { name: 'Emily Larson', initials: 'EL', meta: '32-day streak • Silicon Valley', xp: 3420 },
  { name: 'Kenji Watanabe', initials: 'KW', meta: '28-day streak • Tokyo', xp: 3190 },
  { name: 'Nadia Al-Mansoor', initials: 'NA', meta: '19-day streak • Dubai', xp: 2610 },
];
export const MY_BASE_XP = 2850;
export const rankFor = (xp) => 1 + RIVALS.filter((r) => r.xp > xp).length;

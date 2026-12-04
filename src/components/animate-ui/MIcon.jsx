import { useEffect, useRef, useState } from 'react';
import { AnimateIcon } from './icons/icon';
import { ArrowRight, BadgeCheck, Bell, BookOpen, Bookmark, Bot, Calendar, Camera, ChartLine, CheckCheck, ChevronDown, CircleQuestionMark, Clock, CreditCard, Download, Eye, Flame, Gauge, GraduationCap, Lock, Mail, MessageSquare, Mic, Moon, Palette, Pencil, Play, Plus, RefreshCw, Rocket, RotateCcw, Search, Send, Share2, ShieldCheck, Sparkles, Sun, Terminal, Timer, TrendingUp, Trophy, Upload, User, Users, X, Zap } from './icons';

/** Material Symbols name -> Animate UI icon. Names not listed here stay Material. */
export const ICON_MAP = {
  local_fire_department: Flame,
  school: GraduationCap,
  forum: MessageSquare,
  visibility: Eye,
  play_arrow: Play,
  auto_awesome: Sparkles,
  workspace_premium: Trophy,
  verified_user: ShieldCheck,
  verified: BadgeCheck,
  share: Share2,
  download: Download,
  close: X,
  terminal: Terminal,
  sync: RefreshCw,
  palette: Palette,
  menu_book: BookOpen,
  expand_more: ChevronDown,
  edit: Pencil,
  calendar_month: Calendar,
  bolt: Zap,
  trending_up: TrendingUp,
  timer: Timer,
  send: Send,
  mic: Mic,
  mail: Mail,
  lock: Lock,
  notifications: Bell,
  person: User,
  photo_camera: Camera,
  arrow_forward: ArrowRight,
  rocket_launch: Rocket,
  schedule: Clock,
  restart_alt: RotateCcw,
  bookmark: Bookmark,
  done_all: CheckCheck,
  groups: Users,
  credit_card: CreditCard,
  smart_toy: Bot,
  speed: Gauge,
  quiz: CircleQuestionMark,
  query_stats: ChartLine,
  search: Search,
  dark_mode: Moon,
  light_mode: Sun,
  psychology: Sparkles,
  upload: Upload,
  add: Plus,
};

/**
 * Drop-in for `<span class="material-symbols-outlined">name</span>`.
 * Animates when the icon itself OR its nearest button/link/label is hovered, focused or tapped,
 * so every control in the UI gets a micro-interaction without extra wiring.
 */
export default function MIcon({ name, className = '', size, animation, ...rest }) {
  const Icon = ICON_MAP[name];
  const hostRef = useRef(null);
  const trig = useRef(null);
  useEffect(() => {
    const host = hostRef.current;
    const parent = host?.closest('button, a, [role="button"], label, [data-aicon-host]');
    if (!parent) return undefined;
    const on = () => trig.current?.(true);
    const off = () => trig.current?.(false);
    parent.addEventListener('pointerenter', on);
    parent.addEventListener('pointerleave', off);
    parent.addEventListener('focusin', on);
    parent.addEventListener('focusout', off);
    parent.addEventListener('pointerdown', on);
    return () => {
      parent.removeEventListener('pointerenter', on);
      parent.removeEventListener('pointerleave', off);
      parent.removeEventListener('focusin', on);
      parent.removeEventListener('focusout', off);
      parent.removeEventListener('pointerdown', on);
    };
  }, []);
  if (!Icon) return <span className={'material-symbols-outlined ' + className} {...rest}>{name}</span>;
  return (
    <Bridge hostRef={hostRef} trig={trig}>
      {(active) => <Icon size={size || '1em'} animate={active} animation={animation} className={'aicon ' + className} {...rest} />}
    </Bridge>
  );
}

function Bridge({ hostRef, trig, children }) {
  const [active, setActive] = useState(false);
  trig.current = setActive;
  return <span ref={hostRef} className="aicon-host">{children(active)}</span>;
}

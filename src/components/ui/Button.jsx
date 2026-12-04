import { cva } from 'class-variance-authority';
import { cn } from '../../lib/cn';

// shadcn / 21st.dev-style button, variants taken from DESIGN.md → Components → Buttons
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-label-lg text-label-lg transition-all active:translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary hover:bg-primary-container shadow-sm',
        secondary: 'bg-secondary text-on-secondary hover:opacity-95 shadow-md',
        soft: 'bg-[#EEF2FF] text-secondary hover:bg-secondary-fixed',
        ghost: 'bg-surface-container-low text-on-surface hover:bg-surface-container',
        reward: 'bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] text-[#4c2e00] shadow-md hover:brightness-105',
        success: 'bg-[#10B981] text-white hover:bg-[#059669] shadow-sm',
      },
      size: { md: 'px-5 py-2.5 rounded-xl', lg: 'px-6 py-3 rounded-xl', sm: 'px-3 py-1.5 rounded-lg text-label-md font-label-md' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export default function Button({ className, variant, size, ...props }) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

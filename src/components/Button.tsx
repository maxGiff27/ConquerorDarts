import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

const VARIANTS: Record<string, string> = {
  primary:
    'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-900/40 hover:from-violet-400 hover:to-fuchsia-400 active:scale-[0.98]',
  secondary:
    'bg-white/10 text-violet-50 border border-white/15 hover:bg-white/15 active:scale-[0.98]',
  ghost: 'text-violet-200 hover:text-white hover:bg-white/5 active:scale-[0.98]',
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`px-6 py-3.5 rounded-2xl font-semibold text-base transition-all disabled:opacity-40 disabled:pointer-events-none ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}

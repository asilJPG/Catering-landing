'use client';

import type { ComponentProps } from 'react';

type Variant = 'gold' | 'ghost';

const base =
  'cursor-target inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-ink hover:bg-gold-soft',
  ghost: 'border border-gold/50 text-gold hover:bg-gold/10',
};

export function Button({
  variant = 'gold',
  className = '',
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type="button" {...props} className={`${base} ${variants[variant]} ${className}`} />;
}

export function LinkButton({
  variant = 'gold',
  className = '',
  ...props
}: ComponentProps<'a'> & { variant?: Variant }) {
  return <a {...props} className={`${base} ${variants[variant]} ${className}`} />;
}

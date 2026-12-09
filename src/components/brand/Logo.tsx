// Символ и словесный знак AYYOM. Это временная графика: когда будут настоящие логотипы,
// положите их в public/assets (symbol-gold.svg, symbol-burgundy.svg, symbol-sand.svg) и поменяйте
// содержимое LogoSymbol на <img src="/assets/symbol-gold.svg" />.
export function LogoSymbol({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="12" y="12" width="40" height="40" />
      <rect x="12" y="12" width="40" height="40" transform="rotate(45 32 32)" />
      <circle cx="32" cy="32" r="9" />
      <circle cx="32" cy="32" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LogoWord({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display uppercase tracking-[0.42em] ${className}`}>AYYOM</span>
  );
}

export function LogoFull({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <LogoSymbol className="size-12" />
      <LogoWord className="text-xl" />
    </span>
  );
}

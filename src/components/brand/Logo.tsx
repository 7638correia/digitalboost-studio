type SymbolProps = { className?: string; title?: string; animated?: boolean };

/** Símbolo oficial DigitalBoost: < ↑ > — código + crescimento. */
export function BoostSymbol({ className, title, animated }: SymbolProps) {
  return (
    <svg
      viewBox="40 90 320 220"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      data-animated={animated ? "" : undefined}
    >
      <path className="sym-bracket" d="M120 140 L64 200 L120 260" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      <path className="sym-bracket" d="M280 140 L336 200 L280 260" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      <path className="sym-arrow" d="M200 290 L200 118" fill="none" stroke="var(--accent)" strokeWidth="30" strokeLinecap="round" pathLength={1} />
      <path className="sym-arrow" d="M148 168 L200 112 L252 168" fill="none" stroke="var(--accent)" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
    </svg>
  );
}

export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`logo ${className}`}>
      <BoostSymbol className="logo-symbol" />
      {!compact && (
        <span className="logo-word">
          <span className="logo-name">
            Digital<span className="logo-boost">Boost</span>
          </span>
          <span className="logo-studio">Studio</span>
        </span>
      )}
      <span className="sr-only">DigitalBoost Studio</span>
    </span>
  );
}

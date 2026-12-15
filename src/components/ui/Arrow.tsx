export function Arrow({ className = "arrow", dir = "ne" }: { className?: string; dir?: "ne" | "e" | "s" | "n" | "w" }) {
  const rot = { ne: 0, e: 45, s: 135, n: -45, w: 225 }[dir];
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" style={{ rotate: `${rot}deg` }}>
      <path d="M4 12L12 4M12 4H5.5M12 4v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

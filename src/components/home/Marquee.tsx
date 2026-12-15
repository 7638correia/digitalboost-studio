import { BoostSymbol } from "@/components/brand/Logo";

const items = ["Websites profissionais", "Landing pages", "Negócios locais", "Design UI/UX", "Redesign", "Manutenção", "Integrações", "Experiências digitais"];

export function Marquee() {
  const row = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={t} className="flex items-center gap-12 whitespace-nowrap">
          <span className={i % 2 ? "serif-i text-[var(--color-fg-soft)]" : "font-bold tracking-[-0.04em]"}>{t}</span>
          <BoostSymbol className="w-[0.9em] text-[var(--muted)]" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="O que fazemos" className="border-y border-[var(--line)] py-7 text-[clamp(1.8rem,4.2vw,3.6rem)] leading-none md:py-9">
      <div className="marquee">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

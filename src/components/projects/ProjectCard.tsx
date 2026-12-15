import Link from "next/link";
import { kindLabel, type Project } from "@/lib/projects";
import { BrowserFrame, MiniSite } from "./MiniSite";
import { Arrow } from "@/components/ui/Arrow";

export function ProjectCard({ project: p, index, className = "", aspect = "16 / 11" }: { project: Project; index: number; className?: string; aspect?: string }) {
  const domain = p.slug.replace(/-/g, "") + ".pt";
  return (
    <Link
      href={`/portfolio/${p.slug}`}
      className={`group mini-hover block ${className}`}
      data-cursor="Abrir"
      aria-label={`${p.name} — ${kindLabel[p.kind]} (${p.sector})`}
    >
      <div className="relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
        <BrowserFrame url={domain}>
          <div style={{ aspectRatio: aspect }} className="overflow-hidden">
            <MiniSite theme={p.theme} content={p.mini} />
          </div>
        </BrowserFrame>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[15px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: `0 0 0 1px ${p.theme.accent}88, 0 30px 80px -30px ${p.theme.accent}66` }}
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip chip-accent">{kindLabel[p.kind]}</span>
            <span className="chip">{p.category}</span>
          </div>
          <h3 className="mt-3 text-[clamp(1.4rem,2.2vw,2rem)] leading-tight font-bold tracking-[-0.03em]">{p.name}</h3>
          <p className="mt-1 text-[var(--muted)]">{p.sector}</p>
        </div>
        <span className="flex items-center gap-3">
          <span className="font-mono text-xs text-[var(--muted)]">{String(index + 1).padStart(2, "0")}</span>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] transition-all duration-500 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
            <Arrow className="h-4 w-4" />
          </span>
        </span>
      </div>
    </Link>
  );
}

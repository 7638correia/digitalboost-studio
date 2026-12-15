"use client";

import { useMemo, useState } from "react";
import { categories, projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

export function PortfolioGrid() {
  const [cat, setCat] = useState("Todos");
  const list = useMemo(() => (cat === "Todos" ? projects : projects.filter((p) => p.category === cat)), [cat]);

  return (
    <div>
      <div role="group" aria-label="Filtrar projetos por categoria" className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const n = c === "Todos" ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-[46px] rounded-full border px-5 text-sm transition-all duration-500 ${
                cat === c ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-ink)]" : "border-[var(--line)] text-[var(--color-fg-soft)] hover:border-[#3a4352]"
              }`}
            >
              {c} <sup className="ml-1 font-mono text-[10px] opacity-60">{n}</sup>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} projetos visíveis
      </p>
      <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {list.map((p, i) => (
          <div key={p.slug} className={`animate-[swap_0.8s_cubic-bezier(0.16,1,0.3,1)_both] ${i % 2 === 1 ? "md:mt-24" : ""}`} style={{ animationDelay: `${i * 0.06}s` }}>
            <ProjectCard project={p} index={projects.indexOf(p)} />
          </div>
        ))}
      </div>
    </div>
  );
}

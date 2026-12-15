"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SplitText } from "@/components/ui/SplitText";
import { Arrow } from "@/components/ui/Arrow";

export function FeaturedProjects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const featured = projects.slice(0, 4);

  useEffect(() => {
    if (!section.current || !track.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const distance = () => t.scrollWidth - window.innerWidth;
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (st) => bar.current && (bar.current.style.transform = `scaleX(${st.progress})`),
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden py-24 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0" aria-labelledby="projects-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 lg:pt-[var(--header-h)]">
        <div>
          <p className="eyebrow">(04) Projetos em destaque</p>
          <SplitText id="projects-title" as="h2" text="Trabalho que se vê." serif={["vê."]} className="display display-md mt-5" />
        </div>
        <p className="max-w-sm text-sm text-[var(--muted)]">
          Projetos conceptuais criados pela DigitalBoost Studio para demonstrar a nossa abordagem a diferentes tipos de negócio.
          <span className="hidden md:inline">Passa o cursor para ver cada site em movimento.</span>
        </p>
      </div>

      <div
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-6 [scrollbar-width:none] lg:mt-14 lg:snap-none lg:gap-10 lg:overflow-visible lg:pb-0"
      >
        {featured.map((p, i) => (
          <div key={p.slug} className="w-[84vw] flex-none snap-start sm:w-[62vw] lg:w-[min(44vw,780px)]">
            <ProjectCard project={p} index={i} />
          </div>
        ))}
        <Link
          href="/portfolio"
          data-cursor="Ver tudo"
          className="group flex w-[70vw] flex-none snap-start flex-col justify-between rounded-[18px] border border-[var(--line)] p-8 transition-colors duration-500 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] sm:w-[40vw] lg:w-[min(26vw,420px)]"
        >
          <span className="font-mono text-xs tracking-[0.14em] uppercase opacity-70">Portfólio</span>
          <span className="text-[clamp(2rem,3.4vw,3.2rem)] leading-[0.95] font-bold tracking-[-0.04em]">
            Ver todos os projetos
            <Arrow className="mt-6 h-10 w-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
          </span>
        </Link>
      </div>

      <div className="wrap mt-10 hidden lg:block">
        <div className="h-px bg-[var(--line)]">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-[var(--accent)]" />
        </div>
      </div>
    </section>
  );
}

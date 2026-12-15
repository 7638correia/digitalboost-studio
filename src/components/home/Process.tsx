"use client";

import { useEffect, useRef, useState } from "react";
import { BrowserFrame } from "@/components/projects/MiniSite";
import { SplitText } from "@/components/ui/SplitText";
import { steps } from "@/lib/process";



const code = [
  ["<", "section", " class=", '"hero"', ">"],
  ["  <", "h1", ">", "O teu negócio", "</h1>"],
  ["  <", "a", " href=", '"/contacto"', ">"],
  ["    Pedir orçamento", "", "", "", ""],
  ["  </", "a", ">", "", ""],
  ["</", "section", ">", "", ""],
];

function Stage({ stage }: { stage: number }) {
  const on = (n: number) => (stage >= n ? "opacity-100" : "opacity-0");
  return (
    <BrowserFrame url={stage >= 4 ? "oteunegocio.pt" : "em-construção…"}>
      <div className="relative aspect-[16/11] overflow-hidden bg-[#0b0d11]">
        {/* 0 — conversa */}
        <div className={`absolute inset-0 flex flex-col justify-center gap-3 p-[8%] transition-opacity duration-700 ${stage === 0 ? "opacity-100" : "opacity-0"}`}>
          <span className="max-w-[70%] self-start rounded-2xl rounded-bl-sm bg-[#262C37] px-4 py-2.5 text-sm">Preciso que mais pessoas marquem online.</span>
          <span className="max-w-[70%] self-end rounded-2xl rounded-br-sm bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-ink)]">
            Então vamos pôr a marcação a um toque.
          </span>
          <span className="max-w-[60%] self-start rounded-2xl rounded-bl-sm bg-[#262C37] px-4 py-2.5 text-sm">E que pareça profissional.</span>
        </div>

        {/* 1 — wireframe */}
        <div className={`absolute inset-0 p-[6%] transition-opacity duration-700 ${stage >= 1 ? "opacity-100" : "opacity-0"}`}>
          <div className="grid h-full grid-cols-5 grid-rows-6 gap-3">
            <div className="col-span-5 rounded-md border border-dashed border-[#3a4352]" />
            <div className="col-span-3 row-span-3 rounded-md border border-dashed border-[#3a4352]" />
            <div className="col-span-2 row-span-3 rounded-md border border-dashed border-[#3a4352]" />
            <div className="col-span-5 row-span-2 grid grid-cols-3 gap-3">
              <div className="rounded-md border border-dashed border-[#3a4352]" />
              <div className="rounded-md border border-dashed border-[#3a4352]" />
              <div className="rounded-md border border-dashed border-[#3a4352]" />
            </div>
          </div>
        </div>

        {/* 2 — design */}
        <div className={`absolute inset-0 p-[6%] transition-all duration-700 ${on(2)} ${stage >= 2 ? "scale-100" : "scale-[0.98]"}`}>
          <div className="grid h-full grid-cols-5 grid-rows-6 gap-3">
            <div className="col-span-5 flex items-center justify-between rounded-md bg-[#171B23] px-3">
              <span className="h-2 w-16 rounded bg-white/80" />
              <span className="h-4 w-14 rounded-full bg-[var(--accent)]" />
            </div>
            <div className="col-span-3 row-span-3 flex flex-col justify-center gap-2 rounded-md bg-[#171B23] p-4">
              <span className="h-3 w-[85%] rounded bg-white" />
              <span className="h-3 w-[60%] rounded bg-white" />
              <span className="mt-2 h-2 w-[70%] rounded bg-[#3a4352]" />
              <span className="mt-3 h-5 w-24 rounded-full bg-[var(--accent)]" />
            </div>
            <div className="col-span-2 row-span-3 rounded-md bg-[radial-gradient(circle_at_70%_70%,rgba(212,255,58,0.6),#171B23_65%)]" />
            <div className="col-span-5 row-span-2 grid grid-cols-3 gap-3">
              <div className="rounded-md bg-[#171B23]" />
              <div className="rounded-md bg-[#171B23]" />
              <div className="rounded-md border border-[var(--accent)] bg-[#171B23]" />
            </div>
          </div>
        </div>

        {/* 3 — código */}
        <div className={`absolute inset-y-[12%] right-[5%] w-[52%] rounded-lg border border-[var(--line)] bg-[#0e1116f2] p-4 font-mono text-[clamp(9px,1vw,12px)] leading-relaxed shadow-2xl transition-all duration-700 ${stage === 3 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
          {code.map((l, i) => (
            <div key={i} className="whitespace-pre">
              <span className="text-[var(--muted)]">{l[0]}</span>
              <span className="text-[var(--signal)] text-[#22d3ee]">{l[1]}</span>
              <span className="text-[var(--muted)]">{l[2]}</span>
              <span className="text-[var(--accent)]">{l[3]}</span>
              <span className="text-[var(--muted)]">{l[4]}</span>
            </div>
          ))}
          <span className="mt-1 inline-block h-3.5 w-1.5 animate-pulse bg-[var(--accent)]" />
        </div>

        {/* 4 — online */}
        <div className={`absolute top-4 right-4 flex items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--bg)] px-3 py-1.5 font-mono text-[11px] tracking-widest text-[var(--accent)] uppercase transition-all duration-700 ${stage >= 4 ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" /> Online
        </div>
      </div>
    </BrowserFrame>
  );
}

export function Process() {
  const [stage, setStage] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStage(Number((e.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section" aria-labelledby="process-title">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow">(07) Processo</p>
          <SplitText id="process-title" as="h2" text={"Da primeira conversa\nao site online."} serif={["online."]} className="display display-md mt-5" />
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="sticky top-[calc(var(--header-h)+0.5rem)] z-[2] lg:top-32 lg:col-span-7 lg:self-start">
            <div className="rounded-[20px] bg-[var(--bg)] pb-2 lg:pb-0">
              <Stage stage={stage} />
              <div className="mt-4 flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--accent)]">0{stage + 1}</span>
                <div className="h-px flex-1 bg-[var(--line)]">
                  <div className="h-px origin-left bg-[var(--accent)] transition-transform duration-700" style={{ transform: `scaleX(${(stage + 1) / steps.length})` }} />
                </div>
                <span className="font-mono text-xs text-[var(--muted)]">0{steps.length}</span>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-5">
            {steps.map((s, i) => (
              <li
                key={s.t}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-step={i}
                className={`border-t border-[var(--line)] py-10 transition-opacity duration-500 lg:min-h-[52svh] lg:py-14 ${stage === i ? "opacity-100" : "opacity-40"}`}
              >
                <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.8rem)] leading-none font-bold tracking-[-0.04em]">{s.t}</h3>
                <p className="mt-4 max-w-md text-lg text-[var(--color-fg-soft)]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

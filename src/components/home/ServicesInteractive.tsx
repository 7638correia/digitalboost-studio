"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";
import { ServiceIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { SplitText } from "@/components/ui/SplitText";

export function ServicesInteractive() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section" aria-labelledby="services-title" id="servicos">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">(03) Serviços</p>
            <SplitText id="services-title" as="h2" text={"Serviços que\nfazem crescer."} serif={["crescer."]} className="display display-md mt-6" />
            <p data-reveal className="lead mt-8">
              Do primeiro website à reformulação completa da tua presença online. Escolhe um serviço para ver o que inclui.
            </p>
            <div data-reveal className="mt-10 hidden lg:block">
              <Button href="/servicos" variant="ghost">
                Ver todos os serviços
              </Button>
            </div>
            {/* Ícone grande do serviço ativo */}
            <div aria-hidden="true" className="relative mt-16 hidden aspect-square w-56 lg:block">
              <div className="absolute inset-0 rounded-[2rem] border border-[var(--line)] bg-[var(--surface)]" />
              <div className="absolute inset-0 grid place-items-center text-[var(--accent)]">
                <ServiceIcon key={open} name={services[open].icon} className="h-24 w-24 animate-[pop_0.7s_cubic-bezier(0.16,1,0.3,1)]" />
              </div>
              <span className="absolute top-4 left-5 font-mono text-xs text-[var(--muted)]">{services[open].index} / 08</span>
            </div>
          </div>
        </div>

        <ul className="border-t border-[var(--line)] lg:col-span-7">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.slug} data-open={isOpen} className="border-b border-[var(--line)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`svc-${s.slug}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-center gap-5 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span className="w-8 font-mono text-xs text-[var(--muted)]">{s.index}</span>
                    <span
                      className={`flex-1 text-[clamp(1.35rem,2.6vw,2.3rem)] leading-tight font-bold tracking-[-0.035em] transition-all duration-500 ${isOpen ? "text-[var(--accent)]" : "group-hover:translate-x-2"}`}
                    >
                      {s.title}
                    </span>
                    <span className={`grid h-11 w-11 flex-none place-items-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--line)] group-hover:border-white"}`}>
                      <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                        <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={`svc-${s.slug}`} className="acc-body" role="region" aria-label={s.title} inert={!isOpen}>
                  <div>
                    <div className="grid grid-cols-1 gap-8 pb-10 pl-0 md:grid-cols-2 md:pl-16">
                      <div>
                        <p className="text-lg leading-relaxed text-[var(--color-fg-soft)]">{s.description}</p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {s.benefits.map((b) => (
                            <span key={b} className="chip chip-accent whitespace-normal normal-case tracking-normal">
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">Inclui</p>
                        <ul className="mt-4 space-y-3">
                          {s.includes.slice(0, 4).map((x) => (
                            <li key={x} className="flex gap-3 text-[0.98rem]">
                              <span className="mt-2.5 h-1 w-3 flex-none bg-[var(--accent)]" aria-hidden="true" />
                              {x}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-7 flex flex-wrap gap-4 text-sm">
                          <Link href={`/servicos#${s.slug}`} className="link-u inline-flex items-center gap-2">
                            Saber mais <Arrow className="h-3.5 w-3.5" />
                          </Link>
                          <Link href={`/contacto?servico=${s.slug}`} className="link-u inline-flex items-center gap-2 text-[var(--accent)]">
                            Pedir orçamento <Arrow className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/ui/SplitText";
import type { Progress } from "@/components/three/HeroCanvas";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), { ssr: false });

class GLBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-[8%] h-[46vmin] w-[46vmin] -translate-y-1/2 rounded-full opacity-70 blur-2xl"
          style={{ background: "radial-gradient(circle at 35% 35%, rgba(212,255,58,0.5), rgba(212,255,58,0.05) 60%, transparent 70%)" }}
        />
      );
    return this.props.children;
  }
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef<Progress>({ current: 0 }).current;
  const [active, setActive] = useState(true);

  // Pausa o WebGL quando a hero sai do ecrã
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Entrada cinematográfica (depois do preloader)
      const intro = gsap.timeline({ paused: true });
      intro
        .to(".hero-title .split-inner", { y: 0, duration: 1.4, stagger: 0.06, ease: "expo.out" })
        .to(".hero-fade", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, "-=1.05")
        .to(".hero-line", { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, "-=1.4");

      const start = () => (reduced ? intro.progress(1) : intro.play());
      if ((window as unknown as { __dbReady?: boolean }).__dbReady) start();
      else window.addEventListener("db:ready", start, { once: true });

      // Scroll: o texto sai, as partículas formam o símbolo e entra a legenda
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (st) => {
            progress.current = gsap.utils.clamp(0, 1, st.progress * 1.55);
          },
        },
      });
      tl.to(".hero-a", { opacity: 0, y: -80, ease: "none", duration: 0.35 }, 0)
        .fromTo(".hero-b", { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: "none", duration: 0.3 }, 0.45)
        .to(".hero-b", { opacity: 0, y: -40, ease: "none", duration: 0.2 }, 0.85)
        .to(".hero-canvas", { opacity: 0.25, ease: "none", duration: 0.2 }, 0.85);
    }, el);

    return () => ctx.revert();
  }, [progress]);

  return (
    <section ref={section} className="relative h-[230svh]" aria-labelledby="hero-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Ambiente */}
        <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="absolute -top-[30%] right-[-10%] h-[90vmin] w-[90vmin] rounded-full opacity-30 blur-[110px]"
          style={{ background: "radial-gradient(closest-side, rgba(212,255,58,0.35), transparent)" }}
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />

        <div className="hero-canvas absolute inset-0">
          <GLBoundary>
            <HeroCanvas progress={progress} active={active} />
          </GLBoundary>
        </div>

        {/* Fase A — headline */}
        <div className="hero-a pointer-events-none relative z-[1] flex h-full flex-col justify-end pb-[max(2rem,5svh)] md:justify-center md:pb-0">
          <div className="wrap pointer-events-auto bg-gradient-to-t from-[var(--bg)] from-55% to-transparent pt-24 md:bg-none md:pt-[var(--header-h)]">
            <p className="hero-fade eyebrow mb-6 md:mb-8">
              Studio digital<span className="hidden sm:inline"> · Websites &amp; experiências</span>
            </p>
            <h1 id="hero-title" className="hero-title display">
              <SplitText
                as="span"
                manual
                text={"We don't just\nbuild websites."}
                className="block text-[clamp(1.55rem,3.6vw,3.6rem)] leading-[1] tracking-[-0.035em] text-[var(--muted)]"
              />
              <SplitText
                as="span"
                manual
                text={"We build digital\nexperiences."}
                serif={["digital"]}
                accent={["experiences."]}
                className="mt-2 block text-[clamp(2.7rem,9.6vw,10.5rem)] leading-[0.88] tracking-[-0.055em]"
              />
            </h1>

            <div className="mt-8 grid items-end gap-8 md:mt-12 md:grid-cols-[minmax(0,34rem)_1fr]">
              <p className="hero-fade lead">
                Transformamos negócios em marcas digitais de referência através de websites que impressionam, comunicam e
                convertem.
              </p>
              <div className="hero-fade flex flex-wrap gap-3 md:justify-end">
                <Button href="/contacto" size="lg">
                  Pedir orçamento
                </Button>
                <Button href="/portfolio" size="lg" variant="ghost">
                  Explorar projetos
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Linha de rodapé da hero */}
        <div className="hero-a pointer-events-none absolute inset-x-0 bottom-0 z-[1] hidden md:block">
          <div className="wrap pb-6">
            <div className="hero-line h-px origin-left scale-x-0 bg-[var(--line)]" />
            <div className="hero-fade mt-4 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase">
              <span>Websites · Landing pages · UI/UX · Redesign</span>
              <span className="flex items-center gap-3">
                <span className="relative block h-8 w-px overflow-hidden bg-[var(--line)]">
                  <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-[var(--accent)]" />
                </span>
                Scroll
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
                Disponíveis para novos projetos
              </span>
            </div>
          </div>
        </div>

        {/* Fase B — do ruído à estrutura */}
        <div className="hero-b pointer-events-none absolute inset-0 z-[1] flex items-end opacity-0">
          <div className="wrap grid w-full items-end gap-4 pb-10 md:grid-cols-12 md:pb-14">
            <div className="md:col-span-4">
              <p className="eyebrow">Signal → Structure</p>
              <p className="display display-md mt-5">
                Do ruído <br />à <span className="serif-i text-[var(--accent)]">estrutura.</span>
              </p>
            </div>
            <p className="mt-5 max-w-sm text-[var(--color-fg-soft)] md:col-span-4 md:col-start-9 md:mt-0 md:text-right md:ml-auto">
              Posts soltos, mensagens perdidas, informação espalhada. Organizamos tudo numa presença digital clara, que
              trabalha pelo teu negócio a qualquer hora.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

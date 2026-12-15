"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { ServiceIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { services } from "@/lib/services";
import { nav, whatsappLink } from "@/lib/site";
import { useExperience } from "@/components/providers/Experience";

export function Header() {
  const pathname = usePathname();
  const { lenis } = useExperience();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const wa = whatsappLink();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 240 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha menus ao mudar de página
  useEffect(() => {
    setMenu(false);
    setDrop(false);
  }, [pathname]);

  // Bloqueia o scroll com o menu mobile aberto
  useEffect(() => {
    if (menu) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setDrop(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, lenis]);

  const openDrop = () => {
    window.clearTimeout(closeTimer.current);
    setDrop(true);
  };
  const closeDrop = () => {
    closeTimer.current = window.setTimeout(() => setDrop(false), 160);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="site-header" data-scrolled={scrolled || menu} data-hidden={hidden && !menu && !drop}>
        <div className="wrap flex h-full items-center justify-between gap-6">
          <Link href="/" aria-label="DigitalBoost Studio — página inicial" className="relative z-[2]">
            <Logo />
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-9 text-[0.95rem] lg:flex">
            <div
              ref={dropRef}
              className="dropdown relative"
              data-open={drop}
              onPointerEnter={openDrop}
              onPointerLeave={closeDrop}
              onBlur={(e) => {
                if (!dropRef.current?.contains(e.relatedTarget as Node)) setDrop(false);
              }}
            >
              <div className="flex items-center gap-1.5">
                <Link href="/servicos" className="link-u" aria-current={isActive("/servicos") ? "page" : undefined}>
                  Serviços
                </Link>
                <button
                  type="button"
                  aria-expanded={drop}
                  aria-controls="services-menu"
                  aria-label="Mostrar lista de serviços"
                  onClick={() => setDrop((d) => !d)}
                  className="grid h-7 w-7 place-items-center rounded-full text-[var(--muted)] hover:text-white"
                >
                  <svg viewBox="0 0 12 8" className={`h-2 w-3 transition-transform duration-500 ${drop ? "rotate-180" : ""}`} aria-hidden="true">
                    <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
              </div>
              <div id="services-menu" className="dropdown-panel">
                <div className="card grid grid-cols-2 gap-1 p-3 shadow-2xl shadow-black/60">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/servicos#${s.slug}`}
                      className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-white/[0.04]"
                      tabIndex={drop ? 0 : -1}
                    >
                      <span className="mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-xl border border-[var(--line)] text-[var(--muted)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                        <ServiceIcon name={s.icon} className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-[0.92rem] font-medium leading-tight">{s.title}</span>
                        <span className="mt-1 block text-[0.8rem] leading-snug text-[var(--muted)]">{s.short}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {nav.slice(1).map((n) => (
              <Link key={n.href} href={n.href} className="link-u" aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button href="/contacto" magnetic>
                Pedir orçamento
              </Button>
            </div>
            <button
              type="button"
              className="burger relative z-[2] lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenu((m) => !m)}
            >
              <div aria-hidden="true">
                <span />
                <span />
              </div>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="menu-overlay lg:hidden" data-open={menu} aria-hidden={!menu}>
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="wrap relative flex h-full flex-col justify-between pt-28 pb-10">
          <nav aria-label="Menu mobile">
            <ul className="space-y-1">
              {[{ href: "/", label: "Início" }, ...nav].map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <Link
                    href={n.href}
                    className="menu-link flex items-baseline justify-between border-b border-[var(--line)] py-4 text-[clamp(2.2rem,11vw,3.6rem)] leading-none font-bold tracking-[-0.04em]"
                    style={{ transitionDelay: menu ? `${0.15 + i * 0.06}s` : "0s" }}
                    tabIndex={menu ? 0 : -1}
                    aria-current={pathname === n.href ? "page" : undefined}
                  >
                    <span className={pathname === n.href ? "text-[var(--accent)]" : ""}>{n.label}</span>
                    <span className="font-mono text-xs font-normal tracking-widest text-[var(--muted)]">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3">
            <Link href="/contacto" className="btn btn-primary btn-lg w-full" tabIndex={menu ? 0 : -1}>
              <span>Pedir orçamento</span>
              <Arrow />
            </Link>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg w-full" tabIndex={menu ? 0 : -1}>
                <span>Falar no WhatsApp</span>
                <WhatsAppIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

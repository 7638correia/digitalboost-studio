import Link from "next/link";
import { BoostSymbol } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { services } from "@/lib/services";
import { nav, site, whatsappLink } from "@/lib/site";

export function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--color-bg-deep)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[40%] left-1/2 h-[80%] w-[90%] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(closest-side, rgba(212,255,58,0.35), transparent)" }}
      />
      <div className="wrap relative pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Próximo passo</p>
            <p className="display display-sm mt-6 max-w-[16ch]">
              O teu negócio merece um palco <span className="serif-i text-[var(--accent)]">à altura.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contacto">Pedir orçamento</Button>
              {wa && (
                <Button href={wa} external variant="ghost" icon={<WhatsAppIcon />}>
                  WhatsApp
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase">Navegação</p>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link href="/" className="link-u">
                    Início
                  </Link>
                </li>
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-u">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase">Serviços</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/servicos#${s.slug}`} className="link-u text-[var(--color-fg-soft)]">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase">Contacto</p>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                <li>
                  <Link href="/contacto" className="link-u">
                    Formulário de orçamento
                  </Link>
                </li>
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className="link-u">
                      {site.email}
                    </a>
                  </li>
                )}
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="link-u">
                      WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex items-end gap-[2vw] select-none md:mt-28" aria-hidden="true">
          <BoostSymbol className="w-[15vw] flex-none text-white" />
          <p className="text-[clamp(2.6rem,12.6vw,14rem)] leading-[0.78] font-bold tracking-[-0.06em]">
            Digital<span className="text-[var(--accent)]">Boost</span>
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--line)] pt-6 font-mono text-[11px] tracking-[0.12em] text-[var(--muted)] uppercase md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="text-white">We build what&apos;s next.</p>
          <Link href="/privacidade" className="link-u">
            Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}

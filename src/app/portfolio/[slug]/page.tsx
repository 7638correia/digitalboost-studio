import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, kindLabel, projects } from "@/lib/projects";
import { BrowserFrame, MiniSite } from "@/components/projects/MiniSite";
import { SplitText } from "@/components/ui/SplitText";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${kindLabel[p.kind]}`,
    description: p.summary,
    alternates: { canonical: `/portfolio/${p.slug}` },
    openGraph: { title: `${p.name} — ${kindLabel[p.kind]} · DigitalBoost Studio`, description: p.summary },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const t = p.theme;
  const domain = p.slug.replace(/-/g, "") + ".pt";

  return (
    <>
      <section className="relative overflow-hidden pt-[calc(var(--header-h)+3.5rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div
          aria-hidden="true"
          className="absolute -top-1/4 left-1/2 h-[80vmin] w-[110vmin] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
          style={{ background: `radial-gradient(closest-side, ${t.accent}, transparent)` }}
        />
        <div className="wrap relative">
          <Link href="/portfolio" className="link-u inline-flex items-center gap-2 text-sm text-[var(--muted)]">
            <Arrow className="h-3.5 w-3.5" dir="w" /> Portfólio
          </Link>
          <div className="mt-8 flex flex-wrap gap-2" data-reveal>
            <span className="chip chip-accent">{kindLabel[p.kind]}</span>
            <span className="chip">{p.sector}</span>
            <span className="chip">{p.type}</span>
          </div>
          <SplitText as="h1" text={p.name} className="display display-xl mt-6" />
          <p data-reveal className="lead mt-8">
            {p.summary}
          </p>
        </div>

        <div className="wrap relative mt-14 md:mt-20" data-reveal>
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <BrowserFrame url={domain} className="mini-hover" >
              <div className="aspect-[16/10] overflow-hidden" style={{ ["--scroll-to" as string]: "-30%" }}>
                <MiniSite theme={t} content={p.mini} />
              </div>
            </BrowserFrame>
            {/* versão mobile */}
            <div className="mx-auto w-[min(62vw,250px)] rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-2 shadow-2xl lg:mx-0">
              <div className="aspect-[9/18] overflow-hidden rounded-[1.6rem]">
                <div className="h-full" style={{ containerType: "inline-size" }}>
                  <div style={{ width: "250%", transform: "scale(0.4)", transformOrigin: "top left" }}>
                    <MiniSite theme={{ ...t, layout: "center" }} content={p.mini} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-[var(--muted)] uppercase">
            Pré-visualização desenhada em código · passa o cursor para percorrer a página
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div data-reveal>
              <p className="eyebrow">O desafio</p>
              <p className="mt-5 text-[clamp(1.3rem,2vw,1.75rem)] leading-snug tracking-[-0.02em]">{p.challenge}</p>
            </div>
            <div data-reveal>
              <p className="eyebrow">A abordagem</p>
              <p className="mt-5 text-[clamp(1.3rem,2vw,1.75rem)] leading-snug tracking-[-0.02em] text-[var(--color-fg-soft)]">{p.approach}</p>
            </div>
            <div data-reveal>
              <p className="eyebrow">Funcionalidades</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-2xl border border-[var(--line)] p-4">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full" style={{ background: t.accent }} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="card space-y-8 p-7 lg:sticky lg:top-32">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">Paleta</p>
                <div className="mt-4 flex gap-2">
                  {[t.bg, t.surface, t.fg, t.muted, t.accent].map((c, i) => (
                    <div key={i} className="flex-1">
                      <div className="h-14 rounded-xl border border-[var(--line)]" style={{ background: c }} />
                      <p className="mt-2 font-mono text-[10px] text-[var(--muted)]">{c.toUpperCase()}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">Tipografia</p>
                <p className="mt-3">{p.typography}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">Tecnologias</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">Tipo</p>
                <p className="mt-3">
                  {kindLabel[p.kind]} · {p.year}
                </p>
              </div>
              <Button href={`/contacto?servico=negocios-locais`} className="w-full">
                Quero algo assim
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <Link href={`/portfolio/${next.slug}`} className="group block border-t border-[var(--line)]" data-cursor="Próximo">
        <div className="wrap flex items-end justify-between gap-6 py-16 md:py-24">
          <div>
            <p className="eyebrow">Próximo projeto</p>
            <p className="display display-lg mt-5 transition-colors duration-500 group-hover:text-[var(--accent)]">{next.name}</p>
          </div>
          <Arrow className="h-12 w-12 flex-none transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 md:h-20 md:w-20" />
        </div>
      </Link>
    </>
  );
}

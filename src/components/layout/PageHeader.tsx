import { SplitText } from "@/components/ui/SplitText";

export function PageHeader({
  eyebrow,
  title,
  serif = [],
  accent = [],
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  serif?: string[];
  accent?: string[];
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-[calc(var(--header-h)+4rem)] pb-16 md:pt-[calc(var(--header-h)+7rem)] md:pb-24">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -top-1/3 right-[-15%] h-[70vmin] w-[70vmin] rounded-full opacity-30 blur-[110px]"
        style={{ background: "radial-gradient(closest-side, rgba(212,255,58,0.35), transparent)" }}
      />
      <div className="wrap relative">
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <SplitText as="h1" text={title} serif={serif} accent={accent} className="display display-xl mt-8" />
        {(intro || children) && (
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
            {intro && (
              <p data-reveal className="lead md:col-span-6">
                {intro}
              </p>
            )}
            {children && (
              <div data-reveal className="md:col-span-5 md:col-start-8 md:self-end">
                {children}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

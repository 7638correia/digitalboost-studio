import type { MiniContent, MiniTheme } from "@/lib/projects";

const fontFor = (f: MiniTheme["font"]) =>
  ({
    serif: "var(--font-serif)",
    grotesk: "var(--font-sans)",
    display: "var(--font-sans)",
    mono: "var(--font-mono)",
  })[f];

function patternCss(t: MiniTheme): React.CSSProperties {
  const a = t.accent;
  switch (t.pattern) {
    case "stripes":
      return { backgroundImage: `repeating-linear-gradient(135deg, ${a}22 0 2px, transparent 2px 14px)` };
    case "grid":
      return {
        backgroundImage: `linear-gradient(${t.muted}33 1px, transparent 1px), linear-gradient(90deg, ${t.muted}33 1px, transparent 1px)`,
        backgroundSize: "8% 12%",
      };
    case "dots":
      return { backgroundImage: `radial-gradient(${t.accent}55 1.2px, transparent 1.4px)`, backgroundSize: "6% 9%" };
    case "waves":
      return {
        backgroundImage: `repeating-radial-gradient(circle at 70% 120%, ${a}26 0 2px, transparent 2px 18px)`,
      };
    case "grain":
      return { backgroundImage: `radial-gradient(circle at 30% 70%, ${a}66, transparent 55%), radial-gradient(circle at 80% 20%, ${a}33, transparent 45%)` };
    default:
      return {};
  }
}

/**
 * Pré-visualização de um website desenhada inteiramente em código.
 * Escala com o contentor (container queries), por isso funciona em cartões pequenos e em ecrã inteiro.
 */
export function MiniSite({ theme: t, content: c, tall = true }: { theme: MiniTheme; content: MiniContent; tall?: boolean }) {
  const display = t.font === "display";
  const r = t.radius >= 999 ? "999px" : `${t.radius * 0.12}cqw`;
  const rCard = t.radius >= 999 ? "2.4cqw" : `${Math.min(t.radius, 18) * 0.12}cqw`;
  const head: React.CSSProperties = {
    fontFamily: fontFor(t.font),
    fontWeight: t.font === "serif" ? 400 : 700,
    textTransform: display ? "uppercase" : undefined,
    letterSpacing: t.font === "serif" ? "-0.01em" : display ? "-0.05em" : "-0.04em",
    lineHeight: 0.95,
  };
  const btn: React.CSSProperties = {
    background: t.accent,
    color: t.accentFg,
    borderRadius: r,
    padding: "1.4cqw 2.6cqw",
    fontSize: "1.5cqw",
    fontWeight: 600,
    whiteSpace: "nowrap",
  };
  const btnAlt: React.CSSProperties = { ...btn, background: "transparent", color: t.fg, border: `0.15cqw solid ${t.muted}66` };
  const initial = c.brand.replace(/[^A-Za-zÀ-ú]/g, "").charAt(0).toUpperCase();

  const art = (
    <div
      style={{
        position: "relative",
        borderRadius: rCard,
        background: t.surface,
        overflow: "hidden",
        minHeight: t.layout === "center" ? "22cqw" : "100%",
        border: `0.12cqw solid ${t.muted}22`,
        ...patternCss(t),
      }}
    >
      <div
        style={{
          position: "absolute",
          right: "-6cqw",
          bottom: "-10cqw",
          width: "34cqw",
          height: "34cqw",
          borderRadius: "50%",
          border: `0.3cqw solid ${t.accent}`,
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "8%",
          bottom: "6%",
          fontFamily: fontFor(t.font === "mono" ? "grotesk" : t.font),
          fontStyle: t.font === "serif" ? "italic" : "normal",
          fontWeight: t.font === "serif" ? 400 : 700,
          fontSize: "24cqw",
          lineHeight: 0.8,
          color: t.accent,
        }}
      >
        {initial}
      </div>
      <div style={{ position: "absolute", top: "8%", right: "8%", fontFamily: "var(--font-mono)", fontSize: "1.1cqw", color: t.muted, letterSpacing: "0.1em" }}>
        {c.kicker.toUpperCase().slice(0, 22)}
      </div>
    </div>
  );

  const text = (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "2.2cqw", alignItems: t.layout === "center" ? "center" : "flex-start", textAlign: t.layout === "center" ? "center" : "left" }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.2cqw", letterSpacing: "0.14em", textTransform: "uppercase", color: t.accent === t.bg ? t.fg : t.muted }}>
        {c.kicker}
      </div>
      <div style={{ ...head, fontSize: t.layout === "editorial" ? "8.4cqw" : "6.4cqw", maxWidth: t.layout === "center" ? "70cqw" : undefined }}>{c.title}</div>
      <div style={{ fontSize: "1.7cqw", color: t.muted, maxWidth: "46cqw", lineHeight: 1.45 }}>{c.sub}</div>
      <div style={{ display: "flex", gap: "1.2cqw", marginTop: "0.8cqw" }}>
        <span style={btn}>{c.cta}</span>
        <span style={btnAlt}>{c.ctaAlt}</span>
      </div>
    </div>
  );

  return (
    <div className="mini" style={{ background: t.bg, color: t.fg, fontFamily: "var(--font-sans)", height: "100%" }} aria-hidden="true">
      <div className="mini-scroll" style={{ padding: "0 4cqw" }}>
        {/* nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "2.6cqw 0", borderBottom: `0.12cqw solid ${t.muted}22` }}>
          <span style={{ ...head, fontSize: "2.1cqw", lineHeight: 1 }}>{c.brand}</span>
          <span style={{ display: "flex", gap: "3cqw", fontSize: "1.4cqw", color: t.muted }}>
            {c.nav.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </div>

        {/* hero */}
        {t.layout === "split" && (
          <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: "4cqw", padding: "5cqw 0", minHeight: "40cqw" }}>
            {text}
            {art}
          </div>
        )}
        {t.layout === "editorial" && (
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "4cqw", padding: "5cqw 0", minHeight: "40cqw" }}>
            {text}
            {art}
          </div>
        )}
        {t.layout === "center" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "4cqw", padding: "6cqw 0 4cqw" }}>
            {text}
            {art}
          </div>
        )}

        {tall && (
          <>
            {/* bloco de serviços */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "4cqw", padding: "4cqw 0", borderTop: `0.12cqw solid ${t.muted}22` }}>
              <div style={{ ...head, fontSize: "3.6cqw" }}>{c.blockTitle}</div>
              <div>
                {c.items.map((it) => (
                  <div
                    key={it.label}
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "1.8cqw 0", borderBottom: `0.12cqw solid ${t.muted}22`, fontSize: "1.9cqw" }}
                  >
                    <span>{it.label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", color: t.accent, fontSize: "1.5cqw" }}>{it.meta}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* informação */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2cqw", padding: "2cqw 0 4cqw" }}>
              <div style={{ background: t.surface, borderRadius: rCard, padding: "3cqw", border: `0.12cqw solid ${t.muted}22` }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.2cqw", color: t.muted, letterSpacing: "0.12em", textTransform: "uppercase" }}>{c.infoTitle}</div>
                {c.info.map((i) => (
                  <div key={i} style={{ fontSize: "1.8cqw", marginTop: "1.2cqw" }}>
                    {i}
                  </div>
                ))}
              </div>
              <div style={{ background: t.accent, color: t.accentFg, borderRadius: rCard, padding: "3cqw", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2cqw" }}>
                <div style={{ ...head, fontSize: "3.4cqw" }}>{c.cta}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.2cqw", letterSpacing: "0.12em" }}>→ {c.brand}</div>
              </div>
            </div>
            <div style={{ padding: "2cqw 0 3cqw", fontSize: "1.2cqw", color: t.muted, fontFamily: "var(--font-mono)", display: "flex", justifyContent: "space-between" }}>
              <span>© {c.brand}</span>
              <span>Concept · DigitalBoost Studio</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function BrowserFrame({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{url}</span>
        <span className="w-[39px]" />
      </div>
      {children}
    </div>
  );
}

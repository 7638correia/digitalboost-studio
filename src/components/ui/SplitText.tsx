import { createElement, Fragment } from "react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  /** Palavras (sem pontuação) a destacar com a cor de acento */
  accent?: string[];
  /** Palavras a mostrar em serifada itálica */
  serif?: string[];
  delay?: number;
  manual?: boolean;
  id?: string;
};

const clean = (w: string) => w.replace(/[.,!?:;"“”'’]/g, "").toLowerCase();

/**
 * Divide o texto em palavras dentro de máscaras para animações de entrada.
 * Quebras de linha com "\n". O texto continua legível por leitores de ecrã e sem JS.
 */
export function SplitText({ text, as = "h2", className = "", accent = [], serif = [], delay, manual, id }: Props) {
  const acc = accent.map((a) => a.toLowerCase());
  const ser = serif.map((a) => a.toLowerCase());
  const lines = text.split("\n");
  return createElement(
    as,
    {
      className: `split-ready ${className}`,
      "data-delay": delay,
      "data-manual": manual ? "" : undefined,
      id,
    },
    lines.map((line, li) => (
      <span key={li} className="block">
        {line.split(" ").map((word, wi, arr) => {
          const c = clean(word);
          const cls = [acc.includes(c) ? "text-accent" : "", ser.includes(c) ? "serif-i" : ""].join(" ").trim();
          return (
            <Fragment key={wi}>
              <span className="split-line" style={{ display: "inline-block", verticalAlign: "top" }}>
                <span className={`split-inner ${cls}`}>{word}</span>
              </span>
              {wi < arr.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
    )),
  );
}

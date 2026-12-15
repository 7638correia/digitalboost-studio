"use client";

import { useState } from "react";

let hasNavigated = false;

/** Transição entre páginas: cortina de acento + entrada suave do conteúdo (só após a 1.ª página). */
export default function Template({ children }: { children: React.ReactNode }) {
  const [curtain] = useState(() => {
    if (typeof window === "undefined") return false;
    const show = hasNavigated;
    hasNavigated = true;
    return show;
  });
  return (
    <>
      {curtain && <div className="page-curtain" aria-hidden="true" />}
      <div className={curtain ? "page-enter" : undefined}>{children}</div>
    </>
  );
}

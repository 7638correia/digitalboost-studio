import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Experience } from "@/components/providers/Experience";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { Preloader } from "@/components/layout/Preloader";
import { BackToTop } from "@/components/layout/BackToTop";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "DigitalBoost Studio — Websites e experiências digitais",
    template: "%s — DigitalBoost Studio",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "criação de websites",
    "web design",
    "landing pages",
    "websites para negócios locais",
    "redesign de websites",
    "design UI/UX",
    "agência digital",
    "Portugal",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "DigitalBoost Studio — We build what's next.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "DigitalBoost Studio — We build what's next.",
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0E1116",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const bootScript = `document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reduced');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#conteudo" className="skip-link">
          Saltar para o conteúdo
        </a>
        <Experience>
          <Preloader />
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
          <BackToTop />
          <Cursor />
        </Experience>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

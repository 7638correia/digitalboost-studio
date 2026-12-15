import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Manifesto } from "@/components/home/Manifesto";
import { InstagramVsWebsite } from "@/components/home/InstagramVsWebsite";
import { ServicesInteractive } from "@/components/home/ServicesInteractive";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Showcase } from "@/components/home/Showcase";
import { Why } from "@/components/home/Why";
import { Process } from "@/components/home/Process";
import { FinalCta } from "@/components/home/FinalCta";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    description: site.description,
    logo: `${site.url}/icon.svg`,
    slogan: "We build what's next.",
    areaServed: "PT",
    knowsLanguage: ["pt-PT", "en"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.short } })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Marquee />
      <Manifesto />
      <InstagramVsWebsite />
      <ServicesInteractive />
      <FeaturedProjects />
      <Showcase />
      <Why />
      <Process />
      <FinalCta />
    </>
  );
}

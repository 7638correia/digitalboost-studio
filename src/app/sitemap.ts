import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/servicos", "/portfolio", "/sobre", "/contacto", "/privacidade"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : p === "/contacto" ? 0.9 : 0.7,
  }));
  return [...pages, ...projects.map((p) => ({ url: `${site.url}/portfolio/${p.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.5 }))];
}

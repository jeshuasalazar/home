import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { soluciones } from "@/content/soluciones";
import { alternates, caseSlugs } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { route: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { route: "", priority: 1, freq: "weekly" },
    { route: "/contacto", priority: 0.8, freq: "monthly" },
    ...caseSlugs().map((s) => ({ route: `/proyectos/${s}`, priority: 0.7, freq: "monthly" as const })),
    { route: "/privacidad", priority: 0.2, freq: "yearly" },
  ];
  const lastModified = new Date();
  const sol: MetadataRoute.Sitemap = soluciones.flatMap((x) => {
    const languages = { es: `${site.url}/es/${x.es.slug}`, en: `${site.url}/en/${x.en.slug}`, "x-default": `${site.url}/es/${x.es.slug}` };
    return (["es", "en"] as const).map((l) => ({
      url: languages[l],
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: { languages },
    }));
  });
  return sol.concat(routes.flatMap(({ route, priority, freq }) =>
    locales.map((l) => ({
      url: alternates(l, route).canonical,
      lastModified,
      changeFrequency: freq,
      priority: l === "es" ? priority : Math.round(priority * 0.8 * 10) / 10,
      alternates: { languages: alternates(l, route).languages },
    })),
  ));
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Chevron } from "@/components/Icons";
import { solucionPorSlug, soluciones, type SolLocale } from "@/content/soluciones";
import { getDictionary, type Locale } from "@/lib/i18n";
import { getProjectBySlug } from "@/lib/mdx";
import { bookingHref, site } from "@/lib/site";

// Una página por servicio (SEO): solo existen en español e inglés.
export const dynamicParams = false;

export function generateStaticParams() {
  return soluciones.flatMap((s) => (["es", "en"] as const).map((l) => ({ locale: l, solucion: s[l].slug })));
}

const t = {
  es: {
    book: "Agendar diagnóstico gratis",
    cases: "Casos reales",
    see: "Ver casos",
    method: "Cómo trabajo",
    faq: "Preguntas frecuentes",
    more: "Otras soluciones",
    home: "Inicio",
    updated: "Actualizado el 16 de diciembre de 2026 · Por Jeshua Salazar",
    ctaTitle: "¿Qué proceso te quita más tiempo?",
    ctaSub: "En 20 minutos te digo qué puede hacer un agente por ti. Sin costo.",
  },
  en: {
    book: "Book a free discovery call",
    cases: "Real cases",
    see: "See cases",
    method: "How I work",
    faq: "Frequently asked questions",
    more: "Other solutions",
    home: "Home",
    updated: "Updated December 16, 2026 · By Jeshua Salazar",
    ctaTitle: "Which process eats most of your time?",
    ctaSub: "In 20 minutes I'll tell you what an agent can do for you. Free.",
  },
} as const;

function urls(key: string) {
  const s = soluciones.find((x) => x.key === key);
  if (!s) return { es: "", en: "" };
  return { es: `${site.url}/es/${s.es.slug}`, en: `${site.url}/en/${s.en.slug}` };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; solucion: string }> }): Promise<Metadata> {
  const { locale, solucion } = await params;
  const s = solucionPorSlug(locale, solucion);
  if (!s) return {};
  const c = s[locale as SolLocale];
  const u = urls(s.key);
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: {
      canonical: u[locale as SolLocale],
      languages: { es: u.es, en: u.en, "x-default": u.es },
    },
    openGraph: { type: "website", title: c.title, description: c.description, url: u[locale as SolLocale], images: [{ url: "/img/og.jpg" }] },
  };
}

export default async function SolucionPage({ params }: { params: Promise<{ locale: string; solucion: string }> }) {
  const { locale: raw, solucion } = await params;
  const s = solucionPorSlug(raw, solucion);
  if (!s) notFound();
  const locale = raw as SolLocale;
  const c = s[locale];
  const L = t[locale];
  const d = await getDictionary(locale as Locale);
  const url = urls(s.key)[locale];
  const book = bookingHref("diagnostico", locale);
  const cases = s.cases.map((slug) => ({ slug, p: getProjectBySlug(slug, locale as Locale) })).filter((x) => x.p);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: c.h1,
        serviceType: c.eyebrow,
        description: c.description,
        url,
        provider: { "@id": `${site.url}/#jeshua` },
        areaServed: "Worldwide",
        availableLanguage: ["es", "en"],
        offers: { "@type": "Offer", url: book, price: "0", priceCurrency: "MXN", description: L.book },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Jeshua Salazar", item: `${site.url}/${locale}` },
          { "@type": "ListItem", position: 2, name: c.eyebrow, item: url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: c.title,
        inLanguage: locale,
        dateModified: "2026-12-16",
        author: { "@id": `${site.url}/#jeshua` },
        about: { "@id": `${url}#servicio` },
      },
    ],
  };

  return (
    <article className="col pb-10 pt-12">
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático, con "<" escapado */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="breadcrumb" className="mono text-[0.66rem] uppercase tracking-[0.12em] text-[var(--color-label-3)]">
        <a href={`/${locale}`} className="hover:text-[var(--color-label-2)]">
          Jeshua Salazar
        </a>{" "}
        / <span>{c.eyebrow}</span>
      </nav>

      <header className="mt-6">
        <h1 className="text-[clamp(1.6rem,6vw,2.25rem)] font-medium uppercase leading-[1.1] tracking-[0.02em]">{c.h1}</h1>
        <p className="mt-5 text-[1.08rem] font-light leading-relaxed text-[var(--color-label-2)]">{c.lead}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={book} target="_blank" rel="noopener" className="btn btn-primary">
            {L.book}
          </a>
          <a href="#casos" className="btn btn-glass">
            {L.see}
          </a>
        </div>
        <p className="mono mt-5 text-[0.62rem] uppercase tracking-[0.1em] text-[var(--color-label-3)]">{L.updated}</p>
      </header>

      <ul className="stats mt-10 w-full">
        {d.proof.items.map((st) => (
          <li key={st.label} className="stat">
            <span className="stat-v">{st.value}</span>
            <span className="stat-l">{st.label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-14">
        <section className="grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="label mb-3 px-1">{c.includesTitle}</h2>
            <ul className="grid gap-2.5 px-1 text-[0.98rem] font-light leading-relaxed text-[var(--color-label-2)]">
              {c.includes.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="live-dot mt-2.5 !size-1.5 shrink-0" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label mb-3 px-1">{c.forWhoTitle}</h2>
            <ul className="grid gap-2.5 px-1 text-[0.98rem] font-light leading-relaxed text-[var(--color-label-2)]">
              {c.forWho.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="live-dot mt-2.5 !size-1.5 shrink-0" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="casos" className="scroll-mt-8">
          <h2 className="label mb-3 px-1">{L.cases}</h2>
          <ul className="uses">
            {cases.map(({ slug, p }) => (
              <li key={slug}>
                <a href={`/${locale}/proyectos/${slug}`} className="use h-full">
                  <span className="block text-[0.92rem] font-medium uppercase leading-snug tracking-[0.05em]">{p?.frontmatter.title}</span>
                  <span className="block text-[0.9rem] font-light leading-relaxed text-[var(--color-label-2)]">{p?.frontmatter.summary}</span>
                  <span className="mono mt-auto flex items-center gap-1 text-[0.66rem] uppercase tracking-[0.12em] text-[var(--color-label)]">
                    {d.uses.more} <Chevron className="chev size-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="label mb-3 px-1">{L.method}</h2>
          <ol className="steps">
            {d.method.steps.map((st, i) => (
              <li key={st.title} className="step">
                <p className="mono text-[0.66rem] uppercase tracking-[0.12em] text-[var(--color-label-3)]">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-1 text-[0.95rem] font-medium uppercase tracking-[0.05em]">{st.title}</p>
                <p className="mt-1 text-[0.92rem] font-light leading-relaxed text-[var(--color-label-2)]">{st.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="label mb-3 px-1">{L.faq}</h2>
          <div className="list">
            {c.faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta-final">
          <h2 className="text-[clamp(1.3rem,5vw,1.75rem)] font-medium uppercase leading-[1.15] tracking-[0.02em]">{L.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-sm text-[1rem] font-light leading-relaxed text-[var(--color-label-2)]">{L.ctaSub}</p>
          <a href={book} target="_blank" rel="noopener" className="btn btn-primary mt-6 inline-flex">
            {L.book}
          </a>
        </section>

        <nav aria-label={L.more}>
          <h2 className="label mb-3 px-1">{L.more}</h2>
          <ul className="flex flex-wrap gap-2">
            {soluciones
              .filter((x) => x.key !== s.key)
              .map((x) => (
                <li key={x.key}>
                  <a href={`/${locale}/${x[locale].slug}`} className="chip hover:text-[var(--color-label)]">
                    {x[locale].eyebrow}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}

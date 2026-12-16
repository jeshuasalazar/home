import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, Locale, getDictionary } from "@/lib/i18n";
import { getProjectBySlug } from "@/lib/mdx";
import { alternates } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const CONTENT_PATH = path.join(process.cwd(), "src/content/projects");
  if (!fs.existsSync(CONTENT_PATH)) return [];
  const slugs = fs.readdirSync(CONTENT_PATH).filter((s) => fs.statSync(path.join(CONTENT_PATH, s)).isDirectory());
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProjectBySlug(slug, locale as Locale);
  if (!p) return {};
  return {
    title: p.frontmatter.title,
    description: p.frontmatter.summary,
    alternates: alternates(locale, `/proyectos/${slug}`),
    openGraph: {
      type: "article",
      title: p.frontmatter.title,
      description: p.frontmatter.summary,
      url: `/${locale}/proyectos/${slug}`,
      images: [{ url: firstImage(p.content) ?? "/img/og.jpg" }],
    },
  };
}

// Texto en línea: **negritas** y [enlaces](url).
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const external = link[2].startsWith("http");
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: el orden del texto es fijo
            <a key={i} href={link[2]} className="prose-link" {...(external ? { target: "_blank", rel: "noopener" } : {})}>
              {link[1]}
            </a>
          );
        }
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: el orden del texto es fijo
            <strong key={i} className="font-medium text-[var(--color-label)]">
              {p.slice(2, -2)}
            </strong>
          );
        }
        return p;
      })}
    </>
  );
}

type Block =
  | { kind: "h"; level: number; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "img"; items: { alt: string; src: string }[] };

const IMG = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

function parseBlocks(content: string): Block[] {
  const blocks: Block[] = [];
  for (const raw of content.split("\n")) {
    const t = raw.trim();
    const last = blocks[blocks.length - 1];
    if (!t) {
      blocks.push({ kind: "p", text: "" });
      continue;
    }
    const h = t.match(/^(#{1,3}) (.*)$/);
    const img = t.match(IMG);
    if (h) blocks.push({ kind: "h", level: h[1].length, text: h[2] });
    else if (img) {
      if (last?.kind === "img") last.items.push({ alt: img[1], src: img[2] });
      else blocks.push({ kind: "img", items: [{ alt: img[1], src: img[2] }] });
    } else if (t.startsWith("- ")) {
      if (last?.kind === "ul") last.items.push(t.slice(2));
      else blocks.push({ kind: "ul", items: [t.slice(2)] });
    } else blocks.push({ kind: "p", text: t });
  }
  return blocks.filter((b) => !(b.kind === "p" && !b.text));
}

function SimpleMarkdown({ content }: { content: string }) {
  return (
    <div className="space-y-5 text-[1.06rem] font-light leading-relaxed text-[var(--color-label-2)]">
      {parseBlocks(content).map((b, idx) => {
        const key = `${b.kind}-${idx}`;
        if (b.kind === "h") {
          const cls = "mt-12 text-[1.05rem] font-medium uppercase tracking-[0.08em] text-[var(--color-label)] first:mt-0";
          return b.level <= 2 ? (
            <h2 key={key} className={cls}>
              {b.text}
            </h2>
          ) : (
            <h3 key={key} className="mt-8 text-[0.95rem] font-medium uppercase tracking-[0.06em] text-[var(--color-label)]">
              {b.text}
            </h3>
          );
        }
        if (b.kind === "ul") {
          return (
            <ul key={key} className="grid gap-2.5">
              {b.items.map((it) => (
                <li key={it} className="flex items-start gap-3 ps-1">
                  <span className="live-dot mt-2.5 !size-1.5 shrink-0" aria-hidden="true" />
                  <span>
                    <Inline text={it} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.kind === "img") {
          const tall = b.items.length > 1;
          return (
            <div key={key} className={`figs ${tall ? "figs-row" : ""}`} style={{ "--n": b.items.length } as React.CSSProperties}>
              {b.items.map((im) => (
                <figure key={im.src} className="fig">
                  <img src={im.src} alt={im.alt} loading="lazy" decoding="async" />
                  {im.alt && <figcaption>{im.alt}</figcaption>}
                </figure>
              ))}
            </div>
          );
        }
        return (
          <p key={key}>
            <Inline text={b.text} />
          </p>
        );
      })}
    </div>
  );
}

function firstImage(content: string): string | null {
  for (const l of content.split("\n")) {
    const m = l.trim().match(IMG);
    if (m) return m[2];
  }
  return null;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const project = getProjectBySlug(slug, locale);
  if (!project) notFound();
  const d = await getDictionary(locale);
  const f = project.frontmatter;

  return (
    <article className="col pb-16 pt-12">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático, con "<" escapado
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                headline: f.title,
                description: f.summary,
                inLanguage: locale,
                dateModified: f.updatedAt,
                ...(f.year ? { datePublished: `${f.year}` } : {}),
                image: `${site.url}${firstImage(project.content) ?? "/img/og.jpg"}`,
                publisher: { "@id": `${site.url}/#jeshua` },
                author: { "@id": `${site.url}/#jeshua` },
                mainEntityOfPage: `${site.url}/${locale}/proyectos/${slug}`,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Jeshua Salazar", item: `${site.url}/${locale}` },
                  { "@type": "ListItem", position: 2, name: f.title, item: `${site.url}/${locale}/proyectos/${slug}` },
                ],
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Link href={`/${locale}`} className="text-sm text-[var(--color-label-2)] hover:text-white">
        ← {d.cases.back}
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight mt-8 max-w-4xl">{f.title}</h1>
      <p className="leading-relaxed text-[var(--color-label-2)] mt-6 max-w-3xl">{f.summary}</p>

      <div className="mt-16 grid gap-12 ">
        <SimpleMarkdown content={project.content} />
        <aside className="grid content-start gap-4">
          <div className="list p-7">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-label-3)]">{d.cases.problem_label}</p>
            <p className="mt-3 leading-relaxed text-[var(--color-label-2)]">{f.problem}</p>
          </div>
          <div className="list p-7">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-label-3)]">{d.cases.outcomes_label}</p>
            <ul className="mt-3 grid gap-2.5">
              {f.outcomes.map((o) => (
                <li key={o} className="flex gap-3 leading-relaxed">
                  <span className="live-dot mt-2 !size-1.5 shrink-0" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div className="list p-7">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-label-3)]">{d.cases.tech_label}</p>
            <p className="mt-3 text-sm text-[var(--color-label-2)]">
              {d.cases.role_label} {f.role}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {f.technologies.map((t) => (
                <li key={t} className="rounded-full border border-[var(--color-sep)] px-3 py-1 text-sm text-[var(--color-label-2)]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <a href="#servicios" data-open-booking className="btn btn-primary mt-2">
            {d.hero.cta_book} <span className="arrow" aria-hidden="true">→</span>
          </a>
        </aside>
      </div>
    </article>
  );
}

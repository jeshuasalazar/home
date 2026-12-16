import { soluciones } from "@/content/soluciones";
import { caseSlugs } from "@/lib/seo";
import { getProjectBySlug } from "@/lib/mdx";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): resumen en texto plano para asistentes de IA.
export function GET() {
  const sol = soluciones
    .map((s) => `- [${s.es.h1}](${site.url}/es/${s.es.slug}): ${s.es.description}\n- [${s.en.h1}](${site.url}/en/${s.en.slug}): ${s.en.description}`)
    .join("\n");
  const cases = caseSlugs()
    .map((slug) => {
      const p = getProjectBySlug(slug, "es");
      return p ? `- [${p.frontmatter.title}](${site.url}/es/proyectos/${slug}): ${p.frontmatter.summary}` : "";
    })
    .filter(Boolean)
    .join("\n");
  const body = `# Jeshua Salazar

> Jeshua Salazar is an AI consultant and builder based in Mexico City who designs, builds and runs AI agents for businesses (WhatsApp agents, process automation, voice assistants, AI for accounting firms) and gives AI talks and workshops. Co-founder and CTO of aiLearning (ailearning.mx) and founder of Space Gray MX. Works remotely worldwide in Spanish and English. Free 20-minute discovery call: ${site.booking.diagnostico}

Jeshua Salazar es consultor de inteligencia artificial en la Ciudad de México. Diseña, construye y opera agentes de IA para empresas y despachos, con resultados medibles en semanas: PEMEX corporativo (−66 % de carga operativa con IA generativa), aiLearning (114 clases publicadas en 2 días con agentes) y Space Gray MX (ventas ×30 en 3 meses). Conferencista frente a más de 2,000 personas (embajador de Talent Land, ContabiCon 2026).

## Servicios / Services
- Llamada de diagnóstico, 20 min, gratis / Free discovery call: ${site.booking.diagnostico}
- Sesión estratégica 1:1, 90 min, $3,900 MXN: ${site.booking.estrategia}
- AI Partner: equipo de agentes a la medida, 4–8 semanas + mensualidad: ${site.booking.implementacion}
- Conferencias y talleres / Talks and workshops: ${site.booking.conferencia}

## Soluciones / Solutions
${sol}

## Casos / Case studies
${cases}

## Contacto / Contact
- Email: ${site.email}
- LinkedIn: ${site.linkedin}
- GitHub: ${site.github}
- Sitio: ${site.url}/es · ${site.url}/en
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

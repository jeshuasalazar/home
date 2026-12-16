// Páginas de solución: una por servicio y por intención de búsqueda (SEO + GEO).
// Cada solución existe en español e inglés con su propio slug; hreflang las enlaza.
// Mantener respuestas directas en la primera frase: es lo que citan Google y los asistentes de IA.

export type SolLocale = "es" | "en";

export interface SolContent {
  slug: string;
  title: string; // <title> (≈60 caracteres)
  description: string; // meta description (≈155 caracteres)
  eyebrow: string;
  h1: string;
  lead: string; // respuesta directa
  includesTitle: string;
  includes: string[];
  forWhoTitle: string;
  forWho: string[];
  faqs: { q: string; a: string }[];
}

export interface Solucion {
  key: string;
  service: "diagnostico" | "estrategia" | "implementacion" | "conferencia";
  cases: string[]; // slugs de src/content/projects
  es: SolContent;
  en: SolContent;
}

const remoteEs =
  "Sí. Trabajo en remoto en español e inglés con empresas de México, Latinoamérica, Estados Unidos y cualquier país, y en persona en la Ciudad de México.";
const remoteEn =
  "Yes. I work remotely in English and Spanish with companies in the US, Mexico, Latin America and any country, and in person in Mexico City.";

export const soluciones: Solucion[] = [
  {
    key: "agentes",
    service: "implementacion",
    cases: ["agente-whatsapp-con-ia", "sop-express-despacho-contable", "orion-asistente-personal-con-ia", "plataforma-operada-con-agentes"],
    es: {
      slug: "agentes-de-ia-para-empresas",
      title: "Agentes de IA para empresas: diseño, construcción y operación",
      description:
        "Agentes de IA que atienden clientes, documentan procesos y ejecutan tareas dentro de tu empresa. En producción en 4–8 semanas. Diagnóstico gratis de 20 minutos.",
      eyebrow: "Agentes de IA para empresas",
      h1: "Agentes de IA que trabajan dentro de tu empresa",
      lead: "Un agente de IA es un sistema que entiende una instrucción, usa tus herramientas (WhatsApp, correo, CRM, contabilidad) y termina una tarea completa sin que alguien lo lleve de la mano. Diseño, construyo y opero equipos de agentes para empresas: en producción en 4 a 8 semanas, con reglas que hacen auditable cada resultado.",
      includesTitle: "Qué incluye",
      includes: [
        "Diagnóstico del proceso que más tiempo o dinero te cuesta.",
        "Mapa de agentes: qué hace cada uno, con qué herramientas y con qué permisos.",
        "Construcción e integración con lo que ya usas, sin duplicar software.",
        "Pruebas con casos reales antes de encenderlo y capacitación de tu equipo.",
        "Mensualidad AI Partner opcional: monitoreo de costos, mejoras y nuevos agentes.",
      ],
      forWhoTitle: "Para quién es",
      forWho: [
        "Empresas y despachos de 3 a 200 personas con procesos repetitivos.",
        "Negocios que atienden por WhatsApp, correo o teléfono y pierden ventas fuera de horario.",
        "Directivos que quieren resultados medibles en semanas, no un piloto eterno.",
      ],
      faqs: [
        {
          q: "¿Qué es un agente de IA y en qué se diferencia de un chatbot?",
          a: "Un chatbot responde preguntas con un guion. Un agente de IA razona, consulta tus sistemas y ejecuta acciones: agenda una cita, revisa una factura, manda un correo o actualiza el CRM, y avisa a una persona cuando algo se sale de sus reglas.",
        },
        {
          q: "¿Cuánto tarda en estar funcionando?",
          a: "Entre 4 y 8 semanas para el primer equipo de agentes en producción, según cuántos procesos e integraciones incluya. El diagnóstico inicial dura 20 minutos y es gratis.",
        },
        {
          q: "¿Cuánto cuesta implementar agentes de IA?",
          a: "Depende del número de procesos e integraciones; se cotiza por etapas después del diagnóstico gratuito. La sesión estratégica 1:1 de 90 minutos cuesta $3,900 MXN e incluye el mapa de agentes de tu negocio.",
        },
        {
          q: "¿Mis datos están seguros?",
          a: "Firmo un acuerdo de confidencialidad antes de ver cualquier dato, cada agente tiene permisos mínimos por herramienta y las acciones sensibles requieren aprobación de una persona.",
        },
        { q: "¿Trabajas con empresas fuera de México?", a: remoteEs },
      ],
    },
    en: {
      slug: "ai-agents-for-business",
      title: "AI agents for business: design, build and operations",
      description:
        "AI agents that serve customers, document processes and run tasks inside your company. In production in 4–8 weeks. Free 20-minute discovery call.",
      eyebrow: "AI agents for business",
      h1: "AI agents that work inside your company",
      lead: "An AI agent is a system that understands an instruction, uses your tools (WhatsApp, email, CRM, accounting) and completes a whole task without someone holding its hand. I design, build and run agent teams for companies: in production in 4 to 8 weeks, with rules that make every result auditable.",
      includesTitle: "What's included",
      includes: [
        "Discovery of the process that costs you the most time or money.",
        "Agent map: what each agent does, with which tools and permissions.",
        "Build and integration with what you already use, no duplicate software.",
        "Testing with real cases before go-live, and training for your team.",
        "Optional AI Partner monthly plan: cost monitoring, improvements and new agents.",
      ],
      forWhoTitle: "Who it's for",
      forWho: [
        "Companies and firms of 3 to 200 people with repetitive processes.",
        "Businesses serving customers by WhatsApp, email or phone that lose sales after hours.",
        "Leaders who want measurable results in weeks, not an endless pilot.",
      ],
      faqs: [
        {
          q: "What is an AI agent and how is it different from a chatbot?",
          a: "A chatbot answers questions from a script. An AI agent reasons, checks your systems and takes action: books an appointment, reviews an invoice, sends an email or updates the CRM, and alerts a person when something falls outside its rules.",
        },
        {
          q: "How long until it's running?",
          a: "Four to eight weeks for the first agent team in production, depending on the number of processes and integrations. The initial discovery call is 20 minutes and free.",
        },
        {
          q: "How much does it cost to implement AI agents?",
          a: "It depends on the number of processes and integrations; it's quoted in phases after the free discovery call. The 90-minute 1:1 strategy session costs MXN 3,900 and includes your business's agent map.",
        },
        {
          q: "Is my data safe?",
          a: "I sign an NDA before seeing any data, each agent has least-privilege access per tool, and sensitive actions require human approval.",
        },
        { q: "Do you work with companies outside Mexico?", a: remoteEn },
      ],
    },
  },
  {
    key: "implementar",
    service: "diagnostico",
    cases: ["sop-express-despacho-contable", "agente-whatsapp-con-ia", "kit-agentes-ia", "pemex-simop"],
    es: {
      slug: "como-implementar-ia-en-mi-negocio",
      title: "Cómo implementar IA en tu negocio: guía en 4 pasos",
      description:
        "Guía práctica para implementar inteligencia artificial en tu negocio: qué delegar primero, cómo medir el retorno y errores que evitar. Con casos reales y diagnóstico gratis.",
      eyebrow: "Guía práctica",
      h1: "Cómo implementar IA en tu negocio, paso a paso",
      lead: "Para implementar IA en un negocio no empieces por la herramienta: empieza por el proceso repetitivo que más horas o dinero te cuesta, escríbelo como procedimiento, automatízalo con un agente que use tus sistemas actuales y mide el ahorro en semanas. Así lo hago con cada cliente, en cuatro pasos.",
      includesTitle: "Los 4 pasos",
      includes: [
        "1. Elige un proceso: repetitivo, con reglas claras y que hoy consuma horas (atención por WhatsApp, cobranza, revisión de documentos, reportes).",
        "2. Escríbelo: cómo se hace hoy, quién lo hace y qué excepciones hay. Sin procedimiento, la IA improvisa.",
        "3. Automatízalo con un agente conectado a lo que ya usas, con permisos mínimos y pase a persona.",
        "4. Mide y mejora: horas ahorradas, tiempo de respuesta y costo por tarea; después sigue con el siguiente proceso.",
      ],
      forWhoTitle: "Errores que evito",
      forWho: [
        "Comprar una herramienta antes de saber qué problema resuelve.",
        "Automatizar un proceso que nadie ha escrito.",
        "Pilotos sin métrica ni fecha de salida a producción.",
        "Dejar al equipo fuera: sin capacitación, la IA no se usa.",
      ],
      faqs: [
        {
          q: "¿Por dónde empiezo a usar IA en mi negocio?",
          a: "Por un solo proceso repetitivo que hoy consuma horas, como contestar WhatsApp, pedir documentos o dar seguimiento a cobranza. Un diagnóstico de 20 minutos basta para elegirlo.",
        },
        {
          q: "¿Necesito un equipo técnico para implementar IA?",
          a: "No. Yo diseño, construyo y opero los agentes; tu equipo solo aprende a usarlos y a revisar lo que hacen.",
        },
        {
          q: "¿Cuánto se tarda en ver resultados?",
          a: "Los primeros ahorros se ven en semanas. Un agente bien elegido puede liberar horas cada día desde su primer mes en producción.",
        },
        {
          q: "¿La IA va a sustituir a mi equipo?",
          a: "No es el objetivo. Los agentes se quedan con lo repetitivo para que tu equipo dedique su tiempo a clientes, ventas y decisiones.",
        },
        { q: "¿Puedes ayudarme si mi negocio no está en México?", a: remoteEs },
      ],
    },
    en: {
      slug: "how-to-implement-ai-in-your-business",
      title: "How to implement AI in your business: a 4-step guide",
      description:
        "Practical guide to implementing artificial intelligence in your business: what to delegate first, how to measure ROI and mistakes to avoid. Real cases and a free discovery call.",
      eyebrow: "Practical guide",
      h1: "How to implement AI in your business, step by step",
      lead: "To implement AI in a business, don't start with the tool: start with the repetitive process that costs you the most hours or money, write it down as a procedure, automate it with an agent that uses your current systems and measure the savings within weeks. That's how I do it with every client, in four steps.",
      includesTitle: "The 4 steps",
      includes: [
        "1. Pick a process: repetitive, rule-based and eating hours today (WhatsApp support, collections, document review, reports).",
        "2. Write it down: how it's done today, who does it and what the exceptions are. Without a procedure, AI improvises.",
        "3. Automate it with an agent connected to what you already use, with least-privilege access and human hand-off.",
        "4. Measure and improve: hours saved, response time and cost per task; then move to the next process.",
      ],
      forWhoTitle: "Mistakes I avoid",
      forWho: [
        "Buying a tool before knowing what problem it solves.",
        "Automating a process nobody has written down.",
        "Pilots with no metric and no go-live date.",
        "Leaving the team out: without training, AI doesn't get used.",
      ],
      faqs: [
        {
          q: "Where do I start using AI in my business?",
          a: "With a single repetitive process that eats hours today, such as answering WhatsApp, requesting documents or following up on collections. A 20-minute discovery call is enough to pick it.",
        },
        {
          q: "Do I need a technical team to implement AI?",
          a: "No. I design, build and run the agents; your team only learns to use them and review their work.",
        },
        {
          q: "How long until I see results?",
          a: "The first savings show up within weeks. A well-chosen agent can free hours every day from its first month in production.",
        },
        {
          q: "Will AI replace my team?",
          a: "That's not the goal. Agents take the repetitive work so your team spends its time on customers, sales and decisions.",
        },
        { q: "Can you help if my business isn't in Mexico?", a: remoteEn },
      ],
    },
  },
  {
    key: "whatsapp",
    service: "implementacion",
    cases: ["agente-whatsapp-con-ia", "campanas-whatsapp-crm-lumbrera", "orion-asistente-personal-con-ia"],
    es: {
      slug: "agente-de-whatsapp-con-ia",
      title: "Agente de WhatsApp con IA para negocios: atiende y vende 24/7",
      description:
        "Agente de WhatsApp con inteligencia artificial que responde, cotiza, agenda y pasa a una persona cuando hace falta. API oficial de WhatsApp Business. Diagnóstico gratis.",
      eyebrow: "WhatsApp con IA",
      h1: "Un agente de WhatsApp con IA que atiende, cotiza y agenda las 24 horas",
      lead: "Un agente de WhatsApp con IA responde a tus clientes en segundos a cualquier hora, conoce tus precios, horarios y políticas, toma reservas o pedidos y pasa la conversación a una persona cuando hace falta. Lo construyo sobre la API oficial de WhatsApp Business, con un panel para que el dueño lo controle desde su propio WhatsApp.",
      includesTitle: "Qué incluye",
      includes: [
        "Número de WhatsApp Business con la API oficial (sin riesgo de bloqueo por apps no oficiales).",
        "Agente entrenado con tu catálogo, precios, horarios y preguntas frecuentes.",
        "Agenda, reservas, cotizaciones o pedidos conectados a tus herramientas.",
        "Pase a persona con aviso inmediato y panel del dueño por WhatsApp.",
        "Campañas y seguimiento a tus contactos con ritmo seguro.",
      ],
      forWhoTitle: "Ideal para",
      forWho: [
        "Restaurantes, clínicas, escuelas, inmobiliarias, despachos y tiendas.",
        "Negocios que reciben muchos mensajes repetidos o fuera de horario.",
        "Equipos que quieren medir cuántas conversaciones terminan en venta.",
      ],
      faqs: [
        {
          q: "¿Un agente de WhatsApp con IA puede vender por mí?",
          a: "Sí: responde dudas, cotiza, manda el enlace de pago o agenda la cita. Cuando el cliente necesita a una persona, te pasa la conversación con el resumen listo.",
        },
        {
          q: "¿Usas la API oficial de WhatsApp?",
          a: "Sí, siempre la API oficial de WhatsApp Business. Las apps no oficiales arriesgan el bloqueo del número.",
        },
        {
          q: "¿Qué pasa si el agente no sabe una respuesta?",
          a: "No inventa: le dice al cliente que una persona lo atiende y te avisa por WhatsApp con el contexto de la conversación.",
        },
        {
          q: "¿Cuánto cuesta un agente de WhatsApp con IA?",
          a: "Se cotiza después del diagnóstico gratuito según el volumen de mensajes e integraciones. El costo del modelo suele ser de centavos por conversación gracias a la caché.",
        },
        { q: "¿Funciona fuera de México?", a: remoteEs },
      ],
    },
    en: {
      slug: "ai-whatsapp-agent",
      title: "AI WhatsApp agent for business: answers and sells 24/7",
      description:
        "An AI-powered WhatsApp agent that replies, quotes, books and hands off to a person when needed. Official WhatsApp Business API. Free discovery call.",
      eyebrow: "AI on WhatsApp",
      h1: "An AI WhatsApp agent that answers, quotes and books around the clock",
      lead: "An AI WhatsApp agent replies to your customers in seconds at any hour, knows your prices, hours and policies, takes bookings or orders and hands the chat to a person when needed. I build it on the official WhatsApp Business API, with a panel so the owner controls it from their own WhatsApp.",
      includesTitle: "What's included",
      includes: [
        "WhatsApp Business number on the official API (no ban risk from unofficial apps).",
        "Agent trained on your catalog, prices, hours and FAQs.",
        "Scheduling, bookings, quotes or orders connected to your tools.",
        "Hand-off to a person with instant alerts and an owner panel on WhatsApp.",
        "Campaigns and follow-ups to your contacts with safe pacing.",
      ],
      forWhoTitle: "Ideal for",
      forWho: [
        "Restaurants, clinics, schools, real estate, professional firms and stores.",
        "Businesses getting many repeated or after-hours messages.",
        "Teams that want to measure how many chats turn into sales.",
      ],
      faqs: [
        {
          q: "Can an AI WhatsApp agent sell for me?",
          a: "Yes: it answers questions, quotes, sends the payment link or books the appointment. When the customer needs a person, it hands the chat over with a summary ready.",
        },
        { q: "Do you use the official WhatsApp API?", a: "Yes, always the official WhatsApp Business API. Unofficial apps risk getting the number banned." },
        {
          q: "What if the agent doesn't know an answer?",
          a: "It doesn't make things up: it tells the customer a person will follow up and alerts you on WhatsApp with the chat context.",
        },
        {
          q: "How much does an AI WhatsApp agent cost?",
          a: "It's quoted after the free discovery call based on message volume and integrations. Model cost is usually cents per conversation thanks to caching.",
        },
        { q: "Does it work outside Mexico?", a: remoteEn },
      ],
    },
  },
  {
    key: "automatizacion",
    service: "implementacion",
    cases: ["sop-express-despacho-contable", "oido-app-transcripcion-reuniones", "fabrica-de-shorts-con-ia", "ontologia-ia-auditable"],
    es: {
      slug: "automatizacion-de-procesos-con-ia",
      title: "Automatización de procesos con IA para empresas",
      description:
        "Automatiza procesos con inteligencia artificial: documentos, cobranza, reportes, juntas y contenido. Procedimientos escritos, agentes conectados a tus sistemas y retorno medible.",
      eyebrow: "Automatización con IA",
      h1: "Automatización de procesos con IA, sin duplicar el software que ya pagas",
      lead: "Automatizar un proceso con IA significa que un agente lee, decide y ejecuta los pasos repetitivos (revisar documentos, pedir faltantes, conciliar, reportar) siguiendo un procedimiento escrito y avisando a una persona en las excepciones. Primero configuro lo que ya tienes; solo construyo lo que falta.",
      includesTitle: "Procesos que más automatizo",
      includes: [
        "Detección de documentos faltantes y correos de solicitud en un clic.",
        "Lectura de facturas, cheques y estados de cuenta en PDF.",
        "Minutas, tareas y decisiones de cada reunión.",
        "Reportes y seguimiento de cobranza.",
        "Producción de contenido para redes con tu voz.",
      ],
      forWhoTitle: "Cómo lo hago",
      forWho: [
        "SOP Express: entrevisto a tu equipo por voz y escribo cada procedimiento.",
        "Reglas auditables: donde una regla basta, no gasto tokens.",
        "Costo por tarea medido desde el primer día.",
      ],
      faqs: [
        {
          q: "¿Qué procesos se pueden automatizar con IA?",
          a: "Los repetitivos y con reglas claras: atención a clientes, revisión de documentos, captura de datos, cobranza, reportes, minutas y contenido. Los que requieren criterio se automatizan con aprobación de una persona.",
        },
        {
          q: "¿Tengo que cambiar mis sistemas?",
          a: "No. Los agentes se conectan a lo que ya usas (correo, WhatsApp, CRM, Xero, QuickBooks, Drive). Primero configuro; solo construyo lo que falta.",
        },
        {
          q: "¿Cómo se mide el retorno de la automatización?",
          a: "Con horas ahorradas por semana, tiempo de respuesta y costo por tarea frente al costo actual. Lo medimos desde la primera semana en producción.",
        },
        {
          q: "¿Qué pasa con los errores de la IA?",
          a: "Cada agente sigue un procedimiento escrito, se prueba con casos reales y escala a una persona cuando algo no cuadra. Las decisiones críticas siempre las aprueba alguien de tu equipo.",
        },
        { q: "¿Trabajas en remoto?", a: remoteEs },
      ],
    },
    en: {
      slug: "ai-process-automation",
      title: "AI process automation for business",
      description:
        "Automate processes with artificial intelligence: documents, collections, reports, meetings and content. Written procedures, agents connected to your systems and measurable ROI.",
      eyebrow: "AI automation",
      h1: "AI process automation, without duplicating software you already pay for",
      lead: "Automating a process with AI means an agent reads, decides and executes the repetitive steps (reviewing documents, requesting missing items, reconciling, reporting) following a written procedure and alerting a person on exceptions. I configure what you already have first; I only build what's missing.",
      includesTitle: "Processes I automate most",
      includes: [
        "Detecting missing documents and sending request emails in one click.",
        "Reading invoices, checks and PDF bank statements.",
        "Minutes, tasks and decisions from every meeting.",
        "Reports and collections follow-up.",
        "Social content production in your voice.",
      ],
      forWhoTitle: "How I do it",
      forWho: [
        "SOP Express: I interview your team by voice and write each procedure.",
        "Auditable rules: where a rule is enough, I don't spend tokens.",
        "Cost per task measured from day one.",
      ],
      faqs: [
        {
          q: "Which processes can be automated with AI?",
          a: "Repetitive, rule-based ones: customer service, document review, data entry, collections, reports, minutes and content. Judgment-heavy ones are automated with human approval.",
        },
        {
          q: "Do I have to change my systems?",
          a: "No. Agents connect to what you already use (email, WhatsApp, CRM, Xero, QuickBooks, Drive). I configure first and only build what's missing.",
        },
        {
          q: "How do you measure automation ROI?",
          a: "Hours saved per week, response time and cost per task versus today's cost. We measure from the first week in production.",
        },
        {
          q: "What about AI mistakes?",
          a: "Each agent follows a written procedure, is tested on real cases and escalates to a person when something doesn't add up. Critical decisions are always approved by someone on your team.",
        },
        { q: "Do you work remotely?", a: remoteEn },
      ],
    },
  },
  {
    key: "consultor",
    service: "estrategia",
    cases: ["pemex-simop", "plataforma-operada-con-agentes", "space-gray-mx", "sop-express-despacho-contable"],
    es: {
      slug: "consultor-de-inteligencia-artificial",
      title: "Consultor de inteligencia artificial para empresas · Jeshua Salazar",
      description:
        "Consultoría en inteligencia artificial que termina en sistemas funcionando: diagnóstico, mapa de agentes, implementación y acompañamiento. Casos en PEMEX, aiLearning y Space Gray MX.",
      eyebrow: "Consultoría en IA",
      h1: "Consultor de inteligencia artificial que entrega sistemas, no presentaciones",
      lead: "Soy Jeshua Salazar, consultor de inteligencia artificial, cofundador y CTO de aiLearning y fundador de Space Gray MX. Mi consultoría termina en agentes funcionando dentro de tu empresa: me siento con la dirección, elijo el proceso de mayor valor, lo construyo y mido el retorno en semanas.",
      includesTitle: "Cómo es la consultoría",
      includes: [
        "Diagnóstico gratis de 20 minutos para encontrar qué delegar primero.",
        "Sesión estratégica 1:1 de 90 minutos ($3,900 MXN): el mapa de agentes de tu negocio.",
        "Implementación en 4–8 semanas con tu equipo capacitado.",
        "AI Partner: acompañamiento mensual, costos bajo control y mejoras continuas.",
      ],
      forWhoTitle: "Resultados previos",
      forWho: [
        "PEMEX corporativo: −66 % de carga operativa con IA generativa.",
        "aiLearning: 114 clases publicadas en 2 días con un pipeline de agentes.",
        "Space Gray MX: ventas ×30 en 3 meses.",
        "Más de 2,000 personas en conferencias sobre agentes de IA.",
      ],
      faqs: [
        {
          q: "¿Qué hace un consultor de inteligencia artificial?",
          a: "Identifica dónde la IA genera más valor en tu empresa, diseña la solución y, en mi caso, la construye y la opera hasta que da resultados medibles.",
        },
        {
          q: "¿Cuánto cuesta una consultoría en IA?",
          a: "El diagnóstico de 20 minutos es gratis. La sesión estratégica 1:1 de 90 minutos cuesta $3,900 MXN. La implementación se cotiza por etapas.",
        },
        {
          q: "¿En qué se diferencia de una agencia?",
          a: "Trabajas directo conmigo: quien diseña es quien construye. Uso modelos de frontera como Claude y reglas auditables, y no te ato a una plataforma propietaria.",
        },
        {
          q: "¿Das capacitación a mi equipo?",
          a: "Sí. Cada implementación incluye capacitación, y a través de aiLearning hay formación más amplia para equipos.",
        },
        { q: "¿Atiendes empresas de otros países?", a: remoteEs },
      ],
    },
    en: {
      slug: "ai-consultant",
      title: "AI consultant for business · Jeshua Salazar",
      description:
        "AI consulting that ends in working systems: discovery, agent map, implementation and ongoing support. Track record at PEMEX, aiLearning and Space Gray MX.",
      eyebrow: "AI consulting",
      h1: "An AI consultant who delivers systems, not slide decks",
      lead: "I'm Jeshua Salazar, an artificial intelligence consultant, co-founder and CTO of aiLearning and founder of Space Gray MX. My consulting ends with agents running inside your company: I sit with leadership, pick the highest-value process, build it and measure the return within weeks.",
      includesTitle: "How the engagement works",
      includes: [
        "Free 20-minute discovery call to find what to delegate first.",
        "90-minute 1:1 strategy session (MXN 3,900): your business's agent map.",
        "Implementation in 4–8 weeks with your team trained.",
        "AI Partner: monthly support, costs under control and continuous improvement.",
      ],
      forWhoTitle: "Track record",
      forWho: [
        "PEMEX headquarters: −66% operational workload with generative AI.",
        "aiLearning: 114 lessons shipped in 2 days with an agent pipeline.",
        "Space Gray MX: 30× sales in 3 months.",
        "2,000+ people at talks on AI agents.",
      ],
      faqs: [
        {
          q: "What does an AI consultant do?",
          a: "Identifies where AI creates the most value in your company, designs the solution and, in my case, builds and runs it until it delivers measurable results.",
        },
        {
          q: "How much does AI consulting cost?",
          a: "The 20-minute discovery call is free. The 90-minute 1:1 strategy session costs MXN 3,900. Implementation is quoted in phases.",
        },
        {
          q: "How is this different from an agency?",
          a: "You work directly with me: the person who designs is the person who builds. I use frontier models like Claude and auditable rules, and I don't lock you into a proprietary platform.",
        },
        {
          q: "Do you train my team?",
          a: "Yes. Every implementation includes training, and broader team training is available through aiLearning.",
        },
        { q: "Do you serve companies in other countries?", a: remoteEn },
      ],
    },
  },
  {
    key: "contadores",
    service: "implementacion",
    cases: ["sop-express-despacho-contable", "taller-ia-contabicon-2026", "campanas-whatsapp-crm-lumbrera", "kit-agentes-ia"],
    es: {
      slug: "ia-para-despachos-contables",
      title: "IA para despachos contables: agentes para contadores",
      description:
        "Inteligencia artificial para despachos contables y firmas de impuestos: documentos faltantes, conciliación, WhatsApp con clientes y SOPs. Xero, QuickBooks y más.",
      eyebrow: "IA para contadores",
      h1: "IA para despachos contables: menos captura, más asesoría",
      lead: "En un despacho contable la IA rinde más en lo que hoy se hace a mano: pedir documentos faltantes, leer estados de cuenta y facturas, contestar a clientes por WhatsApp y documentar cómo trabaja el equipo. Lo implemento con despachos de México y Estados Unidos, conectado a Xero, QuickBooks Online y las herramientas que ya usan.",
      includesTitle: "Qué automatizo en despachos",
      includes: [
        "Detección de faltantes por cliente y correo de solicitud en un clic.",
        "Lectura de estados de cuenta en PDF, facturas y cheques.",
        "Agente de WhatsApp que atiende clientes y agenda citas.",
        "SOP Express: procedimientos del despacho escritos por entrevista de voz.",
        "Captación: sitio con una página por servicio y campañas a tu base.",
      ],
      forWhoTitle: "Experiencia en el sector",
      forWho: [
        "AI Partner de un despacho contable en Estados Unidos.",
        "Taller «Tu oficina, con IA» en ContabiCon 2026.",
        "Masterclass «IA para contadores» con Lumbrera.",
        "Demo de 5 agentes en vivo en la AMCP.",
      ],
      faqs: [
        {
          q: "¿Cómo puede usar la IA un despacho contable?",
          a: "Para pedir y revisar documentos, leer estados de cuenta, preparar papeles de trabajo, contestar a clientes por WhatsApp y documentar procesos. La revisión y la firma siguen siendo del contador.",
        },
        {
          q: "¿Funciona con Xero y QuickBooks?",
          a: "Sí. Los agentes se conectan a Xero y QuickBooks Online (con permisos de solo lectura cuando basta) y a portales y CRMs del despacho.",
        },
        {
          q: "¿Qué pasa con la confidencialidad de los clientes?",
          a: "Firmo NDA, los datos sensibles no salen de los sistemas del despacho sin necesidad y se aplican controles alineados a las reglas de privacidad del sector, incluidas las de Estados Unidos.",
        },
        {
          q: "¿La IA va a reemplazar al contador?",
          a: "No. Quita la captura y el seguimiento repetitivo para que el contador dedique su tiempo a asesorar, que es lo que el cliente valora y paga.",
        },
        { q: "¿Trabajas con despachos fuera de México?", a: remoteEs },
      ],
    },
    en: {
      slug: "ai-for-accounting-firms",
      title: "AI for accounting firms: agents for accountants and CPAs",
      description:
        "Artificial intelligence for accounting and tax firms: missing documents, reconciliation, client WhatsApp and SOPs. Works with Xero, QuickBooks and more.",
      eyebrow: "AI for accountants",
      h1: "AI for accounting firms: less data entry, more advisory",
      lead: "In an accounting firm, AI pays off most in what's done by hand today: requesting missing documents, reading bank statements and invoices, answering clients on WhatsApp and documenting how the team works. I implement it with firms in the US and Mexico, connected to Xero, QuickBooks Online and the tools they already use.",
      includesTitle: "What I automate for firms",
      includes: [
        "Missing-document detection per client and one-click request emails.",
        "Reading PDF bank statements, invoices and checks.",
        "WhatsApp agent that serves clients and books appointments.",
        "SOP Express: the firm's procedures written from voice interviews.",
        "Lead generation: a page per service and campaigns to your list.",
      ],
      forWhoTitle: "Industry experience",
      forWho: [
        "AI Partner for a US accounting firm.",
        "“Your office, with AI” workshop at ContabiCon 2026.",
        "“AI for accountants” masterclass with Lumbrera.",
        "Live 5-agent demo at the AMCP.",
      ],
      faqs: [
        {
          q: "How can an accounting firm use AI?",
          a: "To request and review documents, read bank statements, prepare workpapers, answer clients on WhatsApp and document processes. Review and sign-off stay with the accountant.",
        },
        {
          q: "Does it work with Xero and QuickBooks?",
          a: "Yes. Agents connect to Xero and QuickBooks Online (read-only when that's enough) and to the firm's portals and CRM.",
        },
        {
          q: "What about client confidentiality?",
          a: "I sign an NDA, sensitive data stays in the firm's systems unless needed, and controls follow the industry's privacy rules, including US requirements.",
        },
        {
          q: "Will AI replace accountants?",
          a: "No. It removes data entry and repetitive follow-up so accountants spend their time advising, which is what clients value and pay for.",
        },
        { q: "Do you work with firms outside Mexico?", a: remoteEn },
      ],
    },
  },
  {
    key: "conferencias",
    service: "conferencia",
    cases: ["taller-ia-contabicon-2026", "clase-piloto-automatico", "talent-land", "sustreator-juego-en-vivo"],
    es: {
      slug: "conferencista-de-inteligencia-artificial",
      title: "Conferencista de inteligencia artificial: conferencias y talleres de IA",
      description:
        "Conferencias y talleres de IA para empresas, eventos y universidades: «Tu próximo empleado es un agente». Demos en vivo, dinámicas por equipos y kit para los asistentes.",
      eyebrow: "Conferencias y talleres",
      h1: "Conferencias y talleres de inteligencia artificial con demos en vivo",
      lead: "Doy conferencias y talleres sobre cómo dirigir agentes de IA en un negocio, con demostraciones en vivo y dinámicas donde el público construye algo que funciona. He hablado frente a más de 2,000 personas como embajador de Talent Land y en eventos como ContabiCon 2026.",
      includesTitle: "Formatos",
      includes: [
        "Conferencia magistral «Tu próximo empleado es un agente» (45–60 min).",
        "Taller práctico de 90 minutos con plataforma en vivo y juez de IA.",
        "Clase para universidades «Tu negocio en piloto automático».",
        "Dinámica de juego en vivo para eventos (Sustreator).",
      ],
      forWhoTitle: "Lo que se lleva el público",
      forWho: [
        "Ver agentes trabajando en vivo, sin trucos.",
        "Un kit de prompts y agentes personalizado.",
        "Un mapa claro de qué delegar primero en su negocio.",
      ],
      faqs: [
        {
          q: "¿Sobre qué temas das conferencias de IA?",
          a: "Agentes de IA en el negocio, cómo implementar IA paso a paso, IA para contadores y servicios profesionales, y productividad con Claude Code.",
        },
        {
          q: "¿Das conferencias en inglés?",
          a: "Sí, en español y en inglés, presenciales o en línea.",
        },
        {
          q: "¿El taller requiere conocimientos técnicos?",
          a: "No. Está diseñado para dueños y directivos; cada asistente sale con algo funcionando.",
        },
        {
          q: "¿Cómo reservo una conferencia?",
          a: "Agenda una llamada en la sección de conferencias y talleres; te confirmo disponibilidad y propuesta en menos de 24 horas hábiles.",
        },
      ],
    },
    en: {
      slug: "ai-keynote-speaker",
      title: "AI keynote speaker: artificial intelligence talks and workshops",
      description:
        "AI talks and workshops for companies, events and universities: “Your next employee is an agent”. Live demos, team challenges and a kit for attendees.",
      eyebrow: "Talks and workshops",
      h1: "Artificial intelligence talks and workshops with live demos",
      lead: "I give talks and workshops on how to lead AI agents in a business, with live demos and activities where the audience builds something that works. I've spoken to audiences of 2,000+ as a Talent Land ambassador and at events like ContabiCon 2026.",
      includesTitle: "Formats",
      includes: [
        "Keynote “Your next employee is an agent” (45–60 min).",
        "90-minute hands-on workshop with a live platform and AI judge.",
        "University class “Your business on autopilot”.",
        "Live game activity for events (Sustreator).",
      ],
      forWhoTitle: "What the audience takes home",
      forWho: [
        "Seeing agents work live, no tricks.",
        "A personalized kit of prompts and agents.",
        "A clear map of what to delegate first in their business.",
      ],
      faqs: [
        {
          q: "What AI topics do you speak about?",
          a: "AI agents in business, implementing AI step by step, AI for accountants and professional services, and productivity with Claude Code.",
        },
        { q: "Do you speak in English?", a: "Yes, in English and Spanish, in person or online." },
        { q: "Does the workshop require technical knowledge?", a: "No. It's designed for owners and leaders; every attendee leaves with something working." },
        {
          q: "How do I book a talk?",
          a: "Book a call under talks and workshops; I confirm availability and a proposal within one business day.",
        },
      ],
    },
  },
];

export function solucionPorSlug(locale: string, slug: string): Solucion | undefined {
  if (locale !== "es" && locale !== "en") return undefined;
  return soluciones.find((s) => s[locale].slug === slug);
}

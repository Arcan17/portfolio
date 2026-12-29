export type Lang = "en" | "es";

type Copy = {
  nav: { products: string; system: string; about: string; contact: string; toggle: string; toggleLabel: string };
  hero: { line: string; role: string; focus: string; sub: string; contact: string; github: string };
  products: {
    title: string; lead: string; more: string;
    recadora: { line: string; state: string; note: string; go: string };
    arcan: Card; evalgate: Card; aico: Card; iops: Card;
    others: { name: string; repo: string; line: string }[];
  };
  system: { title: string; lead: string; steps: { name: string; line: string }[]; audit: string; auditLine: string };
  ai: { title: string; p1: string; p2: string };
  skills: { title: string; items: [string, string][] };
  contact: { title: string; line: string; linkedin: string; email: string };
  footer: string;
};
type Card = { line: string; state: string; go: string; flow: string[]; alt: string };

const translations: Record<Lang, Copy> = {
  en: {
    nav: { products: "Products", system: "How I design", about: "How I work", contact: "Contact", toggle: "ES", toggleLabel: "Ver en español" },
    hero: {
      line: "Building software, automating workflows, integrating AI.",
      role: "Software Engineer",
      focus: "Applied AI & Automation",
      sub: "I take products from the first idea to a tested release: interface, API, database, integrations and deployment.",
      contact: "Contact me on LinkedIn",
      github: "See my GitHub",
    },
    products: {
      title: "Products",
      lead: "Real screens with fictional data. Each one says how far along it is.",
      more: "More projects",
      recadora: {
        line: "Customers ask, choose and order by chat. The owner sees what needs a decision.",
        state: "Release candidate",
        note: "No customers yet. WhatsApp, Instagram and Shopify are simulated, and the final AI evaluation is pending. Private code.",
        go: "See how Recadora works",
      },
      arcan: { line: "One job tracker shared by me and several AI agents, each with its own permissions.", state: "In private use", go: "See how ARCAN Hub works", flow: ["agent", "scope", "version", "write", "audit"], alt: "ARCAN Hub: application pipeline and the week ahead, with synthetic data" },
      evalgate: { line: "Fails your build when an AI agent gets worse, and shows you what changed.", state: "Open source, MIT", go: "Open EvalGate on GitHub", flow: ["cases", "run", "baseline", "gate", "CI"], alt: "EvalGate output of a failed gate" },
      aico: { line: "A team of agents that asks the owner before anything happens.", state: "Local prototype", go: "Open AI Company OS on GitHub", flow: ["request", "plan", "approve", "work", "proof"], alt: "AI Company OS: a quote waiting for the owner to approve or reject it, with a fictional company" },
      iops: { line: "Messy spreadsheets in, validated data and signed webhooks out.", state: "Open source, MIT", go: "Open IntegrationOps on GitHub", flow: ["file", "validate", "queue", "webhook"], alt: "IntegrationOps: one job that succeeded and one that failed after its retries" },
      others: [
        { name: "AgentForge", repo: "agentforge", line: "Research pipeline with five AI agents that pauses for human review." },
        { name: "AgentDesk AI", repo: "agentdesk-ai", line: "Support desk where AI drafts replies and a person approves them." },
        { name: "JobOps AI", repo: "jobops-ai", line: "Job search CRM with fit scores you can trace." },
        { name: "Real Estate ETL", repo: "real-estate-etl", line: "Property listings collected, cleaned, analysed and exported to Excel." },
      ],
    },
    system: {
      title: "How I design systems you can rely on",
      lead: "A model can suggest anything. Nothing happens until code has checked it and, when it matters, a person has said yes.",
      steps: [
        { name: "Integrate", line: "Chat, APIs, files and agents over MCP." },
        { name: "Process", line: "Workers run it; a model can propose." },
        { name: "Validate", line: "Rules and live data, never a guess." },
        { name: "Authorize", line: "Each user and agent has its own scope." },
        { name: "Approve", line: "A person decides. Low-risk work skips this." },
        { name: "Run", line: "Once, even if the message is repeated." },
      ],
      audit: "Audit",
      auditLine: "who did what, when, and with which permission.",
    },
    ai: {
      title: "How I work with AI",
      p1: "I build with coding agents, mainly Claude Code. They write most of the code. I am responsible for what gets built and whether it is good enough: I decide the problem, the requirements, the design, the limits and the permissions, and I direct the work stage by stage.",
      p2: "I accept or reject each stage with tests, real runs and, on larger projects, a second agent as reviewer. Most commits in EvalGate, AI Company OS, AgentForge and AgentDesk AI name the assistant as co-author.",
    },
    skills: {
      title: "What I work with",
      items: [
        ["Products and APIs", "Python, FastAPI, TypeScript, Next.js, React, PostgreSQL, SQLAlchemy"],
        ["Agents and LLMs", "MCP, LangGraph, RAG, tool calling, human approval, evaluation"],
        ["Automation", "Celery, Redis, signed webhooks, data pipelines, Telegram"],
        ["Quality and operations", "pytest, Playwright, GitHub Actions, Docker, Linux, access control"],
      ],
    },
    contact: { title: "Work with me", line: "I am looking for remote roles in applied AI, automation or integrations, and I take on freelance projects. Based in Viña del Mar, Chile.", linkedin: "Write to me on LinkedIn", email: "Send an email" },
    footer: "Every person, shop and order shown here is fictional.",
  },
  es: {
    nav: { products: "Productos", system: "Cómo diseño", about: "Cómo trabajo", contact: "Contacto", toggle: "EN", toggleLabel: "View in English" },
    hero: {
      line: "Construyo software, automatizo procesos e integro IA.",
      role: "Software Engineer",
      focus: "IA aplicada y automatización",
      sub: "Llevo productos desde la primera idea hasta una versión probada: interfaz, API, base de datos, integraciones y despliegue.",
      contact: "Escríbeme por LinkedIn",
      github: "Ver mi GitHub",
    },
    products: {
      title: "Productos",
      lead: "Pantallas reales con datos ficticios. Cada uno indica en qué estado está.",
      more: "Más proyectos",
      recadora: {
        line: "Los clientes preguntan, eligen y piden por chat. El dueño ve lo que necesita una decisión.",
        state: "Candidata de lanzamiento",
        note: "Todavía sin clientes. WhatsApp, Instagram y Shopify son simulados, y falta la evaluación final de la IA. Código privado.",
        go: "Ver cómo funciona Recadora",
      },
      arcan: { line: "Un registro de postulaciones que comparto con varios agentes de IA, cada uno con sus permisos.", state: "En uso privado", go: "Ver cómo funciona ARCAN Hub", flow: ["agente", "permiso", "versión", "cambio", "registro"], alt: "ARCAN Hub: postulaciones y próxima semana, con datos sintéticos" },
      evalgate: { line: "Detiene tu entrega cuando un agente de IA empeora y te muestra qué cambió.", state: "Código abierto, MIT", go: "Abrir EvalGate en GitHub", flow: ["casos", "prueba", "referencia", "control", "CI"], alt: "Salida de EvalGate con un control fallido" },
      aico: { line: "Un equipo de agentes que le pregunta al dueño antes de actuar.", state: "Prototipo local", go: "Abrir AI Company OS en GitHub", flow: ["pedido", "plan", "aprobación", "trabajo", "evidencia"], alt: "AI Company OS: un presupuesto espera la decisión del dueño, con una empresa ficticia" },
      iops: { line: "Entran planillas desordenadas y salen datos validados y webhooks firmados.", state: "Código abierto, MIT", go: "Abrir IntegrationOps en GitHub", flow: ["archivo", "validación", "cola", "webhook"], alt: "IntegrationOps: un trabajo terminado y otro que falló tras sus reintentos" },
      others: [
        { name: "AgentForge", repo: "agentforge", line: "Investigación con cinco agentes de IA que se detiene para revisión humana." },
        { name: "AgentDesk AI", repo: "agentdesk-ai", line: "Mesa de soporte donde la IA redacta y una persona aprueba." },
        { name: "JobOps AI", repo: "jobops-ai", line: "CRM de búsqueda de empleo con puntajes que se pueden explicar." },
        { name: "Real Estate ETL", repo: "real-estate-etl", line: "Avisos de propiedades recopilados, limpios, analizados y exportados a Excel." },
      ],
    },
    system: {
      title: "Cómo diseño sistemas confiables",
      lead: "Un modelo puede sugerir cualquier cosa. Nada ocurre hasta que el código lo comprueba y, cuando importa, una persona dice que sí.",
      steps: [
        { name: "Integrar", line: "Chat, APIs, archivos y agentes por MCP." },
        { name: "Procesar", line: "Lo ejecutan procesos; un modelo puede proponer." },
        { name: "Validar", line: "Reglas y datos reales, nunca una suposición." },
        { name: "Autorizar", line: "Cada persona y agente tiene su permiso." },
        { name: "Aprobar", line: "Decide una persona. Lo de bajo riesgo no pasa por aquí." },
        { name: "Ejecutar", line: "Una vez, aunque el mensaje se repita." },
      ],
      audit: "Auditoría",
      auditLine: "quién hizo qué, cuándo y con qué permiso.",
    },
    ai: {
      title: "Cómo trabajo con IA",
      p1: "Construyo con agentes de programación, sobre todo Claude Code. Ellos escriben la mayor parte del código. Yo respondo por lo que se construye y por su calidad: decido el problema, los requisitos, el diseño, los límites y los permisos, y dirijo el trabajo etapa por etapa.",
      p2: "Acepto o rechazo cada etapa con pruebas, ejecuciones reales y, en los proyectos más grandes, un segundo agente que revisa. La mayoría de los commits de EvalGate, AI Company OS, AgentForge y AgentDesk AI nombran al asistente como coautor.",
    },
    skills: {
      title: "Con qué trabajo",
      items: [
        ["Productos y APIs", "Python, FastAPI, TypeScript, Next.js, React, PostgreSQL, SQLAlchemy"],
        ["Agentes y LLM", "MCP, LangGraph, RAG, uso de herramientas, aprobación humana, evaluación"],
        ["Automatización", "Celery, Redis, webhooks firmados, procesos de datos, Telegram"],
        ["Calidad y operación", "pytest, Playwright, GitHub Actions, Docker, Linux, control de acceso"],
      ],
    },
    contact: { title: "Trabajemos juntos", line: "Busco trabajo remoto en IA aplicada, automatización o integraciones, y tomo proyectos freelance. Vivo en Viña del Mar, Chile.", linkedin: "Escríbeme por LinkedIn", email: "Enviar un correo" },
    footer: "Todas las personas, tiendas y pedidos que aparecen aquí son ficticios.",
  },
};

export default translations;

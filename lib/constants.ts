export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
  { label: "Lab", href: "#ai-section" },
]

export const CAPABILITIES = [
  {
    index: "01",
    title: "Web Experiences",
    description:
      "Interfaces rapidas, accesibles y con motion system propio. Next.js, React, GSAP.",
  },
  {
    index: "02",
    title: "Systems & Backend",
    description:
      "APIs REST, bases de datos, arquitectura limpia. Node.js, PostgreSQL, Prisma.",
  },
  {
    index: "03",
    title: "Automation",
    description:
      "Workflows con n8n, Make, y scripts custom que eliminen el trabajo repetitivo real.",
  },
  {
    index: "04",
    title: "AI Integration",
    description:
      "LLM integrations utiles: no decoracion. Producto con inteligencia real dentro.",
  },
]

export const PROJECTS = [
  {
    number: "001",
    name: "Freelance Portfolio Platform",
    tags: ["Next.js", "GSAP", "Prisma", "Frontend"],
    problem: "Problema: identidad digital difusa",
    description:
      "Diseno e implementacion de un sistema visual completo para freelancers creativos. Foco en performance, jerarquia editorial y motion que refuerza narrativa de marca.",
    resultNumber: "3x",
    resultLabel: "mas conversion vs landing anterior",
    href: "#",
  },
  {
    number: "002",
    name: "Automation Hub",
    tags: ["n8n", "Node.js", "Webhooks", "AI"],
    problem: "Problema: procesos manuales que escalan mal",
    description:
      "Sistema de automatizacion end-to-end para agencia de contenido. Integracion de IA para clasificacion, routing inteligente y reporting automatico.",
    resultNumber: "18h",
    resultLabel: "semanales recuperadas por el equipo",
    href: "#",
  },
  {
    number: "003",
    name: "AI-Powered CMS",
    tags: ["LLM", "React", "PostgreSQL", "API"],
    problem: "Problema: creacion de contenido sin escalar",
    description:
      "CMS interno con IA embebida para equipo editorial. Generacion asistida, categorizacion automatica y dashboard de metricas en tiempo real.",
    resultNumber: "60%",
    resultLabel: "menos tiempo de produccion",
    href: "#",
  },
]

export const WRITING_POSTS = [
  {
    date: "Mar 2026",
    topic: "AI + Dev",
    title:
      "Por que los LLMs van a redefinir el testing, no reemplazar al developer",
    excerpt:
      "Una mirada tecnica sobre el rol real de la IA en equipos de desarrollo serios. Sin hype.",
    href: "#",
  },
  {
    date: "Feb 2026",
    topic: "Design Systems",
    title:
      "Componentes que se entienden en 6 meses: lo que ningun tutorial ensena",
    excerpt:
      "Naming, abstraccion y estructura cuando el proyecto crece y el equipo cambia.",
    href: "#",
  },
  {
    date: "Ene 2026",
    topic: "Process",
    title:
      "Automatizar sin perder criterio: el error que cometen todos al principio",
    excerpt:
      "Cuando automatizar y cuando no. Un framework mental para decidir bien.",
    href: "#",
  },
]

export const PALETTE_ITEMS = [
  { label: "About", description: "Quien soy", href: "#about", icon: "circle" },
  {
    label: "Projects",
    description: "Casos destacados",
    href: "#projects",
    icon: "circle",
  },
  {
    label: "Writing",
    description: "Notas y ensayos",
    href: "#writing",
    icon: "circle",
  },
  {
    label: "Lab / AI Copilot",
    description: "",
    href: "#ai-section",
    icon: "circle",
  },
  { label: "Contact", description: "Hablemos", href: "#contact", icon: "circle" },
  { label: "Enviar email", action: "email", icon: "mail" },
  { label: "GitHub", action: "github", icon: "code" },
  {
    label: "Acceder al modo depth...",
    action: "unlock",
    icon: "diamond",
    accent: true,
  },
]

export const CONTACT_LINKS = [
  { name: "GitHub", href: "https://github.com/", external: true },
  { name: "LinkedIn", href: "https://linkedin.com/", external: true },
  { name: "Twitter / X", href: "https://twitter.com/", external: true },
  { name: "Descargar CV", href: "#", external: false },
]

export const MARQUEE_ITEMS = [
  "Web Experiences",
  "AI Integration",
  "Systems Thinking",
  "Automation",
  "Frontend Engineering",
  "juampi.dev",
]

export const PRINCIPLES = [
  "Performance primero, decoracion despues",
  "Codigo que se entiende en 6 meses",
  "Diseno y desarrollo como una sola decision",
  "Automatizar lo que escala, humanizar lo que importa",
]

export const AI_PROMPTS = [
  { text: "Con que tecnologias trabajas?", isSecret: false },
  { text: "Estas disponible para proyectos?", isSecret: false },
  { text: "Que tipo de clientes son ideales?", isSecret: false },
  { text: "Hay algo mas en este sitio?", isSecret: true },
]

export const AI_RESPONSES: Record<string, string> = {
  "Con que tecnologias trabajas?":
    'Principalmente <strong>Next.js, React, Node.js, PostgreSQL y GSAP</strong> para frontend. Para automatizacion, <strong>n8n, Make y scripts custom</strong>. AI integrations con la <strong>Anthropic API</strong> y OpenAI.',
  "Estas disponible para proyectos?":
    '<strong>Disponible para proyectos freelance</strong> y posiciones full-time/part-time remotas. Escribime a hola@juampi.dev.',
  "Que tipo de clientes son ideales?":
    'Equipos que valoran <strong>autonomia y criterio</strong>. Startups con producto real, agencias serias, empresas con desafios tecnicos complejos. No hago trabajo por horas sin contexto.',
  "Hay algo mas en este sitio?":
    '... <strong>hay una segunda capa</strong>. Pero no es para todo el mundo. Buscala.',
}

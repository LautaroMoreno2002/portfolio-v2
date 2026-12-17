export type TimelineKind = "trabajo" | "educacion" | "logro" | "certificacion";

export interface TimelineItem {
  kind: TimelineKind;
  title: string;
  place: string;
  date: string;
  description: string;
  tags?: string[];
  current?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    kind: "trabajo",
    title: "Analista Funcional & Soporte Help Desk",
    place: "Grúas San Blas S.A.",
    date: "May 2025 — Actualidad",
    current: true,
    description:
      "Soy el nexo entre las áreas de la empresa y el equipo de desarrollo de un sistema de gestión propio: relevo requerimientos, valido funcionalidades con pruebas de caja negra y gris, gestiono tickets de soporte, documento y capacito a usuarios.",
    tags: ["Scrum", "Kanban", "GitLab", "Odoo", "CUBA Platform", "Testing funcional"],
  },
  {
    kind: "trabajo",
    title: "Desarrollador Fullstack Freelance",
    place: "GOMAHOGAR",
    date: "2026",
    current: true,
    description:
      "Relevamiento, diseño, desarrollo y despliegue de un catálogo web con panel de administración para un proveedor de sanitarios, con importación de precios desde PDF.",
    tags: ["React", "TypeScript", "Node.js", "MySQL"],
  },
  {
    kind: "certificacion",
    title: "Testing QA",
    place: "Talento Tech",
    date: "Dic 2026",
    description: "Curso de testing de software finalizado y certificado.",
    tags: ["QA", "Testing manual"],
  },
  {
    kind: "educacion",
    title: "Licenciatura en Sistemas",
    place: "Universidad Nacional de General Sarmiento",
    date: "2020 — Actualidad",
    current: true,
    description: "Cursando el tramo final de la carrera.",
  },
  {
    kind: "educacion",
    title: "Técnico Universitario en Informática",
    place: "Universidad Nacional de General Sarmiento",
    date: "2020 — 2025",
    description: "Título obtenido. Base sólida en programación, bases de datos, algoritmos e ingeniería de software.",
  },
  {
    kind: "trabajo",
    title: "Desarrollo de galería interactiva",
    place: "Sidco — Obras de construcción",
    date: "2025",
    description: "Componente interactivo para visualizar las zonas de una obra mediante botones dinámicos.",
    tags: ["Angular", "WordPress"],
  },
  // {
  //   kind: "logro",
  //   title: "2° puesto — Torneo de Programación Argentino",
  //   place: "Universidad Nacional de La Matanza",
  //   date: "Ago 2024",
  //   description:
  //     "Representando a la UNGS, en equipo resolvimos ejercicios en Java durante 5 horas y quedamos 2° entre los equipos de la universidad.",
  //   tags: ["Java", "Algoritmos", "Trabajo en equipo"],
  // },
  {
    kind: "certificacion",
    title: "Java Fullstack",
    place: "Codo a Codo",
    date: "2024",
    description: "Formación en desarrollo web fullstack con Java.",
  },
  {
    kind: "certificacion",
    title: "Introducción a QA — Testing Manual",
    place: "Escuela Egg — Argentina Programa",
    date: "",
    description: "Fundamentos de calidad de software y testing manual.",
  },
];

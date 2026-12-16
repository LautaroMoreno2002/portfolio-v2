/**
 * Datos personales y de navegación en un solo lugar, para no tener textos
 * repetidos en varios componentes.
 */

export const SITE = {
  name: "Lautaro Emmanuel Moreno",
  shortName: "Lautaro Moreno",
  email: "lemoreno2002@gmail.com",
  github: "https://github.com/LautaroMoreno2002",
  linkedin: "https://www.linkedin.com/in/lautaro-moreno/",
  location: "Buenos Aires, Argentina",
  /** Roles que rota el efecto de tipeo del hero */
  roles: ["Analista Funcional", "Desarrollador Fullstack", "QA Tester", "Estudiante de Sistemas"],
  /** Mostrar el badge de "Disponible" en el hero */
  available: true,
  availableText: "Abierto a proyectos freelance",
  contactEndpoint: "https://backend-portfolio-sand-theta.vercel.app/envio",
};

export interface NavItem {
  id: string;
  label: string;
  /** Rutas de la v2, para que los links viejos sigan funcionando */
  legacyPath?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "inicio", label: "Inicio", legacyPath: "/" },
  { id: "sobre-mi", label: "Sobre mí", legacyPath: "/sobre-mi" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos", legacyPath: "/proyectos" },
  { id: "skills", label: "Skills", legacyPath: "/conocimientos" },
  { id: "contacto", label: "Contacto", legacyPath: "/contacto" },
];

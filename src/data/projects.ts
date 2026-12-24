export type ProjectCategory = "Fullstack" | "Frontend" | "Backend" | "Desktop";

export interface Project {
  id: string;
  title: string;
  /** Una línea para la tarjeta */
  summary: string;
  /** Texto completo para el modal */
  description: string;
  highlights?: string[];
  imageUrls: string[];
  tags: string[];
  category: ProjectCategory;
  /** Contexto: freelance, facultad, curso… */
  context: string;
  year?: string;
  liveUrl?: string;
  liveLabel?: string;
  codeUrl?: string;
  /** Proyecto destacado: se muestra grande arriba de la grilla */
  featured?: boolean;
  status?: string;
}

export const projects: Project[] = [
  {
    id: "gomahogar",
    title: "GOMAHOGAR — Catálogo web",
    summary:
      "Catálogo online y panel de administración para un proveedor de sanitarios y repuestos, con más de 3.300 artículos.",
    description:
      "Proyecto freelance de punta a punta para GOMAHOGAR, un proveedor de artículos de zinguería y sanitarios que hasta ahora mandaba su lista de precios en PDF. Hice el relevamiento con el cliente, el diseño, el desarrollo y el despliegue. El sitio público permite buscar por código o descripción, filtrar por rubro y subrubro y armar una lista de consulta para mandar por WhatsApp. El panel privado permite cargar y editar artículos, precios e imágenes.",
    highlights: [
      "Importación de la lista de precios desde el PDF que exporta el sistema del cliente: da de alta y actualiza artículos en un paso.",
      "Búsqueda, filtros por rubro/subrubro, paginación y vista catálogo o lista sobre +3.300 artículos.",
      "Backoffice para gestionar artículos, rubros, marcas, monedas e imágenes, con carga masiva de fotos y papelera.",
      "Gestión de usuarios con roles y permisos granulares: cada rol define qué pestañas ve y qué puede hacer.",
      "Flujo de ramas con entorno de pruebas (dev) separado de producción (main).",
    ],
    imageUrls: [
      "/projects/gomahogar-home.webp",
      "/projects/gomahogar-detalle.webp",
      "/projects/gomahogar-articulos.webp",
      "/projects/gomahogar-articulo-edicion.webp",
      "/projects/gomahogar-imagenes-masivas.webp",
      "/projects/gomahogar-usuarios.webp",
      "/projects/gomahogar-roles.webp",
      "/projects/gomahogar-permisos.webp",
      "/projects/gomahogar-usuario-nuevo.webp",
      "/projects/gomahogar-negocio.webp",
      "/projects/gomahogar-login.webp",
      "/projects/gomahogar-catalogo.webp",
    ],
    tags: ["React", "TypeScript", "Node.js", "Express", "MySQL", "Docker"],
    category: "Fullstack",
    context: "Freelance",
    year: "2026",
    liveUrl: "https://gomahogar.duckdns.org/",
    liveLabel: "Ver demo (entorno de pruebas)",
    featured: true,
    status: "En desarrollo",
  },
  {
    id: "rutas-cursada",
    title: "Rutas de Cursada — UNGS",
    summary:
      "Planificador de carrera para estudiantes de la UNGS: marcás lo que cursaste y arma caminos por semestre hasta el título.",
    description:
      "Aplicación web para planificar la cursada en la Universidad Nacional de General Sarmiento. Cada estudiante crea su cuenta, marca las materias que ya regularizó o aprobó e indica en qué horarios puede cursar. Con el plan de estudios, las correlativas y la oferta de comisiones, la app propone distintos caminos hasta el título, semestre por semestre y sin superposiciones. Los datos de las 31 carreras y de la oferta se obtienen con scraping del sitio y del PDF que publica la universidad. Es un proyecto académico, no oficial de la UNGS.",
    highlights: [
      "Planificador que combina correlativas, horarios, turnos y carga por semestre, y compara varios caminos posibles.",
      "Árbol de correlativas interactivo, con % de avance y las materias que ya se pueden cursar.",
      "Rutas propias editables, con grilla semanal y descarga en Excel.",
      "Registro de notas con promedio y finales pendientes.",
      "Oferta del semestre filtrable por materia, día y turno.",
      "API REST con FastAPI, cuentas de usuario y tests automatizados.",
    ],
    imageUrls: [
      "/projects/rutas-planificar.webp",
      "/projects/rutas-avance.webp",
      "/projects/rutas-mis-rutas.webp",
      "/projects/rutas-notas.webp",
      "/projects/rutas-oferta.webp",
      "/projects/rutas-inicio.webp",
      "/projects/rutas-login.webp",
    ],
    tags: ["Python", "FastAPI", "MySQL", "JavaScript", "SQLAlchemy", "BeautifulSoup", "HTML5", "CSS3"],
    category: "Fullstack",
    context: "Proyecto personal",
    year: "2026",
    liveUrl: "https://rutas-cursada.lautaro-moreno.com.ar/",
    codeUrl: "https://github.com/LautaroMoreno2002/rutas-cursada",
  },
  {
    id: "shain-flow",
    title: "Shain Flow — Mirai HR Solutions",
    summary:
      "Plataforma de RR.HH. con registro de empleados, asistencia por reconocimiento facial y nómina automatizada.",
    description:
      "Mirai Solutions es una plataforma integral para la gestión del talento humano. Permite registrar empleados, controlar asistencias mediante reconocimiento facial y gestionar la nómina de forma automatizada y segura. Con una interfaz intuitiva y módulos independientes, facilita la toma de decisiones en Recursos Humanos.",
    imageUrls: [
      "https://i.ibb.co/HfRQVGdn/shainflow-login.png",
      "https://i.ibb.co/kjp9xqK/shainflow-register.png",
      "https://i.ibb.co/k2G2w6wh/datos-laborales.png",
      "https://i.ibb.co/4Rx2t6gM/datos-laborales2.png",
      "https://i.ibb.co/8DJ3TZ5r/shainflow-admin-asistencia.png",
      "https://i.ibb.co/Q3nWRKNR/shainflow-admin-empleados.png",
      "https://i.ibb.co/7J4mVjJP/shainflow-reco.png",
    ],
    tags: ["React", "TypeScript", "Python", "FastAPI", "WebSocket", "AWS"],
    category: "Fullstack",
    context: "Proyecto universitario",
    liveUrl: "https://shain-flow.vercel.app/",
    codeUrl: "https://github.com/LautaroMoreno2002/shain-flow",
  },
  {
    id: "sidco",
    title: "Galería interactiva SIDCO",
    summary: "Componente interactivo para visualizar las zonas de una obra de la constructora Sidco.",
    description:
      "Componente interactivo para una obra de construcción de la empresa Sidco, que permite recorrer las zonas de la obra mediante botones dinámicos. Fue integrado en el sitio WordPress de la empresa.",
    imageUrls: [
      "https://i.ibb.co/tcQwTJ2/componente-interactivo.png",
      "https://i.ibb.co/pj0DRB4g/Captura-de-pantalla-2025-07-10-183242.png",
      "https://i.ibb.co/LzLyzGWp/Captura-de-pantalla-2025-07-10-183317.png",
      "https://i.ibb.co/hJswwYgB/Captura-de-pantalla-2025-07-10-183334.png",
    ],
    tags: ["JavaScript", "HTML5", "CSS3", "WordPress"],
    category: "Frontend",
    context: "Trabajo para cliente",
    year: "2025",
    liveUrl: "https://www.constructorasidco.com/portfolio/plaza-guiraldes/",
  },
  {
    id: "tpi-pp1",
    title: "Predicción de preferencias con ML",
    summary: "Sistema que predice preferencias de empleados con Machine Learning y notifica por correo, push y Slack.",
    description:
      "Proyecto inicial de la materia Proyecto Profesional I. Sistema de predicción de preferencias para empleados con Machine Learning, con carga de datos de entrenamiento, predicción individual y múltiple, y notificaciones por correo, push y Slack.",
    imageUrls: [
      "https://i.ibb.co/gbKBXww5/Captura-de-pantalla-2025-04-24-205828.png",
      "https://i.ibb.co/cPG4brx/prediccion-correo.png",
      "https://i.ibb.co/tTnVpFSw/prediccion-datos-entrenamiento.png",
      "https://i.ibb.co/B26B4YS1/prediccion-home.png",
      "https://i.ibb.co/ZzkBBZ8v/prediccion-multiple.png",
      "https://i.ibb.co/cKwvmhFK/prediccion-prediccion.png",
      "https://i.ibb.co/bj9LL6xZ/prediccion-push.png",
      "https://i.ibb.co/x8K952Yq/prediccion-slack.png",
    ],
    tags: ["Python", "Django", "Machine Learning", "JavaScript"],
    category: "Fullstack",
    context: "Proyecto Profesional I",
    year: "2025",
    codeUrl: "https://github.com/LautaroMoreno2002/TPI-G6-LCS",
  },
  {
    id: "lights-out",
    title: "Lights Out Web",
    summary: "El clásico Lights Out renovado: tableros de 3×3 a 7×7, modo clásico y variante, pistas y desafío diario.",
    description:
      "Nueva versión del juego Lights Out hecha con Angular. El objetivo es apagar todas las luces con la menor cantidad de clics: cada tablero tiene solución y muestra el mínimo de movimientos como objetivo. Tiene tableros de 3×3 a 7×7, un modo clásico (cruz) y un modo variante (fila + columna), y guarda los récords de cada jugador.",
    highlights: [
      "Cinco tamaños de tablero, de 3×3 (Easy) a 7×7 (Insane), en modo clásico o variante.",
      "Objetivo de movimientos mínimos, sistema de estrellas y pistas que marcan la próxima celda.",
      "Deshacer, reiniciar y control completo por teclado (flechas, Enter/Espacio y Ctrl+Z).",
      "Desafío diario con el mismo tablero de 5×5 para todos, y récords y partidas recientes por jugador.",
    ],
    imageUrls: [
      "/projects/lightsout-inicio.webp",
      "/projects/lightsout-partida.webp",
      "/projects/lightsout-victoria.webp",
      "/projects/lightsout-variante.webp",
      "/projects/lightsout-como-jugar.webp",
    ],
    tags: ["Angular", "TypeScript", "HTML5", "CSS3"],
    category: "Frontend",
    context: "Proyecto personal",
    year: "2026",
    liveUrl: "https://lights-out-web-one.vercel.app/",
    codeUrl: "https://github.com/LautaroMoreno2002/lightsOut-web",
  },
  {
    id: "codo-a-codo",
    title: "Farmacia — Codo a Codo 2024",
    summary: "Sitio de una farmacia con catálogo de productos que consume una API hecha en Java.",
    description:
      "Proyecto final del curso Codo a Codo 2024. Emula la página de una farmacia con productos, login y contacto, y accede a una API hecha en Java.",
    imageUrls: [
      "https://i.ibb.co/vjvX5bs/farmacia-cac-2024.png",
      "https://i.ibb.co/hvWmqRh/farmacia-CAC-contactenos.png",
      "https://i.ibb.co/zVz86vSR/farmacia-CAC-footer.png",
      "https://i.ibb.co/KxrZ4Ds5/farmacia-CAC-login.png",
    ],
    tags: ["Java", "JavaScript", "HTML5", "CSS3"],
    category: "Fullstack",
    context: "Curso Codo a Codo",
    year: "2024",
    liveUrl: "https://eugesp2.github.io/tpfarmacia/index.html",
    codeUrl: "https://github.com/EUGESP2/tpfarmacia",
  },
  {
    id: "bd-guarani",
    title: "Simulador SIU Guaraní",
    summary: "App de terminal que simula el SIU Guaraní: inscripciones, cierre de semestres, SPs y triggers.",
    description:
      'Trabajo final de la materia "Bases de Datos". Se ejecuta por la terminal y simula la funcionalidad del SIU Guaraní: carga alumnos y materias, inscribe a los alumnos, cierra semestres y ejecuta stored procedures y triggers.',
    imageUrls: ["https://i.ibb.co/JyGL0p5/TP-Base-de-Datos.jpg"],
    tags: ["Go", "PostgreSQL", "PL/pgSQL"],
    category: "Backend",
    context: "Bases de Datos — UNGS",
    codeUrl: "https://gitlab.com/lautymoreno80/lozano-moreno-schaab-vallejos-db1",
  },
  {
    id: "clustering",
    title: "Clustering Humano",
    summary: "Agrupa personas según la similitud de sus gustos y las muestra sobre un mapa.",
    description:
      "Aplicación de escritorio en Java, con WindowBuilder, que separa un grupo de personas según las similitudes en sus gustos. Los grupos se visualizan en un mapa con la librería JMapViewer.",
    imageUrls: [
      "https://i.ibb.co/2jrQNdD/clustering-Humano.png",
      "https://i.ibb.co/xSSs7t20/clustering-p2.png",
      "https://i.ibb.co/RTTHnyHc/clustering-p3.png",
      "https://i.ibb.co/RkngRkdN/clustering-agrupamiento.png",
      "https://i.ibb.co/20ST49qz/clustering-p1.png",
    ],
    tags: ["Java", "WindowBuilder", "JMapViewer"],
    category: "Desktop",
    context: "Programación III — UNGS",
    codeUrl: "https://github.com/LautaroMoreno2002/Trabajo-Practico2-Programacion3",
  },
  {
    id: "barbarianna",
    title: "Castlevania: Barbarianna Viking Edition",
    summary: "Juego de plataformas en Java: escalá el castillo esquivando velociraptors con el martillo Mjolnir.",
    description:
      "Juego hecho en Java con un entorno visual para la interfaz gráfica. El jugador es Barbarianna, que debe llegar a la Commodore 128 para viajar en el tiempo, escalando los pisos del castillo mientras enfrenta a velociraptors que lanzan rayos, usando su martillo Mjolnir.",
    imageUrls: ["https://i.ibb.co/Svj9mqV/Barbariana.png"],
    tags: ["Java"],
    category: "Desktop",
    context: "Programación I — UNGS",
    codeUrl: "https://github.com/LautaroMoreno2002/trabajo-practico-programacion1",
  },
];

export const PROJECT_FILTERS: ("Todos" | ProjectCategory)[] = [
  "Todos",
  "Fullstack",
  "Frontend",
  "Backend",
  "Desktop",
];

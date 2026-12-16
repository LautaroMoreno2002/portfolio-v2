# Portfolio — Lautaro E. Moreno (v3)

Portfolio personal: una single page con secciones de inicio, sobre mí, experiencia, proyectos, skills y contacto.

**Stack:** React 19 · TypeScript · Vite · Framer Motion · react-icons / lucide-react · Vercel

## Scripts

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción (tsc + vite)
npm run preview  # sirve el build
npm run lint
```

## Estructura

```
src/
├── data/              # Todo el contenido editable
│   ├── site.ts        # Datos personales, links, roles del hero, navegación
│   ├── projects.ts    # Proyectos (el que tiene featured: true va destacado)
│   ├── experience.ts  # Línea de tiempo de experiencia y formación
│   └── skills.ts      # Tecnologías por categoría
├── sections/          # Una sección de la página por archivo (Hero, About, …)
├── components/        # Header, Footer, ProjectCard, ProjectModal, Reveal…
├── hooks/             # Scroll spy, efecto de tipeo, spotlight, etc.
├── theme/             # Contexto de temas (Oscuro, Pizarra, Arena, Neón)
└── index.css          # Design tokens, temas y estilos globales
```

### Agregar un proyecto

Sumá un objeto a `src/data/projects.ts`. Las capturas pueden ser URLs externas o archivos en `public/projects/`.
La categoría (`Fullstack`, `Frontend`, `Backend`, `Desktop`) define en qué filtro aparece.

### Temas

Los colores de cada tema están en `src/index.css` bajo `[data-theme="..."]`. El tema elegido se guarda en
`localStorage` y, si no hay ninguno guardado, se respeta la preferencia clara/oscura del sistema.

## Novedades de la v3

- Single page con navegación por anclas, scroll spy y barra de progreso. Las rutas de la v2
  (`/proyectos`, `/conocimientos`, `/contacto`) redirigen a su sección.
- Hero con efecto de tipeo, aurora animada y parallax con el mouse.
- Secciones nuevas: Sobre mí con contadores animados y línea de tiempo de experiencia y formación.
- Proyecto destacado (GOMAHOGAR), filtros por categoría y tarjetas con inclinación 3D.
- Modal de proyecto con navegación por teclado (← → Esc), swipe en mobile, miniaturas y pantalla completa.
- Skills con cinta infinita y filtros; los colores se adaptan a cada tema.
- Formulario de contacto con validación en vivo, antispam (honeypot) y botón para copiar el email.
- Temas persistentes y sin parpadeo al cargar; `prefers-reduced-motion` respetado.
- SEO: Open Graph con imagen, Twitter card y datos estructurados (JSON-LD).
- Se quitaron `axios`, `notiflix` y `react-router-dom`.

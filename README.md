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
├── theme/             # Temas y preferencias (tema, tamaño de texto, animaciones)
└── index.css          # Design tokens, temas y estilos globales
```

### Agregar un proyecto

Sumá un objeto a `src/data/projects.ts`. Las capturas pueden ser URLs externas o archivos en `public/projects/`.
La categoría (`Fullstack`, `Frontend`, `Backend`, `Desktop`) define en qué filtro aparece.

### Temas

Hay 7 temas (5 oscuros y 2 claros) más dos ajustes: tamaño de texto (normal/grande) y reducir animaciones.
Se eligen desde el panel "Apariencia" del header (o del menú en mobile), se guardan en `localStorage` y se
aplican como `data-theme`, `data-text` y `data-motion` en `<html>`. Los colores de cada tema están en
`src/index.css`; para sumar uno, agregalo ahí y en `src/theme/themes.ts`.

## Novedades de la v3

- Single page con navegación por anclas, scroll spy y barra de progreso. Las rutas de la v2
  (`/proyectos`, `/conocimientos`, `/contacto`) redirigen a su sección.
- Hero con efecto de tipeo, aurora animada y parallax con el mouse.
- Secciones nuevas: Sobre mí con contadores animados y línea de tiempo de experiencia y formación.
- Proyecto destacado (GOMAHOGAR), filtros por categoría y tarjetas con inclinación 3D.
- Modal de proyecto con navegación por teclado (← → Esc), swipe en mobile, miniaturas y pantalla completa.
- Skills en cintas infinitas, una por categoría.
- Formulario de contacto con validación en vivo, antispam (honeypot) y botón para copiar el email.
- Panel de apariencia con 7 temas, tamaño de texto y opción de reducir animaciones; sin parpadeo al cargar.
- Diseño responsive revisado desde 260 px de ancho.
- SEO: Open Graph con imagen, Twitter card y datos estructurados (JSON-LD).
- Se quitaron `axios`, `notiflix` y `react-router-dom`.

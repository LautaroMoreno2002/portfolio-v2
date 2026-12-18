import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { FiArrowUpRight, FiCheck, FiMaximize2 } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { handleSpotlightMove } from "../hooks";
import { PROJECT_FILTERS, projects } from "../data/projects";
import type { Project } from "../data/projects";
import "./Projects.css";

type Filter = (typeof PROJECT_FILTERS)[number];

function FeaturedProject({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <Reveal>
      <article className="featured spotlight" onMouseMove={handleSpotlightMove}>
        <motion.button
          className="featured-media"
          initial={{ opacity: 0, x: -90 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }} onClick={onOpen} aria-label={`Ver capturas de ${project.title}`}>
          <div className="browser-frame">
            <div className="browser-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <div className="browser-url">{project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
            </div>
            <div className="browser-stack">
              <img src={project.imageUrls[1] ?? project.imageUrls[0]} alt="" className="browser-img back" loading="lazy" />
              <img
                src={project.imageUrls[0]}
                alt={`Captura de ${project.title}`}
                className="browser-img front"
                loading="lazy"
              />
            </div>
          </div>
          <span className="featured-zoom">
            <FiMaximize2 /> Ver capturas
          </span>
        </motion.button>

        <motion.div
          className="featured-body"
          initial={{ opacity: 0, x: 90 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 70, damping: 18, delay: 0.1 }}
        >
          <div className="featured-labels">
            <span className="featured-badge">★ Proyecto destacado</span>
            <span className="chip">{project.context}</span>
            {project.status && <span className="chip chip--status">{project.status}</span>}
          </div>
          <h3 className="featured-title">{project.title}</h3>
          <p className="featured-summary">{project.summary}</p>

          {project.highlights && (
            <ul className="featured-highlights">
              {project.highlights.map((h) => (
                <li key={h}>
                  <FiCheck aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          <ul className="featured-tags" aria-label="Tecnologías">
            {project.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          <div className="featured-actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {project.liveLabel ?? "Ver demo"} <FiArrowUpRight />
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FaGithub /> Código
              </a>
            )}
          </div>
        </motion.div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [selected, setSelected] = useState<Project | null>(null);

  const featured = projects.find((p) => p.featured);
  const rest = useMemo(
    () => projects.filter((p) => !p.featured && (filter === "Todos" || p.category === filter)),
    [filter],
  );

  // Orden en el que se navega dentro del modal: el destacado y después la grilla filtrada
  const navList = useMemo(() => (featured ? [featured, ...rest] : rest), [featured, rest]);
  const selectedIndex = selected ? navList.findIndex((p) => p.id === selected.id) : -1;
  const canNavigate = selectedIndex !== -1 && navList.length > 1;
  const prevProject = canNavigate ? navList[(selectedIndex - 1 + navList.length) % navList.length] : undefined;
  const nextProject = canNavigate ? navList[(selectedIndex + 1) % navList.length] : undefined;

  const countFor = (f: Filter) =>
    projects.filter((p) => !p.featured && (f === "Todos" || p.category === f)).length;

  return (
    <section id="proyectos" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">03. proyectos</span>
          <h2 className="section-title">
            Cosas que <span className="gradient-text">construí</span>
          </h2>
          <p className="section-subtitle">
            Trabajos para clientes, proyectos de la facultad y experimentos personales.
          </p>
        </Reveal>

        {featured && <FeaturedProject project={featured} onOpen={() => setSelected(featured)} />}

        <Reveal className="filters-row" delay={0.05}>
          <LayoutGroup id="project-filters">
            <div className="filters" role="tablist" aria-label="Filtrar proyectos por tipo">
              {PROJECT_FILTERS.map((f) => {
                const count = countFor(f);
                if (count === 0) return null;
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={filter === f}
                    className={`filter-btn ${filter === f ? "active" : ""}`}
                    onClick={() => setFilter(f)}
                  >
                    {filter === f && (
                      <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                    )}
                    <span className="filter-label">
                      {f} <span className="filter-count">{count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {rest.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                from={i % 2 === 0 ? "left" : "right"}
                onOpen={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            prevProject={prevProject}
            nextProject={nextProject}
            position={canNavigate ? { current: selectedIndex + 1, total: navList.length } : undefined}
            onNavigate={setSelected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

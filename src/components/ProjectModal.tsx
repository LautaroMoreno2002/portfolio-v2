import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { PanInfo } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck, FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import type { Project } from "../data/projects";
import { useBodyScrollLock } from "../hooks";
import "./ProjectModal.css";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  /** Proyectos vecinos para los botones laterales (si no hay, no se muestran) */
  prevProject?: Project;
  nextProject?: Project;
  position?: { current: number; total: number };
  onNavigate?: (project: Project) => void;
}

const slide = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

const projectSlide = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
};

export default function ProjectModal({
  project,
  onClose,
  prevProject,
  nextProject,
  position,
  onNavigate,
}: ProjectModalProps) {
  const [projectDir, setProjectDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const canNavigate = Boolean(onNavigate && prevProject && nextProject);

  useBodyScrollLock(true);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const goToProject = useCallback(
    (dir: 1 | -1) => {
      const target = dir > 0 ? nextProject : prevProject;
      if (!target || !onNavigate) return;
      setProjectDir(dir);
      onNavigate(target);
    },
    [nextProject, prevProject, onNavigate],
  );

  // Shift + flechas cambia de proyecto (las flechas solas cambian de captura)
  useEffect(() => {
    if (!canNavigate) return;
    const onKey = (e: KeyboardEvent) => {
      if (!e.shiftKey) return;
      if (e.key === "ArrowRight") goToProject(1);
      if (e.key === "ArrowLeft") goToProject(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canNavigate, goToProject]);

  return createPortal(
    <motion.div
      className={`modal-overlay ${canNavigate ? "has-project-nav" : ""}`}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {canNavigate && prevProject && nextProject && (
        <>
          <button
            className="project-nav prev"
            onClick={(e) => (e.stopPropagation(), goToProject(-1))}
            aria-label={`Proyecto anterior: ${prevProject.title}`}
          >
            <FiArrowLeft aria-hidden="true" />
            <span className="project-nav-label" aria-hidden="true">
              <small>Anterior</small>
              {prevProject.title}
            </span>
          </button>
          <button
            className="project-nav next"
            onClick={(e) => (e.stopPropagation(), goToProject(1))}
            aria-label={`Proyecto siguiente: ${nextProject.title}`}
          >
            <FiArrowRight aria-hidden="true" />
            <span className="project-nav-label" aria-hidden="true">
              <small>Siguiente</small>
              {nextProject.title}
            </span>
          </button>
          {position && (
            <span className="project-position" aria-hidden="true">
              {position.current} / {position.total}
            </span>
          )}
        </>
      )}

      <motion.div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
      >
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Cerrar">
          <FiX />
        </button>

        <AnimatePresence initial={false} custom={projectDir} mode="wait">
          <motion.div
            key={project.id}
            className="modal-body"
            custom={projectDir}
            variants={projectSlide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectView project={project} onClose={onClose} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

/** Galería + info de un proyecto. Se monta de nuevo al cambiar de proyecto, así arranca en la primera captura. */
function ProjectView({ project, onClose }: { project: Project; onClose: () => void }) {
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const total = project.imageUrls.length;

  const paginate = useCallback(
    (dir: number) => setPage(([i]) => [(i + dir + total) % total, dir]),
    [total],
  );

  const goTo = (i: number) => setPage(([cur]) => [i, i > cur ? 1 : -1]);

  // Teclado: Esc cierra, flechas cambian de imagen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen) setIsFullscreen(false);
        else onClose();
      }
      if (e.shiftKey) return;
      if (total > 1 && e.key === "ArrowRight") paginate(1);
      if (total > 1 && e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen, onClose, paginate, total]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (total < 2) return;
    if (info.offset.x < -60) paginate(1);
    else if (info.offset.x > 60) paginate(-1);
  };

  const image = project.imageUrls[index];

  return (
    <>
      <div className="modal-gallery">
        <div className="modal-stage">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img
              key={image}
              src={image}
              alt={`${project.title} — captura ${index + 1} de ${total}`}
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              drag={total > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={onDragEnd}
              onDoubleClick={() => setIsFullscreen(true)}
              className="modal-image"
              draggable={false}
            />
          </AnimatePresence>

          <button className="modal-expand" onClick={() => setIsFullscreen(true)} aria-label="Ver en pantalla completa">
            <FiMaximize2 />
          </button>

          {total > 1 && (
            <>
              <button className="modal-nav prev" onClick={() => paginate(-1)} aria-label="Imagen anterior">
                <FiChevronLeft />
              </button>
              <button className="modal-nav next" onClick={() => paginate(1)} aria-label="Imagen siguiente">
                <FiChevronRight />
              </button>
              <span className="modal-counter">
                {index + 1} / {total}
              </span>
            </>
          )}
        </div>

        {total > 1 && (
          <div className="modal-thumbs">
            {project.imageUrls.map((src, i) => (
              <button
                key={src}
                className={`modal-thumb ${i === index ? "active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Ver captura ${i + 1}`}
                aria-current={i === index}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="modal-info">
        <p className="modal-context">
          {project.context}
          {project.year && ` · ${project.year}`}
        </p>
        <h3 id="modal-title">{project.title}</h3>
        <p className="modal-description">{project.description}</p>

        {project.highlights && (
          <ul className="modal-highlights">
            {project.highlights.map((h) => (
              <li key={h}>
                <FiCheck aria-hidden="true" /> <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <h4>Tecnologías</h4>
        <ul className="modal-tags">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>

        <div className="modal-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {project.liveLabel ?? "Ver demo"} <FiArrowUpRight />
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <FaGithub /> Ver código
            </a>
          )}
        </div>
      </div>

      {/* Portal propio: si quedara dentro del contenedor animado, el `position: fixed` se rompe */}
      {createPortal(
        <AnimatePresence>
          {isFullscreen && (
            <motion.div
              className="fullscreen-overlay"
              onClick={() => setIsFullscreen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <button
                className="modal-close fullscreen-close"
                onClick={() => setIsFullscreen(false)}
                aria-label="Cerrar pantalla completa"
              >
                <FiX />
              </button>
              {total > 1 && (
                <>
                  <button
                    className="modal-nav prev"
                    onClick={(e) => (e.stopPropagation(), paginate(-1))}
                    aria-label="Imagen anterior"
                  >
                    <FiChevronLeft />
                  </button>
                  <button
                    className="modal-nav next"
                    onClick={(e) => (e.stopPropagation(), paginate(1))}
                    aria-label="Imagen siguiente"
                  >
                    <FiChevronRight />
                  </button>
                </>
              )}
              <motion.img
                key={image}
                src={image}
                alt={`${project.title} — captura ${index + 1}`}
                className="fullscreen-image"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

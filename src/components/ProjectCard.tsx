import { forwardRef, memo } from "react";
import type { MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowUpRight, FiMaximize2 } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import type { Project } from "../data/projects";
import { handleSpotlightMove, useFinePointer } from "../hooks";
import { revealOffset } from "./Reveal";
import type { RevealFrom } from "./Reveal";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
  onOpen: () => void;
  /** Lateral desde el que entra al hacer scroll */
  from?: RevealFrom;
}

const FALLBACK = "https://placehold.co/600x400/161b22/8b949e?text=Proyecto";

const ProjectCard = memo(
  forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard({ project, onOpen, from = "left" }, ref) {
    const { title, summary, imageUrls, tags, liveUrl, codeUrl, context, year } = project;
    const finePointer = useFinePointer();

    // Inclinación 3D suave siguiendo el mouse
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const rotateX = useSpring(useTransform(ry, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
    const rotateY = useSpring(useTransform(rx, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 20 });

    const onMove = (e: MouseEvent<HTMLElement>) => {
      handleSpotlightMove(e);
      if (!finePointer) return;
      const rect = e.currentTarget.getBoundingClientRect();
      rx.set((e.clientX - rect.left) / rect.width - 0.5);
      ry.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const onLeave = () => {
      rx.set(0);
      ry.set(0);
    };

    return (
      <motion.article
        ref={ref}
        layout
        initial={{ opacity: 0, ...revealOffset(from, 90) }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.2, margin: "0px 0px -40px 0px" }}
        exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
        transition={{ type: "spring", stiffness: 70, damping: 18, mass: 0.9 }}
        className="project-card spotlight"
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <button className="card-media" onClick={onOpen} aria-label={`Ver detalles de ${title}`}>
          <img
            src={imageUrls[0]}
            alt=""
            className="card-image"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK;
            }}
          />
          <span className="card-overlay">
            <FiMaximize2 /> Ver detalles
          </span>
          {imageUrls.length > 1 && <span className="card-count">{imageUrls.length} capturas</span>}
        </button>

        <div className="card-body">
          <p className="card-context">
            {context}
            {year && <span> · {year}</span>}
          </p>
          <h3 className="card-title">
            <button onClick={onOpen}>{title}</button>
          </h3>
          <p className="card-summary">{summary}</p>
          <ul className="card-tags" aria-label="Tecnologías">
            {tags.slice(0, 4).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
            {tags.length > 4 && <li className="more">+{tags.length - 4}</li>}
          </ul>
        </div>

        {(liveUrl || codeUrl) && (
          <div className="card-footer">
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="card-link">
                <FiArrowUpRight /> Demo
              </a>
            )}
            {codeUrl && (
              <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="card-link">
                <FaGithub /> Código
              </a>
            )}
          </div>
        )}
      </motion.article>
    );
  }),
);

export default ProjectCard;

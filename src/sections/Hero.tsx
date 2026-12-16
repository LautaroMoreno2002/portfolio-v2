import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { FiArrowDown, FiArrowRight, FiDownload } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaJava, FaReact } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import { FiCheckCircle } from "react-icons/fi";
import { SITE } from "../data/site";
import { useFinePointer, useTypewriter } from "../hooks";
import cvFile from "../assets/Lautaro_Moreno_CV.pdf";
import "./Hero.css";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const floatingChips = [
  { label: "React", icon: FaReact, className: "chip-float chip-float--1" },
  { label: "TypeScript", icon: SiTypescript, className: "chip-float chip-float--2" },
  { label: "Java", icon: FaJava, className: "chip-float chip-float--3" },
  { label: "QA", icon: FiCheckCircle, className: "chip-float chip-float--4" },
];

export default function Hero() {
  const role = useTypewriter(SITE.roles);
  const finePointer = useFinePointer();

  // Parallax suave de la foto y los blobs según el mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const photoX = useTransform(sx, (v) => v * 14);
  const photoY = useTransform(sy, (v) => v * 14);
  const blobX = useTransform(sx, (v) => v * -40);
  const blobY = useTransform(sy, (v) => v * -40);
  const rotateY = useTransform(sx, (v) => v * 6);
  const rotateX = useTransform(sy, (v) => v * -6);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (!finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section id="inicio" className="hero" onMouseMove={onMove} onMouseLeave={() => (mx.set(0), my.set(0))}>
      <motion.div className="hero-aurora" style={{ x: blobX, y: blobY }} aria-hidden="true">
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
      </motion.div>

      <div className="container hero-grid">
        <motion.div className="hero-text" variants={container} initial="hidden" animate="visible">
          {SITE.available && (
            <motion.div variants={item} className="hero-badge">
              <span className="pulse-dot" aria-hidden="true" />
              {SITE.availableText}
            </motion.div>
          )}

          <motion.p variants={item} className="hero-hello">
            Hola, soy
          </motion.p>

          <motion.h1 variants={item} className="hero-name">
            Lautaro <span className="gradient-text">Moreno</span>
          </motion.h1>

          <motion.p variants={item} className="hero-role" aria-label={SITE.roles.join(", ")}>
            <span className="hero-role-prompt" aria-hidden="true">
              &gt;
            </span>
            <span aria-hidden="true">{role}</span>
            <span className="caret" aria-hidden="true" />
          </motion.p>

          <motion.p variants={item} className="hero-description">
            Analista Funcional en <strong>Grúas San Blas</strong> y desarrollador fullstack. Me gusta estar en
            el medio entre el negocio y el código: entender qué necesita la gente, construirlo y asegurarme de que
            funcione bien.
          </motion.p>

          <motion.div variants={item} className="hero-actions">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos <FiArrowRight />
            </a>
            <a href={cvFile} className="btn btn-ghost" download="Lautaro_Moreno_CV.pdf">
              <FiDownload /> Descargar CV
            </a>
          </motion.div>

          <motion.div variants={item} className="hero-socials">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <span className="hero-socials-line" aria-hidden="true" />
            <a href={`mailto:${SITE.email}`} className="hero-email">
              {SITE.email}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: photoX, y: photoY, rotateX, rotateY }}
        >
          <div className="photo-frame">
            <div className="photo-ring" aria-hidden="true" />
            <img
              src="/Foto.jpg"
              alt="Foto de Lautaro Moreno"
              className="photo"
              width={960}
              height={1280}
              fetchPriority="high"
            />
          </div>

          {floatingChips.map(({ label, icon: Icon, className }) => (
            <span key={label} className={className} aria-hidden="true">
              <Icon /> {label}
            </span>
          ))}
        </motion.div>
      </div>

      <a href="#sobre-mi" className="scroll-indicator" aria-label="Bajar a la siguiente sección">
        <span>scroll</span>
        <FiArrowDown />
      </a>
    </section>
  );
}

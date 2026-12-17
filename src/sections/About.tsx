import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiCode, FiCheckCircle, FiLayers } from "react-icons/fi";
import Reveal from "../components/Reveal";
import { handleSpotlightMove } from "../hooks";
import { projects } from "../data/projects";
import { timeline } from "../data/experience";
import "./About.css";

function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString("es-AR")}
      {suffix}
    </span>
  );
}

// Años como Analista Funcional (desde mayo de 2025), redondeado para abajo
const yearsAsAnalyst = Math.max(1, Math.floor((Date.now() - new Date(2025, 4, 12).getTime()) / (365.25 * 24 * 3600 * 1000)));

const stats = [
  { value: projects.length, prefix: "", suffix: "", label: "proyectos publicados" },
  { value: yearsAsAnalyst, prefix: "+", suffix: "", label: yearsAsAnalyst === 1 ? "año como Analista Funcional" : "años como Analista Funcional" },
  { value: timeline.filter((t) => t.kind === "certificacion").length, prefix: "", suffix: "", label: "certificaciones en desarrollo y QA" },
  { value: 2, prefix: "", suffix: "°", label: "puesto UNGS en el Torneo de Programación 2024" },
];

const pillars = [
  {
    icon: FiLayers,
    title: "Análisis funcional",
    text: "Relevo requerimientos, los traduzco para el equipo de desarrollo y hago de puente con las áreas de la empresa.",
  },
  {
    icon: FiCode,
    title: "Desarrollo fullstack",
    text: "React y TypeScript en el front; Node, Java o Python en el back, con bases SQL. De la idea al deploy.",
  },
  {
    icon: FiCheckCircle,
    title: "Calidad y testing",
    text: "Pruebas funcionales de caja negra y gris, casos de prueba y validación antes de que algo llegue al usuario.",
  },
];

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">01. sobre mí</span>
          <h2 className="section-title">
            Entre el negocio <span className="gradient-text">y el código</span>
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              Soy <strong>Técnico Universitario en Informática</strong> por la Universidad Nacional de General
              Sarmiento y estoy en el tramo final de la <strong>Licenciatura en Sistemas</strong>.
            </p>
            <p>
              Hoy trabajo como <strong>Analista Funcional y Soporte Help Desk</strong> en Grúas San Blas, donde soy
              el nexo entre los sectores de la empresa y el equipo que desarrolla su sistema de gestión. En paralelo
              hago proyectos <strong>freelance</strong> de punta a punta, como el catálogo web de GOMAHOGAR.
            </p>
            <p>
              Complementé la carrera con cursos de desarrollo web, Java Fullstack y QA Testing. Me interesan tanto el{" "}
              <strong>frontend</strong> como el <strong>backend</strong>, y me gusta que lo que construyo esté bien
              probado.
            </p>
          </Reveal>

          <div className="stats-grid">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="stat-card">
                <div onMouseMove={handleSpotlightMove} className="stat-inner spotlight">
                  <span className="stat-value gradient-text">
                    <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
                  </span>
                  <span className="stat-label">{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="pillars">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="pillar spotlight" onMouseMove={handleSpotlightMove}>
                <span className="pillar-icon">
                  <p.icon />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

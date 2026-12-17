import type { CSSProperties } from "react";
import Reveal from "../components/Reveal";
import { SKILL_CATEGORIES, skills } from "../data/skills";
import type { Skill, SkillCategory } from "../data/skills";
import "./Skills.css";

const brandStyle = (s: Skill) => ({ "--brand": s.color ?? "var(--text-primary)" }) as CSSProperties;

/**
 * Una cinta infinita por categoría, alternando la dirección.
 * La lista se repite para que el loop no tenga cortes (y para que llene
 * pantallas anchas aunque la categoría tenga pocos ítems).
 */
function Marquee({ category, items, reverse }: { category: SkillCategory; items: Skill[]; reverse: boolean }) {
  const repeat = Math.max(2, Math.ceil(12 / items.length));
  const loop = Array.from({ length: repeat }, () => items).flat();
  const duration = Math.max(18, loop.length * 2.6);

  return (
    <div className="skill-row">
      <h3 className="skill-row-title">{category}</h3>
      <ul className="sr-only">
        {items.map((s) => (
          <li key={s.name}>{s.name}</li>
        ))}
      </ul>
      <div className={`marquee ${reverse ? "marquee--reverse" : ""}`} aria-hidden="true">
        <div className="marquee-track" style={{ animationDuration: `${duration}s` }}>
          {[...loop, ...loop].map((s, i) => (
            <span key={`${s.name}-${i}`} className="marquee-item" style={brandStyle(s)}>
              <s.icon />
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">04. skills</span>
          <h2 className="section-title">
            Mi <span className="gradient-text">caja de herramientas</span>
          </h2>
          <p className="section-subtitle">
            Tecnologías y prácticas que usé en el trabajo, la facultad y mis proyectos.
          </p>
        </Reveal>
      </div>

      <div className="skill-rows">
        {SKILL_CATEGORIES.map((c, i) => (
          <Reveal key={c} delay={i * 0.06}>
            <Marquee category={c} items={skills.filter((s) => s.category === c)} reverse={i % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Reveal from "../components/Reveal";
import { SKILL_CATEGORIES, skills } from "../data/skills";
import type { Skill } from "../data/skills";
import "./Skills.css";

type Filter = (typeof SKILL_CATEGORIES)[number];

const brandStyle = (s: Skill) => ({ "--brand": s.color ?? "var(--text-primary)" }) as CSSProperties;

/** Cinta infinita de logos. Se duplica la lista para que el loop no tenga cortes. */
function Marquee({ items, reverse = false }: { items: Skill[]; reverse?: boolean }) {
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""}`} aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((s, i) => (
          <span key={`${s.name}-${i}`} className="marquee-item" style={brandStyle(s)}>
            <s.icon />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [filter, setFilter] = useState<Filter>("Todas");

  const filtered = useMemo(
    () => (filter === "Todas" ? skills : skills.filter((s) => s.category === filter)),
    [filter],
  );

  const half = Math.ceil(skills.length / 2);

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

      <Reveal className="marquees">
        <Marquee items={skills.slice(0, half)} />
        <Marquee items={skills.slice(half)} reverse />
      </Reveal>

      <div className="container">
        <Reveal className="skills-filters-row">
          <LayoutGroup id="skill-filters">
            <div className="filters" role="tablist" aria-label="Filtrar skills por categoría">
              {SKILL_CATEGORIES.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  className={`filter-btn ${filter === c ? "active" : ""}`}
                  onClick={() => setFilter(c)}
                >
                  {filter === c && (
                    <motion.span layoutId="skill-pill" className="filter-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                  )}
                  <span className="filter-label">{c}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.ul layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((s, i) => (
              <motion.li
                layout
                key={s.name}
                className="skill-card"
                style={brandStyle(s)}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: i * 0.02 } }}
                exit={{ opacity: 0, scale: 0.85 }}
                whileHover={{ y: -4 }}
              >
                <span className="skill-icon">
                  <s.icon />
                </span>
                <span className="skill-name">{s.name}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

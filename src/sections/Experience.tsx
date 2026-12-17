import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import type { IconType } from "react-icons";
import { FiAward, FiBookOpen, FiBriefcase, FiStar } from "react-icons/fi";
import Reveal from "../components/Reveal";
import type { RevealFrom } from "../components/Reveal";
import { timeline } from "../data/experience";
import type { TimelineItem, TimelineKind } from "../data/experience";
import "./Experience.css";

const KIND_ICON: Record<TimelineKind, IconType> = {
  trabajo: FiBriefcase,
  educacion: FiBookOpen,
  logro: FiStar,
  certificacion: FiAward,
};

function Timeline({ title, items, from }: { title: string; items: TimelineItem[]; from: RevealFrom }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="timeline-col">
      <h3 className="timeline-heading">{title}</h3>
      <ol className="timeline" ref={ref}>
        <span className="timeline-track" aria-hidden="true">
          <motion.span className="timeline-fill" style={{ scaleY }} />
        </span>
        {items.map((it, i) => {
          const Icon = KIND_ICON[it.kind];
          return (
            <li key={it.title} className="timeline-item">
              <motion.span
                className={`timeline-dot ${it.current ? "is-current" : ""}`}
                aria-hidden="true"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
              >
                <Icon />
              </motion.span>
              <Reveal from={from} delay={i === 0 ? 0.05 : 0} className="timeline-card">
                <div className="timeline-meta">
                  {it.date && <span className="timeline-date">{it.date}</span>}
                  {it.current && <span className="timeline-now">Actual</span>}
                </div>
                <h4>{it.title}</h4>
                <p className="timeline-place">{it.place}</p>
                <p className="timeline-desc">{it.description}</p>
                {it.tags && (
                  <ul className="timeline-tags" aria-label="Tecnologías y prácticas">
                    {it.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Experience() {
  const work = timeline.filter((t) => t.kind === "trabajo" || t.kind === "logro");
  const education = timeline.filter((t) => t.kind === "educacion" || t.kind === "certificacion");

  return (
    <section id="experiencia" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">02. trayectoria</span>
          <h2 className="section-title">
            Experiencia <span className="gradient-text">y formación</span>
          </h2>
          <p className="section-subtitle">Dónde trabajé, qué estudié y algunos logros en el camino.</p>
        </Reveal>

        <div className="timelines">
          <Timeline title="Experiencia" items={work} from="left" />
          <Timeline title="Formación" items={education} from="right" />
        </div>
      </div>
    </section>
  );
}

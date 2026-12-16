import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { NAV_ITEMS, SITE } from "../data/site";
import "./Footer.css";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <p className="footer-name">{SITE.name}</p>
            <p className="footer-tagline">Analista Funcional · Desarrollador Fullstack · QA</p>
          </div>

          <nav className="footer-nav" aria-label="Secciones (pie de página)">
            {NAV_ITEMS.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href={`mailto:${SITE.email}`} aria-label="Email">
              <FiMail />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Lautaro E. Moreno</span>
          <span className="footer-made">
            Hecho con React, TypeScript y Framer Motion
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#inicio"
            className="back-to-top"
            aria-label="Volver arriba"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ y: -3 }}
          >
            <FiArrowUp />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}

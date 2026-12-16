import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/site";
import { useScrollSpy, useBodyScrollLock } from "../hooks";
import { useTheme } from "../theme/ThemeContext";
import ThemeSwitcher from "./ThemeSwitcher";
import "./Header.css";

const SECTION_IDS = NAV_ITEMS.map((n) => n.id);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  const { theme, setTheme, themes } = useTheme();

  // Barra de progreso de lectura
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useBodyScrollLock(isMenuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  // Cierra el menú mobile si se agranda la pantalla
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const onChange = () => mq.matches && setIsMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className={`header ${scrolled || isMenuOpen ? "header--scrolled" : ""}`}>
      <div className="header-container">
        <a href="#inicio" className="logo-link" aria-label="Ir al inicio" onClick={() => setIsMenuOpen(false)}>
          <div className="logo" aria-hidden="true">
            <span className="l">L</span>
            <span className="e">E</span>
            <span className="m">M</span>
          </div>
        </a>

        <div className="header-right-section">
          <nav className="nav-desktop" aria-label="Secciones">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${active === item.id ? "active" : ""}`}
                aria-current={active === item.id ? "true" : undefined}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-link-text">{item.label}</span>
              </a>
            ))}
          </nav>

          <ThemeSwitcher />

          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-menu"
            className="nav-mobile"
            aria-label="Secciones"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <ul>
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <a
                    href={`#${item.id}`}
                    className={`nav-link-mobile ${active === item.id ? "active" : ""}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="nav-index">0{i + 1}.</span> {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mobile-theme-selector">
              <span className="theme-selector-title">Tema</span>
              <div className="theme-options-mobile">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    className={`theme-option-mobile ${theme.id === t.id ? "active" : ""}`}
                    onClick={() => setTheme(t.id)}
                    aria-label={`Activar tema ${t.label}`}
                    aria-pressed={theme.id === t.id}
                  >
                    <t.icon />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

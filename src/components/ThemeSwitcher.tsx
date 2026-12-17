import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../theme/ThemeContext";
import ThemeSettings from "./ThemeSettings";

/** Botón + panel de personalización de escritorio (en mobile está dentro del menú). */
export default function ThemeSwitcher() {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Cerrar al hacer clic afuera o con Escape
  useEffect(() => {
    if (!isOpen) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const Icon = theme.icon;

  return (
    <div className="theme-switcher" ref={ref}>
      <button
        className="theme-switcher-button"
        onClick={() => setIsOpen((o) => !o)}
        aria-label={`Personalizar apariencia (tema actual: ${theme.label})`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme.id}
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "flex" }}
          >
            <Icon />
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="theme-panel"
            role="dialog"
            aria-label="Personalizar apariencia"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <p className="theme-panel-title">Apariencia</p>
            <ThemeSettings />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

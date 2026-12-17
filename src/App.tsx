import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import { NAV_ITEMS } from "./data/site";
import { useTheme } from "./theme/ThemeContext";

/**
 * La v3 es una single page con secciones. Para no romper los links de la v2
 * (/proyectos, /conocimientos, /contacto…), si se entra por una de esas rutas
 * se reemplaza la URL por el ancla y se scrollea a la sección.
 */
function useLegacyRoutes() {
  useEffect(() => {
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    if (path === "/") return;
    const match = NAV_ITEMS.find((n) => n.legacyPath === path);
    window.history.replaceState(null, "", match ? `/#${match.id}` : "/");
    if (match) {
      requestAnimationFrame(() => document.getElementById(match.id)?.scrollIntoView());
    }
  }, []);
}

export default function App() {
  useLegacyRoutes();
  const { motion } = useTheme();

  return (
    <MotionConfig reducedMotion={motion === "reducir" ? "always" : "user"}>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <div className="bg-grid" aria-hidden="true" />
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

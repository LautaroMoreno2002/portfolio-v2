import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { THEMES } from "./themes";
import type { ThemeId, ThemeOption } from "./themes";

/**
 * Antes cada componente llamaba a useTheme() con su propio useState, así que el
 * selector del header y el del menú mobile no compartían estado y el tema se
 * perdía al recargar. Ahora hay un único contexto, el tema se guarda en
 * localStorage y se aplica con <html data-theme="...">; los colores viven en
 * index.css.
 */

const STORAGE_KEY = "lem-theme";

function getInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    if (saved && THEMES.some((t) => t.id === saved)) return saved;
  } catch {
    /* localStorage no disponible (modo privado, iframe, etc.) */
  }
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: light)").matches) {
    return "arena";
  }
  return "oscuro";
}

interface ThemeContextValue {
  theme: ThemeOption;
  setTheme: (id: ThemeId) => void;
  themes: ThemeOption[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = themeId;
    const option = THEMES.find((t) => t.id === themeId)!;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", option.metaColor);
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      /* ignorar */
    }
  }, [themeId]);

  const setTheme = useCallback((id: ThemeId) => setThemeId(id), []);
  const theme = THEMES.find((t) => t.id === themeId)!;

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro de <ThemeProvider>");
  return ctx;
}

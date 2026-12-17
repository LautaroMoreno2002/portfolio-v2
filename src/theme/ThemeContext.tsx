import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { THEMES } from "./themes";
import type { MotionPref, TextSize, ThemeId, ThemeOption } from "./themes";

/**
 * Preferencias visuales del usuario: tema, animaciones y tamaño de texto.
 * Se guardan en localStorage y se aplican como atributos de <html>
 * (data-theme, data-motion, data-text); los estilos viven en index.css.
 * El script inline de index.html las aplica antes de pintar para evitar parpadeos.
 */

const KEYS = { theme: "lem-theme", motion: "lem-motion", text: "lem-text" };

function read<T extends string>(key: string, valid: readonly T[]): T | null {
  try {
    const v = localStorage.getItem(key) as T | null;
    return v && valid.includes(v) ? v : null;
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* localStorage no disponible */
  }
}

function initialTheme(): ThemeId {
  const saved = read<ThemeId>(KEYS.theme, THEMES.map((t) => t.id));
  if (saved) return saved;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "claro" : "oscuro";
}

interface ThemeContextValue {
  theme: ThemeOption;
  setTheme: (id: ThemeId) => void;
  themes: ThemeOption[];
  motion: MotionPref;
  setMotion: (m: MotionPref) => void;
  textSize: TextSize;
  setTextSize: (t: TextSize) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(initialTheme);
  const [motion, setMotionState] = useState<MotionPref>(
    () => read<MotionPref>(KEYS.motion, ["auto", "reducir"]) ?? "auto",
  );
  const [textSize, setTextState] = useState<TextSize>(
    () => read<TextSize>(KEYS.text, ["normal", "grande"]) ?? "normal",
  );

  useEffect(() => {
    const option = THEMES.find((t) => t.id === themeId)!;
    document.documentElement.dataset.theme = themeId;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", option.metaColor);
    write(KEYS.theme, themeId);
  }, [themeId]);

  useEffect(() => {
    document.documentElement.dataset.motion = motion;
    write(KEYS.motion, motion);
  }, [motion]);

  useEffect(() => {
    document.documentElement.dataset.text = textSize;
    write(KEYS.text, textSize);
  }, [textSize]);

  const setTheme = useCallback((id: ThemeId) => setThemeId(id), []);
  const setMotion = useCallback((m: MotionPref) => setMotionState(m), []);
  const setTextSize = useCallback((t: TextSize) => setTextState(t), []);
  const theme = THEMES.find((t) => t.id === themeId)!;

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES, motion, setMotion, textSize, setTextSize }}>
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

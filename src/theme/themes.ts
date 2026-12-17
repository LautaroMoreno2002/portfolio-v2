import type { IconType } from "react-icons";
import { FiCloud, FiDroplet, FiMoon, FiMonitor, FiSun, FiSunset, FiZap } from "react-icons/fi";

export type ThemeId = "oscuro" | "pizarra" | "neon" | "bosque" | "atardecer" | "arena" | "claro";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  icon: IconType;
  /** Color de la barra del navegador en mobile */
  metaColor: string;
  /** Colores para la muestra del selector: [fondo, acento, acento secundario] */
  swatch: [string, string, string];
  mode: "dark" | "light";
}

// Los colores completos de cada tema están en index.css ([data-theme="..."])
export const THEMES: ThemeOption[] = [
  { id: "oscuro", label: "Oscuro", icon: FiMoon, metaColor: "#0b0f17", swatch: ["#0b0f17", "#58a6ff", "#3fb950"], mode: "dark" },
  { id: "pizarra", label: "Pizarra", icon: FiMonitor, metaColor: "#0f1422", swatch: ["#0f1422", "#818cf8", "#22d3ee"], mode: "dark" },
  { id: "neon", label: "Neón", icon: FiZap, metaColor: "#09070f", swatch: ["#09070f", "#c084fc", "#22e1d4"], mode: "dark" },
  { id: "bosque", label: "Bosque", icon: FiDroplet, metaColor: "#0a120e", swatch: ["#0a120e", "#34d399", "#facc15"], mode: "dark" },
  { id: "atardecer", label: "Atardecer", icon: FiSunset, metaColor: "#140c10", swatch: ["#140c10", "#fb7185", "#fb923c"], mode: "dark" },
  { id: "arena", label: "Arena", icon: FiSun, metaColor: "#f7f5f2", swatch: ["#f7f5f2", "#ea580c", "#0f766e"], mode: "light" },
  { id: "claro", label: "Claro", icon: FiCloud, metaColor: "#f8fafc", swatch: ["#f8fafc", "#2563eb", "#7c3aed"], mode: "light" },
];

export type MotionPref = "auto" | "reducir";
export type TextSize = "normal" | "grande";

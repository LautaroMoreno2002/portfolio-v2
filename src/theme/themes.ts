import type { IconType } from "react-icons";
import { FiMoon, FiMonitor, FiSun, FiZap } from "react-icons/fi";

export type ThemeId = "oscuro" | "pizarra" | "arena" | "neon";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  icon: IconType;
  /** Color de la barra del navegador en mobile */
  metaColor: string;
}

export const THEMES: ThemeOption[] = [
  { id: "oscuro", label: "Oscuro", icon: FiMoon, metaColor: "#0b0f17" },
  { id: "pizarra", label: "Pizarra", icon: FiMonitor, metaColor: "#0f1422" },
  { id: "arena", label: "Arena", icon: FiSun, metaColor: "#f7f5f2" },
  { id: "neon", label: "Neón", icon: FiZap, metaColor: "#09070f" },
];

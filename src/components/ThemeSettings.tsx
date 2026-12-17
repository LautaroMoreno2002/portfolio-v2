import type { CSSProperties } from "react";
import { FiCheck } from "react-icons/fi";
import { useTheme } from "../theme/ThemeContext";
import "./ThemeSettings.css";

/**
 * Panel de personalización: tema de colores, tamaño de texto y animaciones.
 * Se usa en el desplegable de escritorio y dentro del menú mobile.
 */
export default function ThemeSettings({ onPick }: { onPick?: () => void }) {
  const { theme, setTheme, themes, motion, setMotion, textSize, setTextSize } = useTheme();

  const dark = themes.filter((t) => t.mode === "dark");
  const light = themes.filter((t) => t.mode === "light");

  const renderGroup = (title: string, list: typeof themes) => (
    <div className="ts-group">
      <span className="ts-label">{title}</span>
      <div className="ts-themes" role="radiogroup" aria-label={`Temas ${title.toLowerCase()}`}>
        {list.map((t) => (
          <button
            key={t.id}
            role="radio"
            aria-checked={theme.id === t.id}
            className={`ts-theme ${theme.id === t.id ? "active" : ""}`}
            onClick={() => {
              setTheme(t.id);
              onPick?.();
            }}
            style={{ "--sw-bg": t.swatch[0], "--sw-a": t.swatch[1], "--sw-b": t.swatch[2] } as CSSProperties}
          >
            <span className="ts-swatch" aria-hidden="true">
              <span />
              <span />
              {theme.id === t.id && <FiCheck className="ts-check" />}
            </span>
            <span className="ts-name">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="theme-settings">
      {renderGroup("Oscuros", dark)}
      {renderGroup("Claros", light)}

      <div className="ts-group">
        <span className="ts-label">Tamaño de texto</span>
        <div className="ts-segmented" role="radiogroup" aria-label="Tamaño de texto">
          {(["normal", "grande"] as const).map((v) => (
            <button
              key={v}
              role="radio"
              aria-checked={textSize === v}
              className={textSize === v ? "active" : ""}
              onClick={() => setTextSize(v)}
            >
              <span style={{ fontSize: v === "normal" ? "0.85rem" : "1.05rem" }}>Aa</span>
              {v === "normal" ? "Normal" : "Grande"}
            </button>
          ))}
        </div>
      </div>

      <label className="ts-switch">
        <span>
          <span className="ts-switch-title">Reducir animaciones</span>
          <span className="ts-switch-desc">Desactiva movimientos y efectos</span>
        </span>
        <input
          type="checkbox"
          role="switch"
          checked={motion === "reducir"}
          onChange={(e) => setMotion(e.target.checked ? "reducir" : "auto")}
        />
        <span className="ts-switch-track" aria-hidden="true" />
      </label>
    </div>
  );
}

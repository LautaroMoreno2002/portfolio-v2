import { motion } from "framer-motion";
import type { ReactNode } from "react";

export type RevealFrom = "bottom" | "left" | "right";

/** Desplazamiento inicial según desde dónde entra el elemento. */
// eslint-disable-next-line react-refresh/only-export-components
export function revealOffset(from: RevealFrom, distance = 80) {
  if (from === "left") return { x: -distance, y: 0 };
  if (from === "right") return { x: distance, y: 0 };
  return { x: 0, y: 24 };
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  /** Desde dónde entra: abajo (por defecto) o desde un lateral de la pantalla */
  from?: RevealFrom;
  /** Distancia en px para las entradas laterales */
  distance?: number;
  className?: string;
  as?: "div" | "li" | "section" | "header" | "article";
}

/**
 * Aparece cuando entra en pantalla (una sola vez), con fade y desplazamiento.
 * Con "Reducir animaciones" o prefers-reduced-motion, framer-motion omite el
 * desplazamiento y solo queda el fade (ver MotionConfig en App.tsx).
 */
export default function Reveal({ children, delay = 0, from = "bottom", distance, className, as = "div" }: RevealProps) {
  const Component = motion[as];
  const lateral = from !== "bottom";
  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...revealOffset(from, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: lateral ? 0.25 : 0.2, margin: lateral ? "0px 0px -40px 0px" : "0px" }}
      transition={
        lateral
          ? { type: "spring", stiffness: 70, damping: 18, mass: 0.9, delay }
          : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </Component>
  );
}

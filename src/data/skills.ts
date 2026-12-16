import type { IconType } from "react-icons";
import {
  FaAngular,
  FaBootstrap,
  FaDocker,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaGitlab,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaJsSquare,
  FaNodeJs,
  FaPython,
  FaReact,
  FaTrello,
} from "react-icons/fa";
import { FaGolang } from "react-icons/fa6";
import {
  SiDjango,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiRedux,
  SiSqlite,
  SiTypescript,
  SiJunit5,
  SiOdoo,
} from "react-icons/si";
import { FiCheckSquare, FiClipboard, FiRepeat, FiSearch } from "react-icons/fi";

export type SkillCategory = "Frontend" | "Backend" | "Base de Datos" | "Herramientas" | "QA & Análisis";

export interface Skill {
  name: string;
  icon: IconType;
  /** Color de marca. null = usa el color de texto del tema (logos negros/blancos) */
  color: string | null;
  category: SkillCategory;
}

export const skills: Skill[] = [
  // Frontend
  { name: "React", icon: FaReact, color: "#61DAFB", category: "Frontend" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "Frontend" },
  { name: "JavaScript", icon: FaJsSquare, color: "#F7DF1E", category: "Frontend" },
  { name: "Angular", icon: FaAngular, color: "#DD0031", category: "Frontend" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26", category: "Frontend" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6", category: "Frontend" },
  { name: "Redux", icon: SiRedux, color: "#764ABC", category: "Frontend" },
  { name: "Bootstrap", icon: FaBootstrap, color: "#7952B3", category: "Frontend" },
  // Backend
  { name: "Node.js", icon: FaNodeJs, color: "#5FA04E", category: "Backend" },
  { name: "Express", icon: SiExpress, color: null, category: "Backend" },
  { name: "Java", icon: FaJava, color: "#EA2D2E", category: "Backend" },
  { name: "Python", icon: FaPython, color: "#FFD43B", category: "Backend" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688", category: "Backend" },
  { name: "Django", icon: SiDjango, color: "#44B78B", category: "Backend" },
  { name: "Go", icon: FaGolang, color: "#00ADD8", category: "Backend" },
  // Bases de datos
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", category: "Base de Datos" },
  { name: "MySQL", icon: SiMysql, color: "#F29111", category: "Base de Datos" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "Base de Datos" },
  { name: "SQLite", icon: SiSqlite, color: "#3E97D1", category: "Base de Datos" },
  // Herramientas
  { name: "Git", icon: FaGitAlt, color: "#F05032", category: "Herramientas" },
  { name: "GitHub", icon: FaGithub, color: null, category: "Herramientas" },
  { name: "GitLab", icon: FaGitlab, color: "#FC6D26", category: "Herramientas" },
  { name: "Docker", icon: FaDocker, color: "#2496ED", category: "Herramientas" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37", category: "Herramientas" },
  { name: "Figma", icon: FaFigma, color: "#F24E1E", category: "Herramientas" },
  { name: "Trello", icon: FaTrello, color: "#0079BF", category: "Herramientas" },
  { name: "Odoo", icon: SiOdoo, color: "#A24689", category: "Herramientas" },
  // QA & Análisis
  { name: "Testing funcional", icon: FiCheckSquare, color: null, category: "QA & Análisis" },
  { name: "JUnit", icon: SiJunit5, color: "#25A162", category: "QA & Análisis" },
  { name: "Casos de prueba", icon: FiClipboard, color: null, category: "QA & Análisis" },
  { name: "Relevamiento", icon: FiSearch, color: null, category: "QA & Análisis" },
  { name: "Scrum / Kanban", icon: FiRepeat, color: null, category: "QA & Análisis" },
];

export const SKILL_CATEGORIES: ("Todas" | SkillCategory)[] = [
  "Todas",
  "Frontend",
  "Backend",
  "Base de Datos",
  "Herramientas",
  "QA & Análisis",
];

import React from "react";
import {
  FaGithub, FaLinkedinIn, FaJava, FaEnvelope,
} from "react-icons/fa6";
import {
  SiReact, SiNodedotjs, SiMongodb,
  SiJavascript, SiHtml5, SiCss, SiExpress, SiVercel, SiGit, SiMysql, SiPhp,
  SiCisco, SiPython, SiDjango, SiLaravel, SiCplusplus,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  Workflow, Database, Globe, LayoutDashboard, Award,
} from "lucide-react";

export type Brand = { Icon: React.ElementType; color: string; label: string };

export const brands: Record<string, Brand> = {
  "React.js": { Icon: SiReact, color: "#61DAFB", label: "React" },
  React: { Icon: SiReact, color: "#61DAFB", label: "React" },
  JavaScript: { Icon: SiJavascript, color: "#E8C400", label: "JavaScript" },
  HTML5: { Icon: SiHtml5, color: "#E34F26", label: "HTML5" },
  CSS3: { Icon: SiCss, color: "#1572B6", label: "CSS3" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  "Express.js": { Icon: SiExpress, color: "#000000", label: "Express" },
  Express: { Icon: SiExpress, color: "#000000", label: "Express" },
  PHP: { Icon: SiPhp, color: "#777BB4", label: "PHP" },
  MongoDB: { Icon: SiMongodb, color: "#47A248", label: "MongoDB" },
  MySQL: { Icon: SiMysql, color: "#4479A1", label: "MySQL" },
  Git: { Icon: SiGit, color: "#F05032", label: "Git" },
  GitHub: { Icon: FaGithub, color: "#181717", label: "GitHub" },
  Vercel: { Icon: SiVercel, color: "#000000", label: "Vercel" },
  "VS Code": { Icon: VscVscode, color: "#007ACC", label: "VS Code" },
  LinkedIn: { Icon: FaLinkedinIn, color: "#0A66C2", label: "LinkedIn" },
  Cisco: { Icon: SiCisco, color: "#1BA0D7", label: "Cisco" },
  Python: { Icon: SiPython, color: "#3776AB", label: "Python" },
  Django: { Icon: SiDjango, color: "#092E20", label: "Django" },
  Laravel: { Icon: SiLaravel, color: "#FF2D20", label: "Laravel" },
  Java: { Icon: FaJava, color: "#ED8B00", label: "Java" },
  "C++": { Icon: SiCplusplus, color: "#00599C", label: "C++" },
  CodeAlpha: { Icon: Award, color: "#0067b8", label: "CodeAlpha" },
  Email: { Icon: FaEnvelope, color: "#0067b8", label: "Email" },
};

/**
 * Concepts with no single brand mark get a deliberate, meaningful symbol
 * instead of two-letter initials.
 */
const conceptIcons: Record<string, { Icon: React.ElementType; color: string }> = {
  "REST APIs": { Icon: Workflow, color: "#0078D4" },
  Database: { Icon: Database, color: "#5C2D91" },
  "Web Development": { Icon: Globe, color: "#0078D4" },
  Dashboard: { Icon: LayoutDashboard, color: "#107C10" },
  Certificate: { Icon: Award, color: "#B7791F" },
};

export function BrandIcon({ name, size = 28 }: { name: string; size?: number }) {
  const b = brands[name];
  if (b) {
    const Icon = b.Icon;
    return <Icon size={size} color={b.color} aria-label={b.label} title={b.label} />;
  }
  const concept = conceptIcons[name];
  if (concept) {
    const Icon = concept.Icon;
    return <Icon size={size} color={concept.color} aria-label={name} />;
  }
  return <Award size={size} color="#5C2D91" aria-label={name} />;
}

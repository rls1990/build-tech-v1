import type { HomeLocale } from "./home";

interface NavItem {
  id: string;
  label: Record<HomeLocale, string>;
  path: string;
}

export const navItems: NavItem[] = [
  { id: "home", label: { es: "Inicio", en: "Home" }, path: "" },
  { id: "services", label: { es: "Servicios", en: "Services" }, path: "services" },
  { id: "projects", label: { es: "Proyectos", en: "Projects" }, path: "projects" },
  { id: "calculator", label: { es: "Calculadora", en: "Calculator" }, path: "calculator" },
  { id: "contact", label: { es: "Contacto", en: "Contact" }, path: "contact" },
];

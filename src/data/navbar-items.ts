import { FolderKanban, House, Share2, BriefcaseBusiness, type LucideIcon } from "lucide-react";

interface NavItemType {
  id: string;
  name: { es: string; en: string; pt: string; nl: string };
  url: string;
  Icon?: LucideIcon;
}

export const nav_items: NavItemType[] = [
  {
    id: "navitem1",
    name: { es: "Inicio", en: "Home", pt: "Começar", nl: "Begin" },
    url: "",
    Icon: House,
  },
  {
    id: "navitem2",
    name: { es: "Servicios", en: "Services", pt: "Serviços", nl: "Diensten" },
    url: "services",
    Icon: BriefcaseBusiness,
  },
  {
    id: "navitem3",
    name: { es: "Proyectos", en: "Projects", pt: "Projetos", nl: "Projecten" },
    url: "projects",
    Icon: FolderKanban,
  },
  // {
  //     id: "navitem4",
  //     name: { es: "Calculadora Web", en: "Web calculator", pt: "Calculadora da Web" },
  //     url: "calculator",
  //     Icon: Calculator
  // },
  {
    id: "navitem5",
    name: { es: "Contacto", en: "Contact", pt: "Contato", nl: "Contact" },
    url: "contact",
    Icon: Share2,
  },
];

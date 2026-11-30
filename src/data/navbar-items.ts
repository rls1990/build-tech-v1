import type { IconType } from "react-icons";
import { GoProjectSymlink } from "react-icons/go";
import { HiOutlineHome } from "react-icons/hi2";
import { IoShareSocialOutline } from "react-icons/io5";
import { MdOutlineCalculate } from "react-icons/md";
import { RiServiceLine } from "react-icons/ri";

interface NavItemType {
  id: string;
  name: { es: string; en: string; pt: string; nl: string };
  url: string;
  Icon?: IconType;
}

export const nav_items: NavItemType[] = [
  {
    id: "navitem1",
    name: { es: "Inicio", en: "Home", pt: "Começar", nl: "Begin" },
    url: "",
    Icon: HiOutlineHome,
  },
  {
    id: "navitem2",
    name: { es: "Servicios", en: "Services", pt: "Serviços", nl: "Diensten" },
    url: "services",
    Icon: RiServiceLine,
  },
  {
    id: "navitem3",
    name: { es: "Proyectos", en: "Projects", pt: "Projetos", nl: "Projecten" },
    url: "projects",
    Icon: GoProjectSymlink,
  },
  // {
  //     id: "navitem4",
  //     name: { es: "Calculadora Web", en: "Web calculator", pt: "Calculadora da Web" },
  //     url: "calculator",
  //     Icon: MdOutlineCalculate
  // },
  {
    id: "navitem5",
    name: { es: "Contacto", en: "Contact", pt: "Contato", nl: "Contact" },
    url: "contact",
    Icon: IoShareSocialOutline,
  },
];

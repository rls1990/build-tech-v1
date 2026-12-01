import type { HomeLocale } from "./home";

interface ContactContent {
  title: string;
  description: string;
  channelsTitle: string;
  email: string;
  phone: string;
  whatsapp: string;
  facebook: string;
  projectsAction: string;
}

export const contactContent = {
  es: {
    title: "Hablemos de tu proyecto",
    description: "Cuéntanos qué quieres crear o mejorar y conversemos sobre las necesidades de tu negocio.",
    channelsTitle: "Elige cómo contactarnos",
    email: "Correo electrónico",
    phone: "Teléfono",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    projectsAction: "Ver proyectos",
  },
  en: {
    title: "Let's talk about your project",
    description: "Tell us what you want to create or improve, and let's discuss your business needs.",
    channelsTitle: "Choose how to contact us",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    projectsAction: "View projects",
  },
} satisfies Record<HomeLocale, ContactContent>;

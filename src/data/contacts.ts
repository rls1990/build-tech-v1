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
  eyebrow: string;
  intro: string;
  note: string;
  whatsappDetail: string;
  facebookDetail: string;
  other: string;
  preparationTitle: string;
  preparation: string[];
}

export const contactContent = {
  es: {
    eyebrow: "Contacto",
    intro: "Estamos aquí para escucharte",
    note: "Elige el canal que prefieras y cuéntanos un poco sobre tu idea. Te ayudaremos a encontrar el siguiente paso.",
    whatsappDetail: "Envíanos un mensaje",
    facebookDetail: "Visita nuestra página",
    other: "¿Buscas inspiración?",
    preparationTitle: "Para empezar, cuéntanos",
    preparation: ["Qué hace tu negocio", "Qué te gustaría crear o mejorar", "Qué objetivos tienes en mente"],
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
    eyebrow: "Contact",
    intro: "We’re here to listen",
    note: "Choose the channel you prefer and tell us a little about your idea. We’ll help you find the next step.",
    whatsappDetail: "Send us a message",
    facebookDetail: "Visit our page",
    other: "Looking for inspiration?",
    preparationTitle: "To get started, tell us",
    preparation: ["What your business does", "What you want to create or improve", "What goals you have in mind"],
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

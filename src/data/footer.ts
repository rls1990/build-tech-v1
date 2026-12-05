import type { HomeLocale } from "./home";

interface FooterContent {
  description: string;
  navigation: string;
  contact: string;
  cta: string;
  action: string;
  copyright: string;
}

export const footerContent = {
  es: {
    description: "Diseñamos y desarrollamos soluciones web para ayudar a tu negocio a avanzar.",
    navigation: "Explora",
    contact: "Contacto",
    cta: "¿Tienes una idea en mente?",
    action: "Hablemos de tu proyecto",
    copyright: "Construido para tus ideas.",
  },
  en: {
    description: "We design and develop web solutions to help your business move forward.",
    navigation: "Explore",
    contact: "Contact",
    cta: "Have an idea in mind?",
    action: "Let's discuss your project",
    copyright: "Built for your ideas.",
  },
} satisfies Record<HomeLocale, FooterContent>;

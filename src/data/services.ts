import type { HomeLocale } from "./home";

interface ServicesContent {
  title: string;
  description: string;
  items: { id: string; title: string; description: string }[];
  contactTitle: string;
  contactAction: string;
}

export const servicesContent = {
  es: {
    title: "Soluciones web para tu negocio",
    description: "Creamos herramientas digitales adaptadas a lo que necesitas, desde una página de presentación hasta una aplicación a medida.",
    items: [
      { id: "websites", title: "Sitios web y landing pages", description: "Presenta tu empresa, tus servicios o una oferta con una web clara y adaptable a distintos dispositivos." },
      { id: "catalogs", title: "Catálogos digitales", description: "Muestra tus productos o servicios y facilita que tus clientes te consulten." },
      { id: "ecommerce", title: "Tiendas en línea", description: "Ofrece tus productos en internet con una tienda adaptada a las necesidades de tu negocio." },
      { id: "applications", title: "Aplicaciones web a medida", description: "Organiza procesos, información y tareas con herramientas diseñadas para tu equipo o tus clientes." },
      { id: "hosting-support", title: "Alojamiento y soporte", description: "Ponemos tu proyecto en línea y acordamos el mantenimiento y acompañamiento que necesites." },
    ],
    contactTitle: "Hablemos de lo que necesitas",
    contactAction: "Cuéntanos tu proyecto",
  },
  en: {
    title: "Web solutions for your business",
    description: "We create digital tools tailored to your needs, from a simple website to a custom application.",
    items: [
      { id: "websites", title: "Websites and landing pages", description: "Present your business, services, or an offer with a clear website that adapts to different devices." },
      { id: "catalogs", title: "Digital catalogs", description: "Showcase your products or services and make it easy for customers to get in touch." },
      { id: "ecommerce", title: "Online stores", description: "Offer your products online with a store adapted to your business needs." },
      { id: "applications", title: "Custom web applications", description: "Organize processes, information, and tasks with tools designed for your team or customers." },
      { id: "hosting-support", title: "Hosting and support", description: "We put your project online and agree on the maintenance and support you need." },
    ],
    contactTitle: "Let's talk about what you need",
    contactAction: "Tell us about your project",
  },
} satisfies Record<HomeLocale, ServicesContent>;

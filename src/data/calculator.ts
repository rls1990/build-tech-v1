import type { HomeLocale } from "./home";

interface CalculatorContent {
  title: string;
  description: string;
  types: { id: string; label: string; description: string }[];
  steps: { project: string; details: string; features: string; result: string };
  customQuote: string;
  estimateDisclaimer: string;
  contactAction: string;
}

export const calculatorContent = {
  es: {
    title: "Calcula una inversión orientativa",
    description: "Cuéntanos qué necesitas y obtén una idea aproximada del coste de tu proyecto en USD.",
    types: [
      { id: "landing", label: "Landing page", description: "Presenta una oferta en una sola página." },
      { id: "corporate", label: "Web corporativa", description: "Presenta tu empresa y sus servicios." },
      { id: "catalog", label: "Catálogo digital", description: "Muestra tus productos y recibe consultas." },
      { id: "ecommerce", label: "Tienda en línea", description: "Ofrece tus productos para vender en internet." },
      { id: "custom", label: "Aplicación web a medida", description: "Crea una herramienta para los procesos de tu negocio." },
    ],
    steps: { project: "¿Qué necesitas?", details: "Cuéntanos el tamaño de tu proyecto", features: "¿Qué necesitas que haga?", result: "Tu estimación" },
    customQuote: "Necesitamos conocer un poco más tu proyecto para preparar una propuesta personalizada.",
    estimateDisclaimer: "Esta estimación es orientativa. El presupuesto final se define después de revisar tu proyecto.",
    contactAction: "Consultar mi proyecto",
  },
  en: {
    title: "Get an indicative estimate",
    description: "Tell us what you need and get an approximate idea of your project's cost in USD.",
    types: [
      { id: "landing", label: "Landing page", description: "Present an offer on a single page." },
      { id: "corporate", label: "Business website", description: "Introduce your business and its services." },
      { id: "catalog", label: "Digital catalog", description: "Showcase your products and receive inquiries." },
      { id: "ecommerce", label: "Online store", description: "Offer your products for sale online." },
      { id: "custom", label: "Custom web application", description: "Create a tool for your business processes." },
    ],
    steps: { project: "What do you need?", details: "Tell us about your project size", features: "What should it do?", result: "Your estimate" },
    customQuote: "We need to learn a little more about your project before preparing a tailored proposal.",
    estimateDisclaimer: "This estimate is indicative. Your final quote will be prepared after we review your project.",
    contactAction: "Discuss my project",
  },
} satisfies Record<HomeLocale, CalculatorContent>;

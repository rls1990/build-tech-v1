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

// La calculadora recoge necesidades; los precios se añadirán cuando estén aprobados.
export const calculatorUI = {
  es: {
    eyebrow: "Planifica tu proyecto", notice: "Cuéntanos qué necesitas para consultar una estimación orientativa cuando esté disponible o solicitar una propuesta personalizada.", estimateTitle: "Estimación orientativa", estimateDevelopment: "Desarrollo inicial", emailEstimate: "Estimación orientativa del desarrollo inicial",
    step: "Paso", of: "de", next: "Continuar", back: "Volver", result: "Ver resumen", restart: "Empezar de nuevo", choose: "Elige una opción para continuar.",
    size: "¿Qué tamaño tendrá?", sections: ["Hasta 5 secciones o páginas", "Necesito más", "No lo sé todavía"], products: ["Hasta 20 productos", "Más de 20 productos", "No lo sé todavía"],
    languages: "¿En cuántos idiomas?", languageOptions: ["Un idioma", "Dos idiomas", "Tres o más", "No lo sé todavía"], translation: "¿Quién aportará las traducciones?", translationOptions: ["Yo aporto los textos", "Necesito ayuda", "No lo sé todavía"],
    updates: "¿Quién actualizará el contenido?", updateOptions: ["Lab BuildTech", "Quiero actualizarlo yo", "No lo sé todavía"], updateHint: "Si quieres actualizarlo tú, necesitaremos una forma de administrar el contenido.",
    features: "¿Qué necesitas que haga?", featureOptions: ["Recibir consultas por formulario", "Gestionar reservas o citas", "Aceptar pagos en línea", "Gestionar entregas"], unsure: "No estoy seguro", support: "¿Necesitas ayuda con alojamiento y soporte?", supportOptions: ["Sí", "No", "No lo sé todavía"],
    summary: "Resumen de tu proyecto", noFeatures: "Ninguna seleccionada", quote: "Presupuesto personalizado", development: "Desarrollo inicial: por consultar", recurring: "Alojamiento, soporte y costes de terceros: por consultar", sendEmail: "Consultar por correo", sendWhatsapp: "Consultar por WhatsApp", contact: "Ver canales de contacto", copy: "Copiar resumen", copied: "Resumen copiado", copyFailed: "No se pudo copiar. Selecciona el texto del resumen para copiarlo.", noJs: "Para completar el cuestionario, activa JavaScript. También puedes contactarnos directamente.",
  },
  en: {
    eyebrow: "Plan your project", notice: "Tell us what you need to get an indicative estimate when available or request a tailored proposal.", estimateTitle: "Indicative estimate", estimateDevelopment: "Initial development", emailEstimate: "Indicative estimate for initial development",
    step: "Step", of: "of", next: "Continue", back: "Back", result: "View summary", restart: "Start over", choose: "Choose an option to continue.",
    size: "How large will it be?", sections: ["Up to 5 sections or pages", "I need more", "I don't know yet"], products: ["Up to 20 products", "More than 20 products", "I don't know yet"],
    languages: "How many languages?", languageOptions: ["One language", "Two languages", "Three or more", "I don't know yet"], translation: "Who will provide the translations?", translationOptions: ["I'll provide the text", "I need help", "I don't know yet"],
    updates: "Who will update the content?", updateOptions: ["Lab BuildTech", "I want to update it myself", "I don't know yet"], updateHint: "If you want to update it yourself, we will need a way to manage the content.",
    features: "What should it do?", featureOptions: ["Receive inquiries through a form", "Manage bookings or appointments", "Accept online payments", "Manage deliveries"], unsure: "I'm not sure", support: "Do you need help with hosting and support?", supportOptions: ["Yes", "No", "I don't know yet"],
    summary: "Your project summary", noFeatures: "None selected", quote: "Tailored proposal", development: "Initial development: price on request", recurring: "Hosting, support, and third-party costs: price on request", sendEmail: "Ask by email", sendWhatsapp: "Ask on WhatsApp", contact: "View contact options", copy: "Copy summary", copied: "Summary copied", copyFailed: "Could not copy. Select the summary text to copy it.", noJs: "Enable JavaScript to complete the questionnaire. You can also contact us directly.",
  },
} as const;

/** Precios en USD para el desarrollo inicial. Un número representa un precio fijo. */
export type Price = number | { min: number; max: number };
export type PricedProject = "landing" | "corporate" | "catalog" | "ecommerce";
export type PricedFeature = "form" | "appointments" | "onlinePayments" | "delivery";
export interface ProjectPricing {
  /** Incluye el tamaño básico, un idioma y contenido actualizado por Lab BuildTech. */
  base?: Price;
  /** Suplemento para la opción «necesito más» o «más de 20 productos». */
  largerSize?: Price;
  /** Suplemento para idiomas adicionales; no incluye traducción. */
  twoLanguages?: Price;
  threeOrMoreLanguages?: Price;
  /** Suplemento para que el cliente pueda actualizar el contenido. */
  selfManagedContent?: Price;
  /** Usa 0 explícitamente para indicar que una función está incluida. */
  features?: Partial<Record<PricedFeature, Price>>;
}

// Agrega solo tarifas aprobadas. Si falta una tarifa necesaria se solicita consulta.
// Ejemplo: landing: { base: { min: 300, max: 500 }, features: { form: 0 } }
// Los valores de este ejemplo son ilustrativos y no se aplican mientras esté comentado.
export const calculatorPricing: Partial<Record<PricedProject, ProjectPricing>> = {
};

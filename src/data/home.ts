/** Textos propuestos para la nueva página de inicio. */
export type HomeLocale = "es" | "en";

interface HomeContent {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    contactAction: string;
    projectsAction: string;
  };
  services: {
    title: string;
    description: string;
    items: { title: string; description: string }[];
    action: string;
  };
  projects: { title: string; description: string; action: string };
  process: {
    title: string;
    description: string;
    steps: { title: string; description: string }[];
  };
  calculator: { title: string; description: string; action: string };
  contact: { title: string; description: string; action: string };
}

export const homeContent = {
  es: {
    hero: {
      eyebrow: "Desarrollo web para tu negocio",
      title: "Tu negocio tiene una idea. Hagámosla realidad en la web.",
      description: "En Lab BuildTech creamos sitios y aplicaciones web adaptados a las necesidades de tu negocio. Te acompañamos desde la primera conversación hasta la puesta en marcha.",
      contactAction: "Cuéntanos tu proyecto",
      projectsAction: "Ver proyectos",
    },
    services: {
      title: "Una solución para cada necesidad",
      description: "Tanto si quieres presentar tu negocio como mejorar su forma de trabajar, te ayudamos a encontrar una solución adecuada.",
      items: [
        { title: "Sitios web y landing pages", description: "Presenta tu negocio, tus servicios o una oferta con una web clara y adaptable." },
        { title: "Catálogos y tiendas en línea", description: "Muestra tus productos, recibe consultas o vende en internet." },
        { title: "Aplicaciones web a medida", description: "Organiza información y procesos con herramientas adaptadas a tu forma de trabajar." },
        { title: "Alojamiento y soporte", description: "Ponemos tu proyecto en línea y ofrecemos acompañamiento después del lanzamiento, según tus necesidades." },
      ],
      action: "Conocer los servicios",
    },
    projects: {
      title: "Conoce nuestro trabajo",
      description: "Explora proyectos que muestran distintas formas de llevar una idea a la web.",
      action: "Ver proyectos",
    },
    process: {
      title: "De la idea a la puesta en marcha",
      description: "Trabajamos contigo para comprender lo que necesitas y definir el alcance del proyecto.",
      steps: [
        { title: "Conversamos", description: "Nos cuentas tu idea, tus objetivos y las necesidades de tu negocio." },
        { title: "Preparamos una propuesta", description: "Definimos una solución y acordamos el alcance antes de comenzar." },
        { title: "Desarrollamos", description: "Diseñamos y construimos el proyecto manteniendo la comunicación contigo." },
        { title: "Publicamos", description: "Ponemos el proyecto en línea y acordamos el acompañamiento posterior que necesites." },
      ],
    },
    calculator: {
      title: "Hazte una idea de la inversión",
      description: "Cuéntanos qué necesitas y obtén una estimación orientativa. El presupuesto final se prepara después de revisar tu proyecto.",
      action: "Calcular mi proyecto",
    },
    contact: {
      title: "Hablemos de tu proyecto",
      description: "Cuéntanos qué quieres crear o mejorar. Te ayudaremos a explorar una solución para tu negocio.",
      action: "Contactar",
    },
  },
  en: {
    hero: {
      eyebrow: "Web development for your business",
      title: "Your business has an idea. Let's bring it to the web.",
      description: "At Lab BuildTech, we create websites and web applications tailored to your business needs. We'll support you from the first conversation through launch.",
      contactAction: "Tell us about your project",
      projectsAction: "View projects",
    },
    services: {
      title: "A solution for every need",
      description: "Whether you want to introduce your business or improve how it works, we'll help you find a suitable solution.",
      items: [
        { title: "Websites and landing pages", description: "Present your business, services, or an offer with a clear, responsive website." },
        { title: "Online catalogs and stores", description: "Showcase your products, receive inquiries, or sell online." },
        { title: "Custom web applications", description: "Organize information and processes with tools adapted to the way you work." },
        { title: "Hosting and support", description: "We put your project online and offer support after launch based on your needs." },
      ],
      action: "Explore services",
    },
    projects: {
      title: "Explore our work",
      description: "Explore projects that show different ways to bring an idea to the web.",
      action: "View projects",
    },
    process: {
      title: "From idea to launch",
      description: "We work with you to understand your needs and define the scope of your project.",
      steps: [
        { title: "Let's talk", description: "Tell us about your idea, your goals, and what your business needs." },
        { title: "We prepare a proposal", description: "We define a solution and agree on the scope before work begins." },
        { title: "We build", description: "We design and develop the project while keeping in touch with you." },
        { title: "We launch", description: "We put your project online and agree on any ongoing support you need." },
      ],
    },
    calculator: {
      title: "Get an idea of the investment",
      description: "Tell us what you need and get an indicative estimate. Your final quote will be prepared after we review your project.",
      action: "Estimate my project",
    },
    contact: {
      title: "Let's talk about your project",
      description: "Tell us what you want to create or improve. We'll help you explore a solution for your business.",
      action: "Get in touch",
    },
  },
} satisfies Record<HomeLocale, HomeContent>;

import type { IconType } from "react-icons";
import {
  FaLaptopCode,
  FaRocket,
  FaTools,
  FaTachometerAlt,
} from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { SiStrapi } from "react-icons/si";

export interface Service {
  id: string;
  title: string;
  description: string;
  Icon: IconType;
  iconColor: string;
}

interface ServiceDataType {
  es: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    services: Service[];
  };
  pt: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    services: Service[];
  };
  en: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    services: Service[];
  };
  nl: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    services: Service[];
  };
}

export const service_data: ServiceDataType = {
  es: {
    hero: {
      title: "Servicios de Desarrollo Web Moderno.",
      subtitle:
        "Combinamos tecnología de punta con la pasión por la innovación para construir soluciones digitales que marcan la diferencia.",
      img_url: "/services/bg-hero.jpg",
      text_services_link: "Ver Servicios",
      text_projects_link: "Ver Proyectos",
    },
    services: [
      {
        id: "desarrollo_web",
        title: "Desarrollo de Aplicaciones Web Dinámicas con React & Next.js",
        description:
          "Creamos aplicaciones web complejas, desde paneles de control hasta plataformas de e-commerce. Con Next.js, garantizamos tiempos de carga mínimos y la mejor optimización para SEO, asegurando que tu sitio sea visible y eficiente.",
        Icon: FaLaptopCode,
        iconColor: "#4F46E5",
      },
      {
        id: "sitios_rapidos",
        title: "Sitios Web Ultra-rápidos con Astro",
        description:
          "Si tu proyecto necesita la máxima velocidad, Astro es la respuesta. Desarrollamos sitios estáticos increíblemente rápidos, perfectos para blogs, portfolios o landing pages, que ofrecen una experiencia de usuario fluida y un rendimiento inigualable.",
        Icon: FaRocket,
        iconColor: "#FF3E00",
      },
      {
        id: "diseno_tailwind",
        title: "Diseño Profesional y Responsivo con Tailwind CSS",
        description:
          "Cada uno de nuestros proyectos tiene un diseño único. Usamos Tailwind CSS para construir interfaces visualmente atractivas y que se adaptan perfectamente a cualquier pantalla, proporcionando una experiencia coherente en dispositivos móviles, tablets y ordenadores.",
        Icon: MdDesignServices,
        iconColor: "#38BDF8",
      },
      {
        id: "gestion_contenido",
        title: "Gestión de Contenido con Strapi (CMS Headless)",
        description:
          "Te entregamos el poder de actualizar tu propio contenido. Con Strapi, administras textos, imágenes y productos de manera intuitiva y segura, sin necesidad de conocimientos técnicos. Es la solución perfecta para un control total y una flexibilidad sin precedentes.",
        Icon: SiStrapi,
        iconColor: "#2F855A",
      },
      {
        id: "mantenimiento_soporte",
        title: "Mantenimiento y Soporte",
        description:
          "Mantén tu sitio web seguro, actualizado y funcionando sin problemas. Ofrecemos paquetes de soporte técnico y mantenimiento regular para asegurar que tu plataforma esté siempre en óptimas condiciones, permitiéndote concentrarte en tu negocio.",
        Icon: FaTools,
        iconColor: "#2563EB",
      },
      {
        id: "optimizacion_seo",
        title: "Optimización de Rendimiento y SEO",
        description:
          "Ayudamos a que tu sitio web sea más rápido y visible. Realizamos auditorías y optimizaciones para mejorar la velocidad de carga, la experiencia de usuario y el posicionamiento en motores de búsqueda, atrayendo más tráfico orgánico a tu sitio.",
        Icon: FaTachometerAlt,
        iconColor: "#10B981",
      },
    ],
  },
  pt: {
    hero: {
      title: "Serviços modernos de desenvolvimento da web.",
      subtitle:
        "Combinamos a tecnologia de ponta com a paixão pela inovação para criar soluções digitais que fazem a diferença.",
      img_url: "/services/bg-hero.jpg",
      text_services_link: "Veja serviços",
      text_projects_link: "Ver Projetos",
    },
    services: [
      {
        id: "desarrollo_web",
        title:
          "Desenvolvimento de Aplicações Web Dinâmicas com React & Next.js",
        description:
          "Construímos aplicações web complexas, desde painéis de controle até plataformas de comércio eletrônico. Com Next.js, garantimos tempos mínimos de carregamento e a melhor otimização para SEO, garantindo que seu site seja visível e eficiente.",
        Icon: FaLaptopCode,
        iconColor: "#4F46E5",
      },
      {
        id: "sitios_rapidos",
        title: "Sites Ultra-rápidos com Astro",
        description:
          "Se o seu projeto precisa de máxima velocidade, Astro é a resposta. Desenvolvemos sites estáticos incrivelmente rápidos, perfeitos para blogs, portfólios ou landing pages, oferecendo uma experiência do usuário fluida e desempenho incomparável.",
        Icon: FaRocket,
        iconColor: "#FF3E00",
      },
      {
        id: "diseno_tailwind",
        title: "Design Profissional e Responsivo com Tailwind CSS",
        description:
          "Cada um de nossos projetos tem um design único. Usamos Tailwind CSS para construir interfaces visualmente atraentes que se adaptam perfeitamente a qualquer tela, proporcionando uma experiência consistente em dispositivos móveis, tablets e computadores.",
        Icon: MdDesignServices,
        iconColor: "#38BDF8",
      },
      {
        id: "gestion_contenido",
        title: "Gestão de Conteúdo com Strapi (CMS Headless)",
        description:
          "Damos a você o poder de atualizar seu próprio conteúdo. Com Strapi, você gerencia textos, imagens e produtos de forma intuitiva e segura, sem necessidade de conhecimentos técnicos. É a solução perfeita para controle total e flexibilidade sem precedentes.",
        Icon: SiStrapi,
        iconColor: "#2F855A",
      },
      {
        id: "mantenimiento_soporte",
        title: "Manutenção e Suporte",
        description:
          "Mantenha seu site seguro, atualizado e funcionando sem problemas. Oferecemos pacotes de suporte técnico e manutenção regular para garantir que sua plataforma esteja sempre em perfeitas condições, permitindo que você se concentre no seu negócio.",
        Icon: FaTools,
        iconColor: "#2563EB",
      },
      {
        id: "optimizacion_seo",
        title: "Otimização de Desempenho e SEO",
        description:
          "Ajudamos sua site a ser mais rápido e visível. Realizamos auditorias e otimizações para melhorar a velocidade de carregamento, a experiência do usuário e o posicionamento em motores de busca, atraindo mais tráfego orgânico para seu site.",
        Icon: FaTachometerAlt,
        iconColor: "#10B981",
      },
    ],
  },
  en: {
    hero: {
      title: "Modern Web Development Services.",
      subtitle:
        "We combine cutting-edge technology with the passion for innovation to build digital solutions that make a difference.",
      img_url: "/services/bg-hero.jpg",
      text_services_link: "View Services",
      text_projects_link: "View Projects",
    },
    services: [
      {
        id: "web_development",
        title: "Dynamic Web Application Development with React & Next.js",
        description:
          "We build complex web applications, from dashboards to e-commerce platforms. With Next.js, we guarantee minimal load times and the best SEO optimization, ensuring your site is visible and efficient.",
        Icon: FaLaptopCode,
        iconColor: "#4F46E5",
      },
      {
        id: "ultra_fast_sites",
        title: "Ultra-fast Websites with Astro",
        description:
          "If your project needs maximum speed, Astro is the answer. We develop incredibly fast static sites, perfect for blogs, portfolios, or landing pages, offering a smooth user experience and unbeatable performance.",
        Icon: FaRocket,
        iconColor: "#FF3E00",
      },
      {
        id: "responsive_design",
        title: "Professional and Responsive Design with Tailwind CSS",
        description:
          "Each of our projects has a unique design. We use Tailwind CSS to build visually appealing interfaces that adapt perfectly to any screen, providing a consistent experience on mobile devices, tablets, and desktops.",
        Icon: MdDesignServices,
        iconColor: "#38BDF8",
      },
      {
        id: "content_management",
        title: "Content Management with Strapi (Headless CMS)",
        description:
          "We empower you to update your own content. With Strapi, you manage texts, images, and products intuitively and securely without technical knowledge. It’s the perfect solution for full control and unprecedented flexibility.",
        Icon: SiStrapi,
        iconColor: "#2F855A",
      },
      {
        id: "maintenance_support",
        title: "Maintenance and Support",
        description:
          "Keep your website secure, updated, and running smoothly. We offer technical support and regular maintenance packages to ensure your platform is always in optimal condition, allowing you to focus on your business.",
        Icon: FaTools,
        iconColor: "#2563EB",
      },
      {
        id: "performance_seo_optimization",
        title: "Performance and SEO Optimization",
        description:
          "We help make your website faster and more visible. We perform audits and optimizations to improve load speed, user experience, and search engine rankings, attracting more organic traffic to your site.",
        Icon: FaTachometerAlt,
        iconColor: "#10B981",
      },
    ],
  },
  nl: {
    hero: {
      title: "Moderne Webontwikkelingsdiensten.",
      subtitle:
        "We combineren geavanceerde technologie met passie voor innovatie om digitale oplossingen te creëren die het verschil maken.",
      img_url: "/services/bg-hero.jpg",
      text_services_link: "Bekijk Diensten",
      text_projects_link: "Bekijk Projecten",
    },
    services: [
      {
        id: "desarrollo_web",
        title: "Ontwikkeling van Dynamische Webapplicaties met React & Next.js",
        description:
          "We creëren complexe webapplicaties, van dashboards tot e-commerce platforms. Met Next.js garanderen we minimale laadtijden en de beste SEO-optimalisatie, zodat je site zichtbaar en efficiënt is.",
        Icon: FaLaptopCode,
        iconColor: "#4F46E5",
      },
      {
        id: "sitios_rapidos",
        title: "Ultrasnelle Websites met Astro",
        description:
          "Heeft je project maximale snelheid nodig? Astro is het antwoord. We ontwikkelen ongelooflijk snelle statische sites, perfect voor blogs, portfolio’s of landingspagina’s, die een soepele gebruikerservaring en ongeëvenaarde prestaties bieden.",
        Icon: FaRocket,
        iconColor: "#FF3E00",
      },
      {
        id: "diseno_tailwind",
        title: "Professioneel en Responsief Ontwerp met Tailwind CSS",
        description:
          "Elk van onze projecten heeft een uniek ontwerp. We gebruiken Tailwind CSS om visueel aantrekkelijke interfaces te bouwen die perfect passen op elk scherm, en zorgen voor een consistente ervaring op mobiele apparaten, tablets en computers.",
        Icon: MdDesignServices,
        iconColor: "#38BDF8",
      },
      {
        id: "gestion_contenido",
        title: "Contentbeheer met Strapi (Headless CMS)",
        description:
          "We geven je de kracht om je eigen content bij te werken. Met Strapi beheer je teksten, afbeeldingen en producten intuïtief en veilig, zonder technische kennis. Het is de perfecte oplossing voor volledige controle en ongekende flexibiliteit.",
        Icon: SiStrapi,
        iconColor: "#2F855A",
      },
      {
        id: "mantenimiento_soporte",
        title: "Onderhoud en Ondersteuning",
        description:
          "Houd je website veilig, up-to-date en probleemloos werkend. We bieden technische ondersteuning en regelmatige onderhoudspakketten om ervoor te zorgen dat je platform altijd in topconditie is, zodat jij je op je bedrijf kunt concentreren.",
        Icon: FaTools,
        iconColor: "#2563EB",
      },
      {
        id: "optimizacion_seo",
        title: "Prestatie en SEO optimalisatie",
        description:
          "We helpen je site sneller en zichtbaarder te maken. We voeren audits en optimalisaties uit om de laadtijd, gebruikerservaring en zoekmachinepositie te verbeteren, waardoor je meer organisch verkeer aantrekt.",
        Icon: FaTachometerAlt,
        iconColor: "#10B981",
      },
    ],
  },
};

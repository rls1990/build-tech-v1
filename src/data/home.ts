import type { IconType } from "react-icons";
import { FaBolt } from "react-icons/fa6";
import { IoRocketSharp } from "react-icons/io5";
import { MdDesignServices } from "react-icons/md";
import { SiStrapi } from "react-icons/si";

interface HomeDataType {
  es: {
    hero: HeroType;
    services_section: ServiceSectionType;
    projects_section: ProjectSectionType;
  };
  pt: {
    hero: HeroType;
    services_section: ServiceSectionType;
    projects_section: ProjectSectionType;
  };
  en: {
    hero: HeroType;
    services_section: ServiceSectionType;
    projects_section: ProjectSectionType;
  };
  nl: {
    hero: HeroType;
    services_section: ServiceSectionType;
    projects_section: ProjectSectionType;
  };
}

interface HeroType {
  title: string;
  subtitle: string;
  img_url: string;
  text_services_link: string;
  text_projects_link: string;
}

export interface ServiceSectionType {
  title: string;
  subtitle: string;
  text_services_link: string;
  list_services: {
    Icon: IconType;
    title: string;
    subtitle: string;
  }[];
}

export interface ProjectSectionType {
  title: string;
  subtitle: string;
  text_projects_link: string;
  list_projects: {
    name: string;
    url: string;
    techs: string[];
  }[];
}

export const home_data: HomeDataType = {
  es: {
    hero: {
      title: "Tu idea, nuestra innovación. Creamos el futuro de tu web.",
      subtitle:
        "Desarrollamos soluciones digitales ultra-rápidas, escalables y con un diseño impecable, utilizando las tecnologías más avanzadas del mercado.",
      img_url: "/home/bg-hero.jpg",
      text_services_link: "Ver Servicios",
      text_projects_link: "Ver Proyectos",
    },
    services_section: {
      title: "Soluciones tecnológicas a tu medida.",
      subtitle:
        "No solo programamos, construimos herramientas digitales que impulsan tu negocio. Nos especializamos en tecnologías que garantizan rendimiento y control.",
      text_services_link: "Ver Servicios",
      list_services: [
        {
          Icon: FaBolt,
          title: "Aplicaciones Web de Alto Rendimiento",
          subtitle: "Desarrollo dinámico con Next.js y React.",
        },
        {
          Icon: IoRocketSharp,
          title: "Sitios Web Estáticos Ultra Rápidos",
          subtitle: "Creación de blogs y portafolios con Astro.",
        },
        {
          Icon: MdDesignServices,
          title: "Diseño Profesional y Responsive",
          subtitle:
            "Interfaces modernas adaptadas a cualquier dispositivo con Tailwind CSS.",
        },
        {
          Icon: SiStrapi,
          title: "Gestión de Contenido sin límites",
          subtitle: "Te damos el control total de tu web con Strapi.",
        },
      ],
    },
    projects_section: {
      title: "Historias de éxito.",
      subtitle:
        "La mejor prueba de nuestro trabajo está en los resultados. Explora algunos de nuestros proyectos más recientes.",
      text_projects_link: "Ver Proyectos",
      list_projects: [
        {
          name: "Xpress Remodeling Services",
          url: "/projects/p1.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Currículum vitae personalizado",
          url: "/projects/p2.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Catálogo de Productos",
          url: "/projects/p3.jpg",
          techs: ["Nextjs", "react", "tailwindcss"],
        },
      ],
    },
  },
  pt: {
    hero: {
      title: "Sua ideia, nossa inovação. Criamos o futuro do seu site.",
      subtitle:
        "Desenvolvemos soluções digitais ultra-rápidas, escaláveis e com design impecável,  utilizando as tecnologias mais avançadas do mercado.",
      img_url: "/home/bg-hero.jpg",
      text_services_link: "Veja Serviços",
      text_projects_link: "Ver Proyectos",
    },
    services_section: {
      title: "Soluções tecnológicas sob medida.",
      subtitle:
        "Não apenas programamos, construímos ferramentas digitais que impulsionam o seu negócio. Somos especialistas em tecnologias que garantem desempenho e controle.",
      text_services_link: "Veja Serviços",
      list_services: [
        {
          Icon: FaBolt,
          title: "Aplicações Web de Alto Desempenho",
          subtitle: "Desenvolvimento dinâmico com Next.js e React.",
        },
        {
          Icon: IoRocketSharp,
          title: "Sites Web Estáticos Ultra Rápidos",
          subtitle: "Criação de blogs e portfólios com Astro.",
        },
        {
          Icon: MdDesignServices,
          title: "Design Profissional e Responsivo",
          subtitle:
            "Interfaces modernas adaptadas a qualquer dispositivo com Tailwind CSS.",
        },
        {
          Icon: SiStrapi,
          title: "Gestão de Conteúdo sem limites",
          subtitle: "Damos total controle do seu site com Strapi.",
        },
      ],
    },
    projects_section: {
      title: "Histórias de sucesso.",
      subtitle:
        "A melhor prova do nosso trabalho está nos resultados. Explore alguns dos nossos projetos mais recentes.",
      text_projects_link: "Ver Projetos",
      list_projects: [
        {
          name: "Xpress Remodeling Services",
          url: "/projects/p1.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Currículo personalizado",
          url: "/projects/p2.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Catálogo de Produtos",
          url: "/projects/p3.jpg",
          techs: ["Nextjs", "react", "tailwindcss"],
        },
      ],
    },
  },
  en: {
    hero: {
      title: "Your idea, our innovation. We create the future of your website.",
      subtitle:
        "We develop ultra fast, scalable digital solutions with impeccable design, using the most advanced technologies in the market.",
      img_url: "/home/bg-hero.jpg",
      text_services_link: "View Services",
      text_projects_link: "View Projects",
    },
    services_section: {
      title: "Tailored Technological Solutions.",
      subtitle:
        "We don't just code, we build digital tools that drive your business. We specialize in technologies that guarantee performance and control.",
      text_services_link: "View Services",
      list_services: [
        {
          Icon: FaBolt,
          title: "High-Performance Web Applications",
          subtitle: "Dynamic development with Next.js and React.",
        },
        {
          Icon: IoRocketSharp,
          title: "Ultra-Fast Static Websites",
          subtitle: "Creating blogs and portfolios with Astro.",
        },
        {
          Icon: MdDesignServices,
          title: "Professional and Responsive Design",
          subtitle:
            "Modern interfaces adapted to any device with Tailwind CSS.",
        },
        {
          Icon: SiStrapi,
          title: "Unlimited Content Management",
          subtitle: "We give you full control of your website with Strapi.",
        },
      ],
    },
    projects_section: {
      title: "Success Stories.",
      subtitle:
        "The best proof of our work is in the results. Explore some of our most recent projects.",
      text_projects_link: "View Projects",
      list_projects: [
        {
          name: "Xpress Remodeling Services",
          url: "/projects/p1.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Customized Resume",
          url: "/projects/p2.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Product Catalog",
          url: "/projects/p3.jpg",
          techs: ["Nextjs", "react", "tailwindcss"],
        },
      ],
    },
  },
  nl: {
    hero: {
      title: "Uw idee, onze innovatie. Wij creëren de toekomst van uw website.",
      subtitle:
        "Wij ontwikkelen razendsnelle, schaalbare en perfect ontworpen digitale oplossingen met behulp van de meest geavanceerde technologieën op de markt.",
      img_url: "/home/bg-hero.jpg",
      text_services_link: "Zie Diensten",
      text_projects_link: "Zie Projecten",
    },
    services_section: {
      title: "Technologische oplossingen op maat voor u.",
      subtitle:
        "Wij programmeren niet alleen; wij bouwen digitale tools die uw bedrijf vooruithelpen. We zijn gespecialiseerd in technologieën die prestaties en controle garanderen.",
      text_services_link: "Zie Diensten",
      list_services: [
        {
          Icon: FaBolt,
          title: "Hoogwaardige webapplicaties",
          subtitle: "Dynamische ontwikkeling met Next.js en React.",
        },
        {
          Icon: IoRocketSharp,
          title: "Ultrasnelle statische websites",
          subtitle: "Blogs en portfolio's maken met Astro.",
        },
        {
          Icon: MdDesignServices,
          title: "Professioneel en responsief ontwerp",
          subtitle:
            "Moderne interfaces aangepast aan elk apparaat met Tailwind CSS.",
        },
        {
          Icon: SiStrapi,
          title: "Contentbeheer zonder grenzen",
          subtitle: "Met Strapi krijgt u volledige controle over uw website.",
        },
      ],
    },
    projects_section: {
      title: "Succesverhalen.",
      subtitle:
        "Het beste bewijs van ons werk zijn de resultaten. Bekijk enkele van onze meest recente projecten.",
      text_projects_link: "Zie Projecten",
      list_projects: [
        {
          name: "Xpress Remodeling Services",
          url: "/projects/p1.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Gepersonaliseerde CV",
          url: "/projects/p2.jpg",
          techs: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        },
        {
          name: "Productcatalogus",
          url: "/projects/p3.jpg",
          techs: ["Nextjs", "react", "tailwindcss"],
        },
      ],
    },
  },
};

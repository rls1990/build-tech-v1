export interface ProjectType {
  id: string;
  title: string;
  resumen: string;
  description: string;
  tecnologies: string[];
  urlGithub?: string;
  urlDemo?: string;
  image: string;
}

interface ProjectDataTypeconst {
  es: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    projects: ProjectType[];
  };
  pt: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    projects: ProjectType[];
  };
  en: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    projects: ProjectType[];
  };
  nl: {
    hero: {
      title: string;
      subtitle: string;
      img_url: string;
      text_services_link: string;
      text_projects_link: string;
    };
    projects: ProjectType[];
  };
}

export const projects_data: ProjectDataTypeconst = {
  es: {
    hero: {
      title: "Nuestro Trabajo Habla por Nosotros.",
      subtitle:
        "Exploramos la fusión entre tecnología, funcionalidad y diseño. Estos son algunos de los proyectos que hemos ayudado a dar vida.",
      img_url: "/projects/bg-hero.png",
      text_services_link: "Ver Servicios",
      text_projects_link: "Ver Proyectos",
    },
    projects: [
      {
        id: "xpresser",
        title: "Xpress Remodeling Services",
        description:
          "Sitio web corporativo para Xpress Remodeling Services, una empresa especializada en la remodelación integral de interiores, baños, terrazas y más. Desarrollado con Next.js, React y Tailwind CSS, el sitio ofrece una experiencia moderna, rápida y responsiva, destacando los servicios personalizados y la calidad de sus proyectos. La plataforma presenta testimonios de clientes satisfechos, catálogo de servicios y una navegación intuitiva que refleja profesionalismo y compromiso con la renovación del hogar.",
        resumen:
          "Sitio web corporativo para Xpress Remodeling Services, especializado en remodelaciones de interiores, baños y terrazas. Desarrollado con Next.js, React y Tailwind CSS, ofrece una experiencia moderna, rápida y responsiva que destaca la calidad del servicio y la satisfacción de los clientes.",
        urlDemo: "https://xpresser.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p1.jpg",
      },
      {
        id: "roilandev-v1",
        title: "Currículum vitae personalizado",
        description:
          "Sitio web de currículum interactivo diseñado para un programador web, desarrollado con Next.js, React, Tailwind CSS y Framer Motion. Esta plataforma combina una interfaz moderna y visualmente impactante con animaciones fluidas que realzan la experiencia del usuario. Presenta de manera clara y organizada las habilidades técnicas, la trayectoria profesional y los proyectos destacados, facilitando a los reclutadores y empleadores potenciales una navegación ágil y atractiva que refleja profesionalismo y creatividad en el desarrollo web.",
        resumen:
          "Sitio web de currículum para programador web, desarrollado con Next.js, React, Tailwind CSS y Framer Motion. Presenta habilidades, experiencia y proyectos con una interfaz moderna y animaciones fluidas. Facilita una navegación atractiva y profesional para reclutadores y empleadores.",
        urlGithub: "https://github.com/rls1990/roilandev-v1.git",
        urlDemo: "https://roilandev.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p2.jpg",
      },
      {
        id: "store-front-dropshipping",
        title: "Catálogo de Productos",
        description:
          "Este proyecto, desarrollado con Next.js y React, utiliza Tailwind CSS para ofrecer un diseño moderno, limpio y totalmente responsivo. Consiste en un catálogo digital de productos que permite a los usuarios explorar y filtrar fácilmente artículos por diferentes criterios y categorías. La plataforma incluye un carrito de compras interactivo donde los usuarios pueden agregar productos y, al finalizar, enviar su pedido directamente por correo electrónico. Gracias a la combinación de Next.js y React, la aplicación garantiza un rendimiento óptimo y una experiencia de usuario fluida, mientras que Tailwind CSS facilita una interfaz atractiva y adaptable a cualquier dispositivo.",
        resumen:
          "Proyecto con Next.js, React y Tailwind CSS que ofrece un catálogo digital responsivo con filtros por criterios y categorías, carrito de compras y envío de pedidos por correo electrónico, garantizando rendimiento y experiencia de usuario óptimos",
        urlGithub: "https://github.com/rls1990/store-front-dropshipping.git",
        urlDemo: "https://storealdinho.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p3.jpg",
      },
      {
        id: "notas-estudiantes",
        title: "Notas Estudiantes",
        description:
          "Proyecto desarrollado en Next.js para gestionar las calificaciones de estudiantes en una escuela secundaria básica. La aplicación permite administrar boletas de notas, altas y bajas de estudiantes, control de graduados y otros procesos académicos relacionados, facilitando una gestión escolar eficiente y centralizada con una interfaz moderna y responsiva.",
        resumen:
          "Aplicación web en Next.js para la gestión integral de notas y administración estudiantil en escuela secundaria básica, incluyendo boletas, altas, bajas y graduaciones.",
        urlGithub:
          "https://github.com/BigCatalyst/notas_estudiantes_front_next.git",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p4.jpg",
      },
      {
        id: "mirelis-nail-front",
        title: "Mirelis Nail Front",
        description:
          "Catálogo digital interactivo diseñado para un negocio especializado en servicios de manicura. Este proyecto integral abarcó el desarrollo de una sólida arquitectura cliente-servidor, garantizando una experiencia de usuario ágil y una gestión eficiente del contenido.",
        resumen:
          "Catálogo digital interactivo para un negocio de manicura, con arquitectura servidor-cliente que garantiza buena experiencia de usuario y gestión eficiente del contenido.",
        tecnologies: ["react", "axios", "mui"],
        urlGithub: "https://github.com/rls1990/CatalogoMirelysNails.git",
        image: "/projects/p5.jpg",
      },
      {
        id: "mirelis-nail-api",
        title: "Mirelis Nail API",
        description:
          "La API usa JWT (JSON Web Token) para verificar quién es el usuario de forma segura y sencilla. Cuando alguien inicia sesión con su usuario y contraseña, el servidor crea un token especial que guarda información sobre esa persona. Ese token se envía al usuario y debe enviarlo en cada petición que haga para probar que está autorizado. El servidor revisa ese token para permitir o negar el acceso a partes protegidas de la aplicación. Esto asegura que solo usuarios que hayan iniciado sesión puedan hacer cambios o ver información privada, sin necesidad de guardar sesiones en el servidor, haciendo el sistema más rápido y seguro. Además, MongoDB almacena los datos de los usuarios y Express se encarga de recibir y responder a las peticiones usando ese token para la seguridad.",
        resumen:
          "La API usa Express y MongoDB para gestionar de manera sencilla y segura un catálogo de servicios de manicura, permitiendo crear, leer, actualizar y borrar datos. Además, integra autenticación con JWT para controlar el acceso a funciones protegidas.",
        tecnologies: ["mongodb", "express"],
        urlGithub: "https://github.com/rls1990/ApiMirelysNails.git",
        image: "/projects/p6.jpg",
      },
      {
        id: "formulario-medico",
        title: "Formulario Médico",
        description:
          "Aplicación web innovadora destinada al registro detallado de la historia clínica de múltiples pacientes. Esta plataforma proporciona a los profesionales de la salud una herramienta intuitiva y segura para gestionar, actualizar y consultar la información médica de sus pacientes de forma ágil y eficiente, optimizando así la atención y el seguimiento médico.",
        resumen:
          "Aplicación web para el registro y gestión segura y ágil de la historia clínica de pacientes, optimizando la atención médica.",
        tecnologies: ["react", "mongodb", "express"],
        urlGithub: "https://github.com/rls1990/formulario-medico.git",
        image: "/projects/p7.jpg",
      },
    ],
  },
  pt: {
    hero: {
      title: "Nosso trabalho fala por nós.",
      subtitle:
        "Exploramos a fusão entre tecnologia, funcionalidade e design. Esses são alguns dos projetos que ajudamos a dar vida.",
      img_url: "/projects/bg-hero.png",
      text_services_link: "Veja serviços",
      text_projects_link: "Ver Proyectos",
    },
    projects: [
      {
        id: "xpresser",
        title: "Xpress Remodeling Services",
        description:
          "Site corporativo para a Xpress Remodeling Services, uma empresa especializada em remodelação integral de interiores, banheiros, terraços e mais. Desenvolvido com Next.js, React e Tailwind CSS, o site oferece uma experiência moderna, rápida e responsiva, destacando os serviços personalizados e a qualidade de seus projetos. A plataforma apresenta depoimentos de clientes satisfeitos, catálogo de serviços e uma navegação intuitiva que reflete profissionalismo e compromisso com a renovação do lar.",
        resumen:
          "Site corporativo para a Xpress Remodeling Services, especializada em remodelações de interiores, banheiros e terraços. Desenvolvido com Next.js, React e Tailwind CSS, oferece uma experiência moderna, rápida e responsiva que destaca a qualidade do serviço e a satisfação dos clientes.",
        urlDemo: "https://xpresser.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p1.jpg",
      },
      {
        id: "roilandev-v1",
        title: "Currículo personalizado",
        description:
          "Site de currículo interativo projetado para um programador web, desenvolvido com Next.js, React, Tailwind CSS e Framer Motion. Esta plataforma combina uma interface moderna e visualmente impactante com animações fluidas que realçam a experiência do usuário. Apresenta de maneira clara e organizada as habilidades técnicas, a trajetória profissional e os projetos destacados, facilitando para recrutadores e empregadores potenciais uma navegação ágil e atrativa que reflete profissionalismo e criatividade no desenvolvimento web.",
        resumen:
          "Site de currículo para programador web, desenvolvido com Next.js, React, Tailwind CSS e Framer Motion. Apresenta habilidades, experiência e projetos com uma interface moderna e animações fluidas. Facilita uma navegação atrativa e profissional para recrutadores e empregadores.",
        urlGithub: "https://github.com/rls1990/roilandev-v1.git",
        urlDemo: "https://roilandev.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p2.jpg",
      },
      {
        id: "store-front-dropshipping",
        title: "Catálogo de Produtos",
        description:
          "Este projeto, desenvolvido com Next.js e React, utiliza Tailwind CSS para oferecer um design moderno, limpo e totalmente responsivo. Consiste em um catálogo digital de produtos que permite aos usuários explorar e filtrar facilmente artigos por diferentes critérios e categorias. A plataforma inclui um carrinho de compras interativo onde os usuários podem adicionar produtos e, ao finalizar, enviar seu pedido diretamente por e-mail. Graças à combinação de Next.js e React, a aplicação garante um desempenho ideal e uma experiência de usuário fluida, enquanto o Tailwind CSS facilita uma interface atrativa e adaptável a qualquer dispositivo.",
        resumen:
          "Projeto com Next.js, React e Tailwind CSS que oferece um catálogo digital responsivo com filtros por critérios e categorias, carrinho de compras e envio de pedidos por e-mail, garantindo desempenho e experiência de usuário ideais.",
        urlGithub: "https://github.com/rls1990/store-front-dropshipping.git",
        urlDemo: "https://storealdinho.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p3.jpg",
      },
      {
        id: "notas-estudiantes",
        title: "Notas Estudantis",
        description:
          "Projeto desenvolvido em Next.js para gerenciar as notas de estudantes em uma escola secundária básica. A aplicação permite administrar boletins de notas, altas e baixas de estudantes, controle de graduados e outros processos acadêmicos relacionados, facilitando uma gestão escolar eficiente e centralizada com uma interface moderna e responsiva.",
        resumen:
          "Aplicação web em Next.js para a gestão integral de notas e administração estudantil em escola secundária básica, incluindo boletins, altas, baixas e graduações.",
        urlGithub:
          "https://github.com/BigCatalyst/notas_estudiantes_front_next.git",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p4.jpg",
      },
      {
        id: "mirelis-nail-front",
        title: "Mirelis Nail Front",
        description:
          "Catálogo digital interativo projetado para um negócio especializado em serviços de manicure. Este projeto integral abrangeu o desenvolvimento de uma sólida arquitetura cliente-servidor, garantindo uma experiência de usuário ágil e uma gestão eficiente do conteúdo.",
        resumen:
          "Catálogo digital interativo para um negócio de manicure, com arquitetura servidor-cliente que garante boa experiência de usuário e gestão eficiente do conteúdo.",
        tecnologies: ["react", "axios", "mui"],
        urlGithub: "https://github.com/rls1990/CatalogoMirelysNails.git",
        image: "/projects/p5.jpg",
      },
      {
        id: "mirelis-nail-api",
        title: "Mirelis Nail API",
        description:
          "A API usa JWT (JSON Web Token) para verificar quem é o usuário de forma segura e simples. Quando alguém inicia sessão com seu usuário e senha, o servidor cria um token especial que guarda informação sobre essa pessoa. Esse token é enviado ao usuário e deve ser enviado em cada solicitação que fizer para provar que está autorizado. O servidor revisa esse token para permitir ou negar o acesso a partes protegidas da aplicação. Isso assegura que apenas usuários que tenham iniciado sessão possam fazer mudanças ou ver informação privada, sem necessidade de guardar sessões no servidor, tornando o sistema mais rápido e seguro. Além disso, o MongoDB armazena os dados dos usuários e o Express se encarrega de receber e responder às solicitações usando esse token para a segurança.",
        resumen:
          "A API usa Express e MongoDB para gerenciar de maneira simples e segura um catálogo de serviços de manicure, permitindo criar, ler, atualizar e apagar dados. Além disso, integra autenticação com JWT para controlar o acesso a funções protegidas.",
        tecnologies: ["mongodb", "express"],
        urlGithub: "https://github.com/rls1990/ApiMirelysNails.git",
        image: "/projects/p6.jpg",
      },
      {
        id: "formulario-medico",
        title: "Formulário Médico",
        description:
          "Aplicação web inovadora destinada ao registro detalhado do histórico clínico de múltiplos pacientes. Esta plataforma proporciona aos profissionais da saúde uma ferramenta intuitiva e segura para gerenciar, atualizar e consultar a informação médica de seus pacientes de forma ágil e eficiente, otimizando assim o atendimento e o acompanhamento médico.",
        resumen:
          "Aplicação web para o registro e gestão segura e ágil do histórico clínico de pacientes, otimizando o atendimento médico.",
        tecnologies: ["react", "mongodb", "express"],
        urlGithub: "https://github.com/rls1990/formulario-medico.git",
        image: "/projects/p7.jpg",
      },
    ],
  },
  en: {
    hero: {
      title: "Our work speaks for us.",
      subtitle:
        "We explore the fusion between technology, functionality and design. These are some of the projects that we have helped to give life.",
      img_url: "/projects/bg-hero.png",
      text_services_link: "View Services",
      text_projects_link: "View Projects",
    },
    projects: [
      {
        id: "xpresser",
        title: "Xpress Remodeling Services",
        description:
          "Corporate website for Xpress Remodeling Services, a company specialized in comprehensive interior, bathroom, terrace, and more remodeling. Developed with Next.js, React, and Tailwind CSS, the site offers a modern, fast, and responsive experience, highlighting customized services and the quality of their projects. The platform features testimonials from satisfied customers, service catalog, and an intuitive navigation that reflects professionalism and commitment to home renovation.",
        resumen:
          "Corporate website for Xpress Remodeling Services, specialized in interior, bathroom, and terrace remodeling. Developed with Next.js, React, and Tailwind CSS, it offers a modern, fast, and responsive experience that highlights service quality and customer satisfaction.",
        urlDemo: "https://xpresser.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p1.jpg",
      },
      {
        id: "roilandev-v1",
        title: "Customized Resume",
        description:
          "Interactive resume website designed for a web programmer, developed with Next.js, React, Tailwind CSS, and Framer Motion. This platform combines a modern and visually striking interface with smooth animations that enhance the user experience. It clearly and organizedly presents technical skills, professional trajectory, and highlighted projects, making it easy for recruiters and potential employers to navigate through an agile and attractive interface that reflects professionalism and creativity in web development.",
        resumen:
          "Resume website for web programmer, developed with Next.js, React, Tailwind CSS, and Framer Motion. It presents skills, experience, and projects with a modern interface and smooth animations. Facilitates attractive and professional navigation for recruiters and employers.",
        urlGithub: "https://github.com/rls1990/roilandev-v1.git",
        urlDemo: "https://roilandev.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p2.jpg",
      },
      {
        id: "store-front-dropshipping",
        title: "Product Catalog",
        description:
          "This project, developed with Next.js and React, uses Tailwind CSS to provide a modern, clean, and fully responsive design. It consists of a digital product catalog that allows users to easily explore and filter items by different criteria and categories. The platform includes an interactive shopping cart where users can add products and, upon completion, send their order directly by email. Thanks to the combination of Next.js and React, the application ensures optimal performance and a smooth user experience, while Tailwind CSS facilitates an attractive interface adaptable to any device.",
        resumen:
          "Project with Next.js, React, and Tailwind CSS that offers a responsive digital catalog with filters by criteria and categories, shopping cart, and email order submission, ensuring optimal performance and user experience.",
        urlGithub: "https://github.com/rls1990/store-front-dropshipping.git",
        urlDemo: "https://storealdinho.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p3.jpg",
      },
      {
        id: "notas-estudiantes",
        title: "Student Grades",
        description:
          "Project developed in Next.js to manage student grades in a basic secondary school. The application allows administration of report cards, student enrollments and withdrawals, graduate tracking, and other related academic processes, facilitating efficient and centralized school management with a modern and responsive interface.",
        resumen:
          "Web application in Next.js for comprehensive grade management and student administration in basic secondary school, including report cards, enrollments, withdrawals, and graduations.",
        urlGithub:
          "https://github.com/BigCatalyst/notas_estudiantes_front_next.git",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p4.jpg",
      },
      {
        id: "mirelis-nail-front",
        title: "Mirelis Nail Front",
        description:
          "Interactive digital catalog designed for a business specialized in manicure services. This comprehensive project involved the development of a solid client-server architecture, ensuring an agile user experience and efficient content management.",
        resumen:
          "Interactive digital catalog for a manicure business, with client-server architecture that ensures good user experience and efficient content management.",
        tecnologies: ["react", "axios", "mui"],
        urlGithub: "https://github.com/rls1990/CatalogoMirelysNails.git",
        image: "/projects/p5.jpg",
      },
      {
        id: "mirelis-nail-api",
        title: "Mirelis Nail API",
        description:
          "The API uses JWT (JSON Web Token) to securely and simply verify user identity. When someone logs in with their username and password, the server creates a special token that stores information about that person. This token is sent to the user and must be included in each request to prove authorization. The server checks this token to allow or deny access to protected parts of the application. This ensures that only logged-in users can make changes or view private information, without needing to store sessions on the server, making the system faster and more secure. Additionally, MongoDB stores user data and Express handles receiving and responding to requests using this token for security.",
        resumen:
          "The API uses Express and MongoDB to simply and securely manage a manicure service catalog, allowing data creation, reading, updating, and deletion. Additionally, it integrates JWT authentication to control access to protected functions.",
        tecnologies: ["mongodb", "express"],
        urlGithub: "https://github.com/rls1990/ApiMirelysNails.git",
        image: "/projects/p6.jpg",
      },
      {
        id: "formulario-medico",
        title: "Medical Form",
        description:
          "Innovative web application designed for detailed recording of medical histories for multiple patients. This platform provides healthcare professionals with an intuitive and secure tool to manage, update, and consult their patients' medical information quickly and efficiently, thus optimizing medical care and follow-up.",
        resumen:
          "Web application for secure and efficient recording and management of patient medical histories, optimizing medical care.",
        tecnologies: ["react", "mongodb", "express"],
        urlGithub: "https://github.com/rls1990/formulario-medico.git",
        image: "/projects/p7.jpg",
      },
    ],
  },
  nl: {
    hero: {
      title: "Ons Werk Spreekt voor Zichzelf.",
      subtitle:
        "We verkennen de fusie tussen technologie, functionaliteit en design. Dit zijn enkele projecten waarbij we hebben geholpen ze tot leven te brengen.",
      img_url: "/projects/bg-hero.png",
      text_services_link: "Bekijk Diensten",
      text_projects_link: "Bekijk Projecten",
    },
    projects: [
      {
        id: "xpresser",
        title: "Xpress Remodeling Services",
        description:
          "Corporate website voor Xpress Remodeling Services, een bedrijf gespecialiseerd in volledige renovaties van interieurs, badkamers, terrassen en meer. Ontwikkeld met Next.js, React en Tailwind CSS, levert de site een moderne, snelle en responsive ervaring die de gepersonaliseerde diensten en de kwaliteit van de projecten benadrukt. Het platform toont tevreden klantbeoordelingen, een dienstencatalogus en een intuïtieve navigatie die professionaliteit en betrokkenheid bij woningrenovaties weerspiegelt.",
        resumen:
          "Corporate website voor Xpress Remodeling Services, gespecialiseerd in renovaties van interieurs, badkamers en terrassen. Ontwikkeld met Next.js, React en Tailwind CSS, biedt een moderne, snelle en responsieve ervaring die de kwaliteit van de dienst en klanttevredenheid benadrukt.",
        urlDemo: "https://xpresser.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p1.jpg",
      },
      {
        id: "roilandev-v1",
        title: "Aangepast Curriculum Vitae",
        description:
          "Interactieve cv-website ontworpen voor een webontwikkelaar, ontwikkeld met Next.js, React, Tailwind CSS en Framer Motion. Dit platform combineert een moderne en visueel indrukwekkende interface met vloeiende animaties die de gebruikerservaring verbeteren. Het presenteert duidelijk en georganiseerd technische vaardigheden, professionele ervaring en belangrijke projecten, waarmee het recruiters en potentiële werkgevers een vlotte en aantrekkelijke navigatie biedt die professionaliteit en creativiteit in webontwikkeling weerspiegelt.",
        resumen:
          "Cv-website voor een webontwikkelaar, ontwikkeld met Next.js, React, Tailwind CSS en Framer Motion. Presenteert vaardigheden, ervaring en projecten met een moderne interface en vloeiende animaties. Biedt een aantrekkelijke en professionele navigatie voor recruiters en werkgevers.",
        urlGithub: "https://github.com/rls1990/roilandev-v1.git",
        urlDemo: "https://roilandev.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: "/projects/p2.jpg",
      },
      {
        id: "store-front-dropshipping",
        title: "Productcatalogus",
        description:
          "Dit project, ontwikkeld met Next.js en React, gebruikt Tailwind CSS voor een modern, schoon en volledig responsief ontwerp. Het bestaat uit een digitale productcatalogus waarmee gebruikers eenvoudig artikelen kunnen verkennen en filteren op verschillende criteria en categorieën. Het platform bevat een interactieve winkelwagen waar gebruikers producten kunnen toevoegen en hun bestelling direct per e-mail kunnen verzenden. Dankzij de combinatie van Next.js en React garandeert de applicatie optimale prestaties en een soepele gebruikerservaring, terwijl Tailwind CSS zorgt voor een aantrekkelijke en aanpasbare interface op elk apparaat.",
        resumen:
          "Project met Next.js, React en Tailwind CSS dat een responsieve digitale catalogus biedt met filters per criterium en categorie, winkelwagen en verzending van bestellingen via e-mail, met optimale prestaties en gebruikerservaring.",
        urlGithub: "https://github.com/rls1990/store-front-dropshipping.git",
        urlDemo: "https://storealdinho.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p3.jpg",
      },
      {
        id: "notas-estudiantes",
        title: "Studentencijfers",
        description:
          "Project ontwikkeld in Next.js voor het beheren van cijfers van leerlingen in een middelbare school. De applicatie maakt het mogelijk om cijferlijsten te beheren, nieuwe studenten aan te maken, uit te schrijven, afgestudeerden te controleren en andere gerelateerde academische processen te beheren, waarmee een efficiënte en gecentraliseerde schooladministratie wordt vergemakkelijkt met een moderne en responsieve interface.",
        resumen:
          "Webapplicatie in Next.js voor het volledig beheren van cijfers en leerlingadministratie op een middelbare school, inclusief cijferlijsten, aanmeldingen, uitschrijvingen en diploma-uitreikingen.",
        urlGithub:
          "https://github.com/BigCatalyst/notas_estudiantes_front_next.git",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: "/projects/p4.jpg",
      },
      {
        id: "mirelis-nail-front",
        title: "Mirelis Nail Front",
        description:
          "Interactieve digitale catalogus ontworpen voor een manicurebedrijf. Dit uitgebreide project omvatte de ontwikkeling van een robuuste client-server architectuur, die een vlotte gebruikerservaring en een efficiënte contentbeheer garandeert.",
        resumen:
          "Interactieve digitale catalogus voor een manicurebedrijf met een client-server architectuur die een goede gebruikerservaring en efficiënt contentbeheer garandeert.",
        tecnologies: ["react", "axios", "mui"],
        urlGithub: "https://github.com/rls1990/CatalogoMirelysNails.git",
        image: "/projects/p5.jpg",
      },
      {
        id: "mirelis-nail-api",
        title: "Mirelis Nail API",
        description:
          "De API gebruikt JWT (JSON Web Token) om veilig en eenvoudig te verifiëren wie de gebruiker is. Wanneer iemand inlogt met zijn gebruikersnaam en wachtwoord, maakt de server een speciaal token aan met informatie over die persoon. Dit token wordt naar de gebruiker gestuurd en moet bij elk verzoek worden meegestuurd om aan te tonen dat de gebruiker geautoriseerd is. De server controleert dit token om toegang tot beschermde delen van de applicatie toe te staan of te weigeren. Dit zorgt ervoor dat alleen ingelogde gebruikers wijzigingen kunnen aanbrengen of privé-informatie kunnen bekijken, zonder sessies op de server op te slaan, waardoor het systeem sneller en veiliger is. Daarnaast slaat MongoDB gebruikersgegevens op en behandelt Express verzoeken en antwoorden met dat token voor beveiliging.",
        resumen:
          "De API gebruikt Express en MongoDB om op een eenvoudige en veilige manier een manicure-diensten catalogus te beheren, met mogelijkheden voor creëren, lezen, bijwerken en verwijderen van gegevens. Bovendien integreert het authenticatie met JWT om toegang tot beveiligde functies te beheren.",
        tecnologies: ["mongodb", "express"],
        urlGithub: "https://github.com/rls1990/ApiMirelysNails.git",
        image: "/projects/p6.jpg",
      },
      {
        id: "formulario-medico",
        title: "Medisch Formulier",
        description:
          "Innovatieve webapplicatie bedoeld voor het gedetailleerd registreren van de medische dossiers van meerdere patiënten. Dit platform biedt zorgprofessionals een intuïtieve en veilige tool om medische informatie van patiënten efficiënt te beheren, bij te werken en te raadplegen, wat de medische zorg en juiste opvolging optimaliseert.",
        resumen:
          "Webapplicatie voor het veilig en efficiënt registreren en beheren van medische dossiers van patiënten, waarmee de medische zorg wordt geoptimaliseerd.",
        tecnologies: ["react", "mongodb", "express"],
        urlGithub: "https://github.com/rls1990/formulario-medico.git",
        image: "/projects/p7.jpg",
      },
    ],
  },
};

// Textos de la nueva vista; revisar y autorizar los proyectos heredados antes de mostrarlos.
export const projectsContent = {
  es: { title: "Proyectos que llevan ideas a la web", description: "Conoce algunos de los proyectos en los que hemos trabajado.", contactAction: "Cuéntanos tu proyecto", eyebrow: "Nuestro trabajo", selected: "Proyectos", intro: "Soluciones creadas para necesidades reales.", explore: "Explorar proyectos", demo: "Visitar proyecto", code: "Ver código", cta: "¿Tienes una idea en mente?", ctaText: "Hablemos de cómo podemos ayudarte a hacerla realidad." },
  en: { title: "Projects that bring ideas to the web", description: "Explore some of the projects we have worked on.", contactAction: "Tell us about your project", eyebrow: "Our work", selected: "Projects", intro: "Solutions created for real needs.", explore: "Explore projects", demo: "Visit project", code: "View code", cta: "Have an idea in mind?", ctaText: "Let’s talk about how we can help bring it to life." },
} as const;

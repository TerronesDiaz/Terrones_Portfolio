export type Locale = 'es' | 'en';

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  facts?: { label: string; value: string }[];
  bullets: string[];
}

export interface ProjectEntry {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Omit for private projects: the card then shows no link. */
  href?: string;
  linkLabel?: string;
  /** How things worked before it. */
  problem?: string;
  /** What I did in it. */
  role?: string;
  facts?: { label: string; value: string }[];
  tags: string[];
}

const shared = {
  email: 'f.terrones@outlook.com',
  linkedin: 'https://www.linkedin.com/in/francisco-javier-terrones-diaz',
  github: 'https://github.com/TerronesDiaz',
  whatsapp: 'https://wa.me/523121111440',
};

export const portfolioContent = {
  es: {
    locale: 'es' as Locale,
    path: '/',
    alternatePath: '/en/',
    cvPath: '/cv/francisco-terrones-cv-es.pdf',
    meta: {
      title: 'Francisco Terrones | Ingeniero de Software y SAP Business One',
      description:
        'Ingeniero de software en Colima especializado en soluciones a medida, SAP Business One, puntos de venta e integración de procesos empresariales.',
    },
    nav: {
      label: 'Navegación principal',
      menu: 'Abrir menú',
      close: 'Cerrar menú',
      links: [
        { href: '#inicio', label: 'Inicio' },
        { href: '#proyectos', label: 'Proyectos' },
        { href: '#experiencia', label: 'Experiencia' },
        { href: '#sobre-mi', label: 'Sobre mí' },
        { href: '#contacto', label: 'Contacto' },
      ],
      themeLabel: 'Tema visual',
      themes: { system: 'Sistema', light: 'Claro', dark: 'Oscuro' },
      languageLabel: 'Cambiar a inglés',
      languageShort: 'EN',
    },
    hero: {
      firstName: 'Francisco',
      lastName: 'Terrones',
      role: 'Ingeniero de software en Colima, México',
      description:
        'Desarrollo puntos de venta, integraciones con SAP Business One y herramientas internas que la gente usa todos los días en su trabajo.',
      stack: 'C# / .NET, TypeScript, Node.js, React, Svelte y SQL Server',
      cvCta: 'Descargar CV',
      contactCta: 'Contactarme',
      ticket: {
        label: 'Resumen de resultados en forma de ticket',
        portraitAlt: 'Retrato de Francisco Terrones impreso en papel térmico',
        groups: [
          {
            name: 'Surtidora de Ferretería SFM',
            detail: 'Julio 2024 - Hoy',
            items: [
              { label: 'Ventas por día hábil', value: '+1,700' },
              { label: 'Sucursales', value: '5' },
              { label: 'Usuarios del portal único', value: '+460' },
              { label: 'Módulos en el portal', value: '27' },
            ],
          },
          {
            name: 'Terrones POS',
            detail: 'Producto propio para abarrotes',
            items: [
              { label: 'Ventas diarias, promedio', value: '~170' },
              { label: 'Sucursales', value: '2' },
            ],
          },
        ],
        status: 'Disponible para nuevos retos',
      },
    },
    experienceSection: {
      title: 'Experiencia',
      description:
        'Trabajo cerca de las personas que usan el sistema para convertir necesidades reales en herramientas claras, rápidas y sostenibles.',
    },
    experiences: [
      {
        role: 'Ingeniero de Software / Desarrollador SAP Business One',
        company: 'Surtidora de Ferretería y Materiales SFM',
        location: 'Colima, México',
        period: 'Julio 2024 - Hoy',
        facts: [
          { label: 'Usuarios del portal único', value: '+460' },
          { label: 'Módulos internos', value: '27' },
          { label: 'Sistemas con el mismo acceso', value: '+10' },
        ],
        bullets: [
          'Creé el portal de acceso único (SSO) y participé en la creación de sus módulos junto con otros desarrolladores.',
          'Inicié el punto de venta multisucursal, integrado con SAP Business One, y sigo contribuyendo en él.',
          'Implementé despliegues sin interrupción, con reversión a la versión anterior.',
        ],
      },
      {
        role: 'Desarrollador de software independiente',
        company: 'Proyectos para pequeñas y medianas empresas',
        location: 'México',
        period: '2022 - Hoy',
        bullets: [
          'Creo aplicaciones web, móviles y de escritorio para necesidades operativas concretas.',
          'También desarrollo productos propios, como Terrones POS, OpenBus y Budget Agent.',
        ],
      },
      {
        role: 'Desarrollador Web',
        company: 'Puerto Inteligente Seguro',
        location: 'Manzanillo, México',
        period: 'Enero 2023 - Diciembre 2023',
        bullets: [
          'Desarrollé formularios dinámicos para capturar información operativa del puerto.',
          'Creé reportes a medida para analizar problemas de seguridad y mejorar protocolos.',
        ],
      },
    ] satisfies ExperienceEntry[],
    projectsSection: {
      title: 'Proyectos',
      description:
        'Una muestra de plataformas empresariales, experiencias web e integraciones desarrolladas con objetivos concretos.',
    },
    projects: [
      {
        title: 'Punto de venta multisucursal',
        problem: 'Antes se atendía el mostrador directamente en SAP Business One, el ERP de la empresa, sin un punto de venta. Vender así era lento, costoso y difícil.',
        description:
          'Ahora la ferretera vende solo en su punto de venta, que cubre cotizaciones, surtido y cobro, integrado con SAP Business One y factura electrónica CFDI.',
        image: '/media/img/PosMultisucursalDemo.webp',
        imageAlt: 'Pantalla de ventas del punto de venta multisucursal con datos de ejemplo',
        role: 'Inicié el proyecto en marzo de 2025 y sigo contribuyendo en él.',
        facts: [
          { label: 'Ventas por día hábil', value: '+1,700' },
          { label: 'Ventas en un mes', value: '+38,000' },
          { label: 'Sucursales', value: '5' },
          { label: 'Respuesta en 9 de cada 10 casos', value: '< 1 s' },
        ],
        tags: ['TypeScript', 'Node.js', '.NET', 'SQL Server', 'SAP Business One'],
      },
      {
        title: 'Terrones POS',
        problem: 'Muchas tiendas de abarrotes todavía llevan sus ventas a mano, en comandas o en Excel.',
        description:
          'Terrones POS reúne ventas, inventario y operación diaria en un solo sistema.',
        image: '/media/img/TerronesPOS.webp',
        imageAlt: 'Interfaz del sistema de punto de venta Terrones POS',
        facts: [
          { label: 'Ventas diarias, promedio', value: '~170' },
          { label: 'Sucursales', value: '2' },
        ],
        tags: ['PHP', 'Rust (nueva versión, en desarrollo)'],
      },
      {
        title: 'OpenBus',
        description:
          'Mapa en vivo del transporte público de Colima y Villa de Álvarez, con minutos de llegada por parada y avisos cuando se acerca el camión.',
        image: '/media/img/OpenBus.webp',
        imageAlt: 'Mapa de OpenBus con una ruta de Colima y la ubicación de sus camiones en vivo',
        href: 'https://openbus.pages.dev',
        linkLabel: 'Abrir OpenBus',
        tags: ['React', 'Vite', 'Leaflet', 'PWA'],
      },
      {
        title: 'Budget Agent',
        description:
          'App de finanzas personales para web y Android: cuentas, presupuestos y pagos próximos, con un asistente de IA que registra movimientos al conversar.',
        image: '/media/img/BudgetAgent.webp',
        imageAlt: 'Budget Agent con datos de ejemplo: resumen de cuentas en escritorio y chat con el asistente de IA en el celular',
        tags: ['Flutter', '.NET', 'IA'],
      },
    ] satisfies ProjectEntry[],
    about: {
      title: 'Sobre mí',
      paragraphs: [
        'Me especializo en entender cómo trabaja una organización y convertir ese conocimiento en sistemas confiables.',
        'He desarrollado soluciones web, móviles y de escritorio, integraciones empresariales y herramientas para la operación diaria. Me interesa simplificar procesos, mejorar el rendimiento y dejar sistemas fáciles de mantener.',
      ],
      imageAlt: 'Francisco Terrones sonriendo en un parque',
      educationLabel: 'Formación',
      education: [
        { degree: 'Maestría en Tecnologías de Internet', school: 'Universidad de Colima', period: 'En curso' },
        { degree: 'Ingeniería de Software', school: 'Universidad de Colima', period: '2019 - 2023' },
      ],
      skillsLabel: 'Tecnologías',
      skills: ['C# / .NET', 'SQL Server', 'TypeScript', 'Node.js', 'React', 'Svelte', 'SAP Business One'],
    },
    contact: {
      title: 'Contacto',
      description: '¿Buscas un ingeniero de software para tu equipo? Escríbeme y platicamos.',
      emailLabel: 'Correo',
    },
    footer: 'Diseñado y desarrollado en Colima, México.',
    shared,
  },
  en: {
    locale: 'en' as Locale,
    path: '/en/',
    alternatePath: '/',
    cvPath: '/cv/francisco-terrones-cv-en.pdf',
    meta: {
      title: 'Francisco Terrones | Software Engineer and SAP Business One Developer',
      description:
        'Software engineer in Mexico specializing in custom solutions, SAP Business One, point-of-sale systems and business process integration.',
    },
    nav: {
      label: 'Main navigation',
      menu: 'Open menu',
      close: 'Close menu',
      links: [
        { href: '#home', label: 'Home' },
        { href: '#projects', label: 'Projects' },
        { href: '#experience', label: 'Experience' },
        { href: '#about', label: 'About' },
        { href: '#contact', label: 'Contact' },
      ],
      themeLabel: 'Visual theme',
      themes: { system: 'System', light: 'Light', dark: 'Dark' },
      languageLabel: 'Switch to Spanish',
      languageShort: 'ES',
    },
    hero: {
      firstName: 'Francisco',
      lastName: 'Terrones',
      role: 'Software engineer in Colima, Mexico',
      description:
        'I build points of sale, SAP Business One integrations and internal tools that people rely on every day at work.',
      stack: 'C# / .NET, TypeScript, Node.js, React, Svelte and SQL Server',
      cvCta: 'Download résumé',
      contactCta: 'Contact me',
      ticket: {
        label: 'Summary of results as a sales receipt',
        portraitAlt: 'Portrait of Francisco Terrones printed on thermal paper',
        groups: [
          {
            name: 'Surtidora de Ferretería SFM',
            detail: 'July 2024 - Present',
            items: [
              { label: 'Sales per business day', value: '1,700+' },
              { label: 'Branches', value: '5' },
              { label: 'Single sign-on users', value: '460+' },
              { label: 'Modules in the portal', value: '27' },
            ],
          },
          {
            name: 'Terrones POS',
            detail: 'My own product for grocery stores',
            items: [
              { label: 'Daily sales, average', value: '~170' },
              { label: 'Branches', value: '2' },
            ],
          },
        ],
        status: 'Open to new opportunities',
      },
    },
    experienceSection: {
      title: 'Experience',
      description:
        'I work closely with the people using each system to turn real needs into clear, fast and sustainable tools.',
    },
    experiences: [
      {
        role: 'Software Engineer / SAP Business One Developer',
        company: 'Surtidora de Ferretería y Materiales SFM',
        location: 'Colima, Mexico',
        period: 'July 2024 - Present',
        facts: [
          { label: 'Single sign-on users', value: '460+' },
          { label: 'Internal modules', value: '27' },
          { label: 'Systems sharing one login', value: '10+' },
        ],
        bullets: [
          'Created the single sign-on (SSO) portal and contributed to building its modules alongside other developers.',
          'Started the multi-branch point of sale, integrated with SAP Business One, and continue to contribute to it.',
          'Implemented zero-downtime deployments with rollback to the previous version.',
        ],
      },
      {
        role: 'Independent Software Developer',
        company: 'Projects for small and medium-sized businesses',
        location: 'Mexico',
        period: '2022 - Present',
        bullets: [
          'I build web, mobile and desktop applications for concrete operational needs.',
          'I also develop my own products, such as Terrones POS, OpenBus and Budget Agent.',
        ],
      },
      {
        role: 'Web Developer',
        company: 'Puerto Inteligente Seguro',
        location: 'Manzanillo, Mexico',
        period: 'January 2023 - December 2023',
        bullets: [
          'Developed dynamic forms to collect port operations data.',
          'Created custom reports to analyze security issues and improve protocols.',
        ],
      },
    ] satisfies ExperienceEntry[],
    projectsSection: {
      title: 'Projects',
      description:
        'A selection of business platforms, web experiences and integrations developed around clear outcomes.',
    },
    projects: [
      {
        title: 'Multi-branch point of sale',
        problem: 'Counter sales used to be entered directly in SAP Business One, the company’s ERP, with no point of sale. Selling that way was slow, costly and difficult.',
        description:
          'The hardware retailer now sells only through its point of sale, which covers quotes, order picking and checkout, integrated with SAP Business One and CFDI electronic invoicing (Mexico).',
        image: '/media/img/PosMultisucursalDemo.webp',
        imageAlt: 'Multi-branch point of sale screen with sample data',
        role: 'I started the project in March 2025 and continue to contribute to it.',
        facts: [
          { label: 'Sales per business day', value: '1,700+' },
          { label: 'Sales in a month', value: '38,000+' },
          { label: 'Branches', value: '5' },
          { label: 'Response in 9 of 10 cases', value: '< 1 s' },
        ],
        tags: ['TypeScript', 'Node.js', '.NET', 'SQL Server', 'SAP Business One'],
      },
      {
        title: 'Terrones POS',
        problem: 'Many small grocery stores still track their sales by hand, on paper slips or in Excel.',
        description:
          'Terrones POS brings sales, inventory and daily operations into a single system.',
        image: '/media/img/TerronesPOS.webp',
        imageAlt: 'Terrones POS point-of-sale interface',
        facts: [
          { label: 'Daily sales, average', value: '~170' },
          { label: 'Branches', value: '2' },
        ],
        tags: ['PHP', 'Rust (new version, in development)'],
      },
      {
        title: 'OpenBus',
        description:
          'Live public transit map for Colima and Villa de Álvarez, Mexico, with arrival times per stop and alerts when the bus is approaching.',
        image: '/media/img/OpenBus.webp',
        imageAlt: 'OpenBus map showing a route in Colima and the live location of its buses',
        href: 'https://openbus.pages.dev',
        linkLabel: 'Open OpenBus',
        tags: ['React', 'Vite', 'Leaflet', 'PWA'],
      },
      {
        title: 'Budget Agent',
        description:
          'A personal finance app for web and Android: accounts, budgets and upcoming payments, with an AI assistant that logs transactions as you chat.',
        image: '/media/img/BudgetAgent.webp',
        imageAlt: 'Budget Agent with sample data: account summary on desktop and chat with the AI assistant on a phone',
        tags: ['Flutter', '.NET', 'AI'],
      },
    ] satisfies ProjectEntry[],
    about: {
      title: 'About me',
      paragraphs: [
        'I specialize in understanding how an organization works and turning that knowledge into reliable systems.',
        'I have built web, mobile and desktop solutions, business integrations and tools for daily operations. I care about simplifying processes, improving performance and leaving systems that are easy to maintain.',
      ],
      imageAlt: 'Francisco Terrones smiling in a park',
      educationLabel: 'Education',
      education: [
        { degree: 'Master’s in Internet Technologies', school: 'University of Colima', period: 'In progress' },
        { degree: 'B.S. in Software Engineering', school: 'University of Colima', period: '2019 - 2023' },
      ],
      skillsLabel: 'Technologies',
      skills: ['C# / .NET', 'SQL Server', 'TypeScript', 'Node.js', 'React', 'Svelte', 'SAP Business One'],
    },
    contact: {
      title: 'Contact',
      description: 'Looking for a software engineer for your team? Write to me and let’s talk.',
      emailLabel: 'Email',
    },
    footer: 'Designed and built in Colima, Mexico.',
    shared,
  },
};

export type PortfolioContent = (typeof portfolioContent)[Locale];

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
  /** Names the project's scene, colors and anchor. */
  key: 'sfm' | 'tpos' | 'bus' | 'ba';
  title: string;
  /** One line for its panel on the cover. */
  panel: string;
  /** Text next to the animation. The full description is for llms.txt and JSON-LD. */
  scene: { intro?: string; figure?: { count: number; value: string; text: string } };
  description: string;
  image: string;
  imageAlt: string;
  /** Omit for private projects: no link is shown then. */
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
      themes: { light: 'Cambiar a modo claro', dark: 'Cambiar a modo oscuro' },
      languageLabel: 'Cambiar a inglés',
      languageShort: 'EN',
    },
    hero: {
      role: 'Ingeniero de software en Colima, México',
      description: 'Desarrollo puntos de venta, integraciones con SAP Business One y herramientas internas.',
      summary: [
        { label: 'Trabajo actual', value: 'Surtidora de Ferretería y Materiales SFM, desde julio de 2024. Desarrollé su punto de venta multisucursal, personalizado para ellos, con más de 1,700 ventas por día hábil. También creé su portal de acceso único, que usan más de 460 personas, entre otros módulos.' },
        { label: 'Más experiencia', value: 'Desarrollador independiente desde 2022. En 2023, desarrollador web en Puerto Inteligente Seguro.' },
        { label: 'Formación', value: 'Ingeniería de Software y maestría en Tecnologías de Internet, en curso. Universidad de Colima.' },
        { label: 'Tecnologías', value: 'C# / .NET, SQL Server, TypeScript, Node.js, React, Svelte y SAP Business One.' },
      ],
      status: 'Disponible para nuevos retos',
      cvCta: 'Descargar CV',
      contactCta: 'Contactarme',
    },
    motion: { play: 'Ver animaciones', pause: 'Pausar', minutes: 'min', arrived: 'Llegó' },
    experienceSection: {
      title: 'Experiencia',
    },
    experiences: [
      {
        role: 'Ingeniero de Software / Desarrollador SAP Business One',
        company: 'Surtidora de Ferretería y Materiales SFM',
        location: 'Colima, México',
        period: 'Julio 2024 - Hoy',
        facts: [
          { label: 'Ventas por día hábil', value: '+1,700' },
          { label: 'Usuarios del portal único', value: '+460' },
          { label: 'Módulos internos', value: '27' },
          { label: 'Sistemas con el mismo acceso', value: '+10' },
        ],
        bullets: [
          'Desarrollé el punto de venta multisucursal, personalizado para la empresa e integrado con SAP Business One, y sigo contribuyendo en él.',
          'Creé el portal de acceso único (SSO) y participé en la creación de sus módulos junto con otros desarrolladores.',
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
    },
    projects: [
      {
        key: 'sfm',
        title: 'Punto de venta multisucursal',
        panel: '+1,700 ventas por día hábil en 5 sucursales',
        scene: {
          figure: {
            count: 1700,
            value: '+1,700',
            text: 'ventas por día hábil en las 5 sucursales de Surtidora de Ferretería SFM. Antes se vendía directo en SAP Business One, sin punto de venta.',
          },
        },
        problem: 'Antes se atendía el mostrador directamente en SAP Business One, el ERP de la empresa, sin un punto de venta. Vender así era lento, costoso y difícil.',
        description:
          'Ahora Surtidora de Ferretería SFM vende solo en su punto de venta, que cubre cotizaciones, surtido y cobro, integrado con SAP Business One y factura electrónica CFDI.',
        image: '/media/img/PosMultisucursalDemo.webp',
        imageAlt: 'Pantalla de ventas del punto de venta multisucursal con datos de ejemplo',
        role: 'Lo desarrollo desde marzo de 2025.',
        facts: [
          { label: 'Ventas por día hábil', value: '+1,700' },
          { label: 'Ventas en un mes', value: '+38,000' },
          { label: 'Sucursales', value: '5' },
          { label: 'Respuesta en 9 de cada 10 casos', value: '< 1 s' },
        ],
        tags: ['TypeScript', 'Node.js', '.NET', 'SQL Server', 'SAP Business One'],
      },
      {
        key: 'tpos',
        title: 'Terrones POS',
        panel: '~170 ventas diarias en 2 sucursales de abarrotes',
        scene: {
          intro: 'Para tiendas de abarrotes que llevaban sus ventas a mano, en comandas o en Excel.',
          figure: { count: 170, value: '~170', text: 'ventas diarias en promedio, en 2 sucursales.' },
        },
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
        key: 'bus',
        title: 'OpenBus',
        panel: 'Camiones de Colima en vivo',
        scene: {
          intro: 'Los camiones de Colima y Villa de Álvarez en vivo: dónde vienen y en cuántos minutos llegan a tu parada.',
        },
        description:
          'Mapa en vivo del transporte público de Colima y Villa de Álvarez, con minutos de llegada por parada y avisos cuando se acerca el camión.',
        image: '/media/img/OpenBus.webp',
        imageAlt: 'Mapa de OpenBus con una ruta de Colima y la ubicación de sus camiones en vivo',
        href: 'https://openbus.pages.dev',
        linkLabel: 'Abrir OpenBus',
        tags: ['React', 'Vite', 'Leaflet', 'PWA'],
      },
      {
        key: 'ba',
        title: 'Budget Agent',
        panel: 'Finanzas personales con asistente de IA',
        scene: {
          intro: 'Finanzas personales en web y Android. Le cuentas un gasto a su asistente de IA, te muestra cómo quedaría y lo registra solo si lo confirmas.',
        },
        description:
          'App de finanzas personales para web y Android: cuentas, presupuestos y pagos próximos, con un asistente de IA que propone cada movimiento al conversar y lo registra solo si lo confirmas.',
        image: '/media/img/BudgetAgentConfirm.webp',
        imageAlt: 'Budget Agent con datos de ejemplo: resumen de cuentas en escritorio y, en el celular, el asistente de IA que pide confirmar un gasto antes de registrarlo',
        tags: ['Flutter', '.NET', 'IA'],
      },
    ] satisfies ProjectEntry[],
    about: {
      title: 'Sobre mí',
      paragraphs: [
        'Me especializo en entender cómo trabaja una organización y convertir ese conocimiento en sistemas confiables.',
        'Me interesa simplificar procesos, mejorar el rendimiento y dejar sistemas fáciles de mantener.',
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
      title: '¿Qué sistema te hace falta?',
      description: 'También estoy disponible para sumarme a tu equipo. Escríbeme y platicamos.',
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
      themes: { light: 'Switch to light mode', dark: 'Switch to dark mode' },
      languageLabel: 'Switch to Spanish',
      languageShort: 'ES',
    },
    hero: {
      role: 'Software engineer in Colima, Mexico',
      description: 'I build points of sale, SAP Business One integrations and internal tools.',
      summary: [
        { label: 'Current job', value: 'Surtidora de Ferretería y Materiales SFM, since July 2024. I developed its multi-branch point of sale, customized for them, with more than 1,700 sales per business day. I also created its single sign-on portal, used by more than 460 people, among other modules.' },
        { label: 'More experience', value: 'Independent developer since 2022. In 2023, web developer at Puerto Inteligente Seguro.' },
        { label: 'Education', value: 'B.S. in Software Engineering and a master’s in Internet Technologies, in progress. University of Colima.' },
        { label: 'Technologies', value: 'C# / .NET, SQL Server, TypeScript, Node.js, React, Svelte and SAP Business One.' },
      ],
      status: 'Open to new opportunities',
      cvCta: 'Download résumé',
      contactCta: 'Contact me',
    },
    motion: { play: 'Play animations', pause: 'Pause', minutes: 'min', arrived: 'Arrived' },
    experienceSection: {
      title: 'Experience',
    },
    experiences: [
      {
        role: 'Software Engineer / SAP Business One Developer',
        company: 'Surtidora de Ferretería y Materiales SFM',
        location: 'Colima, Mexico',
        period: 'July 2024 - Present',
        facts: [
          { label: 'Sales per business day', value: '1,700+' },
          { label: 'Single sign-on users', value: '460+' },
          { label: 'Internal modules', value: '27' },
          { label: 'Systems sharing one login', value: '10+' },
        ],
        bullets: [
          'Developed the multi-branch point of sale, customized for the company and integrated with SAP Business One, and continue to contribute to it.',
          'Created the single sign-on (SSO) portal and contributed to building its modules alongside other developers.',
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
    },
    projects: [
      {
        key: 'sfm',
        title: 'Multi-branch point of sale',
        panel: '1,700+ sales per business day across 5 branches',
        scene: {
          figure: {
            count: 1700,
            value: '1,700+',
            text: 'sales per business day across the 5 branches of Surtidora de Ferretería SFM, a hardware retailer. Sales used to be entered directly in SAP Business One, with no point of sale.',
          },
        },
        problem: 'Counter sales used to be entered directly in SAP Business One, the company’s ERP, with no point of sale. Selling that way was slow, costly and difficult.',
        description:
          'Surtidora de Ferretería SFM, a hardware retailer, now sells only through its point of sale, which covers quotes, order picking and checkout, integrated with SAP Business One and CFDI electronic invoicing (Mexico).',
        image: '/media/img/PosMultisucursalDemo.webp',
        imageAlt: 'Multi-branch point of sale screen with sample data',
        role: 'I have been developing it since March 2025.',
        facts: [
          { label: 'Sales per business day', value: '1,700+' },
          { label: 'Sales in a month', value: '38,000+' },
          { label: 'Branches', value: '5' },
          { label: 'Response in 9 of 10 cases', value: '< 1 s' },
        ],
        tags: ['TypeScript', 'Node.js', '.NET', 'SQL Server', 'SAP Business One'],
      },
      {
        key: 'tpos',
        title: 'Terrones POS',
        panel: '~170 daily sales in 2 grocery store branches',
        scene: {
          intro: 'For small grocery stores that tracked their sales by hand, on paper slips or in Excel.',
          figure: { count: 170, value: '~170', text: 'sales a day on average, across 2 branches.' },
        },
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
        key: 'bus',
        title: 'OpenBus',
        panel: 'Live buses in Colima, Mexico',
        scene: {
          intro: 'Live buses in Colima and Villa de Álvarez, Mexico: where they are and how many minutes until they reach your stop.',
        },
        description:
          'Live public transit map for Colima and Villa de Álvarez, Mexico, with arrival times per stop and alerts when the bus is approaching.',
        image: '/media/img/OpenBus.webp',
        imageAlt: 'OpenBus map showing a route in Colima and the live location of its buses',
        href: 'https://openbus.pages.dev',
        linkLabel: 'Open OpenBus',
        tags: ['React', 'Vite', 'Leaflet', 'PWA'],
      },
      {
        key: 'ba',
        title: 'Budget Agent',
        panel: 'Personal finance with an AI assistant',
        scene: {
          intro: 'Personal finance for web and Android. Tell its AI assistant about an expense: it shows you the entry and saves it only if you confirm.',
        },
        description:
          'A personal finance app for web and Android: accounts, budgets and upcoming payments, with an AI assistant that drafts each transaction as you chat and saves it only if you confirm.',
        image: '/media/img/BudgetAgentConfirm.webp',
        imageAlt: 'Budget Agent with sample data: account summary on desktop and, on a phone, the AI assistant asking to confirm an expense before saving it',
        tags: ['Flutter', '.NET', 'AI'],
      },
    ] satisfies ProjectEntry[],
    about: {
      title: 'About me',
      paragraphs: [
        'I specialize in understanding how an organization works and turning that knowledge into reliable systems.',
        'I care about simplifying processes, improving performance and leaving systems that are easy to maintain.',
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
      title: 'What system do you need?',
      description: 'I am also available to join your team. Write to me and let’s talk.',
      emailLabel: 'Email',
    },
    footer: 'Designed and built in Colima, Mexico.',
    shared,
  },
};

export type PortfolioContent = (typeof portfolioContent)[Locale];

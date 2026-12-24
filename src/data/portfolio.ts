export type Locale = 'es' | 'en';

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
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
        { href: '#experiencia', label: 'Experiencia' },
        { href: '#proyectos', label: 'Proyectos' },
        { href: '#sobre-mi', label: 'Sobre mí' },
        { href: '#contacto', label: 'Contacto' },
      ],
      themeLabel: 'Tema visual',
      themes: { system: 'Sistema', light: 'Claro', dark: 'Oscuro' },
      languageLabel: 'Cambiar a inglés',
      languageShort: 'EN',
    },
    hero: {
      eyebrow: 'Ingeniería de software aplicada al negocio',
      title: 'Convierto procesos complejos en',
      highlight: 'soluciones que sí funcionan.',
      description:
        'Diseño productos a medida e integraciones con SAP Business One para mejorar ventas, operación, logística y toma de decisiones.',
      availability: 'Disponible para nuevos retos',
      primaryCta: 'Hablemos de tu proyecto',
      secondaryCta: 'Descargar CV en español',
      imageAlt: 'Retrato profesional de Francisco Javier Terrones Díaz',
      specialties: ['SAP Business One', 'POS y operaciones', '.NET · Svelte · SQL'],
      proof: [
        { value: '2024 - Hoy', label: 'Surtidora Ferretera' },
        { value: '2022 - Hoy', label: 'Desarrollo independiente' },
      ],
    },
    experienceSection: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia que conecta software y operación',
      description:
        'Trabajo cerca de las personas que usan el sistema para convertir necesidades reales en herramientas claras, rápidas y sostenibles.',
      currentLabel: 'Actual',
    },
    experiences: [
      {
        role: 'Ingeniero de Software / Desarrollador SAP Business One',
        company: 'Surtidora de Ferretería y Materiales SFM',
        location: 'Colima, México',
        period: 'Julio 2024 - Hoy',
        current: true,
        bullets: [
          'Punto de venta multisucursal: inicié el proyecto en marzo de 2025 y sigo contribuyendo en él. Opera en 5 sucursales y procesa más de 1,700 ventas por día hábil (más de 38,000 en un mes), con respuesta en menos de 1 segundo al registrar y cobrar en 9 de cada 10 casos.',
          'El punto de venta se integra con SAP Business One, cuenta con facturación electrónica CFDI y está desarrollado con TypeScript, Node.js, .NET y SQL Server.',
          'Plataforma de acceso único (SSO): creé el portal que da un solo acceso a 27 módulos internos a más de 460 usuarios en 5 sucursales, y participé en la creación de esos módulos junto con otros desarrolladores.',
          'Más de 10 sistemas usan el mismo servicio de identidad y permisos, sin programar un login por desarrollo.',
        ],
      },
      {
        role: 'Desarrollador de software independiente',
        company: 'Proyectos para pequeñas y medianas empresas',
        location: 'México',
        period: '2022 - Hoy',
        current: true,
        bullets: [
          'Creación de aplicaciones web, móviles y de escritorio enfocadas en resolver necesidades operativas concretas.',
          'Diseño de soluciones escalables con énfasis en facilidad de uso, automatización y mantenimiento.',
        ],
      },
      {
        role: 'Desarrollador Web',
        company: 'Puerto Inteligente Seguro',
        location: 'Manzanillo, México',
        period: 'Enero 2023 - Diciembre 2023',
        bullets: [
          'Desarrollo de formularios dinámicos para la captura estructurada de información operativa crítica del puerto.',
          'Creación de reportes a medida para identificar y analizar problemas de seguridad y apoyar la mejora de protocolos.',
        ],
      },
    ] satisfies ExperienceEntry[],
    projectsSection: {
      eyebrow: 'Trabajo seleccionado',
      title: 'Productos construidos para resolver',
      description:
        'Una muestra de plataformas empresariales, experiencias web e integraciones desarrolladas con objetivos concretos.',
    },
    projects: [
      {
        title: 'Punto de venta multisucursal',
        description:
          'Ventas, cotizaciones, surtido y cobro para una ferretera con 5 sucursales, integrado con SAP Business One y factura electrónica. Procesa más de 1,700 ventas por día hábil.',
        image: '/media/img/PosMultisucursal.webp',
        imageAlt: 'Pantalla de ventas del punto de venta multisucursal con datos de ejemplo',
        tags: ['SAP Business One', 'TypeScript', '.NET'],
      },
      {
        title: 'Terrones POS',
        description:
          'Punto de venta pensado para tiendas de abarrotes: ventas, inventario y operación diaria. Hoy registra cerca de 170 ventas diarias en promedio en dos sucursales.',
        image: '/media/img/TerronesPOS.webp',
        imageAlt: 'Interfaz del sistema de punto de venta Terrones POS',
        href: 'https://acortar.link/2G2rsJ',
        linkLabel: 'Ver demostración',
        tags: ['PWA', 'Operaciones', 'Inventario'],
      },
      {
        title: 'OpenBus',
        description:
          'Mapa en vivo del transporte público de Colima y Villa de Álvarez, con minutos de llegada por parada y avisos cuando se acerca el camión.',
        image: '/media/img/OpenBus.webp',
        imageAlt: 'Mapa de OpenBus con una ruta de Colima y la ubicación de sus camiones en vivo',
        href: 'https://openbus.pages.dev',
        linkLabel: 'Abrir OpenBus',
        tags: ['PWA', 'React', 'Mapas'],
      },
      {
        title: 'Budget Agent',
        description:
          'App de finanzas personales para web y Android: cuentas, presupuestos y pagos próximos, con un asistente de IA que registra movimientos al conversar.',
        image: '/media/img/BudgetAgent.webp',
        imageAlt: 'Budget Agent en escritorio y móvil con datos de ejemplo: saldo, pagos próximos y movimientos',
        tags: ['Flutter', '.NET', 'IA'],
      },
    ] satisfies ProjectEntry[],
    about: {
      eyebrow: 'Sobre mí',
      title: 'Tecnología con contexto humano',
      paragraphs: [
        'Soy Francisco Javier Terrones Díaz, ingeniero de software de Colima. Me especializo en entender cómo trabaja una organización y traducir ese conocimiento en productos digitales confiables.',
        'He desarrollado soluciones web, móviles y de escritorio, integraciones empresariales y herramientas para operación diaria. Me interesa especialmente simplificar procesos, mejorar el rendimiento y dejar sistemas fáciles de mantener.',
      ],
      imageAlt: 'Francisco Terrones trabajando en una solución de software',
      educationLabel: 'Formación',
      education: 'Maestría en Tecnologías de Internet (en curso) e Ingeniería de Software (2019 - 2023) · Universidad de Colima',
      skillsLabel: 'Especialidades',
      skills: ['C# / .NET', 'SQL Server', 'TypeScript', 'Node.js', 'React', 'Svelte', 'SAP Business One', 'Frontend y backend'],
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Tienes un proceso que el software podría mejorar?',
      description:
        'Cuéntame qué necesitas resolver. Podemos convertirlo en una herramienta útil, medible y preparada para crecer.',
      emailLabel: 'Enviar correo',
      linkedinLabel: 'Conectar en LinkedIn',
      whatsappLabel: 'Escribir por WhatsApp',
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
        { href: '#experience', label: 'Experience' },
        { href: '#projects', label: 'Projects' },
        { href: '#about', label: 'About' },
        { href: '#contact', label: 'Contact' },
      ],
      themeLabel: 'Visual theme',
      themes: { system: 'System', light: 'Light', dark: 'Dark' },
      languageLabel: 'Switch to Spanish',
      languageShort: 'ES',
    },
    hero: {
      eyebrow: 'Software engineering grounded in business',
      title: 'I turn complex processes into',
      highlight: 'solutions that work.',
      description:
        'I design custom products and SAP Business One integrations that improve sales, operations, logistics and decision-making.',
      availability: 'Open to new opportunities',
      primaryCta: 'Let’s discuss your project',
      secondaryCta: 'Download English résumé',
      imageAlt: 'Professional portrait of Francisco Javier Terrones Díaz',
      specialties: ['SAP Business One', 'POS and operations', '.NET · Svelte · SQL'],
      proof: [
        { value: '2024 - Present', label: 'Surtidora Ferretera' },
        { value: '2022 - Present', label: 'Independent development' },
      ],
    },
    experienceSection: {
      eyebrow: 'Career',
      title: 'Experience connecting software and operations',
      description:
        'I work closely with the people using each system to turn real needs into clear, fast and sustainable tools.',
      currentLabel: 'Current',
    },
    experiences: [
      {
        role: 'Software Engineer / SAP Business One Developer',
        company: 'Surtidora de Ferretería y Materiales SFM',
        location: 'Colima, Mexico',
        period: 'July 2024 - Present',
        current: true,
        bullets: [
          'Multi-branch point of sale: started the project in March 2025 and continue to contribute to it. It runs in 5 branches and processes over 1,700 sales per business day (over 38,000 in a month), responding in under 1 second when ringing up and taking payment in 9 out of 10 cases.',
          'The point of sale integrates with SAP Business One, supports CFDI electronic invoicing (Mexico) and is built with TypeScript, Node.js, .NET and SQL Server.',
          'Single sign-on (SSO) platform: created the portal that gives over 460 users in 5 branches one login for 27 internal modules, and contributed to building those modules alongside other developers.',
          'More than 10 systems share the same identity and permissions service, with no need to build a login for each one.',
        ],
      },
      {
        role: 'Independent Software Developer',
        company: 'Projects for small and medium-sized businesses',
        location: 'Mexico',
        period: '2022 - Present',
        current: true,
        bullets: [
          'Built web, mobile and desktop applications focused on concrete operational needs.',
          'Designed maintainable solutions centered on usability, automation and sustainable growth.',
        ],
      },
      {
        role: 'Web Developer',
        company: 'Puerto Inteligente Seguro',
        location: 'Manzanillo, Mexico',
        period: 'January 2023 - December 2023',
        bullets: [
          'Developed dynamic forms for structured collection of critical port operations information.',
          'Created custom reports to identify and analyze security issues and support protocol improvements.',
        ],
      },
    ] satisfies ExperienceEntry[],
    projectsSection: {
      eyebrow: 'Selected work',
      title: 'Products built to solve',
      description:
        'A selection of business platforms, web experiences and integrations developed around clear outcomes.',
    },
    projects: [
      {
        title: 'Multi-branch point of sale',
        description:
          'Sales, quotes, order picking and checkout for a hardware retailer with 5 branches, integrated with SAP Business One and electronic invoicing. It processes over 1,700 sales per business day.',
        image: '/media/img/PosMultisucursal.webp',
        imageAlt: 'Multi-branch point of sale screen with sample data',
        tags: ['SAP Business One', 'TypeScript', '.NET'],
      },
      {
        title: 'Terrones POS',
        description:
          'A point of sale built for grocery stores: sales, inventory and daily operations. It currently records around 170 sales a day on average across two branches.',
        image: '/media/img/TerronesPOS.webp',
        imageAlt: 'Terrones POS point-of-sale interface',
        href: 'https://acortar.link/2G2rsJ',
        linkLabel: 'View demo',
        tags: ['PWA', 'Operations', 'Inventory'],
      },
      {
        title: 'OpenBus',
        description:
          'Live public transit map for Colima and Villa de Álvarez, Mexico, with arrival times per stop and alerts when the bus is approaching.',
        image: '/media/img/OpenBus.webp',
        imageAlt: 'OpenBus map showing a route in Colima and the live location of its buses',
        href: 'https://openbus.pages.dev',
        linkLabel: 'Open OpenBus',
        tags: ['PWA', 'React', 'Maps'],
      },
      {
        title: 'Budget Agent',
        description:
          'A personal finance app for web and Android: accounts, budgets and upcoming payments, with an AI assistant that logs transactions as you chat.',
        image: '/media/img/BudgetAgent.webp',
        imageAlt: 'Budget Agent on desktop and mobile with sample data: balance, upcoming payments and transactions',
        tags: ['Flutter', '.NET', 'AI'],
      },
    ] satisfies ProjectEntry[],
    about: {
      eyebrow: 'About me',
      title: 'Technology with human context',
      paragraphs: [
        'I’m Francisco Javier Terrones Díaz, a software engineer from Colima, Mexico. I specialize in understanding how an organization works and translating that knowledge into reliable digital products.',
        'I have built web, mobile and desktop solutions, business integrations and tools for daily operations. I care deeply about simplifying processes, improving performance and leaving systems that are easy to maintain.',
      ],
      imageAlt: 'Francisco Terrones working on a software solution',
      educationLabel: 'Education',
      education: 'Master’s in Internet Technologies (in progress) and B.S. in Software Engineering (2019 - 2023) · University of Colima',
      skillsLabel: 'Core skills',
      skills: ['C# / .NET', 'SQL Server', 'TypeScript', 'Node.js', 'React', 'Svelte', 'SAP Business One', 'Frontend and backend'],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Is there a process your software could improve?',
      description:
        'Tell me what you need to solve. We can turn it into a useful, measurable tool that is ready to grow.',
      emailLabel: 'Send an email',
      linkedinLabel: 'Connect on LinkedIn',
      whatsappLabel: 'Message me on WhatsApp',
    },
    footer: 'Designed and built in Colima, Mexico.',
    shared,
  },
};

export type PortfolioContent = (typeof portfolioContent)[Locale];

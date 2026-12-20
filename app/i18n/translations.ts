import type { ParticleShape } from "../components/breakdown/ParticleShapes";
import type { Story } from "../components/breakdown/OrderStory";
import type { Feature } from "../components/breakdown/FeatureAccordion";

export type Lang = "es" | "en";

type Experience = {
    role: string;
    company: string;
    achievements: string[];
    startDate: string;
    endDate: string;
    side: "left" | "right";
};

export type Breakdown = {
    particles?: { shapes: ParticleShape[]; labels: string[] };
    layersTitle: string;
    hint: string;
    layers: { name: string; tech: string; text: string }[];
    flowTitle?: string;
    flow?: { title: string; text: string }[];
    story?: Story;
    features?: { title: string; items: Feature[] };
    stats: { value: number; label: string }[];
};

type Project = {
    title: string;
    description: string;
    details: string;
    tags: string[];
    link?: string;
    badge?: string;
    breakdown?: Breakdown;
};

export type Dictionary = {
    meta: { htmlLang: string };
    nav: { home: string; about: string; experience: string; projects: string; skills: string; contact: string; openMenu: string; closeMenu: string };
    cv: { href: string; short: string; download: string };
    home: { status: string; titleStart: string; titleHighlight: string; subtitle: string; moreAboutMe: string; seeProjects: string; contactMe: string };
    about: { title: string; paragraphs: [string, string, string]; facts: { title: string; text: string }[] };
    experience: { title: string; present: string; ownProducts: string; items: Experience[] };
    projects: { title: string; seeDetails: string; seeSite: string; close: string; screenshotOf: string; items: Project[] };
    skills: { title: string; levels: { daily: string; projects: string; learning: string }; categories: string[] };
    contact: { title: string; lead: string; details: string };
};

const tags = {
    lubrix: ["TypeScript", "Multi-tenant", "Google OAuth", "Vercel"],
    dozzze: ["Next.js", "React 19", "TanStack Query", "Tailwind", "Leaflet", "Vitest"],
    ayrefren: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js", "pytest", "Docker"],
    vueltabuena: ["Next.js", "Express", "MySQL", "Socket.io", "Redux Toolkit", "Docker"],
    clubber: ["Next.js", "TypeScript", "Mercado Pago", "PWA"],
    sites: ["Next.js", "Tailwind CSS", "TypeScript"],
};

export const translations: Record<Lang, Dictionary> = {
    es: {
        meta: { htmlLang: "es" },
        nav: {
            home: "Inicio",
            about: "Sobre mí",
            experience: "Experiencia",
            projects: "Proyectos",
            skills: "Tecnologías",
            contact: "Contacto",
            openMenu: "Abrir menú",
            closeMenu: "Cerrar menú",
        },
        cv: { href: "/Nicolas-Bakanowski-CV.pdf", short: "CV", download: "Descargar CV" },
        home: {
            status: "Abierto a nuevas oportunidades",
            titleStart: "Construyo productos web",
            titleHighlight: "de punta a punta",
            subtitle: "Transformo tu idea en una solución digital a medida.",
            moreAboutMe: "Conocé más sobre mí",
            seeProjects: "Ver proyectos",
            contactMe: "Contáctame",
        },
        about: {
            title: "Sobre mí",
            paragraphs: [
                "Soy Fullstack Developer y me especializo en React, Next.js, TypeScript, Node.js y Python. Me gusta construir productos completos: desde la interfaz y la experiencia de usuario hasta las APIs, las bases de datos, la autenticación y el deploy.",
                "Trabajé en plataformas de reserva de alojamiento, e-commerce, venta de entradas y sistemas de gestión. Creé y vendí AyreFren, un SaaS para talleres, y hoy desarrollo Lubrix, un software de gestión para lubricentros.",
                "Me enfoco en entregar soluciones mantenibles, que funcionen bien en producción y resuelvan necesidades reales del negocio.",
            ],
            facts: [
                { title: "Desde 2020", text: "desarrollando software de forma profesional" },
                { title: "Frontend + Backend", text: "de la idea al deploy en producción" },
                { title: "Técnico Superior", text: "en Desarrollo de Software · ITEC Río Cuarto" },
                { title: "Río Cuarto, Argentina", text: "disponible para trabajo remoto" },
            ],
        },
        experience: {
            title: "Mi Experiencia",
            present: "Presente",
            ownProducts: "Freelance / Personal",
            items: [
                {
                    role: "Desarrollador FullStack",
                    company: "Productos propios y freelance",
                    achievements: [
                        "Creé y vendí AyreFren, un SaaS de gestión para talleres.",
                        "Desarrollo Lubrix, un SaaS de gestión para lubricentros.",
                        "E-commerce, ticketing y sitios web para clientes.",
                    ],
                    startDate: "03/2023",
                    endDate: "",
                    side: "left",
                },
                {
                    role: "Desarrollador Frontend",
                    company: "DivergTech LLC · DOZZZE",
                    achievements: [
                        "Flujo completo de reserva de habitaciones con Next.js y React 19.",
                        "Mapa interactivo con filtros geográficos en tiempo real.",
                        "PWA, internacionalización EN/ES y tests con Vitest.",
                    ],
                    startDate: "07/2025",
                    endDate: "03/2026",
                    side: "right",
                },
                {
                    role: "Desarrollador FullStack",
                    company: "TopTive",
                    achievements: ["E-commerce con React, Node.js y MongoDB.", "App móvil para real estate con React Native."],
                    startDate: "03/2022",
                    endDate: "02/2023",
                    side: "left",
                },
                {
                    role: "Desarrollador Backend",
                    company: "Alkemy",
                    achievements: ["Creación de APIs con Node.js, MySQL y Express."],
                    startDate: "12/2021",
                    endDate: "01/2022",
                    side: "right",
                },
                {
                    role: "Desarrollador FullStack",
                    company: "ItecLabs",
                    achievements: ["Sistemas de gestión con Python, Flask y MySQL."],
                    startDate: "11/2020",
                    endDate: "12/2021",
                    side: "left",
                },
            ],
        },
        projects: {
            title: "Mis Proyectos",
            seeDetails: "Ver detalles →",
            seeSite: "Ver sitio",
            close: "Cerrar",
            screenshotOf: "Captura de",
            items: [
                {
                    title: "Lubrix",
                    description: "SaaS de gestión para lubricentros con turnos, stock y recordatorios.",
                    details:
                        "Búsqueda de vehículos por patente con historial completo de servicios, fichas de clientes, turnos por sucursal con control de capacidad, recordatorios automáticos por WhatsApp según kilómetros o meses, y control de stock con transferencias entre sucursales. Arquitectura multi-sucursal con aislamiento de datos y login con Google.",
                    tags: tags.lubrix,
                    link: "https://lubrix-eight.vercel.app",
                },
                {
                    title: "DOZZZE",
                    description: "Plataforma española de reserva de habitaciones, para DivergTech LLC.",
                    details:
                        "Flujo completo de reservas: búsqueda, filtrado, selección de habitaciones y borradores. Mapa interactivo con agrupación de marcadores y filtros por radio geográfico, más de 49 componentes reutilizables, autenticación con OAuth, internacionalización EN/ES, PWA mobile-first y tests de la lógica de precios con Vitest.",
                    tags: tags.dozzze,
                },
                {
                    title: "AyreFren",
                    description: "SaaS de gestión para talleres de camiones.",
                    details:
                        "Órdenes de trabajo con roles para recepción, mecánicos y revisores; facturación con múltiples medios de pago y transacciones atómicas; reportes financieros de productividad, balances y liquidaciones. Autenticación JWT/OAuth2, documentación con Swagger, tests con pytest y entornos con Docker Compose. Desarrollado en equipo de 2 y vendido.",
                    tags: tags.ayrefren,
                    badge: "Vendido",
                    breakdown: {
                        layersTitle: "Cómo está armado",
                        hint: "Tocá una capa para ver qué hace.",
                        flowTitle: "Del ingreso al cobro",
                        layers: [
                            { name: "Datos", tech: "PostgreSQL · Alembic", text: "17 tablas con la orden de trabajo en el centro y migraciones versionadas." },
                            { name: "Negocio", tech: "Services · Repositorios", text: "IVA, recargos por comprobante, estados de la orden y reportes financieros." },
                            { name: "API", tech: "FastAPI · JWT", text: "51 endpoints REST con permisos por rol, documentados con Swagger." },
                            { name: "Estado", tech: "Redux Toolkit", text: "Un store por dominio que guarda el borrador de cada orden mientras se arma." },
                            { name: "Pantallas", tech: "Next.js · React", text: "Un panel para recepción y otro para administración, según quién entra." },
                        ],
                        flow: [
                            { title: "Ingreso", text: "Cliente y patente" },
                            { title: "Presupuesto", text: "Tareas y repuestos" },
                            { title: "Taller", text: "Mecánicos por área" },
                            { title: "Control", text: "El revisor cierra" },
                            { title: "Factura", text: "A, C o remito" },
                            { title: "Cobro", text: "Pagos parciales" },
                        ],
                        stats: [
                            { value: 51, label: "endpoints" },
                            { value: 17, label: "tablas" },
                            { value: 10, label: "reportes" },
                            { value: 73, label: "tests" },
                        ],
                    },
                },
                {
                    title: "VueltaBuena",
                    description: "E-commerce de bebidas multi-tienda con pedidos en tiempo real.",
                    details:
                        "Flujo completo de compra con carrito persistente y checkout para retiro o envío, seguimiento de pedidos en tiempo real con Socket.io y confirmaciones por WhatsApp, panel administrativo de productos, pedidos y sorteos. Seguridad con JWT, Google OAuth, roles y rate limiting. Deploy en VPS con Nginx, PM2 y Docker.",
                    tags: tags.vueltabuena,
                    link: "https://vueltabuena.com",
                    breakdown: {
                        particles: { shapes: ["bottle", "bag", "pin"], labels: ["Elegís", "Pagás", "Te llega"] },
                        layersTitle: "Cómo está armado",
                        hint: "Tocá una capa para ver qué hace.",
                        layers: [
                            { name: "Datos", tech: "MySQL · Sequelize", text: "22 modelos y 37 migraciones: productos, combos, pedidos, stock y sorteos." },
                            { name: "Tiempo real", tech: "Redis · BullMQ · Socket.io", text: "Los pedidos entran a una cola y cada cambio se emite al instante." },
                            { name: "API", tech: "Express · JWT", text: "41 endpoints con Google OAuth, roles, rate limiting y Swagger." },
                            { name: "Estado", tech: "Redux Toolkit · redux-persist", text: "El carrito sobrevive aunque cierres la pestaña." },
                            { name: "Pantallas", tech: "Next.js · Framer Motion", text: "Tienda, checkout, seguimiento del pedido y panel de administración." },
                        ],
                        story: {
                            title: "La vida de un pedido",
                            hint: "Deslizá para seguirlo.",
                            steps: [
                                { title: "Carrito", text: "Agregás productos y el stock queda reservado 15 minutos.", visual: "cart" },
                                { title: "Pago", text: "Mercado Pago o efectivo, con retiro o envío.", visual: "pay" },
                                { title: "Cola", text: "El pedido entra a una cola en Redis y se guarda en una transacción.", visual: "queue" },
                                { title: "En vivo", text: "Llega al panel del local al instante, por Socket.io.", visual: "live" },
                                { title: "Seguimiento", text: "El cliente ve cada cambio de estado sin recargar.", visual: "status" },
                            ],
                            sample: {
                                order: "Pedido #1043",
                                items: ["Fernet 750 ml × 1", "Coca-Cola 2,25 L × 2", "Hielo 3 kg × 1"],
                                reserved: "Stock reservado · 15:00",
                                methods: ["Mercado Pago", "Efectivo"],
                                queue: "Cola de pedidos",
                                toast: "Nuevo pedido",
                                statuses: ["Pendiente", "Confirmado", "Terminado", "Entregado"],
                            },
                        },
                        features: {
                            title: "Lo que incluye",
                            items: [
                                { icon: "store", title: "Tienda", text: "Catálogo por categorías, combos y carrito persistente." },
                                { icon: "card", title: "Checkout", text: "Mercado Pago o efectivo, retiro o envío, con stock reservado." },
                                { icon: "live", title: "Tiempo real", text: "Pedidos y stock que se actualizan solos en todas las pantallas." },
                                { icon: "gift", title: "Sorteos", text: "Sorteos con progreso en vivo y notificaciones push." },
                                { icon: "admin", title: "Panel", text: "Productos, stock, gastos, ganancias y métricas del negocio." },
                            ],
                        },
                        stats: [
                            { value: 41, label: "endpoints" },
                            { value: 22, label: "modelos" },
                            { value: 37, label: "migraciones" },
                            { value: 67, label: "tests" },
                        ],
                    },
                },
                {
                    title: "Clubber",
                    description: "Venta de entradas para eventos con Mercado Pago.",
                    details:
                        "Flujo de compra con precios dinámicos y promociones NxM integrado con Mercado Pago, sistema de RRPP con reparto automático y cupos, control de acceso con reingreso y check-in, PWA y SEO dinámico por evento. Principal desarrollador frontend.",
                    tags: tags.clubber,
                    link: "https://clubbertickets.com",
                },
                {
                    title: "Sitios web",
                    description: "Landings y sitios para clientes de distintos rubros.",
                    details:
                        "Sitios para un bróker de seguros (heybroker.com.ar), un emprendimiento inmobiliario (altosdemargarita.com), un consultorio de psicología y una tienda de limpieza con pedidos por WhatsApp. Diseño responsive, rápido y optimizado para SEO.",
                    tags: tags.sites,
                    link: "https://heybroker.com.ar",
                },
            ],
        },
        skills: {
            title: "Tecnologías",
            levels: { daily: "Uso diario", projects: "Proyectos reales", learning: "Cursos y pruebas técnicas" },
            categories: ["Lenguajes", "Frontend", "Backend", "Bases de datos", "Auth e integraciones", "DevOps y testing"],
        },
        contact: {
            title: "Contacto",
            lead: "Disponible para propuestas laborales y proyectos.",
            details: "Río Cuarto, Argentina · Trabajo remoto · Respuesta dentro de las 24 horas",
        },
    },

    en: {
        meta: { htmlLang: "en" },
        nav: {
            home: "Home",
            about: "About",
            experience: "Experience",
            projects: "Projects",
            skills: "Skills",
            contact: "Contact",
            openMenu: "Open menu",
            closeMenu: "Close menu",
        },
        cv: { href: "/Nicolas-Bakanowski-CV-English.pdf", short: "CV", download: "Download CV" },
        home: {
            status: "Open to new opportunities",
            titleStart: "I build web products",
            titleHighlight: "end to end",
            subtitle: "I turn your idea into a tailor-made digital solution.",
            moreAboutMe: "Learn more about me",
            seeProjects: "See projects",
            contactMe: "Contact me",
        },
        about: {
            title: "About me",
            paragraphs: [
                "I'm a Fullstack Developer specialized in React, Next.js, TypeScript, Node.js and Python. I enjoy building complete products: from the interface and user experience to APIs, databases, authentication and deployment.",
                "I've worked on room booking platforms, e-commerce, event ticketing and management systems. I built and sold AyreFren, a SaaS for repair shops, and I'm currently building Lubrix, a management software for oil-change shops.",
                "I focus on delivering maintainable solutions that run reliably in production and solve real business needs.",
            ],
            facts: [
                { title: "Since 2020", text: "building software professionally" },
                { title: "Frontend + Backend", text: "from idea to production deploy" },
                { title: "Higher Technical Degree", text: "in Software Development · ITEC Río Cuarto" },
                { title: "Río Cuarto, Argentina", text: "available for remote work" },
            ],
        },
        experience: {
            title: "My Experience",
            present: "Present",
            ownProducts: "Freelance / Personal",
            items: [
                {
                    role: "FullStack Developer",
                    company: "Own products & freelance",
                    achievements: [
                        "Built and sold AyreFren, a management SaaS for repair shops.",
                        "Building Lubrix, a management SaaS for oil-change shops.",
                        "E-commerce, ticketing and websites for clients.",
                    ],
                    startDate: "03/2023",
                    endDate: "",
                    side: "left",
                },
                {
                    role: "Frontend Developer",
                    company: "DivergTech LLC · DOZZZE",
                    achievements: [
                        "Complete room booking flow with Next.js and React 19.",
                        "Interactive map with real-time geographic filters.",
                        "PWA, EN/ES internationalization and Vitest tests.",
                    ],
                    startDate: "07/2025",
                    endDate: "03/2026",
                    side: "right",
                },
                {
                    role: "FullStack Developer",
                    company: "TopTive",
                    achievements: ["E-commerce with React, Node.js and MongoDB.", "Real estate mobile app with React Native."],
                    startDate: "03/2022",
                    endDate: "02/2023",
                    side: "left",
                },
                {
                    role: "Backend Developer",
                    company: "Alkemy",
                    achievements: ["Built APIs with Node.js, MySQL and Express."],
                    startDate: "12/2021",
                    endDate: "01/2022",
                    side: "right",
                },
                {
                    role: "FullStack Developer",
                    company: "ItecLabs",
                    achievements: ["Management systems with Python, Flask and MySQL."],
                    startDate: "11/2020",
                    endDate: "12/2021",
                    side: "left",
                },
            ],
        },
        projects: {
            title: "My Projects",
            seeDetails: "See details →",
            seeSite: "Visit site",
            close: "Close",
            screenshotOf: "Screenshot of",
            items: [
                {
                    title: "Lubrix",
                    description: "Management SaaS for oil-change shops with appointments, inventory and reminders.",
                    details:
                        "Vehicle lookup by license plate with full service history, customer records, appointments per branch with capacity control, automatic WhatsApp reminders based on mileage or time, and inventory with transfers between branches. Multi-branch architecture with data isolation and Google sign-in.",
                    tags: tags.lubrix,
                    link: "https://lubrix-eight.vercel.app",
                },
                {
                    title: "DOZZZE",
                    description: "Spanish room booking platform, for DivergTech LLC.",
                    details:
                        "Complete booking flow: search, filtering, room selection and drafts. Interactive map with marker clustering and geographic radius filters, 49+ reusable components, OAuth authentication, EN/ES internationalization, a mobile-first PWA and Vitest tests for pricing logic.",
                    tags: tags.dozzze,
                },
                {
                    title: "AyreFren",
                    description: "Management SaaS for truck repair shops.",
                    details:
                        "Work orders with roles for front desk, mechanics and inspectors; invoicing with multiple payment methods and atomic transactions; financial reports for productivity, balances and payouts. JWT/OAuth2 authentication, Swagger docs, pytest tests and Docker Compose environments. Built by a team of 2 and sold.",
                    tags: tags.ayrefren,
                    badge: "Sold",
                    breakdown: {
                        layersTitle: "How it's built",
                        hint: "Tap a layer to see what it does.",
                        flowTitle: "From check-in to payment",
                        layers: [
                            { name: "Data", tech: "PostgreSQL · Alembic", text: "17 tables centered on the work order, with versioned migrations." },
                            { name: "Business", tech: "Services · Repositories", text: "Taxes, surcharges per invoice type, order states and financial reports." },
                            { name: "API", tech: "FastAPI · JWT", text: "51 REST endpoints with role-based permissions, documented with Swagger." },
                            { name: "State", tech: "Redux Toolkit", text: "One store per domain that keeps each order's draft while it's being built." },
                            { name: "Screens", tech: "Next.js · React", text: "One panel for the front desk and one for admin, depending on who signs in." },
                        ],
                        flow: [
                            { title: "Check-in", text: "Customer and plate" },
                            { title: "Quote", text: "Tasks and parts" },
                            { title: "Workshop", text: "Mechanics by area" },
                            { title: "Review", text: "Inspector closes it" },
                            { title: "Invoice", text: "Invoice or delivery note" },
                            { title: "Payment", text: "Partial payments" },
                        ],
                        stats: [
                            { value: 51, label: "endpoints" },
                            { value: 17, label: "tables" },
                            { value: 10, label: "reports" },
                            { value: 73, label: "tests" },
                        ],
                    },
                },
                {
                    title: "VueltaBuena",
                    description: "Multi-store beverage e-commerce with real-time orders.",
                    details:
                        "Full purchase flow with persistent cart and checkout for pickup or delivery, real-time order tracking with Socket.io and WhatsApp confirmations, and an admin panel for products, orders and giveaways. Security with JWT, Google OAuth, roles and rate limiting. Deployed on a VPS with Nginx, PM2 and Docker.",
                    tags: tags.vueltabuena,
                    link: "https://vueltabuena.com",
                    breakdown: {
                        particles: { shapes: ["bottle", "bag", "pin"], labels: ["Pick", "Pay", "Delivered"] },
                        layersTitle: "How it's built",
                        hint: "Tap a layer to see what it does.",
                        layers: [
                            { name: "Data", tech: "MySQL · Sequelize", text: "22 models and 37 migrations: products, bundles, orders, stock and giveaways." },
                            { name: "Real time", tech: "Redis · BullMQ · Socket.io", text: "Orders go into a queue and every change is broadcast instantly." },
                            { name: "API", tech: "Express · JWT", text: "41 endpoints with Google OAuth, roles, rate limiting and Swagger." },
                            { name: "State", tech: "Redux Toolkit · redux-persist", text: "The cart survives even if you close the tab." },
                            { name: "Screens", tech: "Next.js · Framer Motion", text: "Store, checkout, order tracking and admin panel." },
                        ],
                        story: {
                            title: "The life of an order",
                            hint: "Scroll to follow it.",
                            steps: [
                                { title: "Cart", text: "You add products and the stock is held for 15 minutes.", visual: "cart" },
                                { title: "Payment", text: "Mercado Pago or cash, for pickup or delivery.", visual: "pay" },
                                { title: "Queue", text: "The order enters a Redis queue and is saved in a transaction.", visual: "queue" },
                                { title: "Live", text: "It reaches the store's panel instantly, over Socket.io.", visual: "live" },
                                { title: "Tracking", text: "The customer sees every status change without reloading.", visual: "status" },
                            ],
                            sample: {
                                order: "Order #1043",
                                items: ["Fernet 750 ml × 1", "Coca-Cola 2.25 L × 2", "Ice 3 kg × 1"],
                                reserved: "Stock held · 15:00",
                                methods: ["Mercado Pago", "Cash"],
                                queue: "Order queue",
                                toast: "New order",
                                statuses: ["Pending", "Confirmed", "Ready", "Delivered"],
                            },
                        },
                        features: {
                            title: "What's inside",
                            items: [
                                { icon: "store", title: "Store", text: "Catalog by category, bundles and a persistent cart." },
                                { icon: "card", title: "Checkout", text: "Mercado Pago or cash, pickup or delivery, with stock held." },
                                { icon: "live", title: "Real time", text: "Orders and stock that update themselves on every screen." },
                                { icon: "gift", title: "Giveaways", text: "Giveaways with live progress and push notifications." },
                                { icon: "admin", title: "Panel", text: "Products, stock, expenses, earnings and business metrics." },
                            ],
                        },
                        stats: [
                            { value: 41, label: "endpoints" },
                            { value: 22, label: "models" },
                            { value: 37, label: "migrations" },
                            { value: 67, label: "tests" },
                        ],
                    },
                },
                {
                    title: "Clubber",
                    description: "Event ticketing with Mercado Pago.",
                    details:
                        "Checkout with dynamic pricing and bundle promotions integrated with Mercado Pago, a promoter system with automatic allocation and quotas, door access control with re-entry and check-in, PWA and dynamic SEO per event. Lead frontend developer.",
                    tags: tags.clubber,
                    link: "https://clubbertickets.com",
                },
                {
                    title: "Websites",
                    description: "Landing pages and websites for clients in different industries.",
                    details:
                        "Websites for an insurance broker (heybroker.com.ar), a real estate development (altosdemargarita.com), a psychology practice and a cleaning-supplies shop with WhatsApp ordering. Responsive, fast and SEO-optimized.",
                    tags: tags.sites,
                    link: "https://heybroker.com.ar",
                },
            ],
        },
        skills: {
            title: "Skills",
            levels: { daily: "Daily use", projects: "Real projects", learning: "Courses & technical tests" },
            categories: ["Languages", "Frontend", "Backend", "Databases", "Auth & integrations", "DevOps & testing"],
        },
        contact: {
            title: "Contact",
            lead: "Available for job offers and projects.",
            details: "Río Cuarto, Argentina · Remote work · Reply within 24 hours",
        },
    },
};

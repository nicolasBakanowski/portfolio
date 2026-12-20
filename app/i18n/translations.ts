import type { ParticleShape } from "../components/breakdown/ParticleShapes";
import type { Story } from "../components/breakdown/OrderStory";
import type { Feature } from "../components/breakdown/FeatureAccordion";
import type { Cover } from "../components/Drawings";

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

export type Project = {
    title: string;
    description: string;
    details: string;
    tags: string[];
    link?: string;
    badge?: string;
    cover?: Cover;
    breakdown?: Breakdown;
};

export type Dictionary = {
    meta: { htmlLang: string };
    nav: { home: string; about: string; experience: string; projects: string; skills: string; contact: string; openMenu: string; closeMenu: string };
    cv: { href: string; short: string; download: string };
    home: { role: string; stack: string; linksLabel: string; seeProjects: string; contactMe: string };
    about: { title: string; paragraphs: string[]; facts: { title: string; text: string }[] };
    experience: { title: string; present: string; ownProducts: string; items: Experience[] };
    projects: { title: string; hint: string; seeDetails: string; seeBreakdown: string; seeSite: string; close: string; prev: string; next: string; items: Project[] };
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
            role: "Desarrollador fullstack en Río Cuarto, Argentina.",
            stack: "React, Next.js, TypeScript, Node.js y Python.",
            linksLabel: "Accesos rápidos",
            seeProjects: "Ver proyectos",
            contactMe: "Escribime",
        },
        about: {
            title: "Sobre mí",
            paragraphs: [
                "Soy Fullstack Developer y me especializo en React, Next.js, TypeScript, Node.js y Python. Me gusta construir productos completos: desde la interfaz y la experiencia de usuario hasta las APIs, las bases de datos, la autenticación y el deploy.",
                "Trabajé en plataformas de reserva de alojamiento, e-commerce, venta de entradas y sistemas de gestión. Creé y vendí AyreFren, un SaaS para talleres, y hoy desarrollo Lubrix, un software de gestión para lubricentros.",
                "En mis productos escribo tests de punta a punta, documento la arquitectura y despliego con Docker.",
            ],
            facts: [
                { title: "Experiencia", text: "Desarrollando software desde 2020" },
                { title: "Alcance", text: "Frontend y backend, de la idea al deploy" },
                { title: "Formación", text: "Técnico Superior en Desarrollo de Software · ITEC Río Cuarto" },
                { title: "Ubicación", text: "Río Cuarto, Argentina · trabajo remoto" },
            ],
        },
        experience: {
            title: "Experiencia",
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
            title: "Proyectos",
            hint: "Arrastrá la galería o usá las flechas. Tocá el proyecto de adelante para ver cómo está armado.",
            seeDetails: "Ver detalle",
            seeBreakdown: "Ver cómo está armado",
            seeSite: "Visitar el sitio",
            close: "Cerrar",
            prev: "Anterior",
            next: "Siguiente",
            items: [
                {
                    title: "Lubrix",
                    cover: "car",
                    description: "SaaS de gestión para lubricentros con turnos, stock y recordatorios.",
                    details:
                        "Búsqueda de vehículos por patente con historial completo de servicios, fichas de clientes, turnos por sucursal con control de capacidad, recordatorios automáticos por WhatsApp según kilómetros o meses, y control de stock con transferencias entre sucursales. Arquitectura multi-sucursal con aislamiento de datos y login con Google.",
                    tags: tags.lubrix,
                    link: "https://lubrix-eight.vercel.app",
                    breakdown: {
                        particles: { shapes: ["car", "drop", "bell"], labels: ["Llega el auto", "Cambio de aceite", "Te avisamos"] },
                        layersTitle: "Cómo está armado",
                        hint: "Tocá una capa para ver qué hace.",
                        layers: [
                            { name: "Datos", tech: "PostgreSQL · Prisma", text: "56 modelos con Row-Level Security: un lubricentro nunca ve los datos de otro." },
                            { name: "Jobs", tech: "Redis · BullMQ", text: "Recordatorios programados y envíos de WhatsApp con reintentos automáticos." },
                            { name: "Dominios", tech: "Monolito modular", text: "Identidad, taller, facturación y notificaciones, con límites claros entre sí." },
                            { name: "API", tech: "NestJS · JWT", text: "186 endpoints con guards de rol, aislamiento por sucursal y rate limiting." },
                            { name: "Pantallas", tech: "Next.js · React", text: "Panel del lubricentro, portal del chofer y administración de la plataforma." },
                        ],
                        story: {
                            title: "La vida de un service",
                            hint: "Deslizá para seguirlo.",
                            steps: [
                                { title: "Patente", text: "Se busca el vehículo por patente y aparece todo su historial.", visual: "plate" },
                                { title: "Service", text: "El mecánico completa el checklist del cambio de aceite.", visual: "checklist" },
                                { title: "Stock", text: "Lo usado se descuenta en la misma transacción que guarda el service.", visual: "stock" },
                                { title: "Próximo aviso", text: "Se calcula por kilómetros o por meses, según cuánto maneja ese auto.", visual: "reminder" },
                                { title: "WhatsApp", text: "Un job en la cola envía el recordatorio y reintenta si falla.", visual: "whatsapp" },
                            ],
                            sample: {
                                header: "Service #2087",
                                plate: "AE 482 JT",
                                vehicle: "Toyota Hilux · 52.300 km",
                                history: ["Último service: hace 4 meses", "3 services en esta sucursal"],
                                checklist: ["Aceite 5W-30", "Filtro de aceite", "Filtro de aire"],
                                stock: [
                                    { name: "Aceite 5W-30 (L)", from: 48, to: 41 },
                                    { name: "Filtro de aceite", from: 12, to: 11 },
                                ],
                                reminder: { km: "62.300 km", date: "o en unos 100 días", note: "Según los km por día de este auto" },
                                message: "Hola Juan, a tu Hilux le toca el cambio de aceite. ¿Te reservamos un turno?",
                            },
                        },
                        features: {
                            title: "Lo que incluye",
                            items: [
                                { icon: "calendar", title: "Turnos", text: "Agenda por sucursal con control de capacidad." },
                                { icon: "stock", title: "Stock", text: "Varias sucursales, traspasos, conteos y devoluciones a proveedores." },
                                { icon: "bell", title: "Recordatorios", text: "Avisos por WhatsApp según kilómetros o meses." },
                                { icon: "wallet", title: "Finanzas", text: "Caja, cuentas a cobrar y a pagar, y reportes." },
                                { icon: "network", title: "Red de vehículos", text: "El historial del auto lo acompaña entre lubricentros, con acceso controlado." },
                            ],
                        },
                        stats: [
                            { value: 186, label: "endpoints" },
                            { value: 56, label: "modelos" },
                            { value: 46, label: "migraciones" },
                            { value: 722, label: "tests" },
                        ],
                    },
                },
                {
                    title: "DOZZZE",
                    cover: "bed",
                    description: "Plataforma española de reserva de habitaciones, para DivergTech LLC.",
                    details:
                        "Flujo completo de reservas: búsqueda, filtrado, selección de habitaciones y borradores. Mapa interactivo con agrupación de marcadores y filtros por radio geográfico, más de 49 componentes reutilizables, autenticación con OAuth, internacionalización EN/ES, PWA mobile-first y tests de la lógica de precios con Vitest.",
                    tags: tags.dozzze,
                },
                {
                    title: "AyreFren",
                    cover: "truck",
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
                    cover: "moto",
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
                                header: "Pedido #1043",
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
                    cover: "ticket",
                    description: "Venta de entradas para eventos con Mercado Pago.",
                    details:
                        "Flujo de compra con precios dinámicos y promociones NxM integrado con Mercado Pago, sistema de RRPP con reparto automático y cupos, control de acceso con reingreso y check-in, PWA y SEO dinámico por evento. Principal desarrollador frontend.",
                    tags: tags.clubber,
                    link: "https://clubbertickets.com",
                },
                {
                    title: "Sitios web",
                    cover: "browser",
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
            role: "Fullstack developer in Río Cuarto, Argentina.",
            stack: "React, Next.js, TypeScript, Node.js and Python.",
            linksLabel: "Quick links",
            seeProjects: "See projects",
            contactMe: "Get in touch",
        },
        about: {
            title: "About me",
            paragraphs: [
                "I'm a Fullstack Developer specialized in React, Next.js, TypeScript, Node.js and Python. I enjoy building complete products: from the interface and user experience to APIs, databases, authentication and deployment.",
                "I've worked on room booking platforms, e-commerce, event ticketing and management systems. I built and sold AyreFren, a SaaS for repair shops, and I'm currently building Lubrix, a management software for oil-change shops.",
                "In my own products I write end-to-end tests, document the architecture and deploy with Docker.",
            ],
            facts: [
                { title: "Experience", text: "Building software since 2020" },
                { title: "Scope", text: "Frontend and backend, from idea to deploy" },
                { title: "Education", text: "Higher Technical Degree in Software Development · ITEC Río Cuarto" },
                { title: "Location", text: "Río Cuarto, Argentina · remote work" },
            ],
        },
        experience: {
            title: "Experience",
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
            title: "Projects",
            hint: "Drag the gallery or use the arrow keys. Tap the front project to see how it's built.",
            seeDetails: "See details",
            seeBreakdown: "See how it's built",
            seeSite: "Visit the site",
            close: "Close",
            prev: "Previous",
            next: "Next",
            items: [
                {
                    title: "Lubrix",
                    cover: "car",
                    description: "Management SaaS for oil-change shops with appointments, inventory and reminders.",
                    details:
                        "Vehicle lookup by license plate with full service history, customer records, appointments per branch with capacity control, automatic WhatsApp reminders based on mileage or time, and inventory with transfers between branches. Multi-branch architecture with data isolation and Google sign-in.",
                    tags: tags.lubrix,
                    link: "https://lubrix-eight.vercel.app",
                    breakdown: {
                        particles: { shapes: ["car", "drop", "bell"], labels: ["The car arrives", "Oil change", "We remind you"] },
                        layersTitle: "How it's built",
                        hint: "Tap a layer to see what it does.",
                        layers: [
                            { name: "Data", tech: "PostgreSQL · Prisma", text: "56 models with Row-Level Security: one shop never sees another shop's data." },
                            { name: "Jobs", tech: "Redis · BullMQ", text: "Scheduled reminders and WhatsApp messages with automatic retries." },
                            { name: "Domains", tech: "Modular monolith", text: "Identity, workshop, billing and notifications, with clear boundaries." },
                            { name: "API", tech: "NestJS · JWT", text: "186 endpoints with role guards, per-branch isolation and rate limiting." },
                            { name: "Screens", tech: "Next.js · React", text: "Shop dashboard, driver portal and platform admin." },
                        ],
                        story: {
                            title: "The life of a service",
                            hint: "Scroll to follow it.",
                            steps: [
                                { title: "Plate", text: "The vehicle is found by its plate, with its full history.", visual: "plate" },
                                { title: "Service", text: "The mechanic completes the oil-change checklist.", visual: "checklist" },
                                { title: "Stock", text: "Parts used are deducted in the same transaction that saves the service.", visual: "stock" },
                                { title: "Next reminder", text: "Calculated by mileage or months, based on how much that car is driven.", visual: "reminder" },
                                { title: "WhatsApp", text: "A queued job sends the reminder and retries if it fails.", visual: "whatsapp" },
                            ],
                            sample: {
                                header: "Service #2087",
                                plate: "AE 482 JT",
                                vehicle: "Toyota Hilux · 52,300 km",
                                history: ["Last service: 4 months ago", "3 services at this branch"],
                                checklist: ["5W-30 oil", "Oil filter", "Air filter"],
                                stock: [
                                    { name: "5W-30 oil (L)", from: 48, to: 41 },
                                    { name: "Oil filter", from: 12, to: 11 },
                                ],
                                reminder: { km: "62,300 km", date: "or in about 100 days", note: "Based on this car's km per day" },
                                message: "Hi Juan, your Hilux is due for an oil change. Want us to book you a slot?",
                            },
                        },
                        features: {
                            title: "What's inside",
                            items: [
                                { icon: "calendar", title: "Appointments", text: "Per-branch schedule with capacity control." },
                                { icon: "stock", title: "Inventory", text: "Multiple branches, transfers, counts and supplier returns." },
                                { icon: "bell", title: "Reminders", text: "WhatsApp reminders based on mileage or months." },
                                { icon: "wallet", title: "Finance", text: "Cash register, receivables, payables and reports." },
                                { icon: "network", title: "Vehicle network", text: "A car's history follows it across shops, with controlled access." },
                            ],
                        },
                        stats: [
                            { value: 186, label: "endpoints" },
                            { value: 56, label: "models" },
                            { value: 46, label: "migrations" },
                            { value: 722, label: "tests" },
                        ],
                    },
                },
                {
                    title: "DOZZZE",
                    cover: "bed",
                    description: "Spanish room booking platform, for DivergTech LLC.",
                    details:
                        "Complete booking flow: search, filtering, room selection and drafts. Interactive map with marker clustering and geographic radius filters, 49+ reusable components, OAuth authentication, EN/ES internationalization, a mobile-first PWA and Vitest tests for pricing logic.",
                    tags: tags.dozzze,
                },
                {
                    title: "AyreFren",
                    cover: "truck",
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
                    cover: "moto",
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
                                header: "Order #1043",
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
                    cover: "ticket",
                    description: "Event ticketing with Mercado Pago.",
                    details:
                        "Checkout with dynamic pricing and bundle promotions integrated with Mercado Pago, a promoter system with automatic allocation and quotas, door access control with re-entry and check-in, PWA and dynamic SEO per event. Lead frontend developer.",
                    tags: tags.clubber,
                    link: "https://clubbertickets.com",
                },
                {
                    title: "Websites",
                    cover: "browser",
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

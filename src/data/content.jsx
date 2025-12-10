import { Video, Globe, QrCode, Zap, Database, Palette } from 'lucide-react';

export const services = [
    {
        id: 'videos',
        title: 'Videos Virales',
        description: 'Edición dinámica para TikTok, Reels y Shorts que retiene la atención.',
        icon: <Video size={32} />,
        detail: 'Creamos contenido vertical de alto impacto diseñado para viralizarse. Incluye guionización, edición rítmica y subtítulos animados.'
    },
    {
        id: 'landing',
        title: 'Landing Pages',
        description: 'Páginas web optimizadas para convertir visitantes en clientes.',
        icon: <Globe size={32} />,
        detail: 'Diseño ultra-rápido y persuasivo. Enfocado en la conversión con estructuras probadas de copywriting y diseño UX.'
    },
    {
        id: 'qr',
        title: 'Menús QR',
        description: 'Digitaliza tu carta y optimiza la experiencia de tus comensales.',
        icon: <QrCode size={32} />,
        detail: 'Menús interactivos, actualizables en tiempo real y sin contacto. Ideales para restaurantes modernos.'
    },
    {
        id: 'automatizacion',
        title: 'Automatizaciones n8n',
        description: 'Conecta tus apps y elimina tareas repetitivas.',
        icon: <Zap size={32} />,
        detail: 'Integramos WhatsApp, Email, CRM y hojas de cálculo para que tu negocio funcione en piloto automático.'
    },
    {
        id: 'gestion',
        title: 'Software de Gestión',
        description: 'Sistemas a medida para controlar tu inventario y ventas.',
        icon: <Database size={32} />,
        detail: 'Dashboards personalizados y CRMs simples para mantener el control total de tu operación sin complicaciones.'
    },
    {
        id: 'branding',
        title: 'Branding Visual',
        description: 'Identidad visual que hace tu marca inolvidable.',
        icon: <Palette size={32} />,
        detail: 'Logotipos, paletas de color y manuales de marca que transmiten profesionalismo y coherencia.'
    }
];

export const packs = [
    {
        id: 'despegue',
        title: 'Despegue Viral',
        price: 'Consultar',
        features: ['4 Videos Verticales', 'Optimización de Perfil', '1 Landing Page Básica'],
        highlight: false
    },
    {
        id: 'eficiencia',
        title: 'Eficiencia Total',
        price: 'Consultar',
        features: ['Automatización de Leads', 'CRM Básico', 'Email Marketing Setup'],
        highlight: true
    },
    {
        id: 'premium',
        title: 'Full HypeLoop',
        price: 'Consultar',
        features: ['Gestión Completa RRSS', 'Web Corporativa', 'Automatización 360°'],
        highlight: false
    }
];

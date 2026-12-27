import type { ImageMetadata } from 'astro';
import serverImg from '../assets/server-page.png';
import youtubeImg from '../assets/Dashboard.png';
import shopylinkImg from '../assets/Shopylink.png';
import niddoflowImg from '../assets/Niddoflow.png';

interface Project {
  id: string;
  name: string;
  /** Qué es, en una frase corta */
  tagline: string;
  /** Qué hace y para quién */
  description: string;
  highlights: { title: string; text: string }[];
  technologies: string[];
  image: ImageMetadata;
  imageAlt: string;
  /**
   * Video opcional en 16:9, alojado en Cloudinary (carpeta "portafolio").
   * Si existe, reemplaza a la captura y se reproduce solo al ver la sección.
   */
  video?: { src: string; poster: string };
  /** Color propio de la sección */
  tint: string;
  githubUrl: string | null;
  /** null = sin demo pública: no se muestra el botón */
  demoUrl: string | null;
}

const CLOUDINARY = 'https://res.cloudinary.com/dfxeccqh2';

export const projects: Project[] = [
  {
    id: 'servidor-casero',
    name: 'Servidor Casero',
    tagline: 'Un portátil viejo convertido en servidor',
    description:
      'Reconvertí un Acer Aspire 3 en un servidor con Ubuntu, Docker y un túnel de Cloudflare. Su web lo cuenta con un portátil 3D que se abre con el scroll y muestra sus métricas reales.',
    highlights: [
      { title: 'Métricas en vivo', text: 'CPU, memoria y disco cada 3 segundos con FastAPI.' },
      { title: 'Escena 3D real', text: 'El panel se dibuja dentro de la pantalla del modelo.' },
      { title: 'Despliegue automático', text: 'Cada push a main publica una versión nueva.' },
    ],
    technologies: ['React', 'three.js', 'FastAPI', 'Docker', 'Cloudflare'],
    image: serverImg,
    imageAlt: 'Web del servidor casero con un portátil 3D que muestra métricas en su pantalla',
    video: {
      src: `${CLOUDINARY}/video/upload/v1798403844/portafolio/servidor.mp4`,
      poster: `${CLOUDINARY}/image/upload/v1798403842/portafolio/servidor-portada.webp`,
    },
    tint: '#22d3ee',
    githubUrl: 'https://github.com/AndrewLicona/server-page',
    demoUrl: 'https://miserverlab.xyz',
  },
  {
    id: 'shopylink',
    name: 'ShopyLink',
    tagline: 'Tu tienda en línea en un solo enlace',
    description:
      'Plataforma SaaS para que emprendedores creen su tienda, organicen el catálogo y reciban los pedidos detallados directamente en WhatsApp.',
    highlights: [
      { title: 'Pedidos por WhatsApp', text: 'El cliente elige y el negocio recibe el detalle.' },
      { title: 'Variantes flexibles', text: 'Precio y stock propios por talla o color.' },
      { title: 'Panel de gestión', text: 'Ventas, pedidos, productos y configuración.' },
    ],
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL'],
    image: shopylinkImg,
    imageAlt: 'Compra en una tienda de ShopyLink: elegir un perfume, agregarlo y revisar el pedido para WhatsApp',
    video: {
      src: `${CLOUDINARY}/video/upload/v1798403844/portafolio/shopylink.mp4`,
      poster: `${CLOUDINARY}/image/upload/v1798403842/portafolio/shopylink-portada.webp`,
    },
    tint: '#fb923c',
    githubUrl: 'https://github.com/AndrewLicona/ShopyLink',
    demoUrl: 'https://shopylinks.shop/j-s-a-perfumeria',
  },
  {
    id: 'niddoflow',
    name: 'NiddoFlow',
    tagline: 'Finanzas personales y familiares en orden',
    description:
      'Aplicación para registrar ingresos, gastos, presupuestos y deudas en familia. Analiza los movimientos y los convierte en avisos y consejos útiles.',
    highlights: [
      { title: 'Centro de inteligencia', text: 'Detecta hábitos, gastos recurrentes y excesos.' },
      { title: '7 tipos de gráficos', text: 'Tendencias, distribución y flujo de caja.' },
      { title: 'Reportes', text: 'Exporta a PDF y descarga el historial en CSV.' },
    ],
    technologies: ['Next.js', 'FastAPI', 'Supabase', 'Prisma', 'PWA'],
    image: niddoflowImg,
    imageAlt: 'NiddoFlow en uso: panel familiar, registro de un gasto, gráficos, presupuestos y metas de ahorro',
    video: {
      src: `${CLOUDINARY}/video/upload/v1798405416/portafolio/niddoflow-app.mp4`,
      poster: `${CLOUDINARY}/image/upload/v1798405415/portafolio/niddoflow-app-portada.webp`,
    },
    tint: '#818cf8',
    githubUrl: 'https://github.com/AndrewLicona/NiddoFlow',
    demoUrl: 'https://niddoflow.miserverlab.xyz',
  },
  {
    id: 'youtube-dashboard',
    name: 'YouTube Dashboard',
    tagline: 'Las métricas de un canal, claras y compartibles',
    description:
      'Panel de analíticas que nació para mi propio canal. Reúne vistas, likes, suscriptores y los videos con mejor rendimiento, con filtros por periodo.',
    highlights: [
      { title: 'Varios canales', text: 'Cada creador conecta el suyo con Google.' },
      { title: 'Enlace público', text: 'Cada canal tiene un panel para compartir.' },
      { title: 'Tokens cifrados', text: 'Las credenciales OAuth se guardan con Fernet.' },
    ],
    technologies: ['React', 'TypeScript', 'FastAPI', 'YouTube API', 'Docker'],
    image: youtubeImg,
    imageAlt: 'Panel de YouTube con vistas totales, gráfico de rendimiento y videos destacados',
    tint: '#22c55e',
    githubUrl: 'https://github.com/AndrewLicona/dashboard-youtube',
    demoUrl: null,
  },
];

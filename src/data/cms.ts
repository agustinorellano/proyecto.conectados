import {
  PenLine,
  Mail,
  Megaphone,
  BarChart3,
  Users,
  Bell,
  ShieldCheck,
  Globe,
  EyeOff,
  type LucideIcon,
} from 'lucide-react';

export type CmsVisual = 'editor' | 'newsletter' | 'campaigns' | 'stats' | 'team' | 'alerts';

export interface CmsGroup {
  icon: LucideIcon;
  visual: CmsVisual;
  title: string;
  text: string;
  chips: string[];
}

// Deliberately short: one line + three chips per block. The long detail
// lives in the sales conversation, not on the page.
export const CMS_GROUPS: CmsGroup[] = [
  {
    icon: PenLine,
    visual: 'editor',
    title: 'Contenido',
    text: 'Editás tu sitio viendo tu sitio.',
    chips: ['Vista previa en vivo', 'Borrador y publicación', 'Historial con deshacer'],
  },
  {
    icon: Mail,
    visual: 'newsletter',
    title: 'Suscriptores',
    text: 'Recolectá los mails de tus visitantes.',
    chips: ['Popup propio', 'Lista en CSV', 'Anti-robots'],
  },
  {
    icon: Megaphone,
    visual: 'campaigns',
    title: 'Campañas',
    text: 'Promociones, QR y piezas para redes.',
    chips: ['Avisos con fechas', 'QR por campaña', 'Placas Instagram'],
  },
  {
    icon: BarChart3,
    visual: 'stats',
    title: 'Estadísticas',
    text: 'Entendé qué hacen quienes entran.',
    chips: ['Visitas y clics', 'Origen del tráfico', 'Resumen semanal'],
  },
  {
    icon: Users,
    visual: 'team',
    title: 'Equipo',
    text: 'Cada persona entra con lo que necesita.',
    chips: ['Accesos propios', 'Admin y Editor', 'Recuperación de clave'],
  },
  {
    icon: Bell,
    visual: 'alerts',
    title: 'Avisos',
    text: 'Enterate sin entrar a mirar.',
    chips: ['Notificaciones', 'Avisos agendados', 'Monitoreo 24/7'],
  },
];

export const CMS_GUARANTEES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Globe, title: 'Independiente', text: 'Panel aparte de tu web.' },
  { icon: ShieldCheck, title: 'Acceso controlado', text: 'Escribir requiere iniciar sesión.' },
  { icon: EyeOff, title: 'Sin datos personales', text: 'Solo conteos de visitas.' },
];

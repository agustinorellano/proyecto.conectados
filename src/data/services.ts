import { Code2, Megaphone, type LucideIcon } from 'lucide-react';

export type ServiceId = 'marketing' | 'web' | 'cms' | 'crm';

export interface Service {
  id: ServiceId;
  /** Full name (menu and headings) */
  title: string;
  /** Short label for tabs */
  tab: string;
  /** One-liner for the nav menu */
  desc: string;
  /** Headline: `lead` in dark, `accent` in brand blue */
  lead: string;
  accent: string;
  text: string;
  chips: string[];
  href: string;
  cta: string;
  icon?: LucideIcon;
  logo?: string;
}

/** Single source for the home Services block and the navbar menu. */
export const SERVICES: Service[] = [
  {
    id: 'marketing',
    title: 'Marketing y comunicación',
    tab: 'Marketing',
    desc: 'Marca, redes y contenido',
    lead: 'Tu marca,',
    accent: 'siempre presente.',
    text: 'Identidad, redes sociales y contenido con un calendario claro, para que comuniques con constancia.',
    chips: ['Identidad de marca', 'Redes y pauta', 'Calendario editorial'],
    href: '/pilares/comunicacion-digital',
    cta: 'Ver comunicación digital',
    icon: Megaphone,
  },
  {
    id: 'web',
    title: 'Desarrollo Web',
    tab: 'Desarrollo Web',
    desc: 'Sitios y plataformas a medida',
    lead: 'Un sitio que',
    accent: 'trabaja por vos.',
    text: 'Sitios y plataformas a medida, rápidos y pensados para convertir visitas en clientes.',
    chips: ['A medida', 'Rápido', 'Adaptable a celular'],
    href: '/pilares/desarrollo-web',
    cta: 'Ver desarrollo web',
    icon: Code2,
  },
  {
    id: 'cms',
    title: 'Gestor de contenido',
    tab: 'Gestor de contenido',
    desc: 'Conectado CMS · tu sitio, bajo tu control',
    lead: 'Editá tu sitio',
    accent: 'sin depender de nadie.',
    text: 'Conectado CMS: un panel para publicar contenido, gestionar suscriptores y ver estadísticas.',
    chips: ['Contenido', 'Suscriptores', 'Estadísticas'],
    href: '/cms',
    cta: 'Conocer Conectado CMS',
    logo: '/cms-icon.webp',
  },
  {
    id: 'crm',
    title: 'CRM · Conectado Flow',
    tab: 'CRM',
    desc: 'Leads, ventas y cobros en un lugar',
    lead: 'Del primer contacto',
    accent: 'hasta el cobro.',
    text: 'Conectado Flow: clientes, ventas, cobros y facturas en un solo lugar, con avisos para que nada se pase.',
    chips: ['Leads y clientes', 'Ventas y cobros', 'Facturación ARCA'],
    href: '/flow',
    cta: 'Conocer Conectado Flow',
    logo: '/flow-icon.webp',
  },
];

import {
  UserPlus,
  Wallet,
  Package,
  CalendarDays,
  FileText,
  BarChart3,
  Building2,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type FlowVisual = 'pipeline' | 'sales' | 'products' | 'meetings' | 'invoice' | 'analytics';

export interface FlowGroup {
  icon: LucideIcon;
  visual: FlowVisual;
  title: string;
  text: string;
  chips: string[];
}

export const FLOW_GROUPS: FlowGroup[] = [
  {
    icon: UserPlus,
    visual: 'pipeline',
    title: 'Leads y clientes',
    text: 'Del primer contacto al cierre.',
    chips: ['Fichas completas', 'Pipeline Kanban', 'Importación CSV'],
  },
  {
    icon: Wallet,
    visual: 'sales',
    title: 'Ventas y cobros',
    text: 'Sabé quién pagó y quién debe.',
    chips: ['Cuotas', 'Vencimientos', 'Multi-moneda'],
  },
  {
    icon: Package,
    visual: 'products',
    title: 'Productos y proveedores',
    text: 'Catálogo, stock y pedidos al día.',
    chips: ['Catálogo', 'Control de stock', 'Pedidos y pagos'],
  },
  {
    icon: CalendarDays,
    visual: 'meetings',
    title: 'Reuniones y mensajes',
    text: 'Agenda y contacto en un lugar.',
    chips: ['Google Calendar', 'Plantillas WhatsApp', 'Recordatorios'],
  },
  {
    icon: FileText,
    visual: 'invoice',
    title: 'Facturación',
    text: 'Presupuestos y factura electrónica.',
    chips: ['ARCA Factura B y C', 'Presupuestos', 'PDF propio'],
  },
  {
    icon: BarChart3,
    visual: 'analytics',
    title: 'Analytics y costos',
    text: 'Tu ganancia real, no solo ventas.',
    chips: ['KPIs y metas', 'Gastos por categoría', 'Excel y PDF'],
  },
];

export const FLOW_GUARANTEES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Building2, title: 'Multi-comercio', text: 'Varios negocios, una cuenta.' },
  { icon: Users, title: '4 roles', text: 'Admin, gerente, vendedor y consulta.' },
  { icon: ShieldCheck, title: 'Datos separados', text: 'Cada organización ve lo suyo.' },
];

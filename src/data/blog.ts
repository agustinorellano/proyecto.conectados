import type { ServiceId } from './services';

export type Block = { type: 'h'; text: string } | { type: 'p'; text: string } | { type: 'li'; items: string[] };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  /** Category label shown on the cover */
  category: string;
  /** Picks the cover icon and gradient */
  serviceId: ServiceId;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  readMin: number;
  body: Block[];
}

/**
 * Blog posts, newest first. To publish a new article, add an object at the top of this list.
 * The first three appear on the home page.
 */
export const POSTS: Post[] = [
  {
    slug: 'senales-de-que-necesitas-un-sitio-nuevo',
    title: 'Señales de que tu empresa necesita un sitio nuevo',
    excerpt:
      'Si tu web no se ve bien en el celular, tarda en cargar o no genera consultas, quizás es momento de renovarla.',
    category: 'Desarrollo Web',
    serviceId: 'web',
    date: '2026-12-12',
    readMin: 3,
    body: [
      {
        type: 'p',
        text: 'Tu sitio suele ser el primer contacto entre tu empresa y un cliente. Si ese primer contacto es lento, confuso o roto, la consulta se pierde antes de empezar.',
      },
      { type: 'h', text: 'Tres señales para mirar' },
      {
        type: 'li',
        items: [
          'No se ve bien en el celular. Hoy gran parte de las visitas llegan desde el teléfono: si hay que hacer zoom para leer o los botones no se tocan, la gente se va.',
          'Tarda en cargar. Una web lenta cansa. Imágenes pesadas y código viejo suelen ser la causa, y casi siempre tienen solución.',
          'No genera consultas. Si tenés visitas pero nadie escribe, probablemente el mensaje no es claro o falta un llamado a la acción visible.',
        ],
      },
      { type: 'h', text: '¿Renovar o ajustar?' },
      {
        type: 'p',
        text: 'No siempre hace falta empezar de cero. A veces alcanza con ordenar el contenido y mejorar la velocidad; otras, conviene rehacer el sitio pensando en los objetivos de hoy. Una charla corta alcanza para saber cuál es tu caso.',
      },
    ],
  },
  {
    slug: 'por-que-un-calendario-editorial-le-gana-a-la-inspiracion',
    title: 'Por qué un calendario editorial le gana a la inspiración',
    excerpt:
      'Publicar con constancia y un plan claro rinde más que subir contenido solo cuando surge la idea.',
    category: 'Marketing y comunicación',
    serviceId: 'marketing',
    date: '2026-12-05',
    readMin: 3,
    body: [
      {
        type: 'p',
        text: 'Publicar cuando aparece una idea parece lo más natural, pero suele terminar en semanas de silencio seguidas de ráfagas de contenido. Tu audiencia nota esa irregularidad.',
      },
      { type: 'h', text: 'Qué es un calendario editorial' },
      {
        type: 'p',
        text: 'Es un plan simple de qué vas a publicar, en qué canal y qué día. No tiene que ser complejo: una grilla con fechas, formatos y objetivos ya ordena el trabajo.',
      },
      { type: 'h', text: 'Por qué funciona' },
      {
        type: 'li',
        items: [
          'Te obliga a decidir con tiempo, en lugar de improvisar el mismo día.',
          'Permite reutilizar una idea en distintos formatos.',
          'Hace posible medir qué contenido da mejores resultados y ajustarlo.',
        ],
      },
      {
        type: 'p',
        text: 'Empezá de a poco: elegí uno o dos canales, definí una frecuencia que puedas sostener y revisá los resultados cada mes.',
      },
    ],
  },
  {
    slug: 'cinco-senales-de-que-ya-necesitas-un-crm',
    title: 'Cinco señales de que ya necesitás un CRM',
    excerpt:
      'Leads que se pierden, cobros que se olvidan y planillas por todos lados: así se ve un negocio que pide un CRM.',
    category: 'CRM',
    serviceId: 'crm',
    date: '2026-11-28',
    readMin: 4,
    body: [
      {
        type: 'p',
        text: 'Cuando un negocio crece, llevar todo de memoria deja de alcanzar. Estas son algunas señales de que es momento de ordenar la gestión comercial.',
      },
      { type: 'h', text: 'Las cinco señales' },
      {
        type: 'li',
        items: [
          'Los contactos viven en chats, planillas y cuadernos distintos.',
          'Se te pasan leads sin responder y no te das cuenta hasta tarde.',
          'No sabés quién te debe un cobro hasta que lo preguntás.',
          'Cada vendedor lleva su propio registro y nadie ve el panorama completo.',
          'No tenés claro cuánto vendiste ni cuánto te queda realmente.',
        ],
      },
      { type: 'h', text: 'Qué cambia con un CRM' },
      {
        type: 'p',
        text: 'Un CRM junta clientes, ventas y cobros en un solo lugar y te avisa lo que no puede esperar. En Conectado Flow, por ejemplo, ves el recorrido completo, del primer contacto hasta el cobro, y recibís avisos de leads sin contactar o cobros vencidos.',
      },
    ],
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });

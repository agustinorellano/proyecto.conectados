import { PenLine, Mail, Megaphone, BarChart3, Users, Bell, type LucideIcon } from 'lucide-react';

export interface CmsGroup {
  icon: LucideIcon;
  title: string;
  intro: string;
  items: string[];
  note?: string;
}

export const CMS_GROUPS: CmsGroup[] = [
  {
    icon: PenLine,
    title: 'Contenido',
    intro: 'Editás tu sitio viendo tu sitio.',
    items: [
      'Editor visual con vista previa en vivo: la web real de un lado y los textos del otro, en versión escritorio o celular.',
      'Textos, preguntas frecuentes, fotos y videos del sitio, editables desde un mismo lugar.',
      'Listas de contenido (catálogo, eventos y más): agregá, ordená arrastrando, duplicá u ocultá.',
      'Los cambios quedan como borrador hasta que publicás, con publicación programada e historial con deshacer.',
    ],
  },
  {
    icon: Mail,
    title: 'Newsletter y suscriptores',
    intro: 'Recolectá los mails de tus visitantes.',
    items: [
      'Popup de newsletter con tu foto, título, texto y aviso legal, con vista previa mientras lo armás.',
      'Elegís cuándo aparece: a los pocos segundos, cuando la persona se va, o lo primero que pase.',
      'Lista de suscriptores con fecha y página de origen: buscá, descargá en CSV o eliminá las bajas.',
      'Cada mail se guarda una sola vez y el formulario tiene protección contra robots.',
    ],
    note: 'El envío de los mails se hace con la herramienta que ya uses (Mailchimp, Brevo…).',
  },
  {
    icon: Megaphone,
    title: 'Campañas y redes',
    intro: 'Mové lo que pasa en el sitio sin tocar el sitio.',
    items: [
      'Aviso del sitio: una cinta arriba de todas las páginas, con botón opcional y fechas de inicio y fin.',
      'Promociones con fechas, que se ven en el sitio con su banner.',
      'Links y QR por campaña, con estilo de marca, marcos y banners para imprimir (PNG y SVG).',
      'Piezas para redes: placas para Instagram en cuadrado, vertical o historia, con epígrafe sugerido.',
    ],
  },
  {
    icon: BarChart3,
    title: 'Estadísticas',
    intro: 'Entendé qué hacen las personas que entran.',
    items: [
      'Visitas y acciones clave, como clics a WhatsApp y productos en el carrito.',
      'El recorrido de las visitas, desde que entran hasta que piden.',
      'De dónde llegan, qué ven más y los mejores días y horarios.',
      'Comparación con el período anterior y un resumen semanal por notificación.',
    ],
    note: 'Todo son conteos: no se guardan datos personales.',
  },
  {
    icon: Users,
    title: 'Equipo y accesos',
    intro: 'Cada persona entra con lo que necesita.',
    items: [
      'Varias personas del equipo, cada una con su propio acceso.',
      'Dos roles: Administrador (todo, incluido el equipo) y Editor (contenido, imágenes y promociones).',
      'El administrador crea y gestiona los accesos desde el mismo panel.',
      'Ingreso con email y contraseña, y recuperación si se olvida.',
    ],
  },
  {
    icon: Bell,
    title: 'Avisos y estado del sitio',
    intro: 'Enterate de lo importante sin entrar a mirar.',
    items: [
      'Notificaciones en el celular o la computadora: clics a WhatsApp, productos en el carrito, eventos de mañana y promociones por terminar.',
      'Avisos agendados por el equipo: una vez, todos los días o todas las semanas.',
      'Monitoreo del sitio cada 5 minutos: si algo falla, nos avisa primero a nosotros.',
      'Globitos en el menú con la cantidad de avisos sin ver.',
    ],
  },
];

export const CMS_GUARANTEES = [
  {
    title: 'Independiente de tu sitio',
    text: 'El panel vive en su propia dirección, aparte de la web, y no aparece en los buscadores.',
  },
  {
    title: 'Acceso controlado',
    text: 'El público solo puede leer lo que marcás como visible. Para escribir hay que iniciar sesión.',
  },
  {
    title: 'Estadísticas sin datos personales',
    text: 'Se cuentan visitas y acciones, nunca quién las hizo.',
  },
];

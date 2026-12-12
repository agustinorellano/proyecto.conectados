export interface FaqItem {
  q: string;
  a: string;
}

/** Answers only restate what the site already says; no prices or deadlines are promised here. */
export const FAQ: FaqItem[] = [
  {
    q: '¿Qué servicios ofrecen?',
    a: 'Desarrollo web, marketing y comunicación digital, un gestor de contenido (Conectado CMS) y un CRM para equipos de venta (Conectado Flow). Todo con un solo equipo detrás, así estrategia, diseño y desarrollo van en la misma dirección.',
  },
  {
    q: '¿Cómo empieza un proyecto?',
    a: 'Con una llamada sin compromiso, donde nos contás qué necesita tu empresa. Después te armamos una propuesta con los servicios que mejor encajen con tu caso.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Cada servicio tiene un precio de partida, que ves en la sección Servicios, y el valor final varía según el proyecto. Después de la primera charla te pasamos una propuesta a medida, con el detalle de qué incluye.',
  },
  {
    q: '¿Cuánto tarda en estar listo?',
    a: 'Depende del proyecto. En la etapa de estrategia definimos objetivos, plan de trabajo y tiempos, para que sepas qué esperar antes de empezar a construir.',
  },
  {
    q: '¿Tengo que saber de tecnología?',
    a: 'No. Nos encargamos de la parte técnica de punta a punta. Y con Conectado CMS podés editar y publicar contenido en tu sitio por tu cuenta, sin depender de nadie.',
  },
  {
    q: '¿Qué es Conectado Flow?',
    a: 'Es nuestro CRM para equipos de venta: clientes, ventas, cobros y facturas en un solo lugar, con avisos para que ningún lead o cobro se pase.',
  },
  {
    q: '¿Qué pasa después de lanzar el proyecto?',
    a: 'No te dejamos solo. Con Plan Conectado tenés soporte mensual continuo, y seguimos midiendo y optimizando para sostener los resultados.',
  },
];

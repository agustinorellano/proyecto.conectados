import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { RollButton } from './RollButton';
import { PILLARS } from '../data/pillars';
import { Sticker } from './Sticker';
import { MousePointerClick } from 'lucide-react';

const FEATURED_SLUGS = ['comunicacion-digital', 'desarrollo-web'];

const PRODUCTS = [
  {
    name: 'Conectado CMS',
    icon: '/cms-icon.webp',
    href: '/cms',
    description: 'Un gestor de contenido para tu página web: editá cada sección y recolectá los mails de tus visitantes.',
    features: ['Secciones personalizables', 'Captura de mails', 'Estadísticas'],
  },
  {
    name: 'Conectado Flow',
    icon: '/flow-icon.webp',
    href: '/flow',
    description: 'Un CRM para tu equipo de ventas: leads, clientes, cobros y facturas en un solo lugar.',
    features: ['Leads y pipeline', 'Ventas y cobros', 'Factura electrónica'],
  },
];

export function Pillars() {
  const featured = PILLARS.filter((p) => FEATURED_SLUGS.includes(p.slug));

  return (
    <section id="pilares" className="relative bg-[#F5F5F5] pt-16 sm:pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-28">
      <Sticker icon={MousePointerClick} tone="navy" rotate={4} className="right-[6%] top-[5%]">Elegí tu camino</Sticker>
      <div className="max-w-[1440px] mx-auto">
        <Reveal className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6 sm:mb-8">
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">
            2
          </span>
          <span className="text-xs sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
            Servicios
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2
            className="font-medium text-gray-900 leading-[1.08] tracking-[-0.03em] px-5 sm:px-8 lg:px-12 mb-10 sm:mb-14 lg:mb-16"
            style={{ fontSize: 'clamp(1.75rem, 7vw, 4.2rem)' }}
          >
            Lo que hacemos crecer, hoy
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 px-5 sm:px-8 lg:px-12">
          {featured.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.slug} delay={120 + i * 90} className="h-full">
                <Link to={`/pilares/${p.slug}`} className="group cursor-pointer block h-full">
                  <div
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1230] to-[#050814] p-6 sm:p-8 flex flex-col h-full"
                    style={{ minHeight: 'clamp(360px, 42vw, 500px)' }}
                  >
                    <div
                      className={`absolute w-80 h-80 rounded-full pointer-events-none transition-transform duration-700 group-hover:scale-110 ${
                        i % 2 === 0 ? '-right-24 -top-24' : '-left-24 -bottom-24'
                      }`}
                      style={{ background: 'radial-gradient(circle, rgba(51,85,255,0.28) 0%, transparent 70%)' }}
                    />
                    <Icon
                      size={200}
                      strokeWidth={1}
                      className="absolute -right-10 -bottom-10 text-[#3355FF]/15 pointer-events-none transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
                    />

                    <span className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5C7CFF] to-[#3355FF] flex items-center justify-center mb-auto shadow-[0_16px_40px_rgba(51,85,255,0.35)]">
                      <Icon size={24} className="text-white" strokeWidth={1.6} />
                    </span>

                    <div className="relative">
                      <span className="block text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#7C93FF] mb-2">
                        Servicio
                      </span>
                      <h3 className="text-white text-3xl sm:text-4xl font-semibold tracking-[-0.02em] mb-3 leading-[1.08]">
                        {p.title}
                      </h3>
                      <p className="text-white/65 text-[13px] sm:text-[15px] leading-relaxed max-w-[36ch] mb-5">
                        {p.cardDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {p.services.map((service, si) => (
                          <span
                            key={service}
                            className="text-[11px] sm:text-[12px] text-white/80 bg-white/10 border border-white/15 rounded-full px-3 py-1.5 transition-all duration-300 group-hover:bg-white/15 group-hover:-translate-y-0.5"
                            style={{ transitionDelay: `${si * 40}ms` }}
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-3 rounded-full bg-[#3355FF] group-hover:bg-[#2646E0] text-white font-medium text-[13px] sm:text-sm pl-5 sm:pl-6 pr-2 py-2 transition-colors duration-300">
                        <span className="overflow-hidden h-[20px]">
                          <span
                            className="flex flex-col transition-transform duration-500 group-hover:-translate-y-1/2"
                            style={{ transitionTimingFunction: 'cubic-bezier(0.25,0.1,0.25,1)' }}
                          >
                            <span className="h-[20px] leading-[20px] whitespace-nowrap">{p.cta}</span>
                            <span className="h-[20px] leading-[20px] whitespace-nowrap">{p.cta}</span>
                          </span>
                        </span>
                        <span
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:-rotate-45"
                          style={{ transitionTimingFunction: 'cubic-bezier(0.25,0.1,0.25,1)' }}
                        >
                          <ArrowRight size={15} className="text-[#3355FF]" />
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 px-5 sm:px-8 lg:px-12 mt-5 sm:mt-6 lg:mt-8">
          {PRODUCTS.map((product, i) => (
            <Reveal key={product.name} delay={300 + i * 90} className="h-full">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1230] to-[#050814] p-6 sm:p-8 flex flex-col gap-6 h-full">
                <div
                  className={`absolute w-72 h-72 rounded-full pointer-events-none ${
                    i % 2 === 0 ? '-right-24 -top-24' : '-left-24 -bottom-24'
                  }`}
                  style={{ background: 'radial-gradient(circle, rgba(51,85,255,0.25) 0%, transparent 70%)' }}
                />

                <div className="relative flex items-center gap-4">
                  <img
                    src={product.icon}
                    alt={`Ícono de ${product.name}`}
                    width={72}
                    height={72}
                    className="w-16 h-16 sm:w-[72px] sm:h-[72px] flex-shrink-0 shadow-[0_16px_40px_rgba(51,85,255,0.35)] rounded-[22%]"
                  />
                  <div>
                    <span className="block text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#7C93FF] mb-1">
                      Producto
                    </span>
                    <h3 className="text-white text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-[1.1]">
                      {product.name}
                    </h3>
                  </div>
                </div>

                <p className="relative text-white/65 text-[13px] sm:text-[15px] leading-relaxed max-w-[44ch]">
                  {product.description}
                </p>

                <div className="relative flex flex-wrap gap-2">
                  {product.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-[11px] sm:text-[12px] text-white/80 bg-white/10 border border-white/15 rounded-full px-3 py-1.5"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="relative mt-auto">
                  <RollButton text="Ver qué incluye" href={product.href} variant="accent" size="lg" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

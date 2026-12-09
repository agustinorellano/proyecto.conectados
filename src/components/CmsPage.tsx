import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { Navbar } from './Navbar';
import { RollButton } from './RollButton';
import { Reveal } from './Reveal';
import { CtaFooter } from './CtaFooter';
import { ScrollProgress } from './ScrollProgress';
import { CMS_GROUPS, CMS_GUARANTEES } from '../data/cms';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function CmsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useDocumentMeta({
    title: 'Conectado CMS: Panel para Administrar tu Sitio Web | Conectado.',
    description:
      'Un gestor de contenido para tu página web: editá cada sección viendo el sitio real, recolectá mails, medí tus visitas y manejá a tu equipo desde un solo panel.',
  });

  return (
    <div>
      <ScrollProgress />
      <Navbar />

      <header className="relative bg-gradient-to-br from-white via-[#F7F8FF] to-[#ECEFFF] overflow-hidden">
        <div className="absolute top-[-10%] right-[-8%] w-[45vw] h-[45vw] max-w-[560px] max-h-[560px] rounded-full bg-[#3355FF]/8 blur-[2px] pointer-events-none" />
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-16 sm:pb-24">
          <Reveal eager>
            <Link
              to="/#pilares"
              className="inline-flex items-center gap-2 text-[#3355FF] hover:text-[#2646E0] text-[13px] font-medium mb-10 sm:mb-14 transition-colors duration-300"
            >
              <span className="w-7 h-7 rounded-full border border-[#3355FF]/25 flex items-center justify-center">
                <ArrowLeft size={13} />
              </span>
              Volver a servicios
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-14 items-center">
            <div>
              <Reveal eager delay={80}>
                <span className="block text-[13px] text-[#3355FF]/70 font-medium tracking-wide mb-3">
                  Servicios / Conectado CMS
                </span>
                <h1
                  className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-xl"
                  style={{ fontSize: 'clamp(1.9rem, 4.6vw, 3.4rem)' }}
                >
                  Editá tu sitio, <span className="text-[#3355FF]">sin depender de nadie.</span>
                </h1>
                <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed max-w-xl mt-6">
                  Conectado CMS es un panel de administración para tu página web: editás el contenido
                  viendo el sitio real, recolectás mails, medís qué pasa y manejás a tu equipo, todo
                  desde un solo lugar.
                </p>
              </Reveal>

              <Reveal eager delay={160} className="mt-9 flex flex-wrap items-center gap-5">
                <RollButton text="Consultá por el CMS" href="/#contacto" variant="accent" size="lg" />
                <RollButton text="Ver qué incluye" href="#incluye" variant="ghost" size="lg" />
              </Reveal>
            </div>

            <Reveal eager delay={200}>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1230] to-[#050814] p-7 sm:p-10 shadow-[0_30px_80px_rgba(11,18,48,0.25)]">
                <div
                  className="absolute -right-24 -top-24 w-80 h-80 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(51,85,255,0.3) 0%, transparent 70%)' }}
                />
                <div className="relative flex items-center gap-5 mb-8">
                  <img
                    src="/cms-icon.webp"
                    alt="Ícono de Conectado CMS"
                    width={96}
                    height={96}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-[22%] shadow-[0_16px_40px_rgba(51,85,255,0.35)]"
                  />
                  <div>
                    <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#7C93FF] mb-1">
                      Producto
                    </span>
                    <span className="block text-white text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-tight">
                      Conectado CMS
                    </span>
                  </div>
                </div>
                <div className="relative flex flex-wrap gap-2">
                  {CMS_GROUPS.map((group) => {
                    const Icon = group.icon;
                    return (
                      <span
                        key={group.title}
                        className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] text-white/80 bg-white/10 border border-white/15 rounded-full px-3.5 py-2"
                      >
                        <Icon size={14} className="text-[#7C93FF]" strokeWidth={1.8} />
                        {group.title}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      <section id="incluye" className="bg-white py-20 sm:py-28 lg:py-32 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="flex items-center gap-3 mb-6 sm:mb-8">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">
              1
            </span>
            <span className="text-xs sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
              Qué incluye
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h2
              className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-2xl mb-12 sm:mb-16"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.1rem)' }}
            >
              Un panel para manejar <span className="text-[#3355FF]">todo tu sitio.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {CMS_GROUPS.map((group, i) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.title} delay={(i % 3) * 90} className="h-full">
                  <div className="h-full flex flex-col border border-gray-200 rounded-2xl p-6 sm:p-7">
                    <span className="w-11 h-11 rounded-xl bg-[#EEF2FF] flex items-center justify-center mb-5">
                      <Icon size={20} className="text-[#3355FF]" strokeWidth={1.7} />
                    </span>
                    <h3 className="text-gray-900 text-lg font-semibold mb-1">{group.title}</h3>
                    <p className="text-gray-500 text-[13.5px] mb-5">{group.intro}</p>
                    <ul className="flex flex-col gap-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-gray-600 leading-relaxed">
                          <Check size={15} className="text-[#3355FF] flex-shrink-0 mt-[3px]" strokeWidth={2.2} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {group.note && (
                      <p className="text-[12.5px] text-gray-400 leading-relaxed mt-auto pt-5">{group.note}</p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#0B1230] to-[#050814] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="flex items-center gap-3 mb-6 sm:mb-8">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-gray-900 text-[11px] sm:text-xs font-semibold flex items-center justify-center">
              2
            </span>
            <span className="text-xs sm:text-[13px] font-medium border border-white/15 text-white/80 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
              Cómo está armado
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {CMS_GUARANTEES.map((g, i) => (
              <Reveal key={g.title} delay={i * 90}>
                <h3 className="text-white text-lg font-semibold mb-2">{g.title}</h3>
                <p className="text-white/60 text-[14px] leading-relaxed max-w-[34ch]">{g.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12 sm:mt-14">
            <span className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] text-white/70 border border-white/15 rounded-full px-4 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C93FF]" />
              Próximamente: análisis de competencia con IA
            </span>
          </Reveal>
        </div>
      </section>

      <CtaFooter />
    </div>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, Check, Eye, Mail } from 'lucide-react';
import { Navbar } from './Navbar';
import { RollButton } from './RollButton';
import { Reveal } from './Reveal';
import { CtaFooter } from './CtaFooter';
import { ScrollProgress } from './ScrollProgress';
import { CMS_GROUPS, CMS_GUARANTEES, type CmsVisual } from '../data/cms';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const BAR_HEIGHTS = [38, 55, 44, 70, 52, 86, 64];

/** Decorative mini-illustrations, one per block. Purely visual: aria-hidden. */
function MiniVisual({ kind }: { kind: CmsVisual }) {
  const base = 'relative h-28 rounded-xl bg-[#F4F6FF] border border-[#E3E8FF] overflow-hidden p-3.5';

  if (kind === 'editor') {
    return (
      <div className={base} aria-hidden="true">
        <div className="flex items-center justify-between mb-3">
          <span className="h-2 w-16 rounded-full bg-[#3355FF]/70" />
          <span className="text-[10px] font-semibold text-[#2646E0] bg-white border border-[#C9D3FF] rounded-full px-2 py-0.5 flex items-center gap-1">
            <Check size={10} strokeWidth={3} /> Publicado
          </span>
        </div>
        <span className="fx-type block h-2 w-full rounded-full bg-gray-300 mb-2" />
        <span className="fx-type block h-2 w-5/6 rounded-full bg-gray-300 mb-2" style={{ animationDelay: '0.3s' }} />
        <span className="fx-type block h-2 w-2/3 rounded-full bg-gray-300" style={{ animationDelay: '0.6s' }} />
      </div>
    );
  }

  if (kind === 'newsletter') {
    return (
      <div className={`${base} flex items-center justify-center`} aria-hidden="true">
        <div className="w-full max-w-[200px] rounded-lg bg-white border border-[#C9D3FF] shadow-sm p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Mail size={12} className="text-[#3355FF]" />
            <span className="h-1.5 w-14 rounded-full bg-gray-800/80" />
          </div>
          <div className="flex gap-1.5">
            <span className="flex-1 h-5 rounded-md bg-gray-100 border border-gray-200" />
            <span className="fx-pulse w-12 h-5 rounded-md bg-[#3355FF]" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'campaigns') {
    const on = [0, 1, 2, 3, 5, 6, 8];
    return (
      <div className={`${base} flex items-center gap-4`} aria-hidden="true">
        <div className="grid grid-cols-3 gap-1 w-[72px] h-[72px] p-1.5 bg-white rounded-lg border border-[#C9D3FF] flex-shrink-0">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className={`rounded-[3px] ${on.includes(i) ? 'fx-blink bg-gray-900' : 'bg-gray-200'}`}
              style={{ animationDelay: `${(i % 4) * 0.35}s` }}
            />
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <span className="h-5 rounded-md bg-gradient-to-r from-[#5C7CFF] to-[#3355FF]" />
          <span className="h-2 w-3/4 rounded-full bg-gray-300" />
          <span className="h-2 w-1/2 rounded-full bg-gray-300" />
        </div>
      </div>
    );
  }

  if (kind === 'stats') {
    return (
      <div className={`${base} flex items-end gap-1.5`} aria-hidden="true">
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className={`fx-bar flex-1 rounded-t-md ${i === 5 ? 'bg-[#3355FF]' : 'bg-[#3355FF]/30'}`}
            style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    );
  }

  if (kind === 'team') {
    const people = ['from-[#5C7CFF] to-[#3355FF]', 'from-[#8FA2FF] to-[#5C7CFF]', 'from-[#B4C0FF] to-[#8FA2FF]'];
    return (
      <div className={`${base} flex flex-col items-center justify-center gap-3`} aria-hidden="true">
        <div className="flex -space-x-2.5">
          {people.map((c, i) => (
            <span
              key={i}
              className={`fx-bob w-9 h-9 rounded-full bg-gradient-to-br ${c} border-2 border-[#F4F6FF]`}
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
        </div>
        <div className="flex gap-1.5">
          <span className="text-[10px] font-semibold text-white bg-[#3355FF] rounded-full px-2.5 py-0.5">Admin</span>
          <span className="text-[10px] font-semibold text-[#2646E0] bg-white border border-[#C9D3FF] rounded-full px-2.5 py-0.5">
            Editor
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${base} flex flex-col justify-center gap-2`} aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-2 bg-white border border-[#C9D3FF] rounded-lg px-2.5 py-1.5">
          <span className="relative w-6 h-6 rounded-full bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
            <Bell size={12} className="text-[#3355FF]" />
            {i === 0 && <span className="fx-pulse absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#3355FF]" />}
          </span>
          <span className={`h-1.5 rounded-full bg-gray-300 ${i === 0 ? 'w-24' : 'w-16'}`} />
        </div>
      ))}
    </div>
  );
}

/** Hero illustration: a stylised view of the admin panel. Decorative. */
function PanelMockup() {
  return (
    <div
      className="fx-float relative rounded-2xl bg-gradient-to-br from-[#0B1230] to-[#050814] shadow-[0_30px_80px_rgba(11,18,48,0.3)] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute -right-20 -top-20 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(51,85,255,0.35) 0%, transparent 70%)' }}
      />
      <div className="relative flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="ml-3 h-4 w-40 rounded-full bg-white/10" />
      </div>

      <div className="relative flex">
        <div className="flex flex-col gap-3 p-4 border-r border-white/10">
          <img src="/cms-icon.webp" alt="" width={32} height={32} className="w-8 h-8 rounded-[22%]" />
          {CMS_GROUPS.map((g, i) => {
            const Icon = g.icon;
            return (
              <span
                key={g.title}
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  i === 0 ? 'bg-[#3355FF] text-white' : 'text-white/55'
                }`}
              >
                <Icon size={15} strokeWidth={1.8} />
              </span>
            );
          })}
        </div>

        <div className="flex-1 p-4 sm:p-5 min-w-0">
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { label: 'Visitas', value: '2.481' },
              { label: 'Suscriptores', value: '312' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/[0.07] border border-white/10 p-3">
                <span className="block text-[11px] text-white/70">{s.label}</span>
                <span className="block text-white text-xl sm:text-2xl font-semibold tracking-tight">{s.value}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white/[0.07] border border-white/10 p-3 mb-4">
            <div className="flex items-end gap-1.5 h-20">
              {BAR_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className={`fx-bar flex-1 rounded-t ${i === 5 ? 'bg-[#5C7CFF]' : 'bg-white/20'}`}
                  style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white/[0.07] border border-white/10 px-3 py-2.5">
            <span className="flex items-center gap-2 text-[12px] text-white/80">
              <Eye size={13} className="text-[#7C93FF]" />
              Vista previa en vivo
            </span>
            <span className="fx-pulse text-[10px] font-semibold text-white bg-[#3355FF] rounded-full px-2.5 py-1">Publicar</span>
          </div>
        </div>
      </div>
    </div>
  );
}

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

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1fr] gap-12 lg:gap-14 items-center">
            <div>
              <Reveal eager delay={80}>
                <span className="block text-[13px] text-[#3355FF] font-medium tracking-wide mb-3">
                  Servicios / Conectado CMS
                </span>
                <h1
                  className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-xl"
                  style={{ fontSize: 'clamp(1.9rem, 4.6vw, 3.4rem)' }}
                >
                  Editá tu sitio, <span className="text-[#3355FF]">sin depender de nadie.</span>
                </h1>
                <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed max-w-md mt-6">
                  Un panel para tu página web: contenido, mails y estadísticas en un solo lugar.
                </p>
              </Reveal>

              <Reveal eager delay={160} className="mt-9 flex flex-wrap items-center gap-5">
                <RollButton text="Consultá por el CMS" href="/#contacto" variant="accent" size="lg" />
                <RollButton text="Ver qué incluye" href="#incluye" variant="ghost" size="lg" />
              </Reveal>
            </div>

            <Reveal eager delay={200}>
              <PanelMockup />
            </Reveal>
          </div>
        </div>
      </header>

      <section id="incluye" className="bg-white py-16 sm:py-24 scroll-mt-20">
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
              className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-2xl mb-10 sm:mb-14"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.1rem)' }}
            >
              Seis herramientas, <span className="text-[#3355FF]">un solo panel.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {CMS_GROUPS.map((group, i) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.title} delay={(i % 3) * 90} className="h-full">
                  <div className="h-full flex flex-col border border-gray-200 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(51,85,255,0.12)] hover:border-[#C9D3FF]">
                    <MiniVisual kind={group.visual} />
                    <div className="flex items-center gap-3 mt-5 mb-2">
                      <span className="w-9 h-9 rounded-xl bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                        <Icon size={17} className="text-[#3355FF]" strokeWidth={1.8} />
                      </span>
                      <h3 className="text-gray-900 text-lg font-semibold">{group.title}</h3>
                    </div>
                    <p className="text-gray-600 text-[14px] mb-4">{group.text}</p>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {group.chips.map((chip) => (
                        <span
                          key={chip}
                          className="text-[11.5px] text-gray-700 bg-gray-100 rounded-full px-2.5 py-1"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#0B1230] to-[#050814] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {CMS_GUARANTEES.map((g, i) => {
              const Icon = g.icon;
              return (
                <Reveal key={g.title} delay={i * 90}>
                  <div className="flex items-center gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5C7CFF] to-[#3355FF] flex items-center justify-center flex-shrink-0 shadow-[0_12px_30px_rgba(51,85,255,0.35)]">
                      <Icon size={20} className="text-white" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="text-white text-base font-semibold">{g.title}</h3>
                      <p className="text-white/70 text-[13.5px]">{g.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={200} className="mt-10 sm:mt-12">
            <span className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] text-white/75 border border-white/15 rounded-full px-4 py-2">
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

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle } from 'lucide-react';
import { Navbar } from './Navbar';
import { RollButton } from './RollButton';
import { Reveal } from './Reveal';
import { CtaFooter } from './CtaFooter';
import { ScrollProgress } from './ScrollProgress';
import { NotificationsDemo } from './NotificationsDemo';
import { CostsDemo } from './CostsDemo';
import { FLOW_GROUPS, FLOW_GUARANTEES, type FlowVisual } from '../data/flow';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const LINE_POINTS = [70, 58, 64, 44, 50, 30, 36, 14];

/** Decorative mini-illustrations, one per block. Purely visual: aria-hidden. */
function MiniVisual({ kind }: { kind: FlowVisual }) {
  const base = 'relative h-28 rounded-xl bg-[#F4F6FF] border border-[#E3E8FF] overflow-hidden p-3.5';

  if (kind === 'pipeline') {
    return (
      <div className={`${base} flex gap-2`} aria-hidden="true">
        {[2, 3, 1].map((n, col) => (
          <div key={col} className="flex-1 flex flex-col gap-1.5">
            <span className={`h-1.5 w-8 rounded-full ${col === 2 ? 'bg-[#3355FF]' : 'bg-gray-400'}`} />
            {Array.from({ length: n }).map((_, i) => (
              <span
                key={i}
                className={`h-5 rounded-md bg-white border ${
                  col === 2 ? 'fx-bob border-[#3355FF]/50' : 'border-[#C9D3FF]'
                }`}
                style={{ animationDelay: `${col * 0.4}s` }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'sales') {
    return (
      <div className={`${base} flex flex-col justify-center gap-1.5`} aria-hidden="true">
        {[
          { w: 'w-20', ok: true },
          { w: 'w-14', ok: true },
          { w: 'w-24', ok: false },
        ].map((r, i) => (
          <div key={i} className="flex items-center justify-between bg-white border border-[#C9D3FF] rounded-md px-2.5 py-1.5">
            <span className={`h-1.5 rounded-full bg-gray-300 ${r.w}`} />
            <span
              className={`text-[10px] font-semibold rounded-full px-2 py-0.5 ${
                r.ok ? 'bg-[#EEF2FF] text-[#2646E0]' : 'fx-pulse bg-gray-900 text-white'
              }`}
            >
              {r.ok ? 'Cobrado' : 'Pendiente'}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'products') {
    return (
      <div className={`${base} grid grid-cols-4 gap-1.5`} aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className={`rounded-lg border ${
              i === 1 || i === 6 ? 'fx-blink bg-[#3355FF] border-[#3355FF]' : 'bg-white border-[#C9D3FF]'
            }`}
            style={i === 6 ? { animationDelay: '1.2s' } : undefined}
          />
        ))}
      </div>
    );
  }

  if (kind === 'meetings') {
    return (
      <div className={`${base} flex items-center gap-3`} aria-hidden="true">
        <div className="grid grid-cols-5 gap-1 flex-1">
          {Array.from({ length: 15 }).map((_, i) => (
            <span
              key={i}
              className={`h-3.5 rounded-[3px] ${i === 7 ? 'fx-pulse bg-[#3355FF]' : 'bg-white border border-[#C9D3FF]'}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 bg-white border border-[#C9D3FF] rounded-lg px-2 py-1.5">
          <MessageCircle size={13} className="text-[#3355FF]" />
          <span className="h-1.5 w-8 rounded-full bg-gray-300" />
        </div>
      </div>
    );
  }

  if (kind === 'invoice') {
    return (
      <div className={`${base} flex items-center justify-center`} aria-hidden="true">
        <div className="w-32 rounded-md bg-white border border-[#C9D3FF] shadow-sm p-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="h-1.5 w-10 rounded-full bg-gray-800/80" />
            <span className="text-[10px] font-bold text-white bg-[#3355FF] rounded px-1.5">B</span>
          </div>
          <span className="block h-1.5 w-full rounded-full bg-gray-200 mb-1" />
          <span className="block h-1.5 w-3/4 rounded-full bg-gray-200 mb-2" />
          <span className="fx-pulse inline-flex items-center gap-1 text-[10px] font-semibold text-[#2646E0]">
            <Check size={10} strokeWidth={3} /> CAE
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${base} flex items-end`} aria-hidden="true">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full">
        <polyline
          className="fx-draw"
          pathLength={1}
          fill="none"
          stroke="#3355FF"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          points={LINE_POINTS.map((y, i) => `${(i / (LINE_POINTS.length - 1)) * 100},${y * 0.5 + 4}`).join(' ')}
        />
      </svg>
    </div>
  );
}

/** Hero illustration: a stylised view of the CRM dashboard. Decorative. */
function DashboardMockup() {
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
          <img src="/flow-icon.webp" alt="" width={32} height={32} className="w-8 h-8 rounded-[22%]" />
          {FLOW_GROUPS.map((g, i) => {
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
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            {[
              { label: 'Ventas', value: '$4,2M' },
              { label: 'Cobrado', value: '82%' },
              { label: 'Leads', value: '37' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/[0.07] border border-white/10 p-2.5 sm:p-3">
                <span className="block text-[11px] text-white/70">{s.label}</span>
                <span className="block text-white text-lg sm:text-xl font-semibold tracking-tight">{s.value}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[3, 2, 1].map((n, col) => (
              <div key={col} className="rounded-xl bg-white/[0.07] border border-white/10 p-2 flex flex-col gap-1.5">
                <span className={`h-1.5 w-8 rounded-full ${col === 2 ? 'bg-[#7C93FF]' : 'bg-white/30'}`} />
                {Array.from({ length: n }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-5 rounded-md bg-white/10 ${col === 2 ? 'fx-bob' : ''}`}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlowPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useDocumentMeta({
    title: 'Conectado Flow: CRM para Equipos de Venta | Conectado.',
    description:
      'Un CRM para tu negocio: leads, clientes, ventas, cobros, reuniones, facturación electrónica y analytics en un solo lugar.',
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
                  Servicios / Conectado Flow
                </span>
                <h1
                  className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-xl"
                  style={{ fontSize: 'clamp(1.9rem, 4.6vw, 3.4rem)' }}
                >
                  Del primer contacto <span className="text-[#3355FF]">hasta el cobro.</span>
                </h1>
                <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed max-w-md mt-6">
                  Un CRM para tu equipo de ventas: clientes, cobros y facturas en un solo lugar.
                </p>
              </Reveal>

              <Reveal eager delay={160} className="mt-9 flex flex-wrap items-center gap-5">
                <RollButton text="Consultá por Flow" href="/#contacto" variant="accent" size="lg" />
                <RollButton text="Ver qué incluye" href="#incluye" variant="ghost" size="lg" />
              </Reveal>
            </div>

            <Reveal eager delay={200}>
              <DashboardMockup />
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
              Todo tu negocio, <span className="text-[#3355FF]">un solo flujo.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {FLOW_GROUPS.map((group, i) => {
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
                        <span key={chip} className="text-[11.5px] text-gray-700 bg-gray-100 rounded-full px-2.5 py-1">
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

      <NotificationsDemo />
      <CostsDemo />

      <section className="bg-gradient-to-br from-[#0B1230] to-[#050814] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {FLOW_GUARANTEES.map((g, i) => {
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
        </div>
      </section>

      <CtaFooter />
    </div>
  );
}

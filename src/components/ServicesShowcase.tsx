import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Calendar, Camera, Check, Heart, Image as ImageIcon, Mail, MessageCircle, MousePointerClick,
  Share2, Users, BarChart3, FileText, Zap, type LucideIcon,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { Sticker } from './Sticker';
import { ServiceIcon } from './ServiceIcon';
import { SERVICES, type ServiceId } from '../data/services';

const AUTO_MS = 8000;

/* ---------- Scenes (all decorative, replayed each time a tab is selected) ---------- */

function MarketingScene() {
  const posts: { icon: LucideIcon; cls: string; fg: string }[] = [
    { icon: ImageIcon, cls: 'from-[#3355FF] to-[#7C93FF]', fg: 'text-white' },
    { icon: Heart, cls: 'from-[#0B1230] to-[#3355FF]', fg: 'text-white' },
    { icon: Camera, cls: 'from-[#EEF2FF] to-[#C7D2FF]', fg: 'text-[#3355FF]' },
    { icon: Share2, cls: 'from-[#C7D2FF] to-[#7C93FF]', fg: 'text-white' },
    { icon: MessageCircle, cls: 'from-[#EEF2FF] to-[#DDE4FF]', fg: 'text-[#3355FF]' },
    { icon: Mail, cls: 'from-[#3355FF] to-[#1B33C9]', fg: 'text-white' },
  ];
  return (
    <div className="absolute inset-0 p-4 sm:p-6 grid grid-cols-[1.15fr_0.85fr] gap-3 sm:gap-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5 content-center">
        {posts.map((p, i) => {
          const Icon = p.icon;
          return (
            <div
              key={i}
              className={`fx-drop aspect-square rounded-xl bg-gradient-to-br ${p.cls} flex items-center justify-center shadow-[0_8px_20px_rgba(51,85,255,0.18)]`}
              style={{ animationDelay: `${0.1 + i * 0.16}s` }}
            >
              <Icon size={20} className={p.fg} strokeWidth={1.8} />
            </div>
          );
        })}
      </div>
      <div className="flex flex-col justify-center gap-3">
        <div className="fx-drop rounded-xl bg-white border border-gray-200 p-3 shadow-sm" style={{ animationDelay: '0.5s' }}>
          <p className="text-[11px] text-gray-600 mb-1">Alcance</p>
          <svg viewBox="0 0 100 36" className="w-full h-10" aria-hidden="true">
            <path
              d="M0,32 C14,30 20,22 32,22 S52,28 62,16 S84,6 100,3"
              fill="none"
              stroke="#3355FF"
              strokeWidth="2.2"
              strokeLinecap="round"
              pathLength={1}
              className="fx-draw-once"
              style={{ animationDelay: '0.9s' }}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div
          className="fx-drop rounded-xl bg-white border border-gray-200 p-3 shadow-sm flex items-center gap-2.5"
          style={{ animationDelay: '0.8s' }}
        >
          <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] flex items-center justify-center">
            <Calendar size={15} className="text-[#3355FF]" />
          </span>
          <div className="leading-tight">
            <p className="text-[12px] font-semibold text-gray-900">Programada</p>
            <p className="text-[11px] text-gray-600">Martes · 14:00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WebScene() {
  return (
    <div className="absolute inset-0 p-4 sm:p-6">
      <div className="relative h-full rounded-xl bg-white border border-gray-200 shadow-[0_16px_40px_rgba(11,18,48,0.1)] overflow-hidden">
        <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-3 py-2">
          <span className="flex gap-1" aria-hidden="true">
            {[0, 1, 2].map((d) => (
              <span key={d} className="w-2 h-2 rounded-full bg-gray-300" />
            ))}
          </span>
          <span className="flex-1 rounded-full bg-white border border-gray-200 px-3 py-0.5 text-[10px] text-gray-600">
            tumarca.com
          </span>
        </div>
        <div className="p-3 sm:p-4 flex flex-col gap-2.5">
          <div
            className="fx-drop h-[72px] sm:h-24 rounded-lg bg-gradient-to-br from-[#3355FF] to-[#7C93FF] p-3 flex flex-col justify-end gap-1.5"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="h-2.5 w-2/3 rounded-full bg-white/90" />
            <span className="h-2 w-2/5 rounded-full bg-white/60" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0.4, 0.55, 0.7].map((d, i) => (
              <div key={i} className="fx-drop rounded-lg border border-gray-200 p-2 flex flex-col gap-1.5" style={{ animationDelay: `${d}s` }}>
                <span className="w-5 h-5 rounded-md bg-[#EEF2FF]" />
                <span className="h-1.5 w-full rounded-full bg-gray-200" />
                <span className="h-1.5 w-2/3 rounded-full bg-gray-100" />
              </div>
            ))}
          </div>
          <span
            className="fx-pop self-start rounded-full bg-[#3355FF] text-white text-[11px] font-semibold px-4 py-1.5"
            style={{ animationDelay: '1.1s' }}
          >
            Contactar
          </span>
        </div>
        <span
          className="fx-drop absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B1230] text-white text-[11px] font-semibold px-3 py-1.5"
          style={{ animationDelay: '1.5s' }}
        >
          <Zap size={12} className="text-[#7C93FF]" /> Rápida
        </span>
      </div>
    </div>
  );
}

function CmsScene() {
  const nav: { icon: LucideIcon; label: string }[] = [
    { icon: FileText, label: 'Contenido' },
    { icon: Users, label: 'Suscriptores' },
    { icon: BarChart3, label: 'Estadísticas' },
  ];
  return (
    <div className="absolute inset-0 p-4 sm:p-6">
      <div className="relative h-full rounded-xl bg-white border border-gray-200 shadow-[0_16px_40px_rgba(11,18,48,0.1)] overflow-hidden grid grid-cols-[34%_1fr]">
        <div className="border-r border-gray-100 bg-gray-50 p-2.5 sm:p-3 flex flex-col gap-1.5">
          {nav.map((n, i) => {
            const Icon = n.icon;
            return (
              <span
                key={n.label}
                className={`fx-drop flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium ${
                  i === 0 ? 'bg-white text-[#3355FF] shadow-sm' : 'text-gray-600'
                }`}
                style={{ animationDelay: `${0.1 + i * 0.15}s` }}
              >
                <Icon size={13} /> <span className="truncate">{n.label}</span>
              </span>
            );
          })}
        </div>
        <div className="p-3 sm:p-4 flex flex-col gap-2">
          <span className="fx-drop h-3 w-3/5 rounded-full bg-gray-800/80" style={{ animationDelay: '0.3s' }} />
          {[0.5, 0.65, 0.8, 0.95].map((d, i) => (
            <span
              key={i}
              className="fx-drop h-2 rounded-full bg-gray-200"
              style={{ width: `${100 - i * 12}%`, animationDelay: `${d}s` }}
            />
          ))}
          <span
            className="fx-drop mt-auto self-end rounded-full bg-[#3355FF] text-white text-[11px] font-semibold px-4 py-1.5 fx-pulse"
            style={{ animationDelay: '1.2s' }}
          >
            Publicar
          </span>
        </div>
        <span
          className="fx-drop absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500 text-white text-[11px] font-semibold px-3 py-1.5 shadow-lg"
          style={{ animationDelay: '2.4s' }}
        >
          <Check size={12} strokeWidth={3} /> Publicado
        </span>
      </div>
    </div>
  );
}

function CrmScene() {
  const cols = ['Nuevo', 'Contactado', 'Cierre'];
  return (
    <div className="absolute inset-0 p-4 sm:p-6">
      <div className="h-full rounded-xl bg-white border border-gray-200 shadow-[0_16px_40px_rgba(11,18,48,0.1)] p-3 sm:p-4 grid grid-cols-3 gap-2 content-start">
        {cols.map((c, ci) => (
          <div key={c} className="flex flex-col gap-2">
            <span className="text-[10px] sm:text-[11px] font-semibold text-gray-600">{c}</span>
            {ci === 0 && (
              <div className="svc-move relative z-10 rounded-lg bg-[#3355FF] p-2 shadow-[0_10px_24px_rgba(51,85,255,0.4)]">
                <span className="block h-1.5 w-2/3 rounded-full bg-white/90 mb-1.5" />
                <span className="block h-1.5 w-1/2 rounded-full bg-white/60" />
              </div>
            )}
            {[0, 1].slice(0, ci === 1 ? 2 : 1).map((k) => (
              <div key={k} className="fx-drop rounded-lg border border-gray-200 bg-gray-50 p-2" style={{ animationDelay: `${0.2 + ci * 0.2 + k * 0.15}s` }}>
                <span className="block h-1.5 w-3/4 rounded-full bg-gray-300 mb-1.5" />
                <span className="block h-1.5 w-1/2 rounded-full bg-gray-200" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <span
        className="fx-drop absolute right-6 bottom-6 sm:right-9 sm:bottom-9 inline-flex items-center gap-2.5 rounded-2xl bg-white border border-gray-200 pl-2.5 pr-4 py-2.5 shadow-[0_16px_36px_rgba(11,18,48,0.2)]"
        style={{ animationDelay: '2.2s' }}
      >
        <span className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
          <Check size={15} className="text-white" strokeWidth={3} />
        </span>
        <span className="leading-tight">
          <span className="block text-[12px] font-bold text-gray-900">Venta registrada</span>
          <span className="block text-[11px] text-gray-600">$320.000</span>
        </span>
      </span>
    </div>
  );
}

const SCENES: Record<ServiceId, () => React.ReactElement> = {
  marketing: MarketingScene,
  web: WebScene,
  cms: CmsScene,
  crm: CrmScene,
};

/* ---------- Block ---------- */

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function ServicesShowcase() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(false); // once the visitor chooses, stop auto-advancing
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced] = useState(prefersReduced);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const active = SERVICES[index];
  const Scene = SCENES[active.id];
  const auto = !picked && !reduced;

  return (
    <section ref={sectionRef} id="pilares" className="relative bg-[#F5F5F5] py-20 sm:py-28 lg:py-32 overflow-hidden">
      <Sticker icon={MousePointerClick} tone="navy" rotate={4} className="right-[6%] top-[5%]">
        Elegí tu camino
      </Sticker>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#3355FF] tracking-wide mb-5">
            <span className="w-4 h-px bg-[#3355FF]" />
            SERVICIOS
          </span>
          <h2
            className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)' }}
          >
            Cuatro servicios, <span className="text-[#3355FF]">un solo equipo.</span>
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div role="tablist" aria-label="Servicios" className="flex gap-2 overflow-x-auto pt-2 pb-10 -mb-8 -mt-2 px-6 -mx-6">
            {SERVICES.map((s, i) => {
              const on = i === index;
              return (
                <button
                  key={s.id}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={on}
                  aria-controls="panel-servicios"
                  tabIndex={on ? 0 : -1}
                  type="button"
                  onClick={() => {
                    setIndex(i);
                    setPicked(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      const n = (index + (e.key === 'ArrowRight' ? 1 : SERVICES.length - 1)) % SERVICES.length;
                      setIndex(n);
                      setPicked(true);
                      document.getElementById(`tab-${SERVICES[n].id}`)?.focus();
                    }
                  }}
                  className={`relative flex items-center gap-2.5 flex-shrink-0 rounded-full pl-2 pr-4 py-2 text-[13px] sm:text-sm font-medium overflow-hidden transition-all duration-300 ${
                    on
                      ? 'bg-white text-gray-900 shadow-[0_6px_18px_rgba(11,18,48,0.08)] border border-gray-200'
                      : 'text-gray-600 hover:text-gray-900 border border-transparent hover:bg-white/60'
                  }`}
                >
                  <ServiceIcon item={s} size={28} />
                  {s.tab}
                  {on && auto && (
                    <span
                      key={`fill-${index}`}
                      className="svc-fill absolute left-0 bottom-0 h-[3px] w-full bg-[#3355FF] origin-left"
                      style={{
                        animation: `svcFill ${AUTO_MS}ms linear forwards`,
                        animationPlayState: hover || !inView ? 'paused' : 'running',
                      }}
                      onAnimationEnd={() => setIndex((n) => (n + 1) % SERVICES.length)}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          id="panel-servicios"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="mt-4 sm:mt-6 rounded-3xl bg-white border border-gray-200 shadow-[0_30px_80px_rgba(11,18,48,0.08)] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-center"
        >
          <div key={`text-${active.id}`} className="svc-enter">
            <ServiceIcon item={active} size={48} />
            <h3
              className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] mt-5"
              style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.6rem)' }}
            >
              {active.lead} <span className="text-[#3355FF]">{active.accent}</span>
            </h3>
            <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed max-w-md mt-4">{active.text}</p>
            <ul className="flex flex-wrap gap-2 mt-5">
              {active.chips.map((c) => (
                <li key={c} className="text-[12.5px] text-gray-700 bg-[#F4F6FF] border border-[#E1E7FF] rounded-full px-3.5 py-1.5">
                  {c}
                </li>
              ))}
            </ul>
            <Link
              to={active.href}
              className="group inline-flex items-center gap-3 mt-7 text-[#3355FF] hover:text-[#2646E0] text-[15px] font-semibold transition-colors"
            >
              {active.cta}
              <span className="w-8 h-8 rounded-full bg-[#3355FF] group-hover:bg-[#2646E0] flex items-center justify-center transition-all duration-300 group-hover:translate-x-1">
                <ArrowRight size={15} className="text-white" />
              </span>
            </Link>
          </div>

          <div
            key={`scene-${active.id}`}
            aria-hidden="true"
            className="svc-enter relative h-[280px] sm:h-[340px] lg:h-[380px] rounded-2xl bg-gradient-to-br from-[#EEF2FF] to-[#F7F8FF] border border-[#E1E7FF] overflow-hidden"
          >
            <Scene />
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MousePointerClick } from 'lucide-react';
import { Reveal } from './Reveal';
import { Sticker } from './Sticker';
import { ServiceIcon } from './ServiceIcon';
import { ServiceVisual } from './ServiceVisuals';
import { SERVICES } from '../data/services';
const AUTO_MS = 8000;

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
          className="mt-4 sm:mt-6 rounded-3xl bg-white border border-gray-200 shadow-[0_30px_80px_rgba(11,18,48,0.08)] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-10 lg:gap-14 items-center"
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
            <p className="mt-6 text-[14px] text-gray-600">
              <span className="text-gray-900 font-semibold">Desde {active.priceFrom}</span> · varía según el proyecto
            </p>
            <Link
              to={active.href}
              className="group inline-flex items-center gap-3 mt-4 text-[#3355FF] hover:text-[#2646E0] text-[15px] font-semibold transition-colors"
            >
              {active.cta}
              <span className="w-8 h-8 rounded-full bg-[#3355FF] group-hover:bg-[#2646E0] flex items-center justify-center transition-all duration-300 group-hover:translate-x-1">
                <ArrowRight size={15} className="text-white" />
              </span>
            </Link>
          </div>

          <div key={`scene-${active.id}`} className="svc-enter min-w-0">
            <ServiceVisual id={active.id} />
          </div>
        </div>
      </div>
    </section>
  );
}

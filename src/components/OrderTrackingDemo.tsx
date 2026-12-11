import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Link2, MapPin, Package, PartyPopper, RotateCcw, ShoppingBag, Truck, type LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';

interface Step {
  icon: LucideIcon;
  label: string;
  message: string;
}

const STEPS: Step[] = [
  { icon: ShoppingBag, label: 'Pedido recibido', message: 'Recibimos tu pedido.' },
  { icon: Package, label: 'Preparando', message: 'Estamos preparando tu pedido.' },
  { icon: Truck, label: 'En camino', message: 'Tu pedido está en camino. Llega hoy entre las 16 y las 18 hs.' },
  { icon: PartyPopper, label: 'Entregado', message: '¡Tu pedido llegó! Gracias por tu compra.' },
];

const CONFETTI = [
  { dx: -70, dy: -80, rot: -200, c: '#3355FF' },
  { dx: -40, dy: -110, rot: 160, c: '#F59E0B' },
  { dx: -10, dy: -95, rot: -120, c: '#22C55E' },
  { dx: 25, dy: -120, rot: 240, c: '#8B5CF6' },
  { dx: 55, dy: -90, rot: -160, c: '#EF4444' },
  { dx: 80, dy: -70, rot: 200, c: '#3355FF' },
  { dx: -85, dy: -40, rot: 120, c: '#22C55E' },
  { dx: 90, dy: -35, rot: -240, c: '#F59E0B' },
  { dx: -55, dy: -60, rot: 300, c: '#EF4444' },
  { dx: 45, dy: -65, rot: -90, c: '#8B5CF6' },
];

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Customer order-tracking page, recreated and interactive. Demo data is fictional. */
export function OrderTrackingDemo() {
  const [done, setDone] = useState(1); // number of completed stages (1..4)
  const [burst, setBurst] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const started = useRef(false);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const goTo = useCallback((n: number) => {
    setDone(n);
    if (n === 4) setBurst((b) => b + 1);
  }, []);

  const manual = (n: number) => {
    clearTimers();
    goTo(n);
  };

  // First time the section is visible, walk the order up to "En camino".
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          io.disconnect();
          if (prefersReduced()) {
            setDone(3);
            return;
          }
          timers.current.push(window.setTimeout(() => setDone(2), 900));
          timers.current.push(window.setTimeout(() => setDone(3), 2100));
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const finished = done === 4;

  return (
    <section ref={sectionRef} className="bg-[#F4F6FA] py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-[0.9fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <Reveal className="flex items-center gap-3 mb-6 sm:mb-8">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">
              4
            </span>
            <span className="text-xs sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
              Seguimiento
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2
              className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-xl"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.1rem)' }}
            >
              Tu cliente sabe dónde está <span className="text-[#3355FF]">su pedido.</span>
            </h2>
            <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed max-w-md mt-6">
              Cada pedido tiene su propio link para compartir. Tu cliente ve en qué etapa está, sin escribirte. Tocá
              las etapas o avanzá el estado y probalo.
            </p>
          </Reveal>

          <Reveal delay={160} className="mt-8 flex flex-wrap items-center gap-3">
            {finished ? (
              <button
                type="button"
                onClick={() => manual(1)}
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white text-gray-800 text-[14px] font-semibold px-5 py-2.5 hover:border-gray-400 transition-colors"
              >
                <RotateCcw size={15} /> Volver a empezar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => manual(done + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-[#3355FF] hover:bg-[#2646E0] text-white text-[14px] font-semibold px-5 py-2.5 transition-colors"
              >
                Avanzar estado
              </button>
            )}
          </Reveal>
        </div>

        <Reveal delay={140} className="w-full max-w-[560px] mx-auto">
          <div className="rounded-2xl bg-white border border-gray-200 shadow-[0_30px_80px_rgba(11,18,48,0.12)] overflow-hidden">
            <div className="flex items-center gap-2 bg-gray-50 border-b border-gray-200 px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              </span>
              <span className="flex-1 flex items-center gap-1.5 rounded-full bg-white border border-gray-200 px-3 py-1 text-[11px] sm:text-[12px] text-gray-600 min-w-0">
                <Link2 size={12} className="flex-shrink-0" />
                <span className="truncate">seguimiento.tucomercio.com/pedido/0008</span>
              </span>
            </div>

            <div className="bg-[#F4F6FA] p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-11 h-11 rounded-xl bg-[#3355FF] text-white text-lg font-bold flex items-center justify-center">
                  T
                </span>
                <div>
                  <p className="text-gray-600 text-[12px] leading-tight">Tu comercio</p>
                  <p className="text-gray-900 text-[17px] sm:text-xl font-bold leading-tight">¡Hola Carla! Así va tu pedido</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-gray-200 p-4 sm:p-5">
                <p className="text-gray-600 text-[12px] sm:text-[13px] mb-4">Pedido 0008 · Carla Gómez</p>

                <ol className="flex items-start px-4 sm:px-6" aria-label="Etapas del pedido">
                  {STEPS.map((s, i) => {
                    const Icon = s.icon;
                    const isDone = i < done;
                    const current = i === done - 1;
                    return (
                      <li key={s.label} className="contents">
                        <div className="relative flex flex-col items-center w-10 sm:w-12 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => manual(i + 1)}
                            aria-current={current ? 'step' : undefined}
                            aria-label={`${s.label}${isDone ? ' (completado)' : ''}`}
                            className="group flex flex-col items-center gap-1.5 w-[76px] sm:w-24 flex-shrink-0 focus-visible:outline-none"
                          >
                            <Icon
                              size={22}
                              strokeWidth={1.8}
                              className={`transition-colors duration-500 ${isDone ? 'text-[#3355FF]' : 'text-gray-400'} ${
                                current && i === 2 && !finished ? 'fx-bob' : ''
                              }`}
                            />
                            <span
                              key={`${i}-${isDone}`}
                              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[13px] font-semibold transition-all duration-500 group-focus-visible:ring-4 group-focus-visible:ring-[#3355FF]/40 ${
                                isDone
                                  ? 'bg-[#3355FF] text-white ' + (current ? 'fx-pop' : '')
                                  : 'bg-gray-100 border border-gray-200 text-gray-600 group-hover:border-gray-300'
                              }`}
                            >
                              {isDone ? <Check size={18} strokeWidth={2.6} /> : i + 1}
                            </span>
                            <span
                              className={`text-[11px] sm:text-[13px] font-semibold text-center leading-tight ${
                                isDone ? 'text-gray-900' : 'text-gray-600'
                              }`}
                            >
                              {s.label}
                            </span>
                          </button>

                          {i === 3 && finished && (
                            <span key={burst} aria-hidden="true" className="absolute left-1/2 top-12 pointer-events-none">
                              {CONFETTI.map((p, k) => (
                                <span
                                  key={k}
                                  className="fx-confetti absolute w-1.5 h-2.5 rounded-[2px]"
                                  style={
                                    {
                                      background: p.c,
                                      '--dx': `${p.dx}px`,
                                      '--dy': `${p.dy}px`,
                                      '--rot': `${p.rot}deg`,
                                    } as React.CSSProperties
                                  }
                                />
                              ))}
                            </span>
                          )}
                        </div>

                        {i < STEPS.length - 1 && (
                          <span className="flex-1 h-[3px] rounded-full bg-gray-200 mt-[54px] sm:mt-[58px] mx-1 overflow-hidden" aria-hidden="true">
                            <span
                              className="block h-full bg-[#3355FF] rounded-full"
                              style={{
                                width: done > i + 1 ? '100%' : '0%',
                                transition: 'width 0.8s cubic-bezier(0.25,0.1,0.25,1)',
                              }}
                            />
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>

                <p
                  role="status"
                  aria-live="polite"
                  key={done}
                  className="fx-drop mt-5 rounded-xl bg-[#EEF2FF] text-[#2B44C9] text-[13px] sm:text-[14px] font-medium px-4 py-2.5"
                >
                  {STEPS[done - 1].message}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-gray-200 p-4 sm:p-5 mt-3">
                <p className="flex items-center gap-2 text-gray-900 text-[14px] sm:text-[15px] font-semibold">
                  <MapPin size={16} className="text-[#3355FF]" /> Dirección de entrega
                </p>
                <p className="text-gray-700 text-[13px] sm:text-[14px] mt-1.5">
                  Av. Siempreviva 742, Ciudad de Buenos Aires, Argentina
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { Bell, BellRing, Check, CircleAlert, Clock, RotateCcw, UserPlus, X, type LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';

type Kind = 'follow' | 'overdue' | 'lead';

interface Notice {
  id: number;
  kind: Kind;
  title: string;
  sub: string;
}

const KIND_STYLE: Record<Kind, { icon: LucideIcon; bubble: string; color: string }> = {
  follow: { icon: BellRing, bubble: 'bg-amber-50', color: 'text-amber-500' },
  overdue: { icon: CircleAlert, bubble: 'bg-red-50', color: 'text-red-500' },
  lead: { icon: UserPlus, bubble: 'bg-violet-50', color: 'text-violet-600' },
};

const INITIAL: Notice[] = [
  { id: 1, kind: 'follow', title: '1 cliente sin seguimiento', sub: 'Llevan más de 15 días sin contacto' },
  { id: 2, kind: 'overdue', title: 'Cobro vencido: Gonzalo Medina', sub: '0007 · Vencía 07/12/2026' },
  { id: 3, kind: 'lead', title: 'Lead sin contactar: Brenda Suárez', sub: 'Instagram' },
  { id: 4, kind: 'lead', title: 'Lead sin contactar: Ramiro Ponce', sub: 'WhatsApp' },
];

const STEP_MS = 800;

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Notification centre: cards drop in one by one (pop) while the bell rings. */
export function NotificationsDemo() {
  const [items, setItems] = useState<Notice[]>(INITIAL);
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState<number[]>([]);
  const [ringKey, setRingKey] = useState(0);
  const [status, setStatus] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const started = useRef(false);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const play = useCallback(() => {
    clearTimers();
    setItems(INITIAL);
    setLeaving([]);
    setStatus('');
    if (prefersReduced()) {
      setShown(INITIAL.length);
      return;
    }
    setShown(0);
    INITIAL.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setShown(i + 1);
          setRingKey((k) => k + 1);
        }, 500 + i * STEP_MS),
      );
    });
  }, []);

  // Start the cascade the first time the section scrolls into view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          play();
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  const remove = (id: number, message: string) => {
    setLeaving((l) => [...l, id]);
    setStatus(message);
    timers.current.push(
      window.setTimeout(() => {
        setItems((list) => list.filter((n) => n.id !== id));
        setLeaving((l) => l.filter((x) => x !== id));
      }, 300),
    );
  };

  const visible = items.slice(0, shown);
  const count = visible.length;
  const arriving = shown < INITIAL.length && started.current;
  const allClear = items.length === 0;

  return (
    <section ref={sectionRef} className="bg-[#F5F5F5] py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-[0.9fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <Reveal className="flex items-center gap-3 mb-6 sm:mb-8">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">
              2
            </span>
            <span className="text-xs sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
              Avisos
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2
              className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-xl"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.1rem)' }}
            >
              Nada se te pasa. <span className="text-[#3355FF]">Flow te avisa.</span>
            </h2>
            <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed max-w-md mt-6">
              Clientes sin seguimiento, cobros vencidos y leads sin contactar, juntos en un solo lugar. Descartá o
              posponé cada aviso, y tocá la campana para verlos llegar de nuevo.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-[440px] min-h-[500px]">
          <div className="flex items-center gap-4 mb-5">
            <button
              type="button"
              onClick={play}
              aria-label="Repetir la llegada de notificaciones"
              className="relative w-20 h-20 flex-shrink-0 rounded-full bg-gradient-to-br from-[#5C7CFF] to-[#3355FF] flex items-center justify-center shadow-[0_18px_44px_rgba(51,85,255,0.4)] transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3355FF]/40"
            >
              {ringKey > 0 && count > 0 && (
                <span
                  key={`w${ringKey}`}
                  aria-hidden="true"
                  className="fx-wave-once absolute inset-0 rounded-full border-2 border-[#3355FF]"
                />
              )}
              <Bell
                key={`b${ringKey}`}
                size={34}
                strokeWidth={1.8}
                className={`text-white fill-white/25 ${ringKey > 0 && count > 0 ? 'fx-ring-once' : ''}`}
              />
              {count > 0 && (
                <span
                  key={`c${count}`}
                  aria-hidden="true"
                  className="fx-pop absolute -top-1 -right-1 min-w-7 h-7 px-1.5 rounded-full bg-[#FF4D4F] text-white text-[13px] font-bold flex items-center justify-center ring-4 ring-[#F5F5F5]"
                >
                  {count}
                </span>
              )}
            </button>
            <div>
              <p className="text-gray-900 text-[17px] font-semibold leading-tight">Notificaciones</p>
              <p className="text-gray-600 text-[13px]">
                {allClear ? 'Todo al día' : arriving ? 'Llegando avisos…' : `${count} sin resolver`}
              </p>
            </div>
          </div>

          <ul className="flex flex-col gap-3" aria-label="Notificaciones">
            {visible.map((n) => {
              const s = KIND_STYLE[n.kind];
              const Icon = s.icon;
              const out = leaving.includes(n.id);
              return (
                <li
                  key={n.id}
                  className={`transition-all duration-300 overflow-visible ${
                    out ? 'max-h-0 opacity-0 -translate-x-6 !my-0' : 'max-h-28 opacity-100'
                  }`}
                >
                  <div className="fx-drop flex items-center gap-4 rounded-2xl bg-white border border-gray-200 shadow-[0_10px_30px_rgba(11,18,48,0.08)] px-4 py-3.5">
                    <span className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${s.bubble}`}>
                      <Icon size={20} className={s.color} strokeWidth={1.8} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 text-[15px] font-medium leading-snug">{n.title}</p>
                      <p className="text-gray-600 text-[13px] sm:truncate">{n.sub}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(n.id, 'Pospuesta: te la recordamos en 1 hora.')}
                      aria-label={`Posponer: ${n.title}`}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <Clock size={17} />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(n.id, 'Aviso resuelto.')}
                      aria-label={`Descartar: ${n.title}`}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <X size={17} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {allClear && (
            <div className="fx-drop flex flex-col items-center gap-3 rounded-2xl bg-white border border-gray-200 shadow-[0_10px_30px_rgba(11,18,48,0.08)] px-5 py-8 text-center">
              <span className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                <Check size={22} className="text-emerald-600" strokeWidth={2.4} />
              </span>
              <p className="text-gray-900 font-medium">Todo al día</p>
              <button
                type="button"
                onClick={play}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#3355FF] hover:text-[#2646E0] transition-colors"
              >
                <RotateCcw size={14} /> Volver a probar
              </button>
            </div>
          )}

          <p role="status" aria-live="polite" className="mt-3 px-1 text-[12px] text-gray-600 min-h-[18px]">
            {status}
          </p>
        </div>
      </div>
    </section>
  );
}

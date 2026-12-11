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

/** Interactive notification centre: a ringing bell that opens the panel. */
export function NotificationsDemo() {
  const [items, setItems] = useState<Notice[]>(INITIAL);
  const [leaving, setLeaving] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const count = items.length;
  const ringing = count > 0 && !open;

  const remove = useCallback((id: number, message: string) => {
    setLeaving((l) => [...l, id]);
    setStatus(message);
    timers.current.push(
      window.setTimeout(() => {
        setItems((list) => list.filter((n) => n.id !== id));
        setLeaving((l) => l.filter((x) => x !== id));
      }, 280),
    );
  }, []);

  const reset = () => {
    setItems(INITIAL);
    setLeaving([]);
    setStatus('');
    setOpen(false);
  };

  return (
    <section className="bg-[#F5F5F5] py-16 sm:py-24">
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
              Clientes sin seguimiento, cobros vencidos y leads sin contactar, juntos en un solo lugar. Probalo: tocá la campana.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="relative mx-auto w-full max-w-[440px] min-h-[560px] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={count > 0 ? `Notificaciones, ${count} sin resolver` : 'Notificaciones, todo al día'}
              className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#5C7CFF] to-[#3355FF] flex items-center justify-center shadow-[0_20px_50px_rgba(51,85,255,0.4)] transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3355FF]/40"
            >
              {ringing && (
                <>
                  <span aria-hidden="true" className="fx-wave absolute inset-0 rounded-full border-2 border-[#3355FF]" />
                  <span
                    aria-hidden="true"
                    className="fx-wave absolute inset-0 rounded-full border-2 border-[#3355FF]"
                    style={{ animationDelay: '1.2s' }}
                  />
                </>
              )}
              <Bell size={40} strokeWidth={1.8} className={`text-white fill-white/25 ${ringing ? 'fx-ring' : ''}`} />
              {count > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute -top-1 -right-1 min-w-7 h-7 px-1.5 rounded-full bg-[#FF4D4F] text-white text-[13px] font-bold flex items-center justify-center ring-4 ring-[#F5F5F5] ${
                    ringing ? 'fx-pulse' : ''
                  }`}
                >
                  {count}
                </span>
              )}
            </button>

            {!open && (
              <p className="relative z-10 mt-4 text-[13px] text-gray-600">
                {count > 0 ? 'Tocá la campana' : 'Todo al día'}
              </p>
            )}

            {open && (
              <div
                role="region"
                aria-label="Notificaciones"
                className="absolute top-32 inset-x-0 z-20 rounded-2xl bg-white border border-gray-200 shadow-[0_30px_80px_rgba(11,18,48,0.18)] overflow-hidden"
                style={{ animation: 'servicePanelIn 0.35s ease both' }}
              >
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                  <h3 className="text-gray-900 text-[17px] font-semibold">Notificaciones</h3>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Cerrar notificaciones"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <ul>
                  {items.map((n) => {
                    const s = KIND_STYLE[n.kind];
                    const Icon = s.icon;
                    const out = leaving.includes(n.id);
                    return (
                      <li
                        key={n.id}
                        className={`flex items-center gap-4 px-5 border-b border-gray-100 last:border-b-0 overflow-hidden transition-all duration-300 ${
                          out ? 'max-h-0 py-0 opacity-0 -translate-x-4' : 'max-h-24 py-4 opacity-100'
                        }`}
                      >
                        <span className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${s.bubble}`}>
                          <Icon size={20} className={s.color} strokeWidth={1.8} />
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-gray-900 text-[15px] font-medium leading-snug">{n.title}</p>
                          <p className="text-gray-600 text-[13px] truncate">{n.sub}</p>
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
                      </li>
                    );
                  })}
                </ul>

                {count === 0 && (
                  <div className="flex flex-col items-center gap-3 px-5 py-10 text-center">
                    <span className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Check size={22} className="text-emerald-600" strokeWidth={2.4} />
                    </span>
                    <p className="text-gray-900 font-medium">Todo al día</p>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#3355FF] hover:text-[#2646E0] transition-colors"
                    >
                      <RotateCcw size={14} /> Volver a probar
                    </button>
                  </div>
                )}

                <p role="status" aria-live="polite" className="px-5 pb-3 pt-1 text-[12px] text-gray-600 min-h-[28px]">
                  {status}
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

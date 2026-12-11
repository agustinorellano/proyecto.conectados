import { Calendar, Check, Users, type LucideIcon } from 'lucide-react';
import { RollButton } from './RollButton';

interface FloatCard {
  icon: LucideIcon;
  iconBg: string;
  title: string;
  sub: string;
  position: string;
  delay: number; // seconds before the card drops in
  bob: number; // seconds offset for the idle float
}

const CARDS: FloatCard[] = [
  {
    icon: Users,
    iconBg: 'bg-gradient-to-br from-[#9B7BFF] to-[#6D4CFF]',
    title: 'Nuevo lead',
    sub: 'Hace 2 min',
    position: '-top-5 right-2 sm:right-6',
    delay: 0.9,
    bob: 0,
  },
  {
    icon: Check,
    iconBg: 'bg-emerald-500',
    title: 'Venta registrada',
    sub: '$320.000 · Hace 2 min',
    position: '-bottom-6 -left-1 sm:-left-8',
    delay: 1.7,
    bob: 0.7,
  },
  {
    icon: Calendar,
    iconBg: 'bg-gradient-to-br from-[#5C9DFF] to-[#3355FF]',
    title: 'Nueva reunión',
    sub: 'Hoy · 16:00 hs',
    position: '-bottom-10 right-0 sm:-right-4',
    delay: 2.5,
    bob: 1.4,
  },
];

/** Live hero for /flow: real text and cards (not a flat image) that drop in with a pop. */
export function FlowHero() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1230] to-[#050814] shadow-[0_30px_80px_rgba(11,18,48,0.25)] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
      <div
        className="absolute -right-24 top-0 w-[620px] h-[620px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(51,85,255,0.5) 0%, transparent 68%)' }}
      />
      <div
        className="absolute -left-24 -bottom-24 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,147,255,0.2) 0%, transparent 70%)' }}
      />
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#fff 1.2px, transparent 1.2px)', backgroundSize: '34px 34px' }}
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-12 items-center">
        <div>
          <div className="flex items-center gap-3 mb-8 sm:mb-10">
            <img src="/flow-icon.webp" alt="" width={52} height={52} className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-[22%]" />
            <span className="text-white text-[26px] sm:text-[30px] tracking-tight" aria-hidden="true">
              <span className="font-light">conectado</span> <span className="font-extrabold">flow</span>
            </span>
          </div>

          <h1
            className="font-semibold text-[#F5F7FA] leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2rem, 4.6vw, 3.6rem)' }}
          >
            Del primer contacto <span className="text-[#7C93FF]">hasta el cobro.</span>
          </h1>
          <p className="text-[#AEB9D4] text-[15px] sm:text-lg leading-relaxed max-w-md mt-5">
            El CRM para tu equipo de ventas, todo en un solo lugar.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {['Leads', 'Ventas', 'Cobros', 'Factura electrónica'].map((c) => (
              <span
                key={c}
                className="text-[12px] sm:text-[13px] text-[#E4E9FA] bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5"
              >
                {c}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <RollButton text="Consultá por Flow" href="/#contacto" variant="accent" size="lg" />
            <RollButton text="Ver qué incluye" href="#incluye" variant="ghost-light" size="lg" />
          </div>
        </div>

        <div className="relative pt-6 pb-12 sm:pb-14">
          <img
            src="/flow-dashboard.webp"
            alt="Panel de Conectado Flow con ventas, cobros, ingresos y actividad comercial"
            width={1200}
            height={586}
            fetchPriority="high"
            className="w-full rounded-2xl border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.5)]"
          />

          {CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className={`absolute ${c.position} z-10`}>
                <div className="fx-drop" style={{ animationDelay: `${c.delay}s` }}>
                  <div className="fx-bob" style={{ animationDelay: `${c.delay + 0.8 + c.bob}s` }}>
                    <div className="flex items-center gap-3 sm:gap-4 rounded-2xl bg-white shadow-[0_18px_44px_rgba(0,0,0,0.35)] pl-3 pr-5 sm:pl-4 sm:pr-7 py-2.5 sm:py-3.5">
                      <span className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${c.iconBg}`}>
                        <Icon size={20} className="text-white" strokeWidth={c.icon === Check ? 3 : 2} />
                      </span>
                      <div>
                        <p className="text-gray-900 text-[14px] sm:text-[17px] font-bold leading-tight">{c.title}</p>
                        <p className="text-gray-600 text-[12px] sm:text-[14px]">{c.sub}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

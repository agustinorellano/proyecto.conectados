import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Home, Plus, Receipt, Tag, TrendingUp, Wallet, Zap, type LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';

type Period = 'mes' | 'anio' | 'todo';

const PERIODS: { id: Period; label: string }[] = [
  { id: 'mes', label: 'Este mes' },
  { id: 'anio', label: 'Este año' },
  { id: 'todo', label: 'Todo' },
];

interface Category {
  name: string;
  icon: LucideIcon;
  pct: number;
  amount: number;
}

interface PeriodData {
  profit: number;
  income: number;
  expenses: number;
  dProfit: number;
  dIncome: number;
  dExpenses: number;
  categories: Category[];
}

// Demo figures (illustrative, not real client data).
const DATA: Record<Period, PeriodData> = {
  mes: {
    profit: 1009092, income: 1211092, expenses: 202000,
    dProfit: -40.6, dIncome: -29.1, dExpenses: 2048.9,
    categories: [
      { name: 'Alquiler', icon: Home, pct: 89, amount: 180000 },
      { name: 'Marketing', icon: Tag, pct: 11, amount: 22000 },
    ],
  },
  anio: {
    profit: 8210000, income: 9840000, expenses: 1630000,
    dProfit: 13.1, dIncome: 12.4, dExpenses: 8.2,
    categories: [
      { name: 'Alquiler', icon: Home, pct: 66, amount: 1075800 },
      { name: 'Marketing', icon: Tag, pct: 19, amount: 309700 },
      { name: 'Servicios', icon: Zap, pct: 15, amount: 244500 },
    ],
  },
  todo: {
    profit: 11820000, income: 14300000, expenses: 2480000,
    dProfit: 10.4, dIncome: 9.8, dExpenses: 5.1,
    categories: [
      { name: 'Alquiler', icon: Home, pct: 58, amount: 1438400 },
      { name: 'Marketing', icon: Tag, pct: 24, amount: 595200 },
      { name: 'Servicios', icon: Zap, pct: 18, amount: 446400 },
    ],
  },
};

const SHAPES = [
  [0.1, 0.32, 0.12, 0.05, 0.62, 0.14, 0.08, 0.72, 0.1, 0.05, 0.2, 0.1],
  [0.08, 0.2, 0.1, 0.06, 0.45, 0.12, 0.08, 0.58, 0.08, 0.05, 0.16, 0.08],
  [0.04, 0.06, 0.04, 0.03, 0.05, 0.04, 0.08, 0.9, 0.12, 0.04, 0.05, 0.04],
];

const money = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tweens a number towards `target`. */
function useCountUp(target: number, ms = 700) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced()) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = origin + (target - origin) * eased;
      from.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

function smoothPath(vals: number[], w: number, h: number) {
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - 4 - v * (h - 10)] as const);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return d;
}

function Sparkline({ vals, color, id }: { vals: number[]; color: string; id: string }) {
  const w = 300, h = 56;
  const line = smoothPath(vals, w, h);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-14" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} />
      <path
        d={line}
        className="fx-draw-once"
        pathLength={1}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function StatCard({
  title, value, delta, goodWhenUp, color, bar, icon: Icon, vals, hint, gradId,
}: {
  title: string; value: number; delta: number; goodWhenUp: boolean; color: string; bar: string;
  icon: LucideIcon; vals: number[]; hint?: string; gradId: string;
}) {
  const shown = useCountUp(value);
  const up = delta >= 0;
  const good = up === goodWhenUp;
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 flex flex-col">
      <span className={`absolute inset-x-0 top-0 h-1.5 ${bar}`} />
      <div className="flex items-start justify-between">
        <span className="text-gray-600 text-[13.5px]">{title}</span>
        <Icon size={17} style={{ color }} strokeWidth={1.9} />
      </div>
      <span className="text-gray-900 text-[28px] sm:text-[32px] font-bold tracking-tight mt-3 tabular-nums">
        {money(shown)}
      </span>
      <div className="flex items-center gap-2 mt-2 mb-4 min-h-[24px]">
        <span
          className={`inline-flex items-center gap-1 text-[12px] font-semibold rounded-full px-2 py-0.5 ${
            good ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
          }`}
        >
          {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {up ? '+' : ''}
          {delta.toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
        </span>
        {hint && <span className="text-gray-600 text-[12px]">{hint}</span>}
      </div>
      <Sparkline vals={vals} color={color} id={gradId} />
    </div>
  );
}

/** Interactive costs dashboard: period switcher drives figures, charts and bars. */
export function CostsDemo() {
  const [period, setPeriod] = useState<Period>('mes');
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  const d = DATA[period];
  const shapes = useMemo(() => {
    const k = PERIODS.findIndex((p) => p.id === period);
    const rot = (a: number[]) => a.map((_, i) => a[(i + k * 3) % a.length]);
    return SHAPES.map(rot);
  }, [period]);

  const top = d.categories[0];
  const R = 52, C = 2 * Math.PI * R;
  const topShown = useCountUp(top.pct);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex items-center gap-3 mb-6 sm:mb-8">
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">
            3
          </span>
          <span className="text-xs sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
            Costos
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2
            className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-2xl mb-3"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3.1rem)' }}
          >
            Tu ganancia real, <span className="text-[#3355FF]">no solo tus ventas.</span>
          </h2>
          <p className="text-gray-600 text-[15px] sm:text-base max-w-lg mb-10 sm:mb-12">
            Cargá tus gastos y mirá cuánto te queda. Cambiá el período y probalo.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="rounded-3xl bg-[#FAFBFF] border border-gray-200 p-4 sm:p-6 lg:p-8 shadow-[0_30px_80px_rgba(11,18,48,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5 sm:mb-6">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#EEF2FF] flex items-center justify-center">
                  <Receipt size={20} className="text-[#3355FF]" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-gray-900 text-xl font-bold leading-tight">Costos</h3>
                  <p className="text-gray-600 text-[13px]">Controlá y analizá tus gastos.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div role="group" aria-label="Período" className="flex rounded-full bg-gray-100 p-1">
                  {PERIODS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={period === p.id}
                      onClick={() => setPeriod(p.id)}
                      className={`text-[13px] font-medium rounded-full px-3.5 py-1.5 transition-all duration-300 ${
                        period === p.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#3355FF] text-white text-[13px] font-semibold px-4 py-2"
                >
                  <Plus size={15} /> Nuevo gasto
                </span>
              </div>
            </div>

            <div key={period} className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              <StatCard
                title="Ganancia real" value={d.profit} delta={d.dProfit} goodWhenUp
                color="#16A34A" bar="bg-emerald-500" icon={TrendingUp} vals={shapes[0]}
                hint="Ventas menos gastos" gradId="cg"
              />
              <StatCard
                title="Ingresos" value={d.income} delta={d.dIncome} goodWhenUp
                color="#3355FF" bar="bg-[#3355FF]" icon={Wallet} vals={shapes[1]} gradId="ci"
              />
              <StatCard
                title="Gastos" value={d.expenses} delta={d.dExpenses} goodWhenUp={false}
                color="#EF4444" bar="bg-red-500" icon={Receipt} vals={shapes[2]} gradId="ce"
              />
            </div>

            <div className="mt-4 sm:mt-5 rounded-2xl bg-white border border-gray-200 p-5 sm:p-6">
              <h4 className="text-gray-900 text-[15px] font-semibold mb-5">En qué gastaste más</h4>
              <div className="flex flex-col-reverse md:flex-row md:items-center gap-8">
                <ul className="flex-1 flex flex-col gap-5 min-w-0">
                  {d.categories.map((c, i) => {
                    const Icon = c.icon;
                    return (
                      <li key={c.name}>
                        <div className="flex items-center justify-between text-[13px] mb-1.5">
                          <span className="flex items-center gap-2 text-gray-800">
                            <Icon size={14} className={i === 0 ? 'text-red-500' : 'text-gray-500'} strokeWidth={1.8} />
                            {c.name}
                          </span>
                          <span className="text-gray-600 tabular-nums">
                            {money(c.amount)} · {c.pct}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${i === 0 ? 'bg-red-500' : i === 1 ? 'bg-slate-500' : 'bg-slate-400'}`}
                            style={{
                              width: mounted ? `${c.pct}%` : '0%',
                              transition: 'width 0.9s cubic-bezier(0.25,0.1,0.25,1)',
                            }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="relative w-36 h-36 flex-shrink-0 mx-auto" role="img" aria-label={`${top.name}: ${top.pct}% de los gastos`}>
                  <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90" aria-hidden="true">
                    <circle cx="64" cy="64" r={R} fill="none" stroke="#EEF0F4" strokeWidth="14" />
                    <circle
                      cx="64" cy="64" r={R} fill="none" stroke="#EF4444" strokeWidth="14" strokeLinecap="round"
                      strokeDasharray={C}
                      strokeDashoffset={mounted ? C * (1 - top.pct / 100) : C}
                      style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.25,0.1,0.25,1)' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-gray-900 text-2xl font-bold tabular-nums">{Math.round(topShown)}%</span>
                    <span className="text-gray-600 text-[12px]">{top.name}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

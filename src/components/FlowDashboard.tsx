import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays, CircleDollarSign, Receipt, ShoppingCart, TrendingUp, UserPlus, Users, Wallet, type LucideIcon } from 'lucide-react';

const DESIGN_W = 780;

type Currency = 'ARS' | 'USD' | 'BRL';
type Metric = 'fact' | 'cant';
type Range = '1d' | '7d' | '30d' | 'Mes' | '3m' | 'Año';

const CURRENCIES: Currency[] = ['ARS', 'USD', 'BRL'];
const RANGES: Range[] = ['1d', '7d', '30d', 'Mes', '3m', 'Año'];

// Demo figures (illustrative, not real client data).
const INCOME: Record<Currency, string> = {
  ARS: '$ 2.918.745',
  USD: 'US$ 2.473',
  BRL: 'R$ 13.280',
};

const SERIES: Record<Range, number[]> = {
  '1d': [0.2, 0.28, 0.24, 0.4, 0.62, 0.5, 0.36, 0.3, 0.44, 0.38, 0.3, 0.26],
  '7d': [0.12, 0.18, 0.1, 0.3, 0.7, 0.42, 0.26, 0.2, 0.34, 0.28, 0.16, 0.2],
  '30d': [0.1, 0.18, 0.12, 0.08, 0.72, 0.3, 0.12, 0.16, 0.26, 0.34, 0.3, 0.1],
  Mes: [0.08, 0.2, 0.14, 0.1, 0.58, 0.34, 0.16, 0.2, 0.3, 0.38, 0.26, 0.12],
  '3m': [0.18, 0.26, 0.22, 0.34, 0.5, 0.44, 0.4, 0.52, 0.6, 0.56, 0.7, 0.64],
  Año: [0.1, 0.16, 0.22, 0.3, 0.28, 0.4, 0.46, 0.5, 0.62, 0.7, 0.78, 0.86],
};

const X_LABELS = ['12-nov', '15-nov', '18-nov', '21-nov', '24-nov', '27-nov', '30-nov', '03-dic', '06-dic', '09-dic'];

const ENTITIES: Record<Metric, { name: string; pct: number; color: string }[]> = {
  fact: [
    { name: 'Transf.', pct: 72, color: '#3355FF' },
    { name: 'Tarjeta', pct: 14, color: '#22C55E' },
    { name: 'Mercado', pct: 9, color: '#F59E0B' },
    { name: 'Efectivo', pct: 5, color: '#8B5CF6' },
  ],
  cant: [
    { name: 'Transf.', pct: 48, color: '#3355FF' },
    { name: 'Tarjeta', pct: 27, color: '#22C55E' },
    { name: 'Mercado', pct: 15, color: '#F59E0B' },
    { name: 'Efectivo', pct: 10, color: '#8B5CF6' },
  ],
};

function smooth(vals: number[], w: number, h: number) {
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - 6 - v * (h - 16)] as const);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return d;
}

function Kpi({
  icon: Icon, tint, label, value, delta, sub, spark,
}: {
  icon: LucideIcon; tint: string; label: string; value: string; delta?: string; sub?: string; spark?: boolean;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col">
      <div className="flex items-center gap-2 text-[11px] text-gray-600">
        <span className={`w-6 h-6 rounded-md flex items-center justify-center ${tint}`}>
          <Icon size={13} strokeWidth={1.9} />
        </span>
        {label}
      </div>
      <div className="flex items-end justify-between mt-2 gap-2">
        <span className="text-gray-900 text-[17px] font-bold tracking-tight">{value}</span>
        {delta && (
          <span className="flex items-center gap-1">
            <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 rounded-full px-1.5 py-0.5">
              {delta}
            </span>
            {spark && (
              <svg viewBox="0 0 40 16" className="w-9 h-4" aria-hidden="true">
                <path d="M0,14 C8,13 12,9 20,8 S32,3 40,2" fill="none" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" className="fx-draw-once" pathLength={1} />
              </svg>
            )}
          </span>
        )}
      </div>
      {sub && <span className="text-[9px] text-gray-600 mt-1">{sub}</span>}
    </div>
  );
}

function Pills<T extends string>({
  items, value, onChange, label, small, names,
}: {
  items: readonly T[]; value: T; onChange: (v: T) => void; label: string; small?: boolean; names?: Record<string, string>;
}) {
  return (
    <div role="group" aria-label={label} className="flex rounded-full bg-gray-100 p-0.5">
      {items.map((it) => (
        <button
          key={it}
          type="button"
          aria-pressed={value === it}
          onClick={() => onChange(it)}
          className={`rounded-full font-semibold transition-all duration-300 ${small ? 'text-[9px] px-2 py-0.5' : 'text-[10px] px-2.5 py-1'} ${
            value === it ? 'bg-[#3355FF] text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {names?.[it] ?? it}
        </button>
      ))}
    </div>
  );
}

/** Recreated Flow dashboard (live DOM, not a screenshot). Rendered at a fixed design width and scaled to fit. */
export function FlowDashboard() {
  const [currency, setCurrency] = useState<Currency>('ARS');
  const [metric, setMetric] = useState<Metric>('fact');
  const [range, setRange] = useState<Range>('30d');
  const [mounted, setMounted] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [innerH, setInnerH] = useState(430);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const measure = () => {
      setScale(wrap.clientWidth / DESIGN_W);
      setInnerH(inner.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  const W = 470, H = 130;
  const line = smooth(SERIES[range], W, H);
  const ents = ENTITIES[metric];
  const R = 34, C = 2 * Math.PI * R;
  let acc = 0;

  return (
    <div
      ref={wrapRef}
      className="relative w-full min-w-0 rounded-2xl border border-gray-200 shadow-[0_30px_70px_rgba(11,18,48,0.18)] overflow-hidden bg-[#F4F6FB]"
      style={{ height: innerH * scale }}
      role="img"
      aria-label="Panel de Conectado Flow con ventas, cobros, ingresos y actividad comercial"
    >
      <div
        ref={innerRef}
        style={{ position: 'absolute', top: 0, left: 0, width: DESIGN_W, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        className="p-3.5 flex flex-col gap-3"
      >
        <div className="grid grid-cols-4 gap-3">
          <Kpi icon={Receipt} tint="bg-indigo-50 text-indigo-600" label="Ticket promedio" value="$364.843" />
          <Kpi icon={ShoppingCart} tint="bg-emerald-50 text-emerald-600" label="Ventas realizadas" value="8" delta="+100.0%" spark />
          <Kpi icon={UserPlus} tint="bg-violet-50 text-violet-600" label="Nuevos clientes" value="8" delta="+100.0%" spark />
          <Kpi icon={Wallet} tint="bg-amber-50 text-amber-600" label="Por cobrar" value="$278.268" sub="55% del total" />
        </div>

        <div className="grid grid-cols-[1.75fr_1fr] gap-3">
          <div className="rounded-xl border border-gray-200 bg-white p-3.5">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-gray-600">
                  <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <CircleDollarSign size={13} />
                  </span>
                  Ingresos
                </div>
                <div className="text-gray-900 text-[27px] font-bold tracking-tight mt-1.5 leading-none" key={currency}>
                  {INCOME[currency]}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-emerald-700 mt-1.5">
                  <TrendingUp size={10} /> +100.0% vs. período anterior
                </div>
              </div>
              <Pills items={CURRENCIES} value={currency} onChange={setCurrency} label="Moneda" small />
            </div>

            <div className="flex items-center justify-between mt-3">
              <Pills items={RANGES} value={range} onChange={setRange} label="Período" small />
              <span className="text-[9px] text-gray-600">Ocultar gráfico ⌃</span>
            </div>
            <div className="flex items-center gap-3 text-[8px] text-gray-600 mt-1.5">
              <span className="flex items-center gap-1"><span className="w-3 h-[2px] bg-[#3355FF]" /> Este período</span>
              <span className="flex items-center gap-1"><span className="w-3 border-t border-dashed border-gray-400" /> Período anterior</span>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[130px] mt-1" preserveAspectRatio="none" aria-hidden="true">
              {[0.2, 0.45, 0.7].map((g) => (
                <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#EEF0F6" strokeWidth="1" />
              ))}
              <path
                key={`${range}-${currency}`}
                d={line}
                className="fx-draw-once"
                pathLength={1}
                fill="none"
                stroke="#3355FF"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="flex justify-between text-[8px] text-gray-600 mt-1">
              {X_LABELS.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-gray-200 bg-white p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold tracking-wide text-gray-700">VENTAS POR ENTIDAD</span>
                <Pills
                  items={['fact', 'cant'] as const}
                  value={metric}
                  onChange={setMetric}
                  label="Métrica"
                  names={{ fact: 'Facturación', cant: 'Cantidad' }}
                  small
                />
              </div>
              <div className="flex items-center gap-3 mt-2">
                <div className="relative w-[84px] h-[84px] flex-shrink-0">
                  <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90" aria-hidden="true">
                    <circle cx="44" cy="44" r={R} fill="none" stroke="#EEF0F6" strokeWidth="11" />
                    {ents.map((e) => {
                      const len = (e.pct / 100) * C;
                      const off = -acc;
                      acc += len;
                      return (
                        <circle
                          key={e.name}
                          cx="44" cy="44" r={R} fill="none" stroke={e.color} strokeWidth="11"
                          strokeDasharray={`${mounted ? Math.max(0, len - 1.5) : 0} ${C}`}
                          strokeDashoffset={off}
                          style={{ transition: 'stroke-dasharray 0.9s cubic-bezier(0.25,0.1,0.25,1)' }}
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-gray-900 text-[9px] font-bold leading-none">
                      {metric === 'fact' ? '$3.000.000' : '8 ventas'}
                    </span>
                    <span className="text-gray-600 text-[7px] mt-0.5">Total</span>
                  </div>
                </div>
                <ul className="flex-1 flex flex-col gap-1.5">
                  {ents.map((e) => (
                    <li key={e.name} className="flex items-center justify-between text-[9px] text-gray-700">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: e.color }} />
                        {e.name}
                      </span>
                      <span className="font-semibold text-gray-900">{e.pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-3.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-800">
                  <TrendingUp size={11} className="text-[#3355FF]" /> Actividad comercial
                </span>
                <span className="flex items-center gap-1 text-[8px] text-[#3355FF] font-medium">
                  Ver detalle <ArrowRight size={9} />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 mt-2.5">
                {[
                  { icon: Users, tint: 'bg-violet-50 text-violet-600', v: '+100,0%', l: 'Nuevos clientes' },
                  { icon: ShoppingCart, tint: 'bg-emerald-50 text-emerald-600', v: '+100,0%', l: 'Ventas totales' },
                  { icon: CircleDollarSign, tint: 'bg-indigo-50 text-indigo-600', v: '0%', l: 'Tasa de conversión' },
                  { icon: CalendarDays, tint: 'bg-sky-50 text-sky-600', v: '2', l: 'Seguimientos' },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.l} className="flex items-center gap-1.5">
                      <span className={`w-6 h-6 rounded-md flex items-center justify-center ${s.tint}`}>
                        <Icon size={12} />
                      </span>
                      <div>
                        <div className="text-[11px] font-bold text-gray-900 leading-tight">{s.v}</div>
                        <div className="text-[8px] text-gray-600 leading-tight">{s.l}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

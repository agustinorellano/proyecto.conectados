import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import {
  BarChart3, Calendar, Camera, Check, Eye, FileText, Heart, Image as ImageIcon, Monitor, Smartphone, Users, Zap,
  type LucideIcon,
} from 'lucide-react';
import { FlowDashboard } from './FlowDashboard';
import type { ServiceId } from '../data/services';

/* ---------- Shared pieces ---------- */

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

/** Renders children at a fixed design width and scales them to the available width (same trick as FlowDashboard). */
function Stage({ designW, children }: { designW: number; children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [h, setH] = useState(380);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const measure = () => {
      setScale(wrap.clientWidth / designW);
      setH(inner.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [designW]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full min-w-0 rounded-2xl border border-gray-200 shadow-[0_30px_70px_rgba(11,18,48,0.18)] overflow-hidden bg-[#F4F6FB]"
      style={{ height: h * scale }}
    >
      <div
        ref={innerRef}
        style={{ position: 'absolute', top: 0, left: 0, width: designW, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        className="p-3.5 flex flex-col gap-3"
      >
        {children}
      </div>
    </div>
  );
}

function Kpi({
  icon: Icon, tint, label, value, delta,
}: { icon: LucideIcon; tint: string; label: string; value: string; delta: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3">
      <div className="flex items-center gap-2 text-[11px] text-gray-600">
        <span className={`w-6 h-6 rounded-md flex items-center justify-center ${tint}`}>
          <Icon size={13} strokeWidth={1.9} />
        </span>
        {label}
      </div>
      <div className="flex items-end justify-between mt-2 gap-2">
        <span className="text-gray-900 text-[18px] font-bold tracking-tight">{value}</span>
        <span className="flex items-center gap-1">
          <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 rounded-full px-1.5 py-0.5">{delta}</span>
          <svg viewBox="0 0 40 16" className="w-9 h-4" aria-hidden="true">
            <path d="M0,14 C8,13 12,9 20,8 S32,3 40,2" fill="none" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" className="fx-draw-once" pathLength={1} />
          </svg>
        </span>
      </div>
    </div>
  );
}

function Pills<T extends string>({
  items, value, onChange, label,
}: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-full bg-gray-100 p-0.5">
      {items.map((it) => (
        <button
          key={it}
          type="button"
          aria-pressed={value === it}
          onClick={() => onChange(it)}
          className={`rounded-full font-semibold transition-all duration-300 text-[10px] px-2.5 py-1 ${
            value === it ? 'bg-[#3355FF] text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {it}
        </button>
      ))}
    </div>
  );
}

/* ---------- Marketing ---------- */

type Range = '7d' | '30d' | '90d';
const REACH: Record<Range, { total: string; delta: string; vals: number[] }> = {
  '7d': { total: '6.240', delta: '+12%', vals: [0.25, 0.4, 0.3, 0.55, 0.5, 0.72, 0.85] },
  '30d': { total: '24.810', delta: '+18%', vals: [0.2, 0.3, 0.28, 0.42, 0.38, 0.55, 0.5, 0.7, 0.66, 0.85] },
  '90d': { total: '71.390', delta: '+31%', vals: [0.12, 0.2, 0.35, 0.3, 0.45, 0.5, 0.62, 0.58, 0.78, 0.9] },
};

const POSTS = [
  { icon: ImageIcon, title: 'Reel · Detrás de escena', when: 'Hoy · 18:00', done: false },
  { icon: Camera, title: 'Carrusel · 3 tips', when: 'Mañana · 11:00', done: false },
  { icon: Heart, title: 'Historia · Encuesta', when: 'Ayer', done: true },
  { icon: FileText, title: 'Post · Caso de éxito', when: 'Lun', done: true },
];

function MarketingDash() {
  const [range, setRange] = useState<Range>('30d');
  const r = REACH[range];
  const W = 330, H = 120;
  const line = smooth(r.vals, W, H);
  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        <Kpi icon={Eye} tint="bg-indigo-50 text-indigo-600" label="Alcance" value={r.total} delta={r.delta} />
        <Kpi icon={Users} tint="bg-violet-50 text-violet-600" label="Seguidores" value="+312" delta="+9%" />
        <Kpi icon={Heart} tint="bg-rose-50 text-rose-600" label="Interacciones" value="4.2K" delta="+24%" />
      </div>
      <div className="grid grid-cols-[1.15fr_0.85fr] gap-3">
        <div className="rounded-xl border border-gray-200 bg-white p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-gray-600">Alcance por día</span>
            <Pills items={['7d', '30d', '90d'] as const} value={range} onChange={setRange} label="Período" />
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[120px] mt-2" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="mkArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3355FF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#3355FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${line} L${W},${H} L0,${H} Z`} fill="url(#mkArea)" />
            <path key={range} d={line} fill="none" stroke="#3355FF" strokeWidth="2.2" strokeLinecap="round" className="fx-draw-once" pathLength={1} />
          </svg>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-3.5">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-900">
            <Calendar size={13} className="text-[#3355FF]" /> Calendario editorial
          </span>
          <ul className="flex flex-col gap-2 mt-2.5">
            {POSTS.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.title} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#EEF2FF] text-[#3355FF] flex items-center justify-center flex-shrink-0">
                    <Icon size={12} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10.5px] font-medium text-gray-900 truncate">{p.title}</span>
                    <span className="block text-[9px] text-gray-600">{p.when}</span>
                  </span>
                  <span className={`text-[8.5px] font-semibold rounded-full px-1.5 py-0.5 ${p.done ? 'bg-emerald-50 text-emerald-700' : 'bg-[#EEF2FF] text-[#3355FF]'}`}>
                    {p.done ? 'Publicado' : 'Programado'}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

/* ---------- Web ---------- */

function WebDash() {
  const [device, setDevice] = useState<'Escritorio' | 'Celular'>('Escritorio');
  const mobile = device === 'Celular';
  return (
    <div className="grid grid-cols-[1.3fr_0.7fr] gap-3">
      <div className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-1 min-w-0 rounded-md bg-gray-100 px-2.5 py-1">
            <span className="flex gap-1" aria-hidden="true">
              <i className="w-1.5 h-1.5 rounded-full bg-gray-300" /><i className="w-1.5 h-1.5 rounded-full bg-gray-300" /><i className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            </span>
            <span className="text-[9.5px] text-gray-600 truncate">tumarca.com</span>
          </div>
          <div role="group" aria-label="Dispositivo" className="flex rounded-full bg-gray-100 p-0.5">
            {([['Escritorio', Monitor], ['Celular', Smartphone]] as const).map(([name, Icon]) => (
              <button
                key={name}
                type="button"
                aria-label={name}
                aria-pressed={device === name}
                onClick={() => setDevice(name)}
                className={`w-6 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                  device === name ? 'bg-[#3355FF] text-white' : 'text-gray-600'
                }`}
              >
                <Icon size={11} />
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 flex justify-center items-start mt-3 rounded-lg bg-[#F4F6FB] p-3 min-h-[250px]">
          <div
            className="bg-white rounded-lg border border-gray-200 overflow-hidden transition-all duration-500 ease-out h-full"
            style={{ width: mobile ? 130 : '100%' }}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
              <span className="w-12 h-2 rounded bg-gray-800" />
              {!mobile && <span className="flex gap-2"><i className="w-7 h-1.5 rounded bg-gray-200" /><i className="w-7 h-1.5 rounded bg-gray-200" /><i className="w-7 h-1.5 rounded bg-gray-200" /></span>}
              <span className="w-8 h-3 rounded-full bg-[#3355FF]" />
            </div>
            <div className="px-3 pt-4 pb-3">
              <p className={`font-semibold text-gray-900 leading-tight tracking-tight ${mobile ? 'text-[13px]' : 'text-[19px]'}`}>
                Tu negocio, <span className="text-[#3355FF]">online.</span>
              </p>
              <span className="block h-1.5 w-4/5 rounded bg-gray-200 mt-2.5" />
              <span className="block h-1.5 w-3/5 rounded bg-gray-200 mt-1.5" />
              <span className="inline-block mt-3 rounded-full bg-[#3355FF] text-white text-[8.5px] font-semibold px-3 py-1">Contactanos</span>
              <div className={`grid gap-1.5 mt-4 ${mobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
                {[0, 1, 2].slice(0, mobile ? 1 : 3).map((i) => (
                  <span key={i} className="h-10 rounded-md bg-gradient-to-br from-[#EEF2FF] to-[#C7D2FF]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-gray-200 bg-white p-3">
          <span className="text-[11px] text-gray-600">Velocidad</span>
          <div className="flex items-center gap-3 mt-1.5">
            <svg viewBox="0 0 44 44" className="w-12 h-12 -rotate-90" aria-hidden="true">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#E5E7EB" strokeWidth="5" />
              <circle cx="22" cy="22" r="18" fill="none" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${0.98 * 113} 113`} className="fx-draw-once" />
            </svg>
            <span className="text-gray-900 text-[20px] font-bold leading-none">98<span className="text-[10px] text-gray-600 font-medium">/100</span></span>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-3">
          <span className="text-[11px] text-gray-600">Visitas</span>
          <div className="flex items-end justify-between mt-1.5">
            <span className="text-gray-900 text-[18px] font-bold">12.4K</span>
            <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 rounded-full px-1.5 py-0.5">+22%</span>
          </div>
          <svg viewBox="0 0 100 24" className="w-full h-6 mt-2" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,20 C15,18 20,10 35,12 S60,6 75,8 S92,3 100,2" fill="none" stroke="#3355FF" strokeWidth="2" strokeLinecap="round" className="fx-draw-once" pathLength={1} />
          </svg>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-3">
          <span className="text-[11px] text-gray-600">Conversión</span>
          <div className="flex items-end justify-between mt-1.5">
            <span className="text-gray-900 text-[18px] font-bold">3,8%</span>
            <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 rounded-full px-1.5 py-0.5">+0,6</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- CMS ---------- */

const ARTICLES = [
  { title: 'Cómo elegir tu primera web', date: '12 dic', status: 'Borrador' },
  { title: 'Guía de redes para pymes', date: '08 dic', status: 'Publicado' },
  { title: 'Novedades de la temporada', date: '02 dic', status: 'Publicado' },
  { title: 'Preguntas frecuentes de clientes', date: '28 nov', status: 'Publicado' },
];

function CmsDash() {
  const [published, setPublished] = useState(false);
  return (
    <div className="grid grid-cols-[0.34fr_1fr] gap-3">
      <div className="rounded-xl border border-gray-200 bg-white p-2.5 flex flex-col gap-1">
        {[
          { l: 'Contenido', i: FileText, on: true },
          { l: 'Suscriptores', i: Users, on: false },
          { l: 'Estadísticas', i: BarChart3, on: false },
        ].map((n) => {
          const Icon = n.i;
          return (
            <span key={n.l} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10.5px] font-medium ${n.on ? 'bg-[#EEF2FF] text-[#3355FF]' : 'text-gray-600'}`}>
              <Icon size={12} /> {n.l}
            </span>
          );
        })}
      </div>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          <Kpi icon={Users} tint="bg-violet-50 text-violet-600" label="Suscriptores" value="1.284" delta="+8%" />
          <Kpi icon={Eye} tint="bg-indigo-50 text-indigo-600" label="Visitas" value="8.9K" delta="+15%" />
          <Kpi icon={FileText} tint="bg-emerald-50 text-emerald-600" label="Publicados" value={published ? '25' : '24'} delta="+4" />
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-gray-900">Contenido</span>
            <span className="text-[9px] text-gray-600">4 artículos</span>
          </div>
          <ul className="flex flex-col mt-2 divide-y divide-gray-100">
            {ARTICLES.map((a, i) => {
              const isDraft = i === 0 && !published;
              return (
                <li key={a.title} className="flex items-center gap-2 py-2">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10.5px] font-medium text-gray-900 truncate">{a.title}</span>
                    <span className="block text-[9px] text-gray-600">{a.date}</span>
                  </span>
                  {i === 0 ? (
                    isDraft ? (
                      <button
                        type="button"
                        onClick={() => setPublished(true)}
                        className="fx-pulse text-[9.5px] font-semibold text-white bg-[#3355FF] hover:bg-[#2646E0] rounded-full px-3 py-1 transition-colors"
                      >
                        Publicar
                      </button>
                    ) : (
                      <span key="ok" className="fx-pop inline-flex items-center gap-1 text-[9px] font-semibold rounded-full px-2 py-0.5 bg-emerald-50 text-emerald-700">
                        <Check size={9} strokeWidth={3} /> Publicado
                      </span>
                    )
                  ) : (
                    <span className="text-[9px] font-semibold rounded-full px-2 py-0.5 bg-emerald-50 text-emerald-700">{a.status}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Floating cards ---------- */

interface FloatCard {
  icon: LucideIcon;
  iconBg: string;
  title: string;
  sub: string;
  position: string;
  delay: number;
  bob: number;
}

const POS = [
  '-top-5 right-2 sm:right-6',
  '-bottom-6 left-0 sm:bottom-auto sm:-bottom-6 sm:-left-8',
  'hidden sm:block sm:-bottom-10 sm:-right-4',
];
const VIOLET = 'bg-gradient-to-br from-[#9B7BFF] to-[#6D4CFF]';
const GREEN = 'bg-emerald-500';
const BLUE = 'bg-gradient-to-br from-[#5C9DFF] to-[#3355FF]';

function cards(items: [LucideIcon, string, string, string][]): FloatCard[] {
  return items.map(([icon, iconBg, title, sub], i) => ({
    icon, iconBg, title, sub, position: POS[i], delay: 0.9 + i * 0.8, bob: i * 0.7,
  }));
}

const FLOATS: Record<ServiceId, FloatCard[]> = {
  marketing: cards([
    [Users, VIOLET, '+312 seguidores', 'Esta semana'],
    [Check, GREEN, 'Post publicado', 'Instagram · Hoy 18:00'],
    [Calendar, BLUE, 'Campaña activa', 'Quedan 5 días'],
  ]),
  web: cards([
    [Users, VIOLET, 'Nueva consulta', 'Hace 1 min'],
    [Check, GREEN, 'Sitio publicado', 'tumarca.com'],
    [Zap, BLUE, 'Carga en 0,8 s', 'Puntaje 98/100'],
  ]),
  cms: cards([
    [Check, GREEN, 'Artículo publicado', 'Hace 1 min'],
    [Users, VIOLET, 'Nuevo suscriptor', 'Hace 3 min'],
    [BarChart3, BLUE, '+128 visitas', 'Hoy'],
  ]),
  crm: cards([
    [Users, VIOLET, 'Nuevo lead', 'Hace 2 min'],
    [Check, GREEN, 'Venta registrada', '$320.000 · Hace 2 min'],
    [Calendar, BLUE, 'Nueva reunión', 'Hoy · 16:00 hs'],
  ]),
};

/** Cover for a service: a live dashboard plus floating notification cards, like the Conectado Flow hero. */
export function ServiceVisual({ id }: { id: ServiceId }) {
  return (
    <div className="relative min-w-0 pt-6 pb-20 sm:pb-14">
      {id === 'marketing' && <Stage designW={640}><MarketingDash /></Stage>}
      {id === 'web' && <Stage designW={640}><WebDash /></Stage>}
      {id === 'cms' && <Stage designW={640}><CmsDash /></Stage>}
      {id === 'crm' && <FlowDashboard />}

      {FLOATS[id].map((c) => {
        const Icon = c.icon;
        return (
          <div key={c.title} className={`absolute ${c.position} z-10`} aria-hidden="true">
            <div className="fx-drop" style={{ animationDelay: `${c.delay}s` }}>
              <div className="fx-bob" style={{ animationDelay: `${c.delay + 0.8 + c.bob}s` }}>
                <div className="flex items-center gap-3 rounded-2xl bg-white shadow-[0_18px_44px_rgba(11,18,48,0.18)] border border-gray-100 pl-3 pr-5 sm:pr-6 py-2.5 sm:py-3">
                  <span className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center flex-shrink-0 ${c.iconBg}`}>
                    <Icon size={19} className="text-white" strokeWidth={c.icon === Check ? 3 : 2} />
                  </span>
                  <div>
                    <p className="text-gray-900 text-[13px] sm:text-[15px] font-bold leading-tight">{c.title}</p>
                    <p className="text-gray-600 text-[11px] sm:text-[13px]">{c.sub}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

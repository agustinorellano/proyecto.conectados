import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Code2, Megaphone, Menu, X, type LucideIcon } from 'lucide-react';
import { LogoBadge } from './Logo';
import { RollButton } from './RollButton';
import { LiveClock } from './LiveClock';
import { useScrollSpy } from '../hooks/useScrollSpy';

const CAL_LINK = 'contacto-conectados-hjslxl/30min';

const NAV_LINKS = [
  { label: 'Cómo trabajamos', href: '/#estudio', id: 'estudio' },
  { label: 'Servicios', href: '/#pilares', id: 'pilares' },
  { label: 'Nuestro proceso', href: '/#proceso', id: 'proceso' },
  { label: 'Contacto', href: '/#contacto', id: 'contacto' },
];

interface ServiceItem {
  title: string;
  desc: string;
  href: string;
  icon?: LucideIcon;
  tint?: string;
  logo?: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Marketing y comunicación',
    desc: 'Marca, redes y contenido',
    href: '/pilares/comunicacion-digital',
    icon: Megaphone,
    tint: 'bg-[#EEF2FF] text-[#3355FF]',
  },
  {
    title: 'Desarrollo Web',
    desc: 'Sitios y plataformas a medida',
    href: '/pilares/desarrollo-web',
    icon: Code2,
    tint: 'bg-emerald-50 text-emerald-600',
  },
  { title: 'Gestor de contenido', desc: 'Conectado CMS · tu sitio, bajo tu control', href: '/cms', logo: '/cms-icon.webp' },
  { title: 'CRM · Conectado Flow', desc: 'Leads, ventas y cobros en un lugar', href: '/flow', logo: '/flow-icon.webp' },
];

function ServiceIcon({ item, size }: { item: ServiceItem; size: number }) {
  const Icon = item.icon;
  return item.logo ? (
    <img src={item.logo} alt="" width={size} height={size} className="rounded-[22%] flex-shrink-0" style={{ width: size, height: size }} />
  ) : (
    <span
      className={`rounded-[22%] flex items-center justify-center flex-shrink-0 ${item.tint}`}
      style={{ width: size, height: size }}
    >
      {Icon && <Icon size={size * 0.5} strokeWidth={1.9} />}
    </span>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement | null>(null);
  const { pathname } = useLocation();
  const navIds = useMemo(() => NAV_LINKS.map((l) => l.id), []);
  const activeId = useScrollSpy(navIds, pathname === '/');

  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });

  const mobileNavRef = useRef<HTMLDivElement>(null);
  const mobileLinkRefs = useRef<Record<string, HTMLElement | null>>({});
  const [mobilePill, setMobilePill] = useState({ top: 0, height: 0, visible: false });

  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        servicesBtnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);
  useEffect(() => {
    const nav = navRef.current;
    const link = activeId ? linkRefs.current[activeId] : null;
    if (!nav || !link) {
      setPill((p) => ({ ...p, visible: false }));
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    setPill({ left: linkRect.left - navRect.left, width: linkRect.width, visible: true });
  }, [activeId]);

  useEffect(() => {
    const nav = mobileNavRef.current;
    const link = activeId ? mobileLinkRefs.current[activeId] : null;
    if (!nav || !link) {
      setMobilePill((p) => ({ ...p, visible: false }));
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    setMobilePill({ top: linkRect.top - navRect.top, height: linkRect.height, visible: true });
  }, [activeId, open, mobileServices]);

  return (
    <div className="fixed top-0 inset-x-0 z-40 max-w-[1440px] mx-auto p-2 sm:p-3">
      <nav className="bg-white rounded-full flex items-center justify-between p-[5px] pl-4 pr-2">
        <div className="flex items-center gap-6">
          <a href="/" className="flex items-center gap-3">
            <LogoBadge />
          </a>
          <div ref={navRef} className="relative hidden md:flex items-center gap-1">
            <span
              className="absolute top-0 bottom-0 rounded-full bg-[#3355FF] transition-all duration-[450ms] pointer-events-none"
              style={{
                left: pill.left,
                width: pill.width,
                opacity: pill.visible ? 1 : 0,
                transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)',
              }}
            />
            {NAV_LINKS.map((l) =>
              l.id === 'pilares' ? (
                <div key={l.href} ref={servicesRef} className="relative z-10">
                  <button
                    type="button"
                    ref={(el) => {
                      linkRefs.current[l.id] = el;
                      servicesBtnRef.current = el;
                    }}
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-controls="menu-servicios"
                    className={`inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full transition-colors duration-300 ${
                      activeId === l.id
                        ? 'text-white font-medium'
                        : servicesOpen
                          ? 'text-gray-900'
                          : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {l.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {servicesOpen && (
                    <div
                      id="menu-servicios"
                      className="absolute left-0 top-full mt-3 w-[360px] rounded-2xl bg-white border border-gray-200 shadow-[0_24px_60px_rgba(11,18,48,0.18)] p-2"
                      style={{ animation: 'servicePanelIn 0.25s ease-out both' }}
                    >
                      <ul>
                        {SERVICES.map((s) => (
                          <li key={s.href}>
                            <Link
                              to={s.href}
                              onClick={() => setServicesOpen(false)}
                              className="group flex items-center gap-3.5 rounded-xl px-3 py-2.5 hover:bg-[#F4F6FF] transition-colors"
                            >
                              <ServiceIcon item={s} size={40} />
                              <span className="flex-1 min-w-0">
                                <span className="block text-[14px] font-semibold text-gray-900 leading-tight">{s.title}</span>
                                <span className="block text-[12.5px] text-gray-600 leading-snug">{s.desc}</span>
                              </span>
                              <ChevronDown size={14} className="-rotate-90 text-gray-400 group-hover:text-[#3355FF] transition-colors" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <a
                        href="/#pilares"
                        onClick={() => setServicesOpen(false)}
                        className="block text-center text-[13px] font-medium text-[#3355FF] hover:text-[#2646E0] border-t border-gray-100 mt-1 pt-2.5 pb-1.5"
                      >
                        Ver todos los servicios
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  ref={(el) => {
                    linkRefs.current[l.id] = el;
                  }}
                  className={`relative z-10 text-sm px-4 py-2 rounded-full transition-colors duration-300 ${
                    activeId === l.id ? 'text-white font-medium' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {l.label}
                </a>
              ),
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <LiveClock />
          <RollButton
            text="Agendar una llamada"
            href={`https://cal.com/${CAL_LINK}`}
            variant="outline"
            size="sm"
            calLink={CAL_LINK}
          />
        </div>

        <button
          onClick={() => setOpen(true)}
          className="md:hidden bg-gray-900 rounded-full w-10 h-10 flex items-center justify-center text-white"
          aria-label="Menú"
        >
          <Menu size={18} />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60"
          onClick={() => setOpen(false)}
        />
        <div
          className="absolute left-3 right-3 bottom-3 bg-white rounded-2xl p-6 transition-transform duration-500"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.32,0.72,0,1)',
            transform: open ? 'translateY(0)' : 'translateY(100%)',
          }}
        >
          <div className="flex items-center justify-between mb-8">
            <span className="text-[13px] text-gray-600 border border-gray-200 rounded-full px-3 py-1.5">
              <LiveClock />
            </span>
            <button
              onClick={() => setOpen(false)}
              className="bg-gray-900 rounded-full w-10 h-10 flex items-center justify-center text-white"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>
          </div>
          <div ref={mobileNavRef} className="relative flex flex-col gap-1 mb-8">
            <span
              className="absolute left-0 right-0 rounded-2xl bg-[#3355FF] transition-all duration-[450ms] pointer-events-none"
              style={{
                top: mobilePill.top,
                height: mobilePill.height,
                opacity: mobilePill.visible ? 1 : 0,
                transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)',
              }}
            />
            {NAV_LINKS.map((l) =>
              l.id === 'pilares' ? (
                <div key={l.href} className="relative z-10">
                  <button
                    type="button"
                    ref={(el) => {
                      mobileLinkRefs.current[l.id] = el;
                    }}
                    onClick={() => setMobileServices((v) => !v)}
                    aria-expanded={mobileServices}
                    aria-controls="menu-servicios-movil"
                    className={`w-full flex items-center justify-between text-[28px] sm:text-[32px] font-medium py-2 px-3 transition-colors duration-300 ${
                      activeId === l.id ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {l.label}
                    <ChevronDown size={24} className={`transition-transform duration-300 ${mobileServices ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileServices && (
                    <ul id="menu-servicios-movil" className="flex flex-col gap-0.5 px-1 pb-2">
                      {SERVICES.map((s) => (
                        <li key={s.href}>
                          <Link
                            to={s.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-xl px-3 py-2 text-gray-900 hover:bg-gray-100"
                          >
                            <ServiceIcon item={s} size={34} />
                            <span className="text-[17px] font-medium">{s.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  ref={(el) => {
                    mobileLinkRefs.current[l.id] = el;
                  }}
                  onClick={() => setOpen(false)}
                  className={`relative z-10 text-[28px] sm:text-[32px] font-medium py-2 px-3 transition-colors duration-300 ${
                    activeId === l.id ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {l.label}
                </a>
              ),
            )}
          </div>
          <RollButton
            text="Empezar un proyecto"
            href={`https://cal.com/${CAL_LINK}`}
            variant="accent"
            size="lg"
            calLink={CAL_LINK}
          />
        </div>
      </div>
    </div>
  );
}

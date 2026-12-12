import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { RollButton } from './RollButton';
import { Reveal } from './Reveal';
import { Sticker, RingSticker } from './Sticker';

interface Node {
  label: string;
  x: number;
  y: number;
  /** Lado hacia el que se apoya la etiqueta respecto del punto */
  side: 'left' | 'right';
  /** Oculto en mobile para simplificar la línea */
  hideOnMobile?: boolean;
}

const NODES: Node[] = [
  { label: 'Estrategia', x: 8, y: 24, side: 'right' },
  { label: 'Diseño', x: 22, y: 42, side: 'right', hideOnMobile: true },
  { label: 'Desarrollo', x: 68, y: 76, side: 'left' },
  { label: 'Marketing', x: 81, y: 66, side: 'left', hideOnMobile: true },
  { label: 'Resultados', x: 95, y: 26, side: 'left' },
];

const LINE_PATH =
  'M -5 40 C 0 29, 4 25, 8 24 C 14 26, 18 35, 22 42 C 33 50, 44 62, 47 68 C 56 77, 62 78, 68 76 C 73 72, 77 68, 81 66 C 87 58, 91 34, 95 26 C 98 22, 101 20, 105 19';

interface Message {
  /** The last line is highlighted in blue */
  lines: string[];
  sub: string;
}

/** The first headline stays the primary message; the next four tease the services. */
const MESSAGES: Message[] = [
  {
    lines: ['Hacemos', 'que las ideas', 'pasen.'],
    sub: 'Conectamos estrategia, creatividad y tecnología para convertir oportunidades en resultados.',
  },
  {
    lines: ['Tu marca,', 'siempre', 'presente.'],
    sub: 'Identidad, redes y contenido con un calendario claro.',
  },
  {
    lines: ['Un sitio que', 'trabaja', 'por vos.'],
    sub: 'Webs a medida, rápidas y pensadas para convertir visitas en clientes.',
  },
  {
    lines: ['Editá tu sitio', 'sin depender', 'de nadie.'],
    sub: 'Un panel para publicar, gestionar suscriptores y ver estadísticas.',
  },
  {
    lines: ['Del primer', 'contacto', 'hasta el cobro.'],
    sub: 'Clientes, ventas y cobros en un solo lugar, con avisos para que nada se pase.',
  },
  {
    lines: ['Contanos', 'tu idea.', 'La hacemos andar.'],
    sub: 'La primera charla es sin compromiso.',
  },
];

const DURATION_MS = 6500;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const prevTimer = useRef<number | undefined>(undefined);
  const stopped = paused || hover;

  const go = (next: number) => {
    if (next === index) return;
    window.clearTimeout(prevTimer.current);
    setPrev(index);
    setIndex(next);
    prevTimer.current = window.setTimeout(() => setPrev(null), 400);
  };
  useEffect(() => () => window.clearTimeout(prevTimer.current), []);

  return (
    <header className="relative min-h-[100svh] flex flex-col bg-[#050A17] overflow-hidden">
      <Sticker icon={Sparkles} tone="glass" rotate={-6} className="left-[5%] top-[66%]">Hecho a medida</Sticker>
      <RingSticker text="WEB · CRM · MARCA · IDEAS · " tone="blue" size={104} className="right-[4%] top-[44%]" delay={1} />
      {/* Iluminación de fondo, sutil */}
      <div
        className="absolute -top-[20%] -left-[10%] w-[55vw] h-[55vw] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(49,91,255,0.16) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-[35%] -right-[15%] w-[75vw] h-[75vw] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(49,91,255,0.14) 0%, transparent 65%)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] rounded-full pointer-events-none translate-y-1/3 translate-x-1/4"
        style={{ background: 'radial-gradient(circle, rgba(10,18,40,0.9) 0%, rgba(5,10,23,0) 70%)', border: '1px solid rgba(49,91,255,0.12)' }}
      />

      {/* Línea de conexión + nodos */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d={LINE_PATH}
            fill="none"
            stroke="#3355FF"
            strokeWidth="1"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity={0.4}
          />
        </svg>

        {NODES.map((node, i) => (
          <div
            key={node.label}
            className={`absolute ${node.hideOnMobile ? 'hidden sm:block' : ''}`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              <span
                className="absolute inset-0 -m-2 rounded-full bg-[#3355FF]/40 blur-[6px]"
                style={reducedMotion ? undefined : { animation: `nodePulse 3.6s ease-in-out ${i * 0.4}s infinite` }}
              />
              <span className="relative block w-[6px] h-[6px] rounded-full bg-[#8FA8FF]" />
              <span
                className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[11px] sm:text-[12px] tracking-wide text-[#AEB9D4] ${
                  node.side === 'right' ? 'left-3' : 'right-3 text-right'
                }`}
                style={{
                  opacity: reducedMotion ? 0.85 : undefined,
                  animation: reducedMotion ? undefined : `labelIn 0.8s cubic-bezier(0.22,1,0.36,1) ${0.6 + i * 0.15}s both`,
                }}
              >
                {node.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-5 pt-24 pb-16 text-center">
        <Reveal eager>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] sm:text-[13px] text-[#AEB9D4] mb-6 sm:mb-8">
            <span className="relative flex w-2 h-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-[#3355FF] opacity-60 animate-ping" />
              <span className="relative w-2 h-2 rounded-full bg-[#7C93FF]" />
            </span>
            Conectado. te dice
          </span>
        </Reveal>

        <div
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          className="flex flex-col items-center"
        >
          <h1
            className="grid font-medium text-[#F5F7FA] leading-[1.02] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2.25rem, min(6.2vw, 10.5vh), 5.6rem)' }}
          >
            {MESSAGES.map((m, i) => {
              const active = i === index;
              const leaving = i === prev;
              let w = 0;
              return (
                <span
                  key={m.lines.join('|')}
                  aria-hidden={!active}
                  className="col-start-1 row-start-1 block"
                  style={{
                    visibility: active || leaving ? 'visible' : 'hidden',
                    opacity: active ? 1 : 0,
                    transition: reducedMotion ? undefined : 'opacity 0.3s ease',
                  }}
                >
                  {m.lines.map((line, li) => (
                    <span key={line} className={`block ${li === m.lines.length - 1 ? 'text-[#3355FF]' : ''}`}>
                      {line.split(' ').map((word) => {
                        const delay = 80 + w++ * 70;
                        return (
                          <span
                            key={`${word}-${w}`}
                            className="inline-block mr-[0.25em] last:mr-0"
                            style={
                              active && !reducedMotion
                                ? { animation: `heroWord 0.85s cubic-bezier(0.22,1,0.36,1) ${delay}ms both` }
                                : undefined
                            }
                          >
                            {word}
                          </span>
                        );
                      })}
                    </span>
                  ))}
                </span>
              );
            })}
          </h1>

          <div className="grid mt-7 sm:mt-8 max-w-sm sm:max-w-md text-[#8B95B3] text-[15px] sm:text-lg leading-relaxed">
            {MESSAGES.map((m, i) => (
              <p
                key={m.sub}
                aria-hidden={i !== index}
                className="col-start-1 row-start-1"
                style={{
                  opacity: i === index ? 1 : 0,
                  transform: i === index || reducedMotion ? 'none' : 'translateY(8px)',
                  transition: reducedMotion
                    ? undefined
                    : `opacity 0.6s ease ${i === index ? 0.45 : 0}s, transform 0.6s ease ${i === index ? 0.45 : 0}s`,
                }}
              >
                {m.sub}
              </p>
            ))}
          </div>
        </div>

        <Reveal eager delay={160} className="mt-7 sm:mt-8">
          <div className="flex items-center gap-1.5 sm:gap-2" role="group" aria-label="Mensajes">
            {MESSAGES.map((m, i) => {
              const active = i === index;
              return (
                <button
                  key={m.sub}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Mensaje ${i + 1} de ${MESSAGES.length}`}
                  aria-current={active ? 'true' : undefined}
                  className="h-7 px-1 flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C93FF]"
                >
                  <span className="block w-6 sm:w-9 h-[3px] rounded-full bg-white/20 overflow-hidden">
                    <span
                      key={active ? `fill-${index}` : `idle-${i}`}
                      className="block h-full w-full bg-[#7C93FF] origin-left"
                      onAnimationEnd={active ? () => go((index + 1) % MESSAGES.length) : undefined}
                      style={
                        active && !reducedMotion
                          ? {
                              animation: `heroFill ${DURATION_MS}ms linear forwards`,
                              animationPlayState: stopped ? 'paused' : 'running',
                            }
                          : { transform: active ? 'scaleX(1)' : 'scaleX(0)' }
                      }
                    />
                  </span>
                </button>
              );
            })}
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Reanudar los mensajes' : 'Pausar los mensajes'}
                className="ml-2 w-7 h-7 rounded-full border border-white/20 text-[#AEB9D4] hover:text-white hover:border-white/40 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C93FF]"
              >
                {paused ? <Play size={12} /> : <Pause size={12} />}
              </button>
            )}
          </div>
        </Reveal>

        <Reveal eager delay={220} className="mt-7 sm:mt-9">
          <RollButton
            text="Iniciar un proyecto"
            href="https://cal.com/contacto-conectados-hjslxl/30min"
            variant="accent"
            size="lg"
            calLink="contacto-conectados-hjslxl/30min"
          />
        </Reveal>
      </div>

      <div className="relative z-20 flex items-end justify-between px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10">
        <p className="text-[10px] sm:text-[11px] text-[#7A85A3] tracking-[0.18em] uppercase leading-relaxed">
          Tu proyecto,
          <br />
          nuestra conexión.
        </p>
        <div className="hidden sm:flex flex-col items-center gap-2">
          <span className="text-[10px] text-[#7A85A3] tracking-[0.25em] uppercase">Scroll</span>
          <span className="w-px h-8 bg-gradient-to-b from-[#7A85A3] to-transparent" />
        </div>
      </div>
    </header>
  );
}

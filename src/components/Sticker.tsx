import { useEffect, useRef, useState } from 'react';
import { Sparkles, type LucideIcon } from 'lucide-react';

type Tone = 'glass' | 'blue' | 'navy' | 'white';

const TONES: Record<Tone, string> = {
  glass: 'bg-white/10 border border-white/25 text-white backdrop-blur-sm',
  blue: 'bg-[#3355FF] border border-[#7C93FF]/60 text-white shadow-[0_12px_32px_rgba(51,85,255,0.4)]',
  navy: 'bg-[#0B1230] border border-white/10 text-white shadow-[0_12px_32px_rgba(11,18,48,0.3)]',
  white: 'bg-white border border-gray-200 text-[#0B1230] shadow-[0_12px_32px_rgba(11,18,48,0.12)]',
};

interface BaseProps {
  /** Position classes (absolute inside a `relative` section) */
  className?: string;
  rotate?: number;
  tone?: Tone;
  /** Seconds offset for the idle float */
  delay?: number;
}

/** Fades/pops the sticker in the first time it scrolls into view. */
function usePopIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

/** Loose decorative pill. Hidden on small screens so it never competes with the content. */
export function Sticker({
  icon: Icon = Sparkles,
  children,
  className = '',
  rotate = -5,
  tone = 'glass',
  delay = 0,
}: BaseProps & { icon?: LucideIcon; children: React.ReactNode }) {
  const { ref, shown } = usePopIn();
  return (
    <div ref={ref} aria-hidden="true" className={`absolute z-10 hidden md:block pointer-events-none ${className}`}>
      <div style={{ transform: `rotate(${rotate}deg)` }}>
        <div className={shown ? 'fx-pop' : 'opacity-0'} style={{ animationDelay: `${delay}s` }}>
          <div className="fx-float" style={{ animationDelay: `${delay}s`, animationDuration: `${5 + (delay % 3)}s` }}>
            <span
              className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-transform duration-300 hover:scale-110 hover:rotate-3 ${TONES[tone]}`}
            >
              <Icon size={15} strokeWidth={2} />
              {children}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Circular badge with spinning text. */
export function RingSticker({
  text,
  className = '',
  rotate = 8,
  tone = 'blue',
  size = 104,
  delay = 0,
}: BaseProps & { text: string; size?: number }) {
  const { ref, shown } = usePopIn();
  const id = `ring-${text.length}-${size}`;
  const dark = tone === 'white';
  return (
    <div ref={ref} aria-hidden="true" className={`absolute z-10 hidden md:block pointer-events-none ${className}`}>
      <div style={{ transform: `rotate(${rotate}deg)` }}>
        <div className={shown ? 'fx-pop' : 'opacity-0'} style={{ animationDelay: `${delay}s` }}>
          <div className="fx-float" style={{ animationDelay: `${delay}s`, animationDuration: '7s' }}>
            <div
              className={`pointer-events-auto relative rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110 ${TONES[tone]}`}
              style={{ width: size, height: size }}
            >
              <svg viewBox="0 0 100 100" className="sticker-spin absolute inset-0 w-full h-full">
                <defs>
                  <path id={id} d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <text fontSize="10" fontWeight="700" fill={dark ? '#0B1230' : '#fff'}>
                  <textPath href={`#${id}`} textLength="222" lengthAdjust="spacing">
                    {text}
                  </textPath>
                </text>
              </svg>
              <Sparkles size={size * 0.24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

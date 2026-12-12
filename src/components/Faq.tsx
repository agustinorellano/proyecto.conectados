import { useState } from 'react';
import { HelpCircle, Plus } from 'lucide-react';
import { Reveal } from './Reveal';
import { RollButton } from './RollButton';
import { Sticker } from './Sticker';
import { FAQ } from '../data/faq';

const CAL_LINK = 'contacto-conectados-hjslxl/30min';

const JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-[#F5F5F5] py-20 sm:py-28 lg:py-32 overflow-hidden scroll-mt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <Sticker icon={HelpCircle} tone="blue" rotate={5} className="right-[5%] top-[6%]">
        ¿Dudas?
      </Sticker>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 self-start">
          <span className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#3355FF] tracking-wide mb-5">
            <span className="w-4 h-px bg-[#3355FF]" />
            PREGUNTAS FRECUENTES
          </span>
          <h2
            className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-md"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)' }}
          >
            Lo que casi todos <span className="text-[#3355FF]">nos preguntan.</span>
          </h2>
          <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed max-w-sm mt-5">
            ¿No encontrás tu pregunta? Contanos tu idea en una llamada sin compromiso.
          </p>
          <div className="mt-7">
            <RollButton
              text="Agendar una llamada"
              href={`https://cal.com/${CAL_LINK}`}
              variant="accent"
              size="lg"
              calLink={CAL_LINK}
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <ul className="flex flex-col gap-3">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={item.q}
                  className={`rounded-2xl bg-white border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#3355FF]/30 shadow-[0_16px_40px_rgba(51,85,255,0.1)]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3355FF]"
                    >
                      <span className="text-gray-900 text-[15px] sm:text-[17px] font-medium leading-snug">{item.q}</span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                          isOpen ? 'bg-[#3355FF] text-white rotate-45' : 'bg-[#EEF2FF] text-[#3355FF]'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={16} strokeWidth={2.2} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 text-gray-600 text-[14.5px] sm:text-[15px] leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

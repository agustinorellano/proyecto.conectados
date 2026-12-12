import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';

const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const EMAIL = 'contacto@proyectoconectados.com';

type Status = 'idle' | 'sending' | 'ok' | 'error';

const field =
  'w-full rounded-xl bg-white/[0.06] border border-white/15 px-4 py-3 text-[15px] text-white placeholder:text-white/45 focus:outline-none focus:border-[#7C93FF] focus:ring-2 focus:ring-[#3355FF]/40 transition-colors';

/** Short lead form: name, contact (email or WhatsApp) and what the visitor needs. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return; // honeypot

    const name = String(data.get('name') ?? '').trim();
    const contact = String(data.get('contact') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    // No key configured (e.g. local dev): fall back to the visitor's mail app so the lead is never lost.
    if (!KEY) {
      const body = `Nombre: ${name}\nContacto: ${contact}\n\n${message}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Consulta desde la web')}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: KEY,
          subject: `Nueva consulta de ${name}`,
          from_name: 'Web Conectado.',
          name,
          contacto: contact,
          ...(contact.includes('@') ? { email: contact } : {}),
          message,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error('rejected');
      setStatus('ok');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'ok') {
    return (
      <div role="status" className="rounded-2xl border border-white/15 bg-white/[0.05] p-8 text-center">
        <span className="mx-auto w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
          <Check size={24} className="text-white" strokeWidth={3} />
        </span>
        <h3 className="text-white text-xl font-medium mt-4">¡Recibimos tu consulta!</h3>
        <p className="text-white/65 text-[14.5px] mt-2">Te respondemos dentro de las próximas 24 horas hábiles.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="text-left flex flex-col gap-3.5" noValidate={false}>
      <label className="block">
        <span className="block text-white/70 text-[13px] mb-1.5">Tu nombre</span>
        <input name="name" required autoComplete="name" placeholder="Cómo te llamás" className={field} />
      </label>
      <label className="block">
        <span className="block text-white/70 text-[13px] mb-1.5">Email o WhatsApp</span>
        <input name="contact" required autoComplete="email" placeholder="Para responderte" className={field} />
      </label>
      <label className="block">
        <span className="block text-white/70 text-[13px] mb-1.5">¿Qué necesitás?</span>
        <textarea
          name="message"
          required
          rows={3}
          placeholder="Contanos en pocas palabras qué querés lograr"
          className={`${field} resize-none`}
        />
      </label>
      {/* Honeypot: hidden from people, bots fill it */}
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group mt-1 inline-flex items-center justify-center gap-3 rounded-full bg-[#3355FF] hover:bg-[#2646E0] disabled:opacity-70 text-white font-medium text-[15px] px-7 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        {status === 'sending' ? (
          <>
            <Loader2 size={17} className="animate-spin" /> Enviando…
          </>
        ) : (
          <>
            Enviar consulta
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </button>
      {status === 'error' && (
        <p role="alert" className="text-[13px] text-[#FFB4B4] text-center">
          No pudimos enviarla. Probá de nuevo o escribinos a{' '}
          <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.
        </p>
      )}
    </form>
  );
}

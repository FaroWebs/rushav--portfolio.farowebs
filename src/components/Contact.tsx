import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, SectionHeading, GlassCard, CardSheen, GlowOrb } from './Shared';
import { MapPin, Phone, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

async function sendMessage(name: string, email: string, message: string) {
  const url = `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/contact_messages`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ name, email, message }),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
}

function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const valid =
    form.name.trim().length > 0 &&
    /.+@.+\..+/.test(form.email) &&
    form.message.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending' || !valid) return;
    setStatus('sending');
    try {
      await sendMessage(form.name.trim(), form.email.trim(), form.message.trim());
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputCls =
    'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none backdrop-blur-sm transition-all focus:border-white/40 focus:ring-2 focus:ring-white/20';

  return (
    <GlassCard className="p-8 md:p-9" hover={false}>
      <CardSheen />
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-300">
              Nome
            </label>
            <input
              id="contact-name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="O teu nome"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-300">
              E-mail
            </label>
            <input
              id="contact-email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="tu@exemplo.com"
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-300">
              Mensagem
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Diz olá — oportunidades, projetos ou uma conversa sobre programação..."
            className={`${inputCls} resize-none`}
          />
        </div>
        <button
          type="submit"
          disabled={status === 'sending' || !valid}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-[#09090b] transition-all duration-300 hover:bg-zinc-200 hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {status === 'sending' ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          )}
          {status === 'sending' ? 'A enviar...' : 'Enviar mensagem'}
        </button>
        <p aria-live="polite" className="sr-only">
          {status === 'sent' && 'Mensagem enviada com sucesso'}
          {status === 'error' && 'Não foi possível enviar a mensagem'}
        </p>
      </form>

      <AnimatePresence>
        {status === 'sent' && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/25 bg-[#0d0d11]/95 px-5 py-3 shadow-[0_0_40px_rgba(255,255,255,0.2)] backdrop-blur-xl"
          >
            <CheckCircle2 className="h-5 w-5 text-white" aria-hidden />
            <span className="text-sm font-medium text-white">
              Mensagem enviada! Respondo-te em breve.
            </span>
          </motion.div>
        )}
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            role="alert"
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-red-400/30 bg-[#0d0d11]/95 px-5 py-3 shadow-[0_0_40px_rgba(248,113,113,0.25)] backdrop-blur-xl"
          >
            <AlertCircle className="h-5 w-5 text-red-400" aria-hidden />
            <span className="text-sm font-medium text-red-300">
              Algo correu mal — tenta novamente.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

const channels = [
  {
    icon: MapPin,
    label: 'Localização',
    value: 'Faro, Portugal',
    href: undefined as string | undefined,
    hoverCls:
      'hover:border-white/25 hover:shadow-[0_16px_48px_-12px_rgba(255,255,255,0.15)]',
    iconCls: 'border-white/15 bg-white/[0.07] text-white',
  },
  {
    icon: Phone,
    label: 'Telefone',
    value: '920 846 250',
    href: 'tel:+351920846250',
    hoverCls: 'hover:border-white/25 hover:shadow-[0_16px_48px_-12px_rgba(255,255,255,0.15)]',
    iconCls: 'border-white/15 bg-white/[0.07] text-white',
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <GlowOrb className="bottom-0 left-1/3 h-96 w-96 bg-white/[0.05]" />
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          label="// contacto"
          title="Vamos criar algo juntos"
          description="Uma oportunidade, um projeto escolar ou uma conversa sobre programação — estou disponível."
        />

        <div className="grid gap-6 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="flex h-full flex-col gap-5">
              {channels.map((c) => {
                const inner = (
                  <>
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${c.iconCls}`}
                    >
                      <c.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500">{c.label}</p>
                      <p className="font-medium text-white">{c.value}</p>
                    </div>
                  </>
                );
                const cls = `group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all duration-300 ${c.hoverCls}`;
                return c.href ? (
                  <a key={c.label} href={c.href} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className={cls}>
                    {inner}
                  </div>
                );
              })}
              <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
                <p className="font-mono text-sm leading-relaxed text-zinc-400">
                  <span className="text-white">$</span> echo "Vamos criar algo
                  juntos."
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Costumo responder num dia. Se for urgente, é mais rápido ligar do que escrever.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3" delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 md:flex-row">
        <p className="font-mono">
          rushav<span className="text-zinc-400">.dev</span> © 2026
        </p>
        <p className="flex items-center gap-1.5">
          Concebido e desenvolvido por Rushav K.C.
          <span className="text-zinc-700" aria-hidden>
            ·
          </span>
          <span className="font-mono text-xs">Faro, PT</span>
        </p>
        <a
          href="#top"
          className="rounded-full border border-white/10 px-4 py-1.5 text-xs transition-all hover:border-white/30 hover:text-white"
        >
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}

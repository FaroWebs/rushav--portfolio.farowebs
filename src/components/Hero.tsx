import { motion } from 'framer-motion';
import { MapPin, Mail, FolderOpen } from 'lucide-react';
import { EASE } from './Shared';

const codeLines = [
  {
    n: 1,
    parts: [{ t: '{', c: 'text-zinc-500' }],
  },
  {
    n: 2,
    parts: [
      { t: '  "name"', c: 'text-zinc-400' },
      { t: ': ', c: 'text-zinc-600' },
      { t: '"Rushav K.C."', c: 'text-white' },
    ],
  },
  {
    n: 3,
    parts: [
      { t: '  "função"', c: 'text-zinc-400' },
      { t: ': ', c: 'text-zinc-600' },
      { t: '"Estudante de programação"', c: 'text-white' },
    ],
  },
  {
    n: 4,
    parts: [
      { t: '  "idade"', c: 'text-zinc-400' },
      { t: ': ', c: 'text-zinc-600' },
      { t: '16,', c: 'text-zinc-300' },
    ],
  },
  {
    n: 5,
    parts: [
      { t: '  "escola"', c: 'text-zinc-400' },
      { t: ': ', c: 'text-zinc-600' },
      { t: '"Tomás Cabreira"', c: 'text-white' },
    ],
  },
  {
    n: 6,
    parts: [
      { t: '  "localização"', c: 'text-zinc-400' },
      { t: ': ', c: 'text-zinc-600' },
      { t: '"Faro, PT"', c: 'text-white' },
    ],
  },
  {
    n: 7,
    parts: [
      { t: '  "idiomas"', c: 'text-zinc-400' },
      { t: ': ', c: 'text-zinc-600' },
      { t: '4,', c: 'text-zinc-300' },
      { t: ' // spoken', c: 'text-zinc-600 italic' },
    ],
  },
  {
    n: 8,
    parts: [
      { t: '  "atitude"', c: 'text-zinc-400' },
      { t: ': ', c: 'text-zinc-600' },
      { t: '"always learning"', c: 'text-white' },
    ],
  },
  {
    n: 9,
    parts: [{ t: '}', c: 'text-zinc-500' }],
  },
];

function EditorCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.45, ease: EASE }}
      className="w-full max-w-md"
    >
      <div className="group relative rounded-2xl border border-white/10 bg-[#0c0c10]/90 shadow-2xl shadow-black/50 backdrop-blur-md transition-all duration-500 hover:border-white/25 hover:shadow-[0_24px_80px_-20px_rgba(255,255,255,0.15)]">
        <div className="relative flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
          <span className="h-3 w-3 rounded-full bg-zinc-700" />
          <span className="h-3 w-3 rounded-full bg-zinc-600" />
          <span className="h-3 w-3 rounded-full bg-white" />
          <span className="ml-3 font-mono text-xs text-zinc-500">rushav@portfolio ~ perfil.json</span>
          <span className="ml-auto font-mono text-[10px] text-zinc-600">UTF-8</span>
        </div>
        <div className="relative p-5 font-mono text-[13px] leading-7">
          {codeLines.map((line, i) => (
            <motion.div
              key={line.n}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 + i * 0.08, duration: 0.35, ease: EASE }}
              className="flex"
            >
              <span className="w-8 select-none pr-5 text-right text-zinc-700">{line.n}</span>
              <span className="whitespace-pre">
                {line.parts.map((p, j) => (
                  <span key={j} className={p.c}>
                    {p.t}
                  </span>
                ))}
              </span>
            </motion.div>
          ))}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1.1, delay: 1.5 }}
            className="ml-12 mt-2 inline-block h-4 w-2 bg-white"
            aria-hidden
          />
        </div>
      </div>
    </motion.div>
  );
}

const stats = [
  { value: '16', label: 'Anos' },
  { value: '4', label: 'Línguas faladas' },
  { value: '11.º', label: 'Ano — curso de prog.' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-36 md:pb-32 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-[15%] h-[480px] w-[480px] animate-pulse rounded-full bg-cyan-400/[0.09] blur-[130px]" />
        <div className="absolute right-[10%] top-1/3 h-96 w-96 rounded-full bg-violet-500/[0.08] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm text-zinc-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Disponível para oportunidades
              <span className="text-zinc-600" aria-hidden>
                •
              </span>
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              Faro, Portugal
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
              className="text-[2.75rem] font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl lg:text-[4.25rem]"
            >
              Olá, sou o{' '}
              <span className="gradient-text">
                Rushav K.C.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
              className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-zinc-400 md:text-xl lg:mx-0"
            >
              Estudante do 11.º ano no curso de programação, apaixonado por computadores, software e
              aprendizagem contínua.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-[#09090b] transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-200 hover:shadow-[0_0_48px_rgba(255,255,255,0.3)]"
              >
                <Mail className="h-4 w-4 transition-transform group-hover:-rotate-12" aria-hidden />
                Contacta-me
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 font-semibold text-zinc-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:text-white hover:shadow-[0_0_28px_rgba(255,255,255,0.15)]"
              >
                <FolderOpen className="h-4 w-4" aria-hidden />
                Ver o meu percurso
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: EASE }}
              className="mt-12 flex items-center justify-center gap-8 border-t border-white/[0.07] pt-8 lg:justify-start"
            >
              {stats.map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-bold text-white md:text-3xl">{s.value}</dd>
                  <dd className="mt-0.5 text-xs text-zinc-500">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <EditorCard />
        </div>
      </div>
    </section>
  );
}

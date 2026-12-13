import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
}: {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <Reveal className={`mb-14 ${align === 'center' ? 'text-center' : ''}`}>
      <p className="mb-3 font-mono text-[13px] font-medium tracking-widest text-cyan-300/75">
        {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-[2.75rem] md:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
      <div className={`aurora-line mt-6 h-px w-24 ${align === 'center' ? 'mx-auto' : ''}`} />
    </Reveal>
  );
}

export function GlassCard({
  children,
  className = '',
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.055] to-white/[0.015] backdrop-blur-md transition-all duration-500 ${
        hover
          ? 'hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_-15px_rgba(255,255,255,0.12)]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Subtle top-edge light sweep that shows on hover. */
export function CardSheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200 to-violet-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    />
  );
}

export function GlowOrb({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`} />
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-zinc-300 transition-colors hover:border-white/30 hover:text-white">
      {children}
    </span>
  );
}

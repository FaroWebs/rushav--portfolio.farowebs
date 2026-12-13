import { motion } from 'framer-motion';
import { Reveal, SectionHeading, GlassCard, CardSheen, GlowOrb } from './Shared';
import { Zap, Users, MessageSquare, Laptop, Trophy, Dumbbell } from 'lucide-react';

const strengths = [
  { icon: Laptop, label: 'Informática', desc: 'À vontade com hardware, software e ferramentas do dia a dia' },
  { icon: Zap, label: 'Aprendo depressa', desc: 'Assimilo rapidamente novos conceitos e ferramentas' },
  { icon: Users, label: 'Trabalho em equipa', desc: 'Em conjunto, conseguimos melhores resultados' },
  { icon: MessageSquare, label: 'Comunicação', desc: 'Comunico de forma clara, simpática e confiante' },
];

const languages = [
  { name: 'Nepalês', level: 'Nativo', pct: 100 },
  { name: 'Inglês', level: 'Muito bom', pct: 90 },
  { name: 'Hindi', level: 'Bom', pct: 80 },
  { name: 'Português', level: 'Bom', pct: 80 },
];

const interests = [
  { icon: Laptop, label: 'Computadores', desc: 'Perceber como tudo funciona, por dentro e por fora' },
  { icon: Trophy, label: 'Futebol', desc: 'Jogo de equipa e competição saudável' },
  { icon: Dumbbell, label: 'Atletismo', desc: 'Disciplina e vontade de superar limites' },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <GlowOrb className="right-[8%] top-1/3 h-80 w-80 bg-white/[0.04]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="// competências"
          title="Competências, línguas e interesses"
          description="Um resumo daquilo que posso trazer para uma equipa — na escola, no trabalho e fora deles."
        />

        <div className="grid gap-6 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <GlassCard className="h-full p-8 md:p-9">
              <CardSheen />
              <h3 className="mb-7 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Principais competências
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {strengths.map(({ icon: Icon, label, desc }) => (
                  <div
                    key={label}
                    className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.06] hover:shadow-[0_12px_40px_-12px_rgba(255,255,255,0.15)]"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5 text-white" aria-hidden />
                    </div>
                    <p className="font-medium text-zinc-100">{label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-500">{desc}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard className="h-full p-8 md:p-9">
              <CardSheen />
              <h3 className="mb-7 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Interesses
              </h3>
              <div className="flex flex-col gap-4">
                {interests.map(({ icon: Icon, label, desc }) => (
                  <div
                    key={label}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06] hover:shadow-[0_12px_40px_-12px_rgba(255,255,255,0.15)]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5 w-5 text-white" aria-hidden />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-100">{label}</p>
                      <p className="text-xs text-zinc-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal className="md:col-span-3" delay={0.15}>
            <GlassCard className="p-8 md:p-9" hover={false}>
              <CardSheen />
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Línguas faladas
                </h3>
                <p className="font-mono text-xs text-zinc-500">4 línguas · muitas conversas</p>
              </div>
              <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {languages.map((lang, i) => (
                  <div key={lang.name}>
                    <div className="mb-3 flex items-baseline justify-between">
                      <span className="font-medium text-zinc-100">{lang.name}</span>
                      <span className="font-mono text-xs text-zinc-300">{lang.level}</span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full bg-white/[0.07]"
                      role="meter"
                      aria-valuenow={lang.pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Nível de ${lang.name}: ${lang.level}`}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.pct}%` }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 1.2, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-zinc-300 to-white shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

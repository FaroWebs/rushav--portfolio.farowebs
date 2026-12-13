import { motion } from 'framer-motion';
import { Reveal, SectionHeading, GlassCard, CardSheen, GlowOrb } from './Shared';
import { Zap, Users, MessageSquare, Laptop, Trophy, Dumbbell } from 'lucide-react';

const strengths = [
  { icon: Laptop, label: 'Basic IT & Computing', desc: 'Comfortable with hardware, software, and everyday tools' },
  { icon: Zap, label: 'Fast Learner', desc: 'New concepts and tools click quickly' },
  { icon: Users, label: 'Teamwork', desc: 'Better outcomes, built together' },
  { icon: MessageSquare, label: 'People Skills', desc: 'Clear, friendly, and confident communication' },
];

const languages = [
  { name: 'Nepali', level: 'Native', pct: 100 },
  { name: 'English', level: 'Very Good', pct: 90 },
  { name: 'Hindi', level: 'Good', pct: 80 },
  { name: 'Portuguese', level: 'Good', pct: 80 },
];

const interests = [
  { icon: Laptop, label: 'Computers', desc: 'How things work, inside and out' },
  { icon: Trophy, label: 'Football', desc: 'Team play and healthy competition' },
  { icon: Dumbbell, label: 'Athletics', desc: 'Discipline and pushing limits' },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <GlowOrb className="right-[8%] top-1/3 h-80 w-80 bg-white/[0.04]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="// stack"
          title="Skills, Languages & Interests"
          description="A snapshot of what I bring to a team — in the classroom, at work, and beyond."
        />

        <div className="grid gap-6 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <GlassCard className="h-full p-8 md:p-9">
              <CardSheen />
              <h3 className="mb-7 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Core Strengths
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
                Interests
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
                  Languages Spoken
                </h3>
                <p className="font-mono text-xs text-zinc-500">4 languages · 1 classroom · endless conversations</p>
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
                      aria-label={`${lang.name} proficiency: ${lang.level}`}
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

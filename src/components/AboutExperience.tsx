import { Reveal, SectionHeading, GlassCard, CardSheen, Tag, GlowOrb } from './Shared';
import {
  GraduationCap,
  Sparkles,
  MessageSquare,
  Users,
  Zap,
  Cpu,
  Store,
  MapPin,
} from 'lucide-react';

const traits = [
  { icon: Zap, label: 'Fast Learner' },
  { icon: MessageSquare, label: 'Great Communicator' },
  { icon: Users, label: 'Team Player' },
  { icon: Sparkles, label: 'Always Curious' },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <GlowOrb className="left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-white/[0.04]" />
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          label="// about-me"
          title="A student who builds, plays, and learns fast"
          description="Get to know the person behind the code — where I am, what I'm studying, and how I work with people."
        />

        <Reveal>
          <GlassCard className="p-8 md:p-12" hover={false}>
            <CardSheen />
            <div className="flex flex-col gap-8 md:flex-row">
              <div className="shrink-0">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] shadow-[0_0_32px_-12px_rgba(255,255,255,0.3)]">
                  <Cpu className="h-7 w-7 text-white" aria-hidden />
                </div>
              </div>
              <div className="space-y-5">
                <p className="text-lg leading-relaxed text-zinc-300 md:text-xl">
                  I'm <span className="font-semibold text-white">16 years old</span>, currently
                  studying in the{' '}
                  <span className="font-medium text-white">
                    Curso Profissional de Programação
                  </span>{' '}
                  at{' '}
                  <span className="font-medium text-white">
                    Escola Secundária Tomás Cabreira
                  </span>{' '}
                  in Faro, Portugal. I'm fascinated by how software shapes the world around us — and
                  I'm always excited to learn something new.
                </p>
                <p className="leading-relaxed text-zinc-400">
                  I pick up new tools quickly, communicate clearly, and genuinely enjoy working in a
                  team — whether that's on a school project or collaborating on the job. For me,
                  technology and people go hand in hand.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {traits.map(({ icon: Icon, label }) => (
                    <Tag key={label}>
                      <Icon className="h-3.5 w-3.5 text-white" aria-hidden />
                      {label}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

const timeline = [
  {
    icon: GraduationCap,
    accent: 'white' as const,
    badge: 'Currently attending',
    badgeCls: 'border-white/20 bg-white/10 text-white',
    iconCls: 'border-white/15 bg-white/[0.07] text-white',
    title: 'Curso Profissional de Programação',
    subtitle: '11th Grade',
    place: 'Escola Secundária Tomás Cabreira, Faro, Portugal',
    description:
      'Hands-on vocational program covering programming fundamentals, computing, and real-world projects — where I turn curiosity into practical skills every day.',
    bullets: [],
  },
  {
    icon: Store,
    accent: 'zinc' as const,
    badge: 'Part-time',
    badgeCls: 'border-white/20 bg-white/10 text-white',
    iconCls: 'border-white/15 bg-white/[0.07] text-white',
    title: 'Part-Time Team Member',
    subtitle: 'Poke House',
    place: 'Fórum Algarve, Faro, Portugal',
    description: '',
    bullets: [
      'Delivering customer service excellence in every interaction.',
      'Thriving in a fast-paced environment and adapting on the fly.',
      'Collaborating closely with the team to keep service running smoothly.',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <GlowOrb className="right-[10%] top-1/4 h-80 w-80 bg-white/[0.04]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="// journey"
          title="Education & Experience"
          description="Classroom and workplace — two environments where I learn, contribute, and grow."
        />

        <div className="relative grid gap-6 md:grid-cols-2">
          <div
            aria-hidden
            className="absolute left-1/2 top-0 hidden h-px w-full max-w-md -translate-x-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent md:block"
          />
          {timeline.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.12}>
              <GlassCard className="group h-full p-8 md:p-9">
                <CardSheen />
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div
                    className={`flex h-13 w-13 items-center justify-center rounded-xl border p-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${item.iconCls}`}
                  >
                    <item.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${item.badgeCls}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-zinc-300">{item.subtitle}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                  <MapPin className="h-3 w-3" aria-hidden />
                  {item.place}
                </p>
                {item.description && (
                  <p className="mt-4 leading-relaxed text-zinc-400">{item.description}</p>
                )}
                {item.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-zinc-400">
                        <span
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                          aria-hidden
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

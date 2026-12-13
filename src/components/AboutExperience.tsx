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
  { icon: Zap, label: 'Aprendo depressa' },
  { icon: MessageSquare, label: 'Boa comunicação' },
  { icon: Users, label: 'Espírito de equipa' },
  { icon: Sparkles, label: 'Sempre curioso' },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <GlowOrb className="left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-white/[0.04]" />
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          label="// sobre-mim"
          title="Um estudante que cria, joga e aprende depressa"
          description="Conhece a pessoa por detrás do código: onde vivo, o que estudo e como gosto de trabalhar em equipa."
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
                  Tenho <span className="font-semibold text-white">16 anos</span> e estou a estudar atualmente
                  studying in the{' '}
                  <span className="font-medium text-white">
                    Curso Profissional de Programação
                  </span>{' '}
                  na{' '}
                  <span className="font-medium text-white">
                    Escola Secundária Tomás Cabreira
                  </span>{' '}
                  em Faro. Fascina-me a forma como o software transforma o mundo à nossa volta e estou sempre entusiasmado por aprender algo novo.
                </p>
                <p className="leading-relaxed text-zinc-400">
                  Aprendo rapidamente a utilizar novas ferramentas, comunico com clareza e gosto de trabalhar em equipa — tanto em projetos escolares como no trabalho. Para mim, a tecnologia e as pessoas caminham juntas.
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
    badge: 'A frequentar',
    badgeCls: 'border-white/20 bg-white/10 text-white',
    iconCls: 'border-white/15 bg-white/[0.07] text-white',
    title: 'Curso Profissional de Programação',
    subtitle: '11.º ano',
    place: 'Escola Secundária Tomás Cabreira, Faro, Portugal',
    description:
      'Curso profissional com uma abordagem prática à programação, à informática e a projetos reais — onde transformo a curiosidade em competências todos os dias.',
    bullets: [],
  },
  {
    icon: Store,
    accent: 'zinc' as const,
    badge: 'A tempo parcial',
    badgeCls: 'border-white/20 bg-white/10 text-white',
    iconCls: 'border-white/15 bg-white/[0.07] text-white',
    title: 'Colaborador a tempo parcial',
    subtitle: 'Poke House',
    place: 'Fórum Algarve, Faro, Portugal',
    description: '',
    bullets: [
      'Presto um atendimento cuidado e atencioso a cada cliente.',
      'Adapto-me a um ambiente dinâmico e a novas situações.',
      'Colaboro com a equipa para garantir um serviço organizado e eficiente.',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <GlowOrb className="right-[10%] top-1/4 h-80 w-80 bg-white/[0.04]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="// percurso"
          title="Formação e experiência"
          description="A escola e o trabalho são dois espaços onde aprendo, contribuo e evoluo."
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

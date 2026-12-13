import { useState } from 'react';
import { ArrowRight, MapPin, Play } from 'lucide-react';

type PresentationIntroProps = {
  onEnter: () => void;
};

export function PresentationIntro({ onEnter }: PresentationIntroProps) {
  const [videoEnded, setVideoEnded] = useState(false);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-5 py-12 text-zinc-100">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-500/[0.12] blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet-500/[0.12] blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      </div>

      <section className="relative w-full max-w-5xl">
        <header className="mb-7 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-400">
            <Play className="h-3 w-3" aria-hidden />
            Uma breve apresentação
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">Olá, sou o Rushav<span className="text-blue-300">.</span></h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            Sou estudante de programação em Faro e gosto de computadores, de criar software e de aprender coisas novas. Conhece-me melhor nesta apresentação.
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/50">
          <video
            className="aspect-video max-h-[58vh] w-full bg-black object-contain"
            controls
            playsInline
            preload="metadata"
            onEnded={() => setVideoEnded(true)}
            onError={() => setVideoEnded(true)}
            aria-label="Apresentação pessoal do Rushav"
          >
            <source src={`${import.meta.env.BASE_URL}presentation.mp4`} type="video/mp4" />
            O teu navegador não consegue reproduzir este vídeo.
          </video>
        </div>

        <div className="mt-7 flex min-h-16 flex-col items-center justify-center gap-4 text-center sm:flex-row sm:justify-between">
          <p className="inline-flex items-center gap-2 text-sm text-zinc-500">
            <MapPin className="h-4 w-4" aria-hidden /> Faro, Portugal · Sempre a aprender
          </p>
          {videoEnded ? (
            <button
              type="button"
              onClick={onEnter}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#09090b] transition hover:-translate-y-0.5 hover:bg-zinc-200"
            >
              Vamos lá, entrar no site <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
          ) : (
            <p className="text-sm text-zinc-500">O botão para entrar aparece quando o vídeo terminar</p>
          )}
        </div>
      </section>
    </main>
  );
}

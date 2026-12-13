import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'Sobre mim', href: '#about', id: 'about' },
  { label: 'Percurso', href: '#experience', id: 'experience' },
  { label: 'Competências', href: '#skills', id: 'skills' },
  { label: 'Contacto', href: '#contact', id: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#09090b]/75 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="aurora-line absolute inset-x-0 top-0 h-[2px] origin-left"
      />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Navegação principal">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/30 bg-zinc-800 shadow-[0_0_18px_rgba(255,255,255,0.12)] transition-all duration-300 group-hover:scale-110 group-hover:border-white/70">
            <img
              src={`${import.meta.env.BASE_URL}icon.jpg`}
              alt="Logótipo de Rushav K.C."
              className="h-full w-full object-cover grayscale contrast-125"
            />
          </span>
          <span className="font-mono text-base font-semibold tracking-tight text-white">
            rushav<span className="text-cyan-300">.dev</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.id ? 'true' : undefined}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                active === l.id ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {active === l.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.08]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{l.label}</span>
            </a>
          ))}
          <a
            href="#contact"
            className="group ml-3 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#09090b] transition-all hover:bg-zinc-200 hover:shadow-[0_0_28px_rgba(255,255,255,0.25)]"
          >
            Contacta-me
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-white/10 bg-[#09090b]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-lg bg-white px-3 py-2.5 text-center font-semibold text-[#09090b]"
              >
                Contacta-me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

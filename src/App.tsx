import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About, Experience } from './components/AboutExperience';
import { Skills } from './components/Skills';
import { Contact, Footer } from './components/Contact';
import { PresentationIntro } from './components/PresentationIntro';
import { useState } from 'react';
import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function App() {
  const [enteredSite, setEnteredSite] = useState(false);
  const pointerX = useMotionValue(-500);
  const pointerY = useMotionValue(-500);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });
  useEffect(() => {
    const move = (event: PointerEvent) => { pointerX.set(event.clientX); pointerY.set(event.clientY); };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [pointerX, pointerY]);

  if (!enteredSite) {
    return <PresentationIntro onEnter={() => setEnteredSite(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-white/20">
      <div className="ambient-grid" aria-hidden />
      <motion.div className="pointer-aura" style={{ x: smoothX, y: smoothY }} aria-hidden />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

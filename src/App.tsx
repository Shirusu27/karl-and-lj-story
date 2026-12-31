import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { SmoothScroll } from './components/SmoothScroll';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Film } from './components/Film';
import { Reasons } from './components/Reasons';
import { LoveLetter } from './components/LoveLetter';
import { Finale } from './components/Finale';
import { Footer } from './components/Footer';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const prefersReduced = Boolean(useReducedMotion());
  const [introDone, setIntroDone] = useState(false);
  const showIntro = !introDone && !prefersReduced;
  const started = !showIntro;

  const finishIntro = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', showIntro);
    return () => document.documentElement.classList.remove('is-locked');
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to our story
      </a>

      <AnimatePresence>
        {showIntro ? <Preloader key="preloader" onDone={finishIntro} /> : null}
      </AnimatePresence>

      <SmoothScroll enabled={started && !prefersReduced} />

      <div className="site" inert={showIntro}>
        <ScrollProgress />
        <Header />

        <main id="main">
          <Hero started={started} />
          <Manifesto />
          <Film />
          <Reasons />
          <LoveLetter />
          <Finale />
        </main>

        <Footer />
        <MusicPlayer />
      </div>

      <div className="grain" aria-hidden="true" />
      <Analytics />
    </MotionConfig>
  );
}

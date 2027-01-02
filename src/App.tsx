import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { SmoothScroll } from './components/SmoothScroll';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { Extras } from './components/Extras';
import { Letter } from './components/Letter';
import { Finale } from './components/Finale';
import { Footer } from './components/Footer';
import { MusicPlayer } from './components/MusicPlayer';
import { ChapterRail } from './components/ChapterRail';
import { song } from './lib/media';

export default function App() {
  const prefersReduced = Boolean(useReducedMotion());
  const [introDone, setIntroDone] = useState(false);
  const showIntro = !introDone && !prefersReduced;
  const started = !showIntro;

  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicUnlocked, setMusicUnlocked] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicBlocked, setMusicBlocked] = useState(false);

  const finishIntro = useCallback(() => setIntroDone(true), []);

  // Called straight from the envelope's click, so the browser hears a real
  // user gesture and lets the song start. It then loops until paused.
  const handleLetterOpen = useCallback(() => {
    setMusicUnlocked(true);
    const audio = audioRef.current;
    if (!audio) return;

    const attempt = audio.play();
    if (attempt) {
      attempt
        .then(() => setMusicBlocked(false))
        .catch(() => {
          setMusicPlaying(false);
          setMusicBlocked(true);
        });
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      const attempt = audio.play();
      if (attempt) {
        attempt
          .then(() => setMusicBlocked(false))
          .catch(() => {
            setMusicPlaying(false);
            setMusicBlocked(true);
          });
      }
    } else {
      audio.pause();
      setMusicBlocked(false);
    }
  }, []);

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
          <Timeline />
          <Extras />
          <Letter onFirstOpen={handleLetterOpen} />
          <Finale />
        </main>

        <Footer />
        <MusicPlayer
          unlocked={musicUnlocked}
          playing={musicPlaying}
          blocked={musicBlocked}
          onToggle={toggleMusic}
        />
        <ChapterRail />
      </div>

      {song ? (
        <audio
          ref={audioRef}
          src={song.src}
          loop
          preload="auto"
          onPlay={() => setMusicPlaying(true)}
          onPause={() => setMusicPlaying(false)}
        />
      ) : null}

      <div className="grain" aria-hidden="true" />
      <Analytics />
    </MotionConfig>
  );
}

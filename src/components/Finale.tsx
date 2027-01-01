import { useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';
import { renderAccent } from '../lib/accent';
import { HeartIcon } from './Icons';

const EASE = [0.16, 1, 0.3, 1] as const;
const CONFETTI_COLORS = ['#ff2e93', '#ffb629', '#ffe27a', '#ff5b47', '#6a3dff', '#ffc4d8', '#c91868'];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function Finale() {
  const reduced = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [presses, setPresses] = useState(0);
  const [noteIndex, setNoteIndex] = useState(0);

  const finale = story.finale;

  const handlePress = () => {
    const nextPress = presses + 1;
    setPresses(nextPress);
    setNoteIndex((nextPress - 1) % finale.notes.length);

    if (reduced || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const origin = {
      x: clamp((rect.left + rect.width / 2) / window.innerWidth, 0.12, 0.88),
      y: clamp((rect.top + rect.height / 2) / window.innerHeight, 0.15, 0.82),
    };
    const heart = confetti.shapeFromText({ text: '♥', scalar: 2.4 });

    confetti({
      particleCount: 60,
      spread: 86,
      startVelocity: 38,
      gravity: 0.9,
      ticks: 230,
      scalar: 1.05,
      origin,
      colors: CONFETTI_COLORS,
      shapes: [heart, 'circle', 'star'],
      zIndex: 120,
      disableForReducedMotion: true,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 30,
        angle: 62,
        spread: 56,
        startVelocity: 46,
        origin: { x: 0.02, y: 0.84 },
        colors: CONFETTI_COLORS,
        shapes: [heart, 'circle', 'star'],
        scalar: 0.95,
        ticks: 200,
        zIndex: 120,
        disableForReducedMotion: true,
      });
    }, 130);

    window.setTimeout(() => {
      confetti({
        particleCount: 30,
        angle: 118,
        spread: 56,
        startVelocity: 46,
        origin: { x: 0.98, y: 0.84 },
        colors: CONFETTI_COLORS,
        shapes: [heart, 'circle', 'star'],
        scalar: 0.95,
        ticks: 200,
        zIndex: 120,
        disableForReducedMotion: true,
      });
    }, 190);
  };

  return (
    <section id="us" className="finale" aria-labelledby="finale-title">
      <div className="finale__inner">
        <motion.h2
          id="finale-title"
          className="finale__title"
          initial={reduced ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {renderAccent(finale.title, finale.accent, 'finale__accent')}
        </motion.h2>

        <motion.p
          className="finale__sub"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          {finale.sub}
        </motion.p>

        <motion.div
          className="finale__stage"
          initial={reduced ? false : { opacity: 0, scale: 0.88, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
        >
          <span className="finale__ring finale__ring--one" aria-hidden="true" />
          <span className="finale__ring finale__ring--two" aria-hidden="true" />

          <button
            ref={buttonRef}
            type="button"
            className="love-button"
            onClick={handlePress}
            aria-label={`${finale.buttonLabel}. ${presses === 0 ? finale.prompt : finale.afterPressHint}`}
          >
            <span className="love-button__pulse love-button__pulse--one" aria-hidden="true" />
            <span className="love-button__pulse love-button__pulse--two" aria-hidden="true" />
            <span className="love-button__face">
              <HeartIcon filled className="love-button__heart" />
              <span className="love-button__label">{finale.buttonLabel}</span>
            </span>
          </button>

          <div className="finale__note-wrap" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={presses === 0 ? 'prompt' : `note-${presses}`}
                className={`finale__note ${presses === 0 ? 'is-prompt' : 'is-note'}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: EASE }}
              >
                {presses === 0 ? finale.prompt : finale.notes[noteIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="finale__hint">{presses > 0 ? finale.afterPressHint : '\u00A0'}</p>
        </motion.div>

        <p className="finale__status">{finale.status}</p>
      </div>
    </section>
  );
}

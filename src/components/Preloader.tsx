import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { story } from '../data/story';

const EASE = [0.16, 1, 0.3, 1] as const;

/** A short, skippable opening: one red thread draws a heart, then the curtain lifts. */
export function Preloader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const finish = window.setTimeout(onDone, 1750);
    return () => window.clearTimeout(finish);
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      role="dialog"
      aria-modal="true"
      aria-label="Opening the 2026 memory box"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      onClick={onDone}
    >
      <motion.div
        className="preloader__card"
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <svg className="preloader__heart" viewBox="0 0 160 112" fill="none" aria-hidden="true">
          <motion.path
            d="M4 18c24-8 44-8 58 8M80 100C28 66 30 28 58 28c12 0 20 9 22 18 2-9 10-18 22-18 28 0 30 38-22 72Z"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, ease: [0.3, 0.7, 0.2, 1] }}
          />
        </svg>
        <motion.p
          className="preloader__hand"
          initial={{ opacity: 0, y: 10, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
        >
          {story.preloader.hand}
        </motion.p>
        <motion.p
          className="preloader__caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          {story.preloader.caption}
        </motion.p>
      </motion.div>

      <button
        type="button"
        className="preloader__skip"
        onClick={(event) => {
          event.stopPropagation();
          onDone();
        }}
      >
        {story.preloader.skip}
      </button>
    </motion.div>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const FRAMES = ['3', '2', '1', 'Us'] as const;

export function Preloader({ onDone }: { onDone: () => void }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const step = 560;
    const tick = window.setInterval(() => {
      setFrame((current) => Math.min(current + 1, FRAMES.length - 1));
    }, step);
    const finish = window.setTimeout(onDone, step * FRAMES.length + 120);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(finish);
    };
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      role="dialog"
      aria-modal="true"
      aria-label="Opening title card"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onClick={onDone}
    >
      <div className="preloader__top" aria-hidden="true">
        <span>Karl &amp; LJ</span>
        <span>MMXXVI</span>
      </div>

      <div className="preloader__leader" aria-hidden="true">
        <span className="preloader__ring" />
        <span className="preloader__ring preloader__ring--dashed" />
        <span className="preloader__cross preloader__cross--h" />
        <span className="preloader__cross preloader__cross--v" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={FRAMES[frame]}
            className="preloader__count"
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {FRAMES[frame]}
          </motion.span>
        </AnimatePresence>
      </div>

      <p className="preloader__caption">A 2026 love story</p>

      <button
        type="button"
        className="preloader__skip"
        onClick={(event) => {
          event.stopPropagation();
          onDone();
        }}
      >
        Skip intro
      </button>
    </motion.div>
  );
}

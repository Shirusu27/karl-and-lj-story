import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { story } from '../data/story';
import { BurstIcon, HeartIcon, RefreshIcon } from './Icons';

const EASE = [0.16, 1, 0.3, 1] as const;

const cardVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? 46 : -46,
    rotate: direction >= 0 ? 4.5 : -4.5,
    scale: 0.94,
  }),
  center: {
    opacity: 1,
    y: 0,
    rotate: -1.4,
    scale: 1,
    transition: { duration: 0.48, ease: EASE },
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? -38 : 38,
    rotate: direction >= 0 ? -4 : 4,
    scale: 0.96,
    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
  }),
};

const pad = (value: number) => String(value).padStart(2, '0');

export function Reasons() {
  const reduced = useReducedMotion();
  const items = story.reasons.items;
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);

  const next = () => {
    setState(([current]) => [(current + 1) % items.length, 1]);
  };

  const choose = (target: number) => {
    setState(([current]) => (target === current ? [current, 0] : [target, target > current ? 1 : -1]));
  };

  return (
    <section id="little-things" className="reasons" aria-labelledby="reasons-title">
      <div className="reasons__sun" aria-hidden="true" />
      <span className="reasons__burst reasons__burst--one" aria-hidden="true">
        <BurstIcon />
      </span>
      <span className="reasons__burst reasons__burst--two" aria-hidden="true">
        <BurstIcon />
      </span>

      <div className="reasons__inner">
        <div className="reasons__copy">
          <motion.h2
            id="reasons-title"
            className="reasons__title"
            initial={reduced ? false : { opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <span>{story.reasons.titleLead}</span>{' '}
            <span className="reasons__highlight">{story.reasons.titleAccent}</span>{' '}
            <span>{story.reasons.titleTail}</span>
          </motion.h2>

          <motion.p
            className="reasons__intro"
            initial={reduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            {story.reasons.intro}
          </motion.p>

          <motion.div
            className="reasons__actions"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
          >
            <button type="button" className="btn btn--ink" onClick={next}>
              <span>{story.reasons.button}</span>
              <RefreshIcon aria-hidden="true" />
            </button>
            <span className="reasons__count" aria-hidden="true">
              {pad(index + 1)} <span>/</span> {pad(items.length)}
            </span>
          </motion.div>
        </div>

        <motion.div
          className="reasons__side"
          initial={reduced ? false : { opacity: 0, y: 44, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: EASE }}
        >
          <div className="reasons__deck">
            <div className="reasons__ghost reasons__ghost--back" aria-hidden="true" />
            <div className="reasons__ghost reasons__ghost--mid" aria-hidden="true" />

            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.article
                key={index}
                className="reason-card"
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <span className="reason-card__quote" aria-hidden="true">
                  &ldquo;
                </span>
                <span className="reason-card__stamp" aria-hidden="true">
                  <HeartIcon filled />
                  K &amp; LJ
                </span>
                <p className="reason-card__text">{items[index]}</p>
                <div className="reason-card__footer">
                  <span>
                    {story.reasons.cardLabel} {pad(index + 1)}
                  </span>
                  <span>{pad(items.length)}</span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="reasons__dots" role="group" aria-label="Choose a reason">
            {items.map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                className={`reasons__dot ${dotIndex === index ? 'is-active' : ''}`}
                onClick={() => choose(dotIndex)}
                aria-label={`Show reason ${dotIndex + 1}`}
                aria-pressed={dotIndex === index}
              />
            ))}
          </div>

          <p className="sr-only" aria-live="polite">
            Reason {index + 1} of {items.length}: {items[index]}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

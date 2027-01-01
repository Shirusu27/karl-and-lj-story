import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

const EASE = [0.16, 1, 0.3, 1] as const;

export function SkyrimDeck() {
  const reduced = useReducedMotion();
  const deck = story.keepsakes.skyrim;
  const [index, setIndex] = useState(0);
  const total = deck.slides.length;
  const slide = deck.slides[index] ?? deck.slides[0];

  const goTo = (next: number) => setIndex((next + total) % total);

  return (
    <div className="skyrim-deck" role="group" aria-roledescription="slide deck" aria-label="Karl’s Skyrim PowerPoint">
      <div className="skyrim-deck__chrome" aria-hidden="true">
        <span className="skyrim-deck__lights">
          <i />
          <i />
          <i />
        </span>
        <span className="skyrim-deck__file">Skyrim_Proposal_FINAL.ppt</span>
        <span className="skyrim-deck__count">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className="skyrim-deck__slide" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            className="skyrim-deck__content"
            initial={reduced ? false : { opacity: 0, x: 30, rotate: 0.8 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: -30, rotate: -0.8 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <p className="skyrim-deck__kicker">{deck.deckLabel}</p>
            <h3 className="skyrim-deck__heading">{slide?.heading}</h3>
            <p className="skyrim-deck__body">{slide?.body}</p>
            <p className="skyrim-deck__foot">{slide?.foot}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="skyrim-deck__controls">
        <button type="button" className="skyrim-deck__btn" onClick={() => goTo(index - 1)} aria-label={deck.prev}>
          <ArrowLeftIcon aria-hidden="true" />
        </button>
        <div className="skyrim-deck__pips">
          {deck.slides.map((item, itemIndex) => (
            <button
              key={item.heading}
              type="button"
              className={itemIndex === index ? 'is-active' : undefined}
              onClick={() => setIndex(itemIndex)}
              aria-label={`Go to slide ${itemIndex + 1}: ${item.heading}`}
              aria-current={itemIndex === index ? 'true' : undefined}
            />
          ))}
        </div>
        <button type="button" className="skyrim-deck__btn skyrim-deck__btn--next" onClick={() => goTo(index + 1)}>
          <span>{deck.next}</span>
          <ArrowRightIcon aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

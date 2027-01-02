import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';
import { scrollToElement } from '../lib/scroll';
import { FlameIcon, HeartIcon } from './Icons';
import { RoseBloom } from './RoseBloom';

const EASE = [0.16, 1, 0.3, 1] as const;

type Phase = 'sealed' | 'open' | 'burning' | 'rose';

const EMBERS = [
  { x: 6, delay: 0.1, dur: 1.15, dx: -18 },
  { x: 15, delay: 0.55, dur: 0.95, dx: 12 },
  { x: 24, delay: 0.25, dur: 1.3, dx: -10 },
  { x: 33, delay: 0.8, dur: 1.0, dx: 16 },
  { x: 44, delay: 0.05, dur: 1.25, dx: -14 },
  { x: 55, delay: 0.65, dur: 0.9, dx: 20 },
  { x: 64, delay: 0.35, dur: 1.2, dx: -16 },
  { x: 73, delay: 0.9, dur: 1.05, dx: 12 },
  { x: 82, delay: 0.2, dur: 1.35, dx: -20 },
  { x: 92, delay: 0.7, dur: 0.95, dx: 10 },
];

/**
 * A big paper envelope on the desk. Clicking its centre breaks the wax seal,
 * folds the flap open and pulls the letter up and out of the pocket.
 *
 * The letter is the unedited LSM text. At the very bottom, "Click me" burns
 * the sheet away and lets a rose bloom in its place.
 */
export function Letter({ onFirstOpen }: { onFirstOpen?: () => void }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('sealed');
  const [burnVars, setBurnVars] = useState<CSSProperties>({});
  const stageRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const roseRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const copy = story.letterSection;
  const paragraphs = story.letter.paragraphs;
  const isOpen = phase !== 'sealed';

  const openLetter = () => {
    if (phase !== 'sealed') return;
    setPhase('open');
    onFirstOpen?.();
  };

  const closeLetter = () => {
    if (phase !== 'open') return;
    setPhase('sealed');
    window.setTimeout(() => scrollToElement(stageRef.current, -96, 0.8), 0);
  };

  const burnLetter = () => {
    if (phase !== 'open') return;

    // The letter is much taller than the screen, so the fire starts at the
    // bottom of what LJ can actually see where she clicked, and climbs up
    // through the visible sheet instead of racing invisibly off-screen.
    const rect = sheetRef.current?.getBoundingClientRect();
    if (rect) {
      // If the whole bottom of the sheet is already on screen, start right at
      // its bottom edge instead of lower down in the empty space.
      const start = Math.max(80, Math.min(rect.height, -rect.top + window.innerHeight * 0.98));
      const span = window.innerHeight * 1.12;
      setBurnVars({
        '--burn-start': `${Math.round(start)}px`,
        '--burn-span': `${Math.round(span)}px`,
      } as CSSProperties);
    }

    setPhase('burning');
  };

  const resetLetter = () => {
    setPhase('sealed');
    window.setTimeout(() => {
      triggerRef.current?.focus({ preventScroll: true });
      scrollToElement(stageRef.current, -96, reduced ? 0 : 0.8);
    }, 60);
  };

  // Bring the opened sheet under the header and move focus to it.
  useEffect(() => {
    if (phase !== 'open') return;

    const delay = reduced ? 80 : 1500;
    const timer = window.setTimeout(() => {
      sheetRef.current?.focus({ preventScroll: true });
      scrollToElement(sheetRef.current, -88, reduced ? 0 : 1.05);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  // While the sheet burns, keep focus on it, announce the burn, then swap to the rose.
  useEffect(() => {
    if (phase !== 'burning') return;

    sheetRef.current?.focus({ preventScroll: true });
    const timer = window.setTimeout(() => setPhase('rose'), reduced ? 360 : 1850);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  // Bring the rose into view and move focus to it once the swap happens.
  useEffect(() => {
    if (phase !== 'rose') return;

    const timer = window.setTimeout(() => {
      roseRef.current?.focus({ preventScroll: true });
      scrollToElement(roseRef.current, -88, reduced ? 0 : 0.95);
    }, reduced ? 40 : 140);

    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  return (
    <section id="letter" className="letter" aria-labelledby="letter-title">
      <div className="letter__inner">
        <header className="letter__head">
          <h2 id="letter-title" className="letter__title">
            {copy.title}
          </h2>
          <p className="letter__hand">{copy.hand}</p>
        </header>

        <div ref={stageRef} className={`env-stage ${isOpen ? 'is-open' : ''} ${phase === 'rose' ? 'is-rose' : ''}`}>
          <div className="envelope-wrap">
            {phase === 'sealed' && (
              <button
                ref={triggerRef}
                type="button"
                className="envelope__trigger"
                onClick={openLetter}
                aria-label={copy.sealAria}
              >
                <span className="envelope__trigger-hint">
                  <span className="envelope__trigger-dot" aria-hidden="true" />
                  {copy.sealPrompt}
                </span>
              </button>
            )}

            <div className={`envelope ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
              <div className="envelope__inside">
                <span className="envelope__lining" />
              </div>

              <div className="envelope__front">
                <span className="envelope__postmark">{copy.postmark}</span>

                <div className="envelope__stamp">
                  <span className="envelope__stamp-top">{copy.stampTop}</span>
                  <HeartIcon filled className="envelope__stamp-heart" />
                  <span className="envelope__stamp-bottom">{copy.stampBottom}</span>
                </div>

                <div className="envelope__to">
                  <span className="envelope__to-name">{copy.envelopeTo}</span>
                  <span className="envelope__to-sub">{copy.envelopeToSub}</span>
                </div>

                <span className="envelope__from">{copy.envelopeFrom}</span>
              </div>

              <div className="envelope__flap">
                <div className="envelope__flap-face" />
                <div className="envelope__flap-back" />
              </div>

              <div className="envelope__seal">
                <span className="envelope__seal-ring">
                  <span className="envelope__seal-letters">
                    <span>K</span>
                    <HeartIcon filled />
                    <span>L</span>
                  </span>
                </span>
              </div>
              <span className="envelope__burst" />
            </div>
          </div>

          {phase === 'rose' ? (
            <RoseBloom sectionRef={roseRef} onReset={resetLetter} />
          ) : (
            <>
              <div
                className={`letter-paper ${phase === 'open' || phase === 'burning' ? 'is-active' : ''} ${
                  phase === 'burning' ? 'is-burning' : ''
                }`}
                style={phase === 'burning' ? burnVars : undefined}
              >
                <AnimatePresence>
                  {(phase === 'open' || phase === 'burning') && (
                    <motion.article
                      ref={sheetRef}
                      tabIndex={-1}
                      className={`letter-sheet ${phase === 'burning' ? 'is-burning' : ''}`}
                      aria-label={copy.letterAria}
                      aria-busy={phase === 'burning'}
                      initial={reduced ? false : { opacity: 0, y: 180, scale: 0.88 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        reduced
                          ? { opacity: 0, transition: { duration: 0 } }
                          : { opacity: 0, y: 60, scale: 0.95, transition: { duration: 0.42, delay: 0, ease: EASE } }
                      }
                      transition={{ duration: reduced ? 0 : 0.95, delay: reduced ? 0 : 0.55, ease: EASE }}
                    >
                      <div className="letter-sheet__crest" aria-hidden="true">
                        <HeartIcon filled />
                      </div>

                      <div className="letter-sheet__body">
                        {paragraphs.map((paragraph, index) => {
                          const isGreeting = index === 0;
                          const isClosing = index === paragraphs.length - 1;
                          const isBeat = !isGreeting && !isClosing && paragraph.length < 90;
                          const className = isGreeting
                            ? 'letter-sheet__greeting'
                            : isClosing
                              ? 'letter-sheet__closing'
                              : isBeat
                                ? 'letter-sheet__beat'
                                : undefined;

                          return (
                            <p key={index} className={className}>
                              {paragraph}
                            </p>
                          );
                        })}
                      </div>

                      <div className="letter-sheet__burn-zone">
                        <button
                          type="button"
                          className="letter-sheet__burn"
                          onClick={burnLetter}
                          disabled={phase === 'burning'}
                        >
                          <FlameIcon aria-hidden="true" />
                          <span>{copy.burnLabel}</span>
                        </button>
                        <p className="letter-sheet__burn-note">{copy.burnNote}</p>
                      </div>
                    </motion.article>
                  )}
                </AnimatePresence>

                {phase === 'burning' && !reduced && (
                  <div className="letter-fire" aria-hidden="true">
                    <span className="letter-fire__edge" />
                    {EMBERS.map((ember, index) => (
                      <span
                        key={index}
                        className="letter-fire__ember"
                        style={
                          {
                            '--x': `${ember.x}%`,
                            '--delay': `${ember.delay}s`,
                            '--dur': `${ember.dur}s`,
                            '--dx': `${ember.dx}px`,
                          } as CSSProperties
                        }
                      />
                    ))}
                  </div>
                )}

                <span className="visually-hidden" role="status" aria-live="polite">
                  {phase === 'burning' ? copy.burningStatus : ''}
                </span>
              </div>

              {phase === 'open' && (
                <div className="env-stage__actions">
                  <p className="env-stage__aside">{copy.aside}</p>
                  <button type="button" className="env-close" onClick={closeLetter}>
                    {copy.close}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

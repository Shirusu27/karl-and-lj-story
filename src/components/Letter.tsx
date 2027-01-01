import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';
import { scrollToElement } from '../lib/scroll';
import { HeartIcon } from './Icons';

const EASE = [0.16, 1, 0.3, 1] as const;

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <mark className="letter__mark" key={index}>
              {part.slice(2, -2)}
            </mark>
          );
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={index}>{part.slice(1, -1)}</em>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

/**
 * A big paper envelope on the desk. Clicking its centre breaks the wax seal,
 * folds the flap open and pulls the letter up and out of the pocket.
 */
export function Letter() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  const copy = story.letterSection;
  const letter = story.letter;

  const closeLetter = () => {
    setOpen(false);
    window.setTimeout(() => scrollToElement(stageRef.current, -96, 0.8), 0);
  };

  useEffect(() => {
    if (!open) return;

    const delay = reduced ? 80 : 1500;
    const timer = window.setTimeout(() => {
      sheetRef.current?.focus({ preventScroll: true });
      scrollToElement(sheetRef.current, -88, reduced ? 0 : 1.05);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [open, reduced]);

  return (
    <section id="letter" className="letter" aria-labelledby="letter-title">
      <div className="letter__inner">
        <header className="letter__head">
          <h2 id="letter-title" className="letter__title">
            {copy.title}
          </h2>
          <p className="letter__hand">{copy.hand}</p>
        </header>

        <div ref={stageRef} className={`env-stage ${open ? 'is-open' : ''}`}>
          <div className="envelope-wrap">
            {!open && (
              <button
                type="button"
                className="envelope__trigger"
                onClick={() => setOpen(true)}
                aria-label={copy.sealAria}
              >
                <span className="envelope__trigger-hint">
                  <span className="envelope__trigger-dot" aria-hidden="true" />
                  {copy.sealPrompt}
                </span>
              </button>
            )}

            <div className={`envelope ${open ? 'is-open' : ''}`} aria-hidden="true">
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

          <AnimatePresence>
            {open && (
              <motion.article
                ref={sheetRef}
                tabIndex={-1}
                className="letter-sheet"
                aria-label={`Letter from Karl to LJ — ${letter.dateline}`}
                initial={reduced ? false : { opacity: 0, y: 180, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: { duration: 0 } }
                    : { opacity: 0, y: 60, scale: 0.95, transition: { duration: 0.42, delay: 0, ease: EASE } }
                }
                transition={{ duration: reduced ? 0 : 0.95, delay: reduced ? 0 : 0.55, ease: EASE }}
              >
                <header className="letter-sheet__top">
                  <p className="letter-sheet__date">{letter.dateline}</p>
                  <HeartIcon filled className="letter-sheet__heart" />
                  <p className="letter-sheet__date">
                    {copy.envelopeTo} · {copy.envelopeToSub}
                  </p>
                </header>

                <p className="letter-sheet__salute">{letter.salutation}</p>

                <div className="letter-sheet__body">
                  {letter.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>
                      <RichText text={paragraph} />
                    </p>
                  ))}
                </div>

                <div className="letter-sheet__sign">
                  <p className="letter-sheet__signoff">{letter.signOff}</p>
                  <p className="letter-sheet__signature">{letter.signature}</p>
                </div>

                <p className="letter-sheet__ps">{letter.ps}</p>
              </motion.article>
            )}
          </AnimatePresence>

          {open && (
            <div className="env-stage__actions">
              <p className="env-stage__aside">{copy.aside}</p>
              <button type="button" className="env-close" onClick={closeLetter}>
                {copy.close}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

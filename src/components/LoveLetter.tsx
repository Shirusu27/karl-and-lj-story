import { motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';
import { letterPhoto } from '../lib/media';
import { StoryPhoto } from './StoryPhoto';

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

export function LoveLetter() {
  const reduced = useReducedMotion();
  const letter = story.letter;

  return (
    <section id="letter" className="letter" aria-labelledby="letter-title">
      <span className="letter__blob letter__blob--one" aria-hidden="true" />
      <span className="letter__blob letter__blob--two" aria-hidden="true" />

      <div className="letter__inner">
        <div className="letter__head">
          <motion.h2
            id="letter-title"
            className="letter__title"
            initial={reduced ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span>{letter.titleLead}</span>{' '}
            <span className="letter__title-accent">{letter.titleAccent}</span>
          </motion.h2>

          <motion.p
            className="letter__aside"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
          >
            {letter.aside}
          </motion.p>

          <motion.div
            className="letter__hand"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, rotate: -8, y: 12 }}
            whileInView={{ opacity: 1, rotate: -6, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          >
            <span>{letter.handNote}</span>
            <svg viewBox="0 0 86 54" fill="none" aria-hidden="true">
              <path
                d="M5 9c25 0 47 8 55 30m0 0 2-13m-2 13-12-4"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>

        <motion.article
          className="letter__sheet"
          initial={reduced ? false : { opacity: 0, y: 44, rotate: 0.6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.95, ease: EASE }}
        >
          <span className="letter__tape" aria-hidden="true" />

          <div className="letter__body">
            <figure className="letter__photo">
              <div className="letter__photo-frame">
                <StoryPhoto
                  photo={letterPhoto}
                  slot={3}
                  variant="letter"
                  alt={letter.photoAlt}
                  label="a favorite photo of us"
                  hint="public/photos/03.jpg"
                  sizes="(max-width: 640px) 52vw, 180px"
                />
              </div>
              <figcaption>{letter.photoCaption}</figcaption>
            </figure>

            <p className="letter__salutation">{letter.salutation}</p>

            {letter.body.map((paragraph, index) => (
              <motion.p
                key={index}
                className="letter__paragraph"
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <RichText text={paragraph} />
              </motion.p>
            ))}

            <div className="letter__signoff">
              <span>{letter.signOff}</span>
              <span className="letter__signature">{letter.signature}</span>
            </div>

            <p className="letter__ps">
              <span className="letter__ps-label">P.S.</span> {letter.ps}
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

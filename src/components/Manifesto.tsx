import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from 'framer-motion';
import { story } from '../data/story';
import { BurstIcon } from './Icons';

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

type QuoteWord = { text: string; accent: boolean };

function RevealWord({
  word,
  accent,
  progress,
  range,
}: {
  word: QuoteWord;
  accent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.5, 1]);
  return (
    <motion.span className={`manifesto__word ${accent ? 'is-accent' : ''}`} style={{ opacity }}>
      {word.text}
    </motion.span>
  );
}

export function Manifesto() {
  const reduced = useReducedMotion();
  const quoteRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: quoteRef,
    offset: ['start 0.86', 'end 0.52'],
  });

  const words: QuoteWord[] = story.manifesto.quoteSegments.flatMap((segment) =>
    segment.text
      .trim()
      .split(/\s+/)
      .map((text) => ({ text, accent: 'accent' in segment ? Boolean(segment.accent) : false })),
  );
  const fullQuote = story.manifesto.quoteSegments.map((segment) => segment.text).join('');

  return (
    <>
      <section id="year" className="manifesto" aria-labelledby="manifesto-statement">
        <div className="manifesto__bg" aria-hidden="true">
          <span className="manifesto__ring" />
          <span className="manifesto__dot manifesto__dot--one" />
          <span className="manifesto__dot manifesto__dot--two" />
        </div>

        <div className="manifesto__inner">
          <p ref={quoteRef} className="manifesto__quote" aria-label={fullQuote}>
            {words.map((word, index) => {
              const start = (index / words.length) * 0.86;
              const end = Math.min(1, start + 0.14);
              return (
                <span key={`${word.text}-${index}`}>
                  {reduced ? (
                    <span className={`manifesto__word ${word.accent ? 'is-accent' : ''}`}>
                      {word.text}
                    </span>
                  ) : (
                    <RevealWord
                      word={word}
                      accent={word.accent}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  )}{' '}
                </span>
              );
            })}
          </p>

          <div className="manifesto__lower">
            <motion.h2
              id="manifesto-statement"
              className="manifesto__statement"
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
            >
              {story.manifesto.statement.map((line, index) => (
                <span
                  key={line}
                  className={index === story.manifesto.statement.length - 1 ? 'is-accent' : ''}
                >
                  {line}
                </span>
              ))}
            </motion.h2>

            <motion.div
              className="manifesto__aside"
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: 0.12 }}
            >
              <p className="manifesto__body">{story.manifesto.body}</p>
              <div className="manifesto__sign">
                <span className="manifesto__note">{story.manifesto.note}</span>
                <span className="manifesto__signoff">{story.manifesto.signoff}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="word-ribbon" aria-hidden="true">
        <div className="word-ribbon__row">
          {story.wordMarquee.map((word) => (
            <span className="word-ribbon__unit" key={word}>
              <span>{word}</span>
              <BurstIcon className="word-ribbon__star" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

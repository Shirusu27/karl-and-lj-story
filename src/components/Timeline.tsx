import { motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';
import { renderAccent } from '../lib/accent';
import { ChapterKeepsake } from './KeepsakeArt';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Eleven keepsakes, sewn one after another onto a single red thread. */
export function Timeline() {
  const reduced = useReducedMotion();

  return (
    <div className="timeline" aria-label="The keepsakes">
      {story.chapters.map((chapter, index) => {
        const flip = index % 2 === 1;
        const titleId = `ch-title-${chapter.number}`;
        const direction = flip ? 1 : -1;

        return (
          <section
            key={chapter.id}
            id={`ch-${chapter.number}`}
            data-chapter={chapter.number}
            className={`chapter chapter--${chapter.id} ${flip ? 'chapter--flip' : ''}`}
            aria-labelledby={titleId}
          >
            <div className="chapter__spine" aria-hidden="true">
              <svg className="chapter__thread" viewBox="0 0 40 200" preserveAspectRatio="none" fill="none">
                <path
                  d="M20 0 C 6 32, 34 62, 20 100 S 6 166, 20 200"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span className="chapter__node">{chapter.number}</span>
            </div>

            <motion.div
              className="chapter__copy"
              initial={reduced ? false : { opacity: 0, x: direction * 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <h2 id={titleId} className="chapter__title">
                {renderAccent(chapter.title, chapter.accent, 'chapter__accent')}
              </h2>

              <p className="chapter__dateline">
                <span className="chapter__no">{chapter.number}</span>
                <span className="chapter__rule" aria-hidden="true" />
                <span className="chapter__tag">{chapter.tag}</span>
              </p>

              <div className="chapter__body">
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <p className="chapter__hand">
                <span className="chapter__hand-stitch" aria-hidden="true" />
                {chapter.handNote}
              </p>
            </motion.div>

            <motion.div
              className="chapter__art"
              initial={reduced ? false : { opacity: 0, y: 34, x: direction * -18 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
            >
              <ChapterKeepsake chapter={chapter} />
            </motion.div>
          </section>
        );
      })}
    </div>
  );
}

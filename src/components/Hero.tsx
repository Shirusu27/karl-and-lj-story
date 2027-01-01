import { motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';
import { coverPhoto } from '../lib/media';
import { renderAccent } from '../lib/accent';
import { ArrowDownIcon } from './Icons';
import { PhotoCard } from './PhotoCard';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero({ started }: { started: boolean }) {
  const reduced = useReducedMotion();
  const hero = story.hero;
  const show = started || Boolean(reduced);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__dateline">
          <span className="hero__date">{hero.dateline}</span>
          <span className="hero__time">
            <span className="hero__clock" aria-hidden="true" />
            {hero.time}
          </span>
        </div>

        <div className="hero__stage">
          <div className="hero__type">
            <motion.p
              className="hero__hand"
              initial={reduced ? false : { opacity: 0, y: 14, rotate: -4 }}
              animate={show ? { opacity: 1, y: 0, rotate: -2.5 } : undefined}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
            >
              {hero.handNote}
            </motion.p>

            <h1 id="hero-title" className="hero__title" aria-label={`${hero.year}. ${hero.headline}`}>
              <span className="hero__year" aria-hidden="true">
                {hero.year.split('').map((digit, index) => (
                  <motion.span
                    key={`${digit}-${index}`}
                    className={`hero__digit hero__digit--${index}`}
                    initial={reduced ? false : { y: '108%', rotate: index % 2 === 0 ? -5 : 4 }}
                    animate={show ? { y: '0%', rotate: 0 } : undefined}
                    transition={{ duration: 0.85, delay: 0.08 + index * 0.07, ease: EASE }}
                  >
                    {digit}
                  </motion.span>
                ))}
              </span>
              <motion.span
                className="hero__headline"
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0, y: 26 }}
                animate={show ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.75, delay: 0.38, ease: EASE }}
              >
                {renderAccent(hero.headline, hero.accent, 'hero__accent')}
              </motion.span>
            </h1>
          </div>

          <motion.div
            className="hero__print-wrap"
            initial={reduced ? false : { opacity: 0, y: 36, rotate: 7 }}
            animate={show ? { opacity: 1, y: 0, rotate: 3.2 } : undefined}
            transition={{ duration: 0.95, delay: 0.28, ease: EASE }}
          >
            <PhotoCard
              className="hero__print"
              photo={coverPhoto}
              slot={hero.photo.slot}
              alt={hero.photo.alt}
              label={hero.photo.label}
              caption={hero.printCaption}
              tape="gold"
              priority
              sizes="(max-width: 900px) 62vw, 32vw"
            />
            <div className="hero__postmark" aria-hidden="true">
              <svg viewBox="0 0 160 160">
                <defs>
                  <path id="hero-postmark-path" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
                </defs>
                <circle cx="80" cy="80" r="74" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="80" cy="80" r="42" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <text className="hero__postmark-text">
                  <textPath href="#hero-postmark-path" startOffset="0%">
                    {`${hero.postmarkTop} · ${hero.postmarkBottom} · ${hero.postmarkTop} · ${hero.postmarkBottom} · `}
                  </textPath>
                </text>
                <text x="80" y="88" textAnchor="middle" className="hero__postmark-core">
                  K♥L
                </text>
              </svg>
            </div>
          </motion.div>

          <motion.p
            className="hero__intro"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          >
            {hero.intro}
          </motion.p>

          <motion.div
            className="hero__foot"
            initial={reduced ? false : { opacity: 0 }}
            animate={show ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <ul className="hero__index" aria-label="What’s inside">
              {hero.index.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="hero__scroll" href="#ch-01">
              <span>{hero.scrollCue}</span>
              <span className="hero__scroll-icon" aria-hidden="true">
                <ArrowDownIcon />
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      <svg
        className="hero__thread"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M1095 0 C1240 44 1220 136 930 156 C640 176 330 138 186 196 C150 206 108 222 100 240"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={show ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 1.5, delay: 0.65, ease: [0.3, 0.7, 0.2, 1] }}
        />
      </svg>
    </section>
  );
}

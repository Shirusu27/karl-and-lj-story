import { useRef } from 'react';
import type { CSSProperties } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { story } from '../data/story';
import { heroMainPhoto, heroNotePhoto } from '../lib/media';
import { ArrowDownIcon, HeartIcon, PlayIcon, SparkleIcon } from './Icons';
import { StoryPhoto } from './StoryPhoto';

const EASE = [0.16, 1, 0.3, 1] as const;

const STARS = [
  { top: '15%', left: '6%', size: 22, delay: 0 },
  { top: '27%', left: '43%', size: 12, delay: 1.1 },
  { top: '11%', left: '55%', size: 16, delay: 0.5 },
  { top: '21%', left: '88%', size: 26, delay: 1.8 },
  { top: '43%', left: '51%', size: 13, delay: 0.9 },
  { top: '53%', left: '95%', size: 18, delay: 0.2 },
  { top: '67%', left: '49%', size: 20, delay: 1.5 },
  { top: '76%', left: '8%', size: 14, delay: 0.7 },
  { top: '39%', left: '2%', size: 11, delay: 2.2 },
  { top: '8%', left: '31%', size: 10, delay: 1.4 },
  { top: '60%', left: '78%', size: 11, delay: 2.6 },
  { top: '84%', left: '58%', size: 22, delay: 0.4 },
];

const copyVariants: Variants = {
  hidden: {},
  show: {
    transition: { delayChildren: 0.08, staggerChildren: 0.09 },
  },
};

const titleVariants: Variants = {
  hidden: {},
  show: {
    transition: { delayChildren: 0.08, staggerChildren: 0.1 },
  },
};

const lineReveal: Variants = {
  hidden: { y: '114%', rotate: 3 },
  show: { y: '0%', rotate: 0, transition: { duration: 1.05, ease: EASE } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

export function Hero({ started }: { started: boolean }) {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 55, damping: 18, mass: 0.7 });

  const mainX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const mainY = useTransform(sy, [-0.5, 0.5], [-12, 12]);
  const mainRotate = useTransform(sx, [-0.5, 0.5], [-5.5, -2.5]);
  const noteX = useTransform(sx, [-0.5, 0.5], [-26, 26]);
  const noteY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const noteRotate = useTransform(sx, [-0.5, 0.5], [1.5, 6]);
  const badgeX = useTransform(sx, [-0.5, 0.5], [-34, 34]);
  const badgeY = useTransform(sy, [-0.5, 0.5], [-24, 24]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sunY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const sunScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero__sky" aria-hidden="true">
        <motion.span
          className="hero__sun"
          style={reduced ? undefined : { y: sunY, scale: sunScale }}
        />
        <span className="hero__flare hero__flare--one" />
        <span className="hero__flare hero__flare--two" />
        <div className="hero__stars">
          {STARS.map((star, index) => (
            <span
              className="hero__star"
              key={index}
              style={
                {
                  top: star.top,
                  left: star.left,
                  width: star.size,
                  height: star.size,
                  '--twinkle-delay': `${star.delay}s`,
                } as CSSProperties
              }
            >
              <SparkleIcon />
            </span>
          ))}
        </div>
      </div>

      <div className="hero__inner">
        <motion.div
          className="hero__copy"
          style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <motion.div
            variants={copyVariants}
            initial={reduced ? false : 'hidden'}
            animate={started ? 'show' : 'hidden'}
          >
            <motion.h1
              id="hero-title"
              className="hero__title"
              variants={titleVariants}
              aria-label={`${story.names.himShort} and ${story.names.herShort} — our ${story.names.year} love story`}
            >
              <span className="hero__line hero__line--karl" aria-hidden="true">
                <motion.span className="hero__word" variants={lineReveal}>
                  Karl
                </motion.span>
              </span>
              <span className="hero__line hero__line--lj" aria-hidden="true">
                <motion.span className="hero__amp" variants={lineReveal}>
                  &amp;
                </motion.span>
                <motion.span className="hero__word" variants={lineReveal}>
                  LJ
                </motion.span>
                <motion.span className="hero__year" variants={fadeIn}>
                  2026
                </motion.span>
              </span>
            </motion.h1>

            <motion.p className="hero__lead" variants={fadeUp}>
              <span className="hero__lead-spark" aria-hidden="true">
                <SparkleIcon />
              </span>
              {story.hero.lead}
            </motion.p>

            <motion.p className="hero__sub" variants={fadeUp}>
              {story.hero.sub}
            </motion.p>

            <motion.div className="hero__actions" variants={fadeUp}>
              <a href="#year" className="hero__cta">
                <span className="hero__cta-icon" aria-hidden="true">
                  <PlayIcon />
                </span>
                <span>{story.hero.cta}</span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={reduced ? false : { opacity: 0, scale: 0.9, y: 42 }}
          animate={
            started
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.9, y: 42 }
          }
          transition={{ duration: 1.15, delay: reduced ? 0 : 0.42, ease: EASE }}
        >
          <motion.div
            className="hero__photo hero__photo--main"
            style={reduced ? { rotate: -4 } : { x: mainX, y: mainY, rotate: mainRotate }}
          >
            <div className="hero__photo-img">
              <StoryPhoto
                photo={heroMainPhoto}
                slot={1}
                variant="hero-main"
                alt={story.hero.altMain}
                label="our favorite photo goes here"
                hint="public/photos/01.jpg"
                priority
                sizes="(max-width: 900px) 78vw, 38vw"
              />
            </div>
            <span className="hero__photo-tape" aria-hidden="true" />
            <span className="hero__photo-sticker" aria-hidden="true">
              <HeartIcon filled />
            </span>
          </motion.div>

          <motion.div
            className="hero__photo hero__photo--note"
            style={reduced ? { rotate: 4 } : { x: noteX, y: noteY, rotate: noteRotate }}
          >
            <div className="hero__photo-img hero__photo-img--note">
              <StoryPhoto
                photo={heroNotePhoto}
                slot={2}
                variant="hero-note"
                alt={story.hero.altNote}
                label="us, being us"
                hint="public/photos/02.jpg"
                priority
                sizes="(max-width: 900px) 38vw, 17vw"
              />
            </div>
            <p className="hero__hand">{story.hero.noteCaption}</p>
          </motion.div>

          <motion.div
            className="hero__badge"
            style={reduced ? undefined : { x: badgeX, y: badgeY }}
            aria-hidden="true"
          >
            <svg className="hero__badge-ring" viewBox="0 0 120 120">
              <defs>
                <path
                  id="hero-badge-path"
                  d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                <textPath
                  href="#hero-badge-path"
                  startOffset="0"
                  textLength="274"
                  lengthAdjust="spacing"
                >
                  {story.hero.badgeText}
                </textPath>
              </text>
            </svg>
            <span className="hero__badge-core">
              <HeartIcon filled />
            </span>
          </motion.div>

          <span className="hero__doodle hero__doodle--one" aria-hidden="true">
            <SparkleIcon />
          </span>
          <span className="hero__doodle hero__doodle--two" aria-hidden="true">
            <SparkleIcon />
          </span>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-cue"
        initial={reduced ? false : { opacity: 0 }}
        animate={started ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: reduced ? 0 : 1.5 }}
        aria-hidden="true"
      >
        <span>{story.hero.scrollCue}</span>
        <ArrowDownIcon />
      </motion.div>

      <div className="hero__ribbon" aria-hidden="true">
        <div className="hero__ribbon-row">
          {story.hero.ribbon.map((item, index) => (
            <span className="hero__ribbon-unit" key={item}>
              <span>{item}</span>
              {index < story.hero.ribbon.length - 1 ? (
                <SparkleIcon className="hero__ribbon-star" />
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

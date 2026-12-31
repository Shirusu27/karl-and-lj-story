import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { story } from '../data/story';
import { reelPhotos } from '../lib/media';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ArrowRightIcon } from './Icons';
import { StoryPhoto } from './StoryPhoto';

const TILTS = [-3.2, 2.2, -1.7, 2.8, -2.5, 1.8, -3.4, 2.3, -1.3];
const LIFTS = [26, 2, 42, 10, 32, -6, 38, 6, 28];
const pad = (value: number) => String(value).padStart(2, '0');

export function Film() {
  const reduced = useReducedMotion();
  const isWide = useMediaQuery('(min-width: 900px)');
  const pinned = isWide && !reduced;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const shift = Math.max(0, track.scrollWidth - window.innerWidth);
      setMaxShift((current) => (Math.abs(current - shift) > 1 ? shift : current));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const x = useTransform(scrollYProgress, [0.025, 0.975], [0, -maxShift]);

  const frameCount = Math.max(story.reel.frames.length, reelPhotos.length);

  return (
    <section
      ref={sectionRef}
      id="film"
      className={`film ${pinned ? 'is-pinned' : ''}`}
      aria-labelledby="film-title"
      style={pinned ? { height: `calc(100svh + ${maxShift}px)` } : undefined}
    >
      <div className="film__sticky">
        <div className="film__head">
          <h2 id="film-title" className="film__title">
            <span>{story.reel.titleLead}</span>{' '}
            <span className="film__title-accent">{story.reel.titleAccent}</span>
          </h2>
          <div className="film__intro">
            <p>{story.reel.description}</p>
            <span className="film__hint">
              <ArrowRightIcon aria-hidden="true" />
              {pinned ? story.reel.hintDesktop : story.reel.hintTouch}
            </span>
          </div>
        </div>

        <motion.div
          ref={trackRef}
          className="film__track"
          style={pinned ? { x } : undefined}
        >
          {Array.from({ length: frameCount }, (_, index) => {
            const slot = index + 4;
            const photo = reelPhotos[index];
            const caption = story.reel.frames[index] ?? story.reel.extraCaption;
            const style = {
              '--tilt': `${TILTS[index % TILTS.length]}deg`,
              '--lift': `${LIFTS[index % LIFTS.length]}px`,
              '--frame-delay': `${(index % 5) * 0.06}s`,
            } as CSSProperties;

            return (
              <article className="film-frame" key={photo?.file ?? `placeholder-${slot}`} style={style}>
                <div className="film-frame__window">
                  <StoryPhoto
                    photo={photo}
                    slot={slot}
                    variant="reel"
                    alt={photo ? `Karl and LJ — ${caption}` : `Karl and LJ, photo slot ${pad(slot)}`}
                    label={story.reel.placeholderLabel}
                    hint={`public/photos/${pad(slot)}.jpg`}
                    sizes="(max-width: 900px) 76vw, 30vw"
                  />
                  <span className="film-frame__number" aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                </div>
                <div className="film-frame__meta">
                  <span className="film-frame__reel">
                    {story.reel.frameWord} {pad(index + 1)}
                  </span>
                  <p className="film-frame__caption">{caption}</p>
                </div>
              </article>
            );
          })}
        </motion.div>

        {pinned ? (
          <motion.span
            className="film__progress"
            style={{ scaleX: scrollYProgress }}
            aria-hidden="true"
          />
        ) : null}
      </div>
    </section>
  );
}

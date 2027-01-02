import type { CSSProperties, RefObject } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { story } from '../data/story';

const EASE = [0.16, 1, 0.3, 1] as const;

/* A petal anchored at (0, 0) and pointing up; rotated around the rose centre. */
const PETAL =
  'M0 0 C-55 -11 -79 -71 -45 -111 C-24 -135 24 -135 45 -111 C79 -71 55 -11 0 0 Z';
const PETAL_SHINE = 'M-31 -90 C-40 -104 -33 -118 -19 -125';

type PetalProps = {
  angle: number;
  scale: number;
  fill: string;
  delay: number;
  reduced: boolean | null;
  shine?: boolean;
};

function Petal({ angle, scale, fill, delay, reduced, shine = true }: PetalProps) {
  return (
    <g transform={`rotate(${angle} 180 184)`}>
      <motion.g
        className="rose-petal"
        initial={reduced ? false : { scale: 0.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: reduced ? 0 : delay, duration: reduced ? 0 : 1.15, ease: EASE }}
      >
        <g transform={`translate(180 184) scale(${scale})`}>
          <path d={PETAL} fill={fill} />
          {shine ? (
            <path
              d={PETAL_SHINE}
              fill="none"
              stroke="rgba(255, 244, 226, 0.5)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ) : null}
        </g>
      </motion.g>
    </g>
  );
}

function RoseSvg({ reduced }: { reduced: boolean }) {
  const outer = [0, 45, 90, 135, 180, 225, 270, 315];
  const mid = [22, 74, 125, 177, 228, 280, 331];
  const inner = [8, 68, 128, 188, 248, 308];
  const core = [20, 110, 200, 290];

  return (
    <svg className="rose__svg" viewBox="0 0 360 460" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="rose-outer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7ab0" />
          <stop offset="0.45" stopColor="#e0246f" />
          <stop offset="1" stopColor="#9c0f4d" />
        </linearGradient>
        <linearGradient id="rose-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffa0c6" />
          <stop offset="0.48" stopColor="#ff2e93" />
          <stop offset="1" stopColor="#c91868" />
        </linearGradient>
        <linearGradient id="rose-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd3e2" />
          <stop offset="0.5" stopColor="#ff5b9e" />
          <stop offset="1" stopColor="#d81b74" />
        </linearGradient>
        <linearGradient id="rose-core" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9f1" />
          <stop offset="0.5" stopColor="#ff8fb8" />
          <stop offset="1" stopColor="#ff2e93" />
        </linearGradient>
        <radialGradient id="rose-heart" cx="0.42" cy="0.36" r="0.75">
          <stop offset="0" stopColor="#d81b74" />
          <stop offset="0.6" stopColor="#8f0d45" />
          <stop offset="1" stopColor="#5c082c" />
        </radialGradient>
      </defs>

      {/* stem, thorns and leaves */}
      <g stroke="#2f5d46" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M180 286 C172 336 188 390 176 448" />
      </g>
      <g fill="#2f5d46">
        <path d="M184 328 L198 322 L188 337 Z" />
        <path d="M177 404 L163 399 L175 414 Z" />
      </g>
      <g fill="#3d7355">
        <path d="M179 368 C150 348 122 356 106 380 C136 394 164 388 179 368 Z" />
        <path d="M182 394 C210 372 242 378 258 400 C232 416 200 414 182 394 Z" fill="#4d8a66" />
      </g>
      <g stroke="#2f5d46" strokeWidth="2.6" strokeLinecap="round" opacity="0.65">
        <path d="M174 369 C152 363 134 368 118 378" />
        <path d="M188 395 C208 392 228 394 246 399" />
      </g>

      {/* outer petals */}
      {outer.map((angle, index) => (
        <Petal
          key={`outer-${angle}`}
          angle={angle}
          scale={index % 2 === 0 ? 1 : 0.94}
          fill="url(#rose-outer)"
          delay={0.18 + index * 0.06}
          reduced={reduced}
        />
      ))}

      {/* middle petals */}
      {mid.map((angle, index) => (
        <Petal
          key={`mid-${angle}`}
          angle={angle}
          scale={0.78}
          fill="url(#rose-mid)"
          delay={0.44 + index * 0.055}
          reduced={reduced}
        />
      ))}

      {/* inner petals */}
      {inner.map((angle, index) => (
        <Petal
          key={`inner-${angle}`}
          angle={angle}
          scale={0.57}
          fill="url(#rose-inner)"
          delay={0.66 + index * 0.055}
          reduced={reduced}
        />
      ))}

      {/* heart petals */}
      {core.map((angle, index) => (
        <Petal
          key={`core-${angle}`}
          angle={angle}
          scale={0.39}
          fill="url(#rose-core)"
          delay={0.84 + index * 0.06}
          reduced={reduced}
          shine={false}
        />
      ))}

      {/* swirl at the centre */}
      <motion.g
        className="rose-petal"
        initial={reduced ? false : { scale: 0.08, opacity: 0, rotate: -40 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ delay: reduced ? 0 : 0.98, duration: reduced ? 0 : 0.95, ease: EASE }}
      >
        <circle cx="180" cy="184" r="31" fill="url(#rose-heart)" />
        <path
          d="M180 187 C169 187 165 174 176 169 C191 163 202 178 195 191 C186 206 162 201 158 184"
          stroke="#ffc4d8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="178" cy="183" r="4" fill="#ffe27a" />
      </motion.g>
    </svg>
  );
}

type RainPetal = {
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  spin: number;
  color: string;
  opacity: number;
};

const RAIN_COLORS = ['#ff2e93', '#ff8fb3', '#ff5b47', '#ffb629', '#ffe27a', '#ffc4d8', '#c91868'];

/* Deterministic scatter so the petal rain is lively without randomness on rerender. */
const RAIN: RainPetal[] = Array.from({ length: 30 }, (_, index) => {
  const spread = (index * 37 + 11) % 100;
  return {
    left: 2 + ((spread * 0.94) % 96),
    size: 16 + ((index * 7) % 23),
    delay: (index * 0.23) % 2.4,
    duration: 5.0 + ((index * 0.43) % 3.0),
    drift: ((index % 2 === 0 ? 1 : -1) * (18 + ((index * 13) % 46))),
    spin: (index % 2 === 0 ? 1 : -1) * (180 + ((index * 47) % 260)),
    color: RAIN_COLORS[index % RAIN_COLORS.length],
    opacity: 0.55 + ((index * 11) % 35) / 100,
  };
});

function PetalRain() {
  return (
    <div className="rose-rain" aria-hidden="true">
      {RAIN.map((petal, index) => (
        <span
          key={index}
          className="rose-rain__petal"
          style={
            {
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              color: petal.color,
              '--petal-delay': `${petal.delay}s`,
              '--petal-dur': `${petal.duration}s`,
              '--petal-drift': `${petal.drift}px`,
              '--petal-spin': `${petal.spin}deg`,
              '--petal-opacity': petal.opacity,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 40 50" fill="none">
            <path
              d="M20 2C33 10 38 26 30 38C26 44 22 47 20 49C18 47 14 44 10 38C2 26 7 10 20 2Z"
              fill="currentColor"
            />
            <path
              d="M20 9C20 20 20 32 20 43"
              stroke="rgba(255, 244, 226, 0.4)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

type RoseBloomProps = {
  sectionRef: RefObject<HTMLElement | null>;
  onReset: () => void;
};

/**
 * The reward after the letter burns: a rose unfurls petal by petal while
 * petals rain behind it. With reduced motion the rose is simply there.
 */
export function RoseBloom({ sectionRef, onReset }: RoseBloomProps) {
  const reduced = Boolean(useReducedMotion());
  const copy = story.letterSection;

  return (
    <motion.section
      ref={sectionRef}
      tabIndex={-1}
      className="rose-stage"
      aria-labelledby="rose-title"
      initial={reduced ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
    >
      {!reduced && <PetalRain />}
      <span className="rose-stage__sun" aria-hidden="true" />

      <div className="rose-stage__inner">
        <p className="rose-stage__kicker">{copy.roseKicker}</p>
        <h3 id="rose-title" className="rose-stage__title">
          {copy.roseTitle}
        </h3>

        <div className="rose-stage__flower" role="img" aria-label={copy.roseAria}>
          <RoseSvg reduced={reduced} />
        </div>

        <p className="rose-stage__line">{copy.roseLine}</p>

        <div className="rose-stage__actions">
          <button type="button" className="env-close rose-stage__again" onClick={onReset}>
            {copy.roseAgain}
          </button>
          <p className="rose-stage__hint">{copy.roseAgainHint}</p>
        </div>
      </div>
    </motion.section>
  );
}

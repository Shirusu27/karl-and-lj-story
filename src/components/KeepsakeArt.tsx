import type { Chapter } from '../data/story';
import { story } from '../data/story';
import { photoForSlot } from '../lib/media';
import { HeartIcon } from './Icons';
import { PhotoCard } from './PhotoCard';
import { SkyrimDeck } from './SkyrimDeck';

function ChapterPhoto({
  chapter,
  className,
  tape = 'cream',
  priority = false,
}: {
  chapter: Chapter;
  className: string;
  tape?: 'cream' | 'gold' | 'red' | 'pool' | 'none';
  priority?: boolean;
}) {
  return (
    <PhotoCard
      photo={photoForSlot(chapter.photo.slot)}
      slot={chapter.photo.slot}
      alt={chapter.photo.alt}
      label={chapter.photo.label}
      className={className}
      tape={tape}
      priority={priority}
      sizes="(max-width: 900px) 52vw, 28vw"
      fit={chapter.photo.fit}
      position={chapter.photo.position}
    />
  );
}

/* â”€â”€ 04 Â· flowers: an authored bouquet illustration â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const PETALS = [0, 60, 120, 180, 240, 300];

function Bloom({
  x,
  y,
  radius,
  color,
  center = '#4a0a2e',
}: {
  x: number;
  y: number;
  radius: number;
  color: string;
  center?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {PETALS.map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy={-radius * 0.52}
          rx={radius * 0.43}
          ry={radius * 0.6}
          fill={color}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r={radius * 0.31} fill={center} />
      <circle cx={-radius * 0.08} cy={-radius * 0.08} r={radius * 0.08} fill="#ffe27a" />
    </g>
  );
}

function BouquetSvg() {
  return (
    <svg className="bouquet__svg" viewBox="0 0 360 520" fill="none" role="presentation">
      {/* stems */}
      <g stroke="#2f5d46" strokeWidth="5" strokeLinecap="round">
        <path d="M182 494C170 414 132 344 108 244" />
        <path d="M184 494C180 390 176 280 186 186" />
        <path d="M188 494C196 408 228 330 262 238" />
        <path d="M186 494C164 434 124 376 96 330" />
        <path d="M188 494C204 430 234 376 250 326" />
        <path d="M185 494C186 444 180 382 172 322" />
      </g>
      {/* leaves */}
      <g fill="#3d7355">
        <ellipse cx="152" cy="372" rx="34" ry="11" transform="rotate(-36 152 372)" />
        <ellipse cx="222" cy="376" rx="34" ry="11" transform="rotate(34 222 376)" />
        <ellipse cx="160" cy="424" rx="28" ry="9" transform="rotate(-24 160 424)" />
        <ellipse cx="212" cy="430" rx="28" ry="9" transform="rotate(26 212 430)" />
        <ellipse cx="150" cy="290" rx="24" ry="8" transform="rotate(-46 150 290)" fill="#4d8a66" />
        <ellipse cx="224" cy="286" rx="24" ry="8" transform="rotate(44 224 286)" fill="#4d8a66" />
      </g>
      {/* blooms */}
      <Bloom x={108} y={236} radius={46} color="#ff5b47" />
      <Bloom x={186} y={172} radius={52} color="#d81b74" center="#4a0a2e" />
      <Bloom x={264} y={228} radius={44} color="#ffb629" center="#7a4a0e" />
      <Bloom x={92} y={324} radius={30} color="#ffe27a" center="#8a5a12" />
      <Bloom x={252} y={322} radius={32} color="#ffc4d8" center="#8f0d45" />
      <Bloom x={172} y={310} radius={36} color="#fff4e2" center="#b8862b" />
      {/* baby's breath */}
      <g fill="#fffaf1" opacity="0.9">
        <circle cx="146" cy="222" r="5" />
        <circle cx="218" cy="204" r="4" />
        <circle cx="290" cy="284" r="4.5" />
        <circle cx="64" cy="272" r="4" />
        <circle cx="200" cy="260" r="3.5" />
      </g>
      {/* kraft wrap */}
      <path d="M122 348 252 336 220 500c-24 14-56 14-80 0Z" fill="#d2ad79" />
      <path d="M122 348 166 344 186 490 140 500Z" fill="#c39a63" opacity="0.65" />
      <path d="M252 336 216 342 200 492 220 500Z" fill="#b98c55" opacity="0.6" />
      <path d="M120 350 176 362 252 336" stroke="#8a6336" strokeWidth="3" strokeLinejoin="round" />
      <path d="M162 386c22 10 46 10 66 0" stroke="#8a6336" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      {/* tie */}
      <path d="M151 430c22 8 42 8 62 0" stroke="#a30f51" strokeWidth="6" strokeLinecap="round" />
      <path d="M149 430c-16-8-26-2-30 8M213 430c16-8 26-2 30 8" stroke="#a30f51" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function ChapterKeepsake({ chapter }: { chapter: Chapter }) {
  const keepsakes = story.keepsakes;

  switch (chapter.art) {
    case 'smile': {
      const data = keepsakes.smile;
      return (
        <div className="art art--smile">
          <svg className="art-smile__arc" viewBox="0 0 380 200" fill="none" aria-hidden="true">
            <path
              d="M18 44c50 118 262 128 342 4"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="0.1 11"
            />
            <path d="M338 30l26 12-4 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <ChapterPhoto chapter={chapter} className="art-smile__photo" tape="gold" priority />
          <aside className="sticky-note art-smile__note">
            <span className="sticky-note__top">{data.stickyTop}</span>
            <span className="sticky-note__body">{data.stickyNote}</span>
          </aside>
        </div>
      );
    }

    case 'padula': {
      const data = keepsakes.padula;
      return (
        <div className="art art--padula">
          <div className="ticket art-padula__ticket" aria-label="A keepsake ticket from PADULA">
            <div className="ticket__stub">
              <span className="ticket__admit">{data.admit}</span>
              <span className="ticket__barcode" aria-hidden="true" />
              <span className="ticket__no">{data.barcodeNote}</span>
            </div>
            <div className="ticket__main">
              <span className="ticket__venue">{data.venue}</span>
              <strong className="ticket__title">{data.title}</strong>
              <span className="ticket__line">{data.line1}</span>
              <span className="ticket__line ticket__line--muted">{data.line2}</span>
            </div>
          </div>
          <ChapterPhoto chapter={chapter} className="art-padula__photo" tape="cream" priority />
        </div>
      );
    }

    case 'message': {
      const data = keepsakes.message;
      return (
        <div className="art art--message">
          <span className="art-message__date" aria-hidden="true">
            11.01
          </span>
          <div className="phone-card art-message__phone">
            <div className="phone-card__head">
              <span className="phone-card__avatar" aria-hidden="true">
                LJ
              </span>
              <span className="phone-card__who">
                <strong>LJ</strong>
                <span>active now</span>
              </span>
              <span className="phone-card__stamp">{data.stamp}</span>
            </div>
            <div className="phone-card__thread">
              {data.bubbles.map((bubble, index) => (
                <p
                  key={bubble}
                  className={`bubble ${index === data.bubbles.length - 1 ? 'bubble--last' : ''}`}
                >
                  {bubble}
                </p>
              ))}
            </div>
            <div className="phone-card__foot" aria-hidden="true">
              <span>{data.time}</span>
              <HeartIcon filled />
            </div>
          </div>
          <ChapterPhoto chapter={chapter} className="art-message__photo" tape="red" />
        </div>
      );
    }

    case 'flowers': {
      const data = keepsakes.flowers;
      return (
        <div className="art art--flowers">
          <ChapterPhoto chapter={chapter} className="art-flowers__photo" tape="cream" />
          <div className="bouquet art-flowers__bouquet" aria-hidden="true">
            <BouquetSvg />
          </div>
          <div className="receipt art-flowers__receipt">
            <p className="receipt__title">{data.title}</p>
            <p className="receipt__line">{data.line1}</p>
            <p className="receipt__line">{data.line2}</p>
            <span className="receipt__dash" aria-hidden="true" />
            <p className="receipt__row">
              <span>{data.priceLabel}</span>
              <strong>{data.price}</strong>
            </p>
            <p className="receipt__total">{data.total}</p>
            <p className="receipt__date">{data.date}</p>
          </div>
        </div>
      );
    }

    case 'calls': {
      const data = keepsakes.calls;
      return (
        <div className="art art--calls">
          <span className="art-calls__big" aria-hidden="true">
            {data.big}
          </span>
          <div className="call-card art-calls__card">
            <p className="call-card__status">
              <span className="call-card__dot" aria-hidden="true" />
              {data.status}
            </p>
            <div className="call-card__people" aria-hidden="true">
              <span>K</span>
              <span className="call-card__line" />
              <span>LJ</span>
            </div>
            <p className="call-card__times">
              <span>{data.start}</span>
              <span aria-hidden="true">→</span>
              <span>{data.end}</span>
            </p>
            <svg className="call-card__wave" viewBox="0 0 260 28" fill="none" aria-hidden="true">
              <path
                d="M2 14h26l6-7 7 14 8-19 9 24 8-18 7 12 7-8h22l5-5 7 11 7-14 8 17 7-9h112"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="call-card__caption">{data.caption}</p>
            <p className="call-card__tagline">{data.tagline}</p>
          </div>
          <ChapterPhoto chapter={chapter} className="art-calls__photo" tape="cream" />
        </div>
      );
    }

    case 'pool': {
      const data = keepsakes.pool;
      return (
        <div className="art art--pool">
          <div className="float-ring art-pool__ring" aria-hidden="true">
            <span />
          </div>
          <div className="pool-pass art-pool__pass">
            <span className="pool-pass__hole" aria-hidden="true" />
            <p className="pool-pass__sub">{data.subtitle}</p>
            <h3 className="pool-pass__title">{data.title}</h3>
            <ul className="pool-pass__lines">
              {data.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <span className="pool-pass__stamp">{data.stamp}</span>
          </div>
          <ChapterPhoto chapter={chapter} className="art-pool__photo" tape="pool" />
        </div>
      );
    }

    case 'deans': {
      const data = keepsakes.deans;
      return (
        <div className="art art--deans">
          <ChapterPhoto chapter={chapter} className="art-deans__photo" tape="gold" />
          <div className="cert art-deans__cert">
            <span className="cert__border" aria-hidden="true" />
            <p className="cert__school">{data.school}</p>
            <p className="cert__name">{data.name}</p>
            <p className="cert__award">{data.award}</p>
            <p className="cert__line">{data.line}</p>
            <div className="cert__seal" aria-hidden="true">
              <span>{data.sealTop}</span>
              <HeartIcon filled />
              <span>{data.sealBottom}</span>
            </div>
          </div>
        </div>
      );
    }

    case 'cebu': {
      const data = keepsakes.cebu;
      return (
        <div className="art art--cebu">
          <ChapterPhoto chapter={chapter} className="art-cebu__photo" tape="cream" />
          <div className="cebu-pass art-cebu__pass">
            <div className="cebu-pass__half cebu-pass__half--left">
              <span className="cebu-pass__sub">{data.sub}</span>
              <strong className="cebu-pass__title">{data.title}</strong>
            </div>
            <span className="cebu-pass__tape" aria-hidden="true" />
            <div className="cebu-pass__half cebu-pass__half--right">
              <ul className="cebu-pass__lines">
                {data.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <span className="cebu-pass__stamp">{data.stamp}</span>
            </div>
          </div>
        </div>
      );
    }

    case 'anniversary': {
      const data = keepsakes.anniversary;
      return (
        <div className="art art--anniversary">
          <ChapterPhoto chapter={chapter} className="art-anniv__photo" tape="gold" />
          <div className="anniv-note art-anniv__note">
            <span className="anniv-note__tape" aria-hidden="true" />
            <p className="anniv-note__big" aria-hidden="true">
              <span>{data.big}</span>
              <span>{data.label}</span>
            </p>
            <ul className="anniv-note__lines">
              {data.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <span className="anniv-note__stamp">{data.stamp}</span>
          </div>
        </div>
      );
    }

    case 'skyrim':
      return (
        <div className="art art--skyrim">
          <ChapterPhoto chapter={chapter} className="art-skyrim__photo" tape="gold" />
          <SkyrimDeck />
        </div>
      );

    case 'games': {
      const data = keepsakes.games;
      return (
        <div className="art art--games">
          <ChapterPhoto chapter={chapter} className="art-games__photo" tape="gold" />
          <div className="game-shelf art-games__shelf">
            <p className="game-shelf__label">{data.label}</p>
            <ul className="game-shelf__list">
              {data.items.map((item, index) => (
                <li key={item.name} className={`game-case game-case--${item.tone}`}>
                  <span className="game-case__no" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="game-case__copy">
                    <strong className="game-case__name">{item.name}</strong>
                    <span className="game-case__meta">{item.meta}</span>
                  </span>
                  <HeartIcon filled className="game-case__heart" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <p className="game-shelf__foot">{data.foot}</p>
          </div>
        </div>
      );
    }

    case 'interns': {
      const data = keepsakes.interns;
      return (
        <div className="art art--interns">
          <svg className="art-interns__thread" viewBox="0 0 520 360" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M94 8c12 62 6 94 76 110 84 18 90 58 22 82-74 26-30 98 62 92 82-6 94-54 34-86-62-32-20-84 66-92 62-6 82-44 86-98"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d="M260 292c-4 26 6 44 30 54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <ChapterPhoto chapter={chapter} className="art-interns__photo" tape="cream" />
          {data.badges.map((badge, index) => (
            <div
              key={badge.agency}
              className={`badge-card art-interns__badge art-interns__badge--${index === 0 ? 'left' : 'right'}`}
            >
              <span className="badge-card__slot" aria-hidden="true" />
              <span className="badge-card__agency">{badge.agency}</span>
              <span className="badge-card__name">{badge.name}</span>
              <span className="badge-card__role">{badge.role}</span>
              <span className="badge-card__barcode" aria-hidden="true" />
            </div>
          ))}
          <p className="art-interns__note">{data.note}</p>
        </div>
      );
    }

    default:
      return null;
  }
}

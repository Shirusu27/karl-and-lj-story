import { story } from '../data/story';
import { renderAccent } from '../lib/accent';
import { extraPhotos } from '../lib/media';
import { PhotoCard } from './PhotoCard';

const TAPES = ['gold', 'cream', 'red', 'pool'] as const;

/** Optional: only appears once photos numbered 13 and up are dropped into public/photos. */
export function Extras() {
  if (!extraPhotos.length) return null;

  const extras = story.extras;

  return (
    <section id="extras" className="extras" aria-labelledby="extras-title">
      <div className="extras__inner">
        <header className="extras__head">
          <h2 id="extras-title" className="extras__title">
            {renderAccent(extras.title, extras.accent, 'accent')}
          </h2>
          <p className="extras__hand">{extras.hand}</p>
        </header>

        <div className="extras__grid">
          {extraPhotos.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              slot={photo.slot}
              alt={`${extras.alt} (${photo.slot})`}
              label={`${extras.label} ${photo.slot}`}
              tape={TAPES[index % TAPES.length]}
              className={`extras__card extras__card--${(index % 4) + 1}`}
              sizes="(max-width: 640px) 80vw, (max-width: 1000px) 44vw, 28vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

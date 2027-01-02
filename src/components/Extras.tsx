import { story } from '../data/story';
import { renderAccent } from '../lib/accent';
import { extraPhotos } from '../lib/media';
import { PhotoCard } from './PhotoCard';

const TAPES = ['gold', 'cream', 'red', 'pool'] as const;

/** Optional: only appears once photos numbered 14 and up are dropped into public/photos. */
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
          {extraPhotos.map((photo, index) => {
            const caption = extras.captions[photo.slot];
            return (
              <PhotoCard
                key={photo.id}
                photo={photo}
                slot={photo.slot}
                alt={caption ? `${extras.alt}: ${caption}` : `${extras.alt} (${photo.slot})`}
                label={caption ?? `${extras.label} ${photo.slot}`}
                caption={caption}
                tape={TAPES[index % TAPES.length]}
                className={`extras__card extras__card--${(index % 4) + 1}`}
                sizes="(max-width: 640px) 80vw, (max-width: 1000px) 44vw, 28vw"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

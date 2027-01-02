import type { MediaPhoto } from '../lib/media';
import { StoryPhoto } from './StoryPhoto';

type PhotoCardProps = {
  photo?: MediaPhoto;
  slot: number;
  alt: string;
  label: string;
  caption?: string;
  className?: string;
  tape?: 'cream' | 'gold' | 'red' | 'pool' | 'none';
  priority?: boolean;
  sizes?: string;
  fit?: 'cover' | 'contain';
  position?: string;
};

/** A physical-looking photo print (frame, optional tape, optional handwritten caption). */
export function PhotoCard({
  photo,
  slot,
  alt,
  label,
  caption,
  className = '',
  tape = 'cream',
  priority = false,
  sizes,
  fit = 'cover',
  position,
}: PhotoCardProps) {
  return (
    <figure className={`photo-card ${className}`}>
      {tape !== 'none' && <span className={`tape tape--${tape}`} aria-hidden="true" />}
      <div className="photo-card__window">
        <StoryPhoto
          photo={photo}
          slot={slot}
          alt={alt}
          label={label}
          priority={priority}
          sizes={sizes}
          fit={fit}
          position={position}
        />
      </div>
      {caption && <figcaption className="photo-card__caption">{caption}</figcaption>}
    </figure>
  );
}

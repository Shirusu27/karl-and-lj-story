import { useState } from 'react';
import type { MediaPhoto } from '../lib/media';
import { SparkleIcon } from './Icons';

type Variant = 'hero-main' | 'hero-note' | 'letter' | 'reel';

type StoryPhotoProps = {
  photo?: MediaPhoto;
  slot: number;
  alt: string;
  variant: Variant;
  label: string;
  hint: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

const pad = (value: number) => String(value).padStart(2, '0');

export function StoryPhoto({
  photo,
  slot,
  alt,
  variant,
  label,
  hint,
  priority = false,
  className = '',
  sizes,
}: StoryPhotoProps) {
  const [failed, setFailed] = useState(false);
  const palette = ((slot - 1) % 4) + 1;

  if (photo && !failed) {
    return (
      <img
        className={`story-photo ${className}`}
        src={photo.src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        sizes={sizes}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className={`story-fallback story-fallback--${variant} ${className}`}
      data-palette={palette}
      role="img"
      aria-label={`${alt}. This is a designed placeholder for photo ${pad(slot)}.`}
    >
      <span className="story-fallback__sun" aria-hidden="true" />
      <span className="story-fallback__hill story-fallback__hill--back" aria-hidden="true" />
      <span className="story-fallback__hill story-fallback__hill--front" aria-hidden="true" />
      <SparkleIcon className="story-fallback__spark story-fallback__spark--one" aria-hidden="true" />
      <SparkleIcon className="story-fallback__spark story-fallback__spark--two" aria-hidden="true" />
      <SparkleIcon className="story-fallback__spark story-fallback__spark--three" aria-hidden="true" />
      <div className="story-fallback__copy">
        <span className="story-fallback__slot">photo {pad(slot)}</span>
        <span className="story-fallback__label">{label}</span>
        <span className="story-fallback__hint">{hint}</span>
      </div>
    </div>
  );
}

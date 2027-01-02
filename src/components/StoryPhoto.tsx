import { useState } from 'react';
import type { MediaPhoto } from '../lib/media';

type StoryPhotoProps = {
  photo?: MediaPhoto;
  slot: number;
  alt: string;
  label: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  fit?: 'cover' | 'contain';
  position?: string;
};

const pad = (value: number) => String(value).padStart(2, '0');

export function StoryPhoto({
  photo,
  slot,
  alt,
  label,
  priority = false,
  className = '',
  sizes,
  fit = 'cover',
  position,
}: StoryPhotoProps) {
  const [failed, setFailed] = useState(false);
  const tone = ((slot - 1) % 4) + 1;
  const number = pad(slot);

  if (photo && !failed) {
    return (
      <img
        className={`story-photo ${fit === 'contain' ? 'story-photo--contain' : ''} ${className}`}
        src={photo.src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        sizes={sizes}
        style={position ? { objectPosition: position } : undefined}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className={`story-fallback ${className}`}
      data-tone={tone}
      role="img"
      aria-label={`${alt}. A saved place for a photo in this memory box.`}
    >
      <span className="story-fallback__num" aria-hidden="true">
        {number}
      </span>
      <svg className="story-fallback__doodle" viewBox="0 0 160 112" fill="none" aria-hidden="true">
        <path
          d="M4 18c24-8 44-8 58 8M80 100C28 66 30 28 58 28c12 0 20 9 22 18 2-9 10-18 22-18 28 0 30 38-22 72Z"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="story-fallback__copy">
        <span className="story-fallback__label">{label}</span>
        <span className="story-fallback__hint">a print waiting for us</span>
      </div>
    </div>
  );
}

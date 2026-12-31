import raw from '../generated/media.json';

export type MediaPhoto = {
  slot: number;
  role: 'hero-main' | 'hero-note' | 'letter' | 'reel';
  file: string;
  src: string;
  id: string;
};

type MediaManifest = {
  note: string;
  photos: MediaPhoto[];
  music: { file: string; src: string } | null;
};

export const media = raw as MediaManifest;

export const heroMainPhoto = media.photos[0];
export const heroNotePhoto = media.photos[1];
export const letterPhoto = media.photos[2];
export const reelPhotos = media.photos.slice(3);
export const song = media.music;

import raw from '../generated/media.json';

export type MediaPhoto = {
  slot: number;
  role: 'cover' | 'chapter' | 'extra';
  file: string;
  src: string;
  id: string;
};

type MediaManifest = {
  note: string;
  photos: MediaPhoto[];
  music: { file: string; src: string } | null;
};

/** Slots 01–13 belong to the cover + 12 chapters; 14 and up are loose extras. */
export const EXTRA_START_SLOT = 14;

export const media = raw as MediaManifest;

export const coverPhoto = media.photos.find((photo) => photo.slot === 1);

export function photoForSlot(slot: number): MediaPhoto | undefined {
  return media.photos.find((photo) => photo.slot === slot);
}

export const extraPhotos = media.photos.filter((photo) => photo.slot >= EXTRA_START_SLOT);
export const song = media.music;
export const photoCount = media.photos.length;

export const photoPath = (slot: number, extension = 'jpg') =>
  `public/photos/${String(slot).padStart(2, '0')}.${extension}`;

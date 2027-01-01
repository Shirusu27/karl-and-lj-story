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

export const media = raw as MediaManifest;

export const coverPhoto = media.photos.find((photo) => photo.slot === 1);

export function photoForSlot(slot: number): MediaPhoto | undefined {
  return media.photos.find((photo) => photo.slot === slot);
}

export const extraPhotos = media.photos.filter((photo) => photo.slot >= 13);
export const song = media.music;
export const photoCount = media.photos.length;

export const photoPath = (slot: number, extension = 'jpg') =>
  `public/photos/${String(slot).padStart(2, '0')}.${extension}`;

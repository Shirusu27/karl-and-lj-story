import { story } from '../data/story';
import { song } from '../lib/media';
import { MusicIcon, PauseIcon } from './Icons';

type MusicPlayerProps = {
  /** Music unlocks the first time the envelope is opened. */
  unlocked: boolean;
  playing: boolean;
  /** True when the browser refused the automatic start and needs a tap. */
  blocked: boolean;
  onToggle: () => void;
};

/**
 * Optional: only appears when an audio file is sitting in public/music.
 * Hidden until the letter is opened, then loops until LJ pauses it.
 */
export function MusicPlayer({ unlocked, playing, blocked, onToggle }: MusicPlayerProps) {
  if (!song || !unlocked) return null;

  const label = playing ? story.music.pause : story.music.play;

  return (
    <>
      <button
        type="button"
        className={`music-pill ${playing ? 'is-playing' : ''} ${blocked && !playing ? 'is-waiting' : ''}`}
        onClick={onToggle}
        aria-pressed={playing}
        aria-label={label}
      >
        <span className="music-pill__disc" aria-hidden="true">
          <span className="music-pill__hole" />
        </span>
        <span className="music-pill__text">{label}</span>
        {playing ? <PauseIcon aria-hidden="true" /> : <MusicIcon aria-hidden="true" />}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {blocked && !playing ? story.music.statusBlocked : ''}
      </span>
    </>
  );
}

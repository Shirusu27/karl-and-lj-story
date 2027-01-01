import { useEffect, useRef, useState } from 'react';
import { story } from '../data/story';
import { song } from '../lib/media';
import { MusicIcon, PauseIcon } from './Icons';

/**
 * Optional: only appears when an audio file is dropped into public/music.
 * Never autoplays — LJ gets to press play.
 */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  if (!song) return null;

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src={song.src} loop preload="none" />
      <button
        type="button"
        className={`music-pill ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? story.music.pause : story.music.play}
      >
        <span className="music-pill__disc" aria-hidden="true">
          <span className="music-pill__hole" />
        </span>
        <span className="music-pill__text">{playing ? story.music.pause : story.music.play}</span>
        {playing ? <PauseIcon aria-hidden="true" /> : <MusicIcon aria-hidden="true" />}
      </button>
    </>
  );
}

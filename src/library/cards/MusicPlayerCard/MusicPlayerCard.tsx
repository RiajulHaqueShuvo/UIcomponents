import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import './MusicPlayerCard.css';

export interface Track {
  title: string;
  artist: string;
  /** Length in seconds. */
  duration: number;
  /** Two colours for the generated cover. Or pass cover for an image URL. */
  colors?: [string, string];
  cover?: string;
  /** Audio file. Without it the player runs a silent demo timer. */
  src?: string;
}

interface MusicPlayerCardProps {
  tracks?: Track[];
  accent?: string;
  autoPlay?: boolean;
}

const DEFAULT_TRACKS: Track[] = [
  { title: 'Monsoon Letters', artist: 'Karnaphuli Sound', duration: 214, colors: ['#f472b6', '#7c3aed'] },
  { title: 'Night Ferry', artist: 'Sadarghat Collective', duration: 187, colors: ['#22d3ee', '#1e3a8a'] },
  { title: 'Golden Hour', artist: 'Riya & The Tides', duration: 243, colors: ['#fbbf24', '#ea580c'] },
];

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function MusicPlayerCard({ tracks = DEFAULT_TRACKS, accent = '#f472b6', autoPlay = false }: MusicPlayerCardProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [time, setTime] = useState(0);
  const [liked, setLiked] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const track = tracks[index] ?? tracks[0];

  useEffect(() => setPlaying(autoPlay), [autoPlay]);

  // Silent demo clock when there's no audio file.
  useEffect(() => {
    if (!playing || track.src) return;
    const id = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [playing, track]);

  // End of a demo track: move on to the next one.
  useEffect(() => {
    if (track.src || time < track.duration) return;
    setIndex((i) => (i + 1) % tracks.length);
    setTime(0);
  }, [time, track, tracks.length]);

  // Real audio, when a src is given.
  useEffect(() => {
    const el = audio.current;
    if (!el || !track.src) return;
    if (playing) el.play().catch(() => setPlaying(false));
    else el.pause();
  }, [playing, track]);

  const go = (step: number) => {
    setIndex((i) => (i + step + tracks.length) % tracks.length);
    setTime(0);
    setLiked(false);
  };

  const seekTo = (fraction: number) => {
    const t = Math.max(0, Math.min(1, fraction)) * track.duration;
    setTime(t);
    if (audio.current && track.src) audio.current.currentTime = t;
  };

  const onBar = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    seekTo((e.clientX - r.left) / r.width);
  };

  const onBarKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 5 : e.key === 'ArrowLeft' ? -5 : 0;
    if (!step) return;
    e.preventDefault();
    seekTo((time + step) / track.duration);
  };

  const progress = track.duration ? (time / track.duration) * 100 : 0;
  const [c1, c2] = track.colors ?? ['#f472b6', '#7c3aed'];

  return (
    <article
      className={`music-player-card ${playing ? 'music-player-card--playing' : ''}`}
      style={{ '--mp-accent': accent, '--mp-c1': c1, '--mp-c2': c2 } as CSSProperties}
      aria-label="Music player"
    >
      <div className="music-player-card__glow" aria-hidden="true" />
      <div className="music-player-card__cover" key={index}>
        {track.cover ? <img src={track.cover} alt="" /> : <span className="music-player-card__disc" aria-hidden="true" />}
        <span className="music-player-card__eq" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="music-player-card__info">
        <div>
          <h3 className="music-player-card__title">{track.title}</h3>
          <p className="music-player-card__artist">{track.artist}</p>
        </div>
        <button
          type="button"
          className={`music-player-card__like ${liked ? 'music-player-card__like--on' : ''}`}
          aria-pressed={liked}
          aria-label="Like"
          onClick={() => setLiked((l) => !l)}
        >
          <svg viewBox="0 0 24 24">
            <path d="M12 20s-7-4.4-9.2-8.7C1.3 8.2 3.2 4.5 6.8 4.5c2.1 0 3.4 1.2 4.2 2.4.8-1.2 2.1-2.4 4.2-2.4 3.6 0 5.5 3.7 4 6.8C19 15.6 12 20 12 20z" />
          </svg>
        </button>
      </div>

      <div
        className="music-player-card__bar"
        role="slider"
        tabIndex={0}
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuemax={Math.round(track.duration)}
        aria-valuenow={Math.round(time)}
        aria-valuetext={`${fmt(time)} of ${fmt(track.duration)}`}
        onPointerDown={onBar}
        onKeyDown={onBarKey}
      >
        <span className="music-player-card__fill" style={{ width: `${progress}%` }} />
        <span className="music-player-card__knob" style={{ left: `${progress}%` }} />
      </div>
      <div className="music-player-card__times">
        <span>{fmt(time)}</span>
        <span>-{fmt(Math.max(0, track.duration - time))}</span>
      </div>

      <div className="music-player-card__controls">
        <button type="button" className="music-player-card__btn" aria-label="Previous" onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24">
            <path d="M6 5v14M19 5L9 12l10 7V5z" />
          </svg>
        </button>
        <button
          type="button"
          className="music-player-card__play"
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? (
            <svg viewBox="0 0 24 24">
              <path d="M8 5h3v14H8zM13 5h3v14h-3z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24">
              <path d="M8 5l11 7-11 7V5z" />
            </svg>
          )}
        </button>
        <button type="button" className="music-player-card__btn" aria-label="Next" onClick={() => go(1)}>
          <svg viewBox="0 0 24 24">
            <path d="M18 5v14M5 5l10 7-10 7V5z" />
          </svg>
        </button>
      </div>

      {track.src && (
        <audio
          ref={audio}
          src={track.src}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onEnded={() => go(1)}
        />
      )}
    </article>
  );
}

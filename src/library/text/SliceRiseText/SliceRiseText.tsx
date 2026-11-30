import type { CSSProperties, ElementType } from 'react';
import './SliceRiseText.css';

interface SliceRiseTextProps {
  text?: string;
  /** Number of horizontal slices per letter. */
  slices?: number;
  /** Milliseconds between letters. */
  delay?: number;
  /** Seconds one slice takes to rise. */
  duration?: number;
  color?: string;
  /** Second colour that flashes on the slices while they rise. */
  flash?: string;
  as?: ElementType;
}

/**
 * Each letter is cut into horizontal bands. The bands rise into place one
 * after another (bottom band first), so letters seem to assemble from strips.
 */
export default function SliceRiseText({
  text = 'Slice by slice',
  slices = 3,
  delay = 45,
  duration = 0.7,
  color = '#fafafa',
  flash = '#a78bfa',
  as: Tag = 'h2',
}: SliceRiseTextProps) {
  const n = Math.max(1, Math.min(6, Math.round(slices)));
  const words = text.split(' ');
  let index = 0;

  return (
    <Tag
      className="slice-rise-text"
      aria-label={text}
      style={{ '--srt-color': color, '--srt-flash': flash, '--srt-dur': `${duration}s` } as CSSProperties}
    >
      {words.map((word, w) => (
        <span key={w} className="slice-rise-text__word" aria-hidden="true">
          {[...word].map((ch) => {
            const i = index++;
            return (
              <span key={i} className="slice-rise-text__char">
                <span className="slice-rise-text__ghost">{ch}</span>
                {Array.from({ length: n }, (_, s) => {
                  const top = (s / n) * 100;
                  const bottom = 100 - ((s + 1) / n) * 100;
                  return (
                    <span
                      key={s}
                      className="slice-rise-text__slice"
                      style={
                        {
                          clipPath: `inset(${top}% -10% ${bottom}% -10%)`,
                          // Bottom band first, each band higher starts a bit later.
                          animationDelay: `${(i * delay) / 1000 + (n - 1 - s) * 0.06}s`,
                          '--srt-from': `${110 + (n - 1 - s) * 35}%`,
                        } as CSSProperties
                      }
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            );
          })}
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}

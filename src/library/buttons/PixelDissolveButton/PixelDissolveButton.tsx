import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import './PixelDissolveButton.css';

interface PixelDissolveButtonProps {
  children?: ReactNode;
  /** Shown after the pixels rebuild the button. */
  doneLabel?: string;
  color?: string;
  /** Size of one pixel in px. */
  pixelSize?: number;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
}

type Phase = 'idle' | 'out' | 'in' | 'done';

interface Pixel {
  x: number;
  y: number;
  dx: number;
  dy: number;
  delay: number;
}

const OUT_MS = 650;
const IN_MS = 650;
const HOLD_MS = 1400;
const MAX_PIXELS = 480;

export default function PixelDissolveButton({
  children = 'Send message',
  doneLabel = 'Sent ✓',
  color = '#6366f1',
  pixelSize = 8,
  onClick,
}: PixelDissolveButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [pixels, setPixels] = useState<Pixel[]>([]);
  const [size, setSize] = useState(pixelSize);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const run = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (phase !== 'idle' || !ref.current) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      later(HOLD_MS, () => setPhase('idle'));
      return;
    }

    const { width, height } = ref.current.getBoundingClientRect();
    // Bigger pixels on big buttons, so there are never too many elements.
    let s = Math.max(3, pixelSize);
    while (Math.ceil(width / s) * Math.ceil(height / s) > MAX_PIXELS) s += 1;
    const cols = Math.ceil(width / s);
    const rows = Math.ceil(height / s);
    // Pixels leave from where you clicked, outward.
    const r = ref.current.getBoundingClientRect();
    const ox = e.clientX ? e.clientX - r.left : width / 2;
    const oy = e.clientY ? e.clientY - r.top : height / 2;
    const maxDist = Math.hypot(Math.max(ox, width - ox), Math.max(oy, height - oy)) || 1;

    const list: Pixel[] = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * s + s / 2;
        const py = y * s + s / 2;
        const ang = Math.atan2(py - oy, px - ox) + (Math.random() - 0.5) * 0.9;
        const dist = 20 + Math.random() * 70;
        list.push({
          x: x * s,
          y: y * s,
          dx: Math.cos(ang) * dist,
          dy: Math.sin(ang) * dist - Math.random() * 20,
          delay: (Math.hypot(px - ox, py - oy) / maxDist) * 0.28 + Math.random() * 0.1,
        });
      }
    }
    setSize(s);
    setPixels(list);
    setPhase('out');
    later(OUT_MS + 300, () => setPhase('in'));
    later(OUT_MS + 300 + IN_MS + 300, () => setPhase('done'));
    later(OUT_MS + 300 + IN_MS + 300 + HOLD_MS, () => {
      setPhase('idle');
      setPixels([]);
    });
  };

  const showDone = phase === 'in' || phase === 'done';

  return (
    <button
      ref={ref}
      type="button"
      className={`pixel-dissolve-button pixel-dissolve-button--${phase}`}
      style={{ '--pdb-color': color, '--pdb-size': `${size}px` } as CSSProperties}
      onClick={run}
      aria-live="polite"
    >
      <span className="pixel-dissolve-button__label" aria-hidden={showDone}>
        {children}
      </span>
      <span className="pixel-dissolve-button__label pixel-dissolve-button__label--done" aria-hidden={!showDone}>
        {doneLabel}
      </span>
      {pixels.length > 0 && (
        <span className="pixel-dissolve-button__pixels" aria-hidden="true">
          {pixels.map((p, i) => (
            <i
              key={i}
              style={
                {
                  left: p.x,
                  top: p.y,
                  '--dx': `${p.dx}px`,
                  '--dy': `${p.dy}px`,
                  '--d': `${p.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}
    </button>
  );
}

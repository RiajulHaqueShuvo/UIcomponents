import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import './RunwayLookbook.css';

export interface LookItem {
  name: string;
  price: number;
}

export interface Look {
  /** Portrait photo of the outfit. */
  image: string;
  /** Short description, also used as the image's alt text. */
  title: string;
  items: LookItem[];
}

interface RunwayLookbookProps {
  looks?: Look[];
  season?: string;
  intro?: string;
  /** Number of the first look, e.g. 21 → LOOK 21, LOOK 22… */
  startNumber?: number;
  currency?: string;
  accent?: string;
  showProducts?: boolean;
}

// Demo photos live in public/showcase/runway-lookbook (BASE_URL keeps them working under a sub-path).
const img = (n: number) => `${import.meta.env.BASE_URL}showcase/runway-lookbook/look-${n}.jpg`;

const DEFAULT_LOOKS: Look[] = [
  { image: img(1), title: 'Lavender saree with a hand-beaded blouse', items: [{ name: 'Beaded georgette saree', price: 14500 }, { name: 'Crystal box clutch', price: 3200 }] },
  { image: img(2), title: 'Mauve peplum lehenga with an embroidered dupatta', items: [{ name: 'Embroidered peplum set', price: 18900 }, { name: 'Gold choker', price: 4600 }] },
  { image: img(3), title: 'Magenta floral chiffon saree', items: [{ name: 'Printed chiffon saree', price: 6800 }, { name: 'Sleeveless blouse', price: 1900 }] },
  { image: img(4), title: 'Midnight violet lehenga with a zari border', items: [{ name: 'Zari-border lehenga', price: 22500 }, { name: 'Temple bangles', price: 2700 }] },
  { image: img(5), title: 'Blush pink organza saree with white florals', items: [{ name: 'Organza floral saree', price: 9200 }, { name: 'Pearl drop earrings', price: 1500 }] },
  { image: img(6), title: 'Ivory lehenga with a gold border', items: [{ name: 'Ivory bridal lehenga', price: 34000 }, { name: 'Kundan necklace set', price: 8900 }] },
];

/** One digit that rolls to its value like an odometer. */
function Digit({ value }: { value: number }) {
  return (
    <span className="runway-lookbook__digit" aria-hidden="true">
      <span style={{ transform: `translateY(${-value * 10}%)` }}>
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function RunwayLookbook({
  looks = DEFAULT_LOOKS,
  season = 'Eid & Wedding 2026',
  intro = 'Hand-finished sarees and lehengas, made in small runs in our Chattogram workshop. Scroll to walk the runway.',
  startNumber = 21,
  currency = '৳',
  accent = '#b4232c',
  showProducts = true,
}: RunwayLookbookProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0 … looks.length - 1, fractional while scrolling
  const n = looks.length;
  const current = clamp(Math.round(progress), 0, n - 1);
  const look = looks[current];
  const number = startNumber + current;

  // One "step" of scrolling moves to the next look.
  const step = () => (scroller.current ? scroller.current.clientHeight * 0.7 : 1);

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (el) setProgress(clamp(el.scrollTop / step(), 0, n - 1));
  }, [n]);

  useEffect(() => {
    onScroll();
    const el = scroller.current;
    if (!el || !('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => ro.disconnect();
  }, [onScroll]);

  const go = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ top: clamp(i, 0, n - 1) * step(), behavior: smooth ? 'smooth' : 'auto' });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    go(current + dir);
  };

  /** Where each model stands: in front, queued behind (smaller, blurred, to the left) or walking out. */
  const modelStyle = (i: number): CSSProperties => {
    const rel = i - progress;
    if (rel < 0) {
      // Walking toward you and off the runway.
      const t = clamp(-rel, 0, 1);
      return {
        transform: `translate(calc(-50% + ${t * 22}%), ${t * 10}%) scale(${1 + t * 0.22})`,
        opacity: 1 - t,
        filter: 'none',
        zIndex: 60,
      };
    }
    return {
      transform: `translate(calc(-50% - ${rel * 34}%), ${-rel * 5}%) scale(${1 - rel * 0.17})`,
      opacity: rel > 3.6 ? 0 : 1 - rel * 0.18,
      filter: rel < 0.05 ? 'none' : `blur(${(rel * 2.6).toFixed(2)}px) saturate(${1 - rel * 0.12})`,
      zIndex: 50 - Math.round(rel * 10),
    };
  };

  const digits = String(number).split('').map(Number);

  return (
    <section className="runway-lookbook" style={{ '--rl-accent': accent } as CSSProperties} aria-roledescription="lookbook">
      <div className="runway-lookbook__main">
        <div
          ref={scroller}
          className="runway-lookbook__scroller"
          onScroll={onScroll}
          onKeyDown={onKey}
          tabIndex={0}
          aria-label="Runway. Scroll or use the arrow keys to see the next look."
        >
          <div className="runway-lookbook__stage">
            <div className="runway-lookbook__floor" aria-hidden="true" />
            <header className="runway-lookbook__intro">
              <p className="runway-lookbook__season">{season}</p>
              <p className="runway-lookbook__text">{intro}</p>
            </header>

            <div className="runway-lookbook__models">
              {looks.map((l, i) => (
                <figure
                  key={l.image + i}
                  className="runway-lookbook__model"
                  style={modelStyle(i)}
                  aria-hidden={i !== current}
                >
                  <img src={l.image} alt={l.title} draggable={false} loading={i < 3 ? 'eager' : 'lazy'} />
                  <span className="runway-lookbook__shadow" />
                </figure>
              ))}
            </div>

            <footer className="runway-lookbook__foot">
              <p className="runway-lookbook__look" aria-live="polite">
                <span className="runway-lookbook__look-word">Look</span>
                <span className="runway-lookbook__digits">
                  {digits.map((d, k) => (
                    <Digit key={k} value={d} />
                  ))}
                </span>
                <span className="runway-lookbook__sr">
                  {number}: {look.title}
                </span>
              </p>
              <p className="runway-lookbook__caption" key={current}>
                {look.title}
              </p>
              <div className="runway-lookbook__nav">
                <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous look">
                  ↑
                </button>
                <span>
                  {current + 1} / {n}
                </span>
                <button type="button" onClick={() => go(current + 1)} disabled={current === n - 1} aria-label="Next look">
                  ↓
                </button>
              </div>
            </footer>
          </div>
          {/* Scroll room: one step (70% of the height) per look… */}
          <div className="runway-lookbook__track" style={{ height: `${(n - 1) * 70}%` }} aria-hidden="true" />
          {/* …and a snap point at every step, so scrolling always stops on a look. */}
          {looks.map((_, i) => (
            <span key={i} className="runway-lookbook__snap" style={{ top: `${i * 70}%` }} aria-hidden="true" />
          ))}
        </div>
      </div>

      {showProducts && (
        <aside className="runway-lookbook__shop" aria-label={`Shop look ${number}`}>
          <p className="runway-lookbook__shop-title">Shop the look</p>
          <ul key={current}>
            {look.items.map((it, k) => (
              <li key={it.name} style={{ '--k': k } as CSSProperties}>
                <span className="runway-lookbook__thumb" style={{ backgroundImage: `url("${look.image}")`, backgroundPosition: k ? '50% 85%' : '50% 30%' }} />
                <span className="runway-lookbook__item">
                  <span className="runway-lookbook__item-name">{it.name}</span>
                  <span className="runway-lookbook__price">
                    {currency}
                    {it.price.toLocaleString('en-IN')}
                  </span>
                </span>
                <button type="button" className="runway-lookbook__add" aria-label={`Add ${it.name} to bag`}>
                  +
                </button>
              </li>
            ))}
          </ul>
          <p className="runway-lookbook__total">
            Full look{' '}
            <strong>
              {currency}
              {look.items.reduce((s, it) => s + it.price, 0).toLocaleString('en-IN')}
            </strong>
          </p>
        </aside>
      )}
    </section>
  );
}

import { useEffect, useState, type CSSProperties } from 'react';
import './OrderTracking.css';

export interface TrackingStep {
  label: string;
  /** When it happened, or when it's expected. */
  time: string;
  icon: string;
}

interface OrderTrackingProps {
  orderId?: string;
  item?: string;
  /** Index of the step the order is at now (0-based). */
  current?: number;
  steps?: TrackingStep[];
  accent?: string;
}

const DEFAULT_STEPS: TrackingStep[] = [
  { label: 'Order placed', time: 'Nov 26, 10:12', icon: '🧾' },
  { label: 'Packed', time: 'Nov 26, 16:40', icon: '📦' },
  { label: 'Shipped', time: 'Nov 27, 09:05', icon: '🚚' },
  { label: 'Out for delivery', time: 'Expected Nov 28', icon: '🛵' },
  { label: 'Delivered', time: 'Expected Nov 28', icon: '🏠' },
];

export default function OrderTracking({
  orderId = 'BN-20418',
  item = 'Jamdani saree · Teal',
  current = 2,
  steps = DEFAULT_STEPS,
  accent = '#38bdf8',
}: OrderTrackingProps) {
  const last = steps.length - 1;
  const target = Math.max(0, Math.min(current, last));
  // Start at 0 and grow to the real step, so the line fills in on load.
  const [shown, setShown] = useState(0);

  useEffect(() => {
    setShown(0);
    const t = setTimeout(() => setShown(target), 120);
    return () => clearTimeout(t);
  }, [target]);

  const percent = last > 0 ? (shown / last) * 100 : 100;
  const status = steps[target];
  const delivered = target === last;

  return (
    <section className="order-tracking" style={{ '--ot-accent': accent, '--ot-fill': `${percent}%` } as CSSProperties} aria-label={`Order ${orderId}`}>
      <header className="order-tracking__head">
        <div>
          <p className="order-tracking__label">Order</p>
          <h3 className="order-tracking__id">#{orderId}</h3>
          <p className="order-tracking__item">{item}</p>
        </div>
        <span className={`order-tracking__status ${delivered ? 'order-tracking__status--done' : ''}`}>
          <span className="order-tracking__pulse" aria-hidden="true" />
          {status?.label}
        </span>
      </header>

      <ol className="order-tracking__steps">
        <li className="order-tracking__rail" aria-hidden="true">
          <span />
        </li>
        {steps.map((s, i) => {
          const state = i < shown ? 'done' : i === shown ? 'current' : 'next';
          return (
            <li
              key={s.label}
              className={`order-tracking__step order-tracking__step--${state}`}
              style={{ '--delay': `${i * 0.12}s` } as CSSProperties}
              aria-current={i === target ? 'step' : undefined}
            >
              <span className="order-tracking__node" aria-hidden="true">
                {state === 'done' ? (
                  <svg viewBox="0 0 16 16">
                    <path d="M4 8.4l2.6 2.6L12 5.6" />
                  </svg>
                ) : (
                  s.icon
                )}
              </span>
              <span className="order-tracking__text">
                <span className="order-tracking__step-label">{s.label}</span>
                <span className="order-tracking__time">{s.time}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <footer className="order-tracking__foot">
        <span>
          {delivered ? 'Delivered. Enjoy!' : `${last - target} step${last - target === 1 ? '' : 's'} to go`}
        </span>
        <span className="order-tracking__eta">{steps[last]?.time}</span>
      </footer>
    </section>
  );
}

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './PricingToggle.css';

export interface Plan {
  name: string;
  /** Monthly price. The yearly price is worked out from the discount. */
  monthly: number;
  blurb: string;
  features: string[];
  highlight?: boolean;
}

interface PricingToggleProps {
  plans?: Plan[];
  /** Percent off when billed yearly. */
  yearlyDiscount?: number;
  defaultYearly?: boolean;
  currency?: string;
  accent?: string;
}

const DEFAULT_PLANS: Plan[] = [
  { name: 'Starter', monthly: 9, blurb: 'For side projects', features: ['3 projects', 'Basic analytics', 'Email support'] },
  {
    name: 'Pro',
    monthly: 24,
    blurb: 'For growing shops',
    features: ['Unlimited projects', 'Advanced analytics', 'Priority support', 'Custom domain'],
    highlight: true,
  },
  { name: 'Team', monthly: 59, blurb: 'For small teams', features: ['Everything in Pro', '5 seats included', 'Shared workspace'] },
];

/** Counts smoothly from the old number to the new one. */
function useTween(value: number, ms = 450) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = value;
      setShown(value);
      return;
    }
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = a + (value - a) * eased;
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Safety net: if animation frames are paused (background tab), still land on the value.
    const done = setTimeout(() => {
      cancelAnimationFrame(raf);
      from.current = value;
      setShown(value);
    }, ms + 100);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, [value, ms]);

  return shown;
}

function Price({ value, currency }: { value: number; currency: string }) {
  const shown = useTween(value);
  return (
    <span className="pricing-toggle__amount">
      <span className="pricing-toggle__currency">{currency}</span>
      {shown.toFixed(value % 1 ? 2 : 0)}
    </span>
  );
}

export default function PricingToggle({
  plans = DEFAULT_PLANS,
  yearlyDiscount = 20,
  defaultYearly = false,
  currency = '$',
  accent = '#8b5cf6',
}: PricingToggleProps) {
  const [yearly, setYearly] = useState(defaultYearly);
  useEffect(() => setYearly(defaultYearly), [defaultYearly]);

  const perMonth = (p: Plan) => (yearly ? Math.round(p.monthly * (1 - yearlyDiscount / 100) * 100) / 100 : p.monthly);

  return (
    <section className="pricing-toggle" style={{ '--pt-accent': accent } as CSSProperties}>
      <div className="pricing-toggle__switch" role="radiogroup" aria-label="Billing period">
        <span className={`pricing-toggle__pill ${yearly ? 'pricing-toggle__pill--right' : ''}`} aria-hidden="true" />
        <button type="button" role="radio" aria-checked={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button type="button" role="radio" aria-checked={yearly} onClick={() => setYearly(true)}>
          Yearly
          {yearlyDiscount > 0 && <span className="pricing-toggle__save">−{yearlyDiscount}%</span>}
        </button>
      </div>

      <div className="pricing-toggle__plans">
        {plans.map((p) => (
          <article key={p.name} className={`pricing-toggle__plan ${p.highlight ? 'pricing-toggle__plan--hot' : ''}`}>
            {p.highlight && <span className="pricing-toggle__ribbon">Most popular</span>}
            <h3 className="pricing-toggle__name">{p.name}</h3>
            <p className="pricing-toggle__blurb">{p.blurb}</p>
            <p className="pricing-toggle__price">
              <Price value={perMonth(p)} currency={currency} />
              <span className="pricing-toggle__per">/ month</span>
            </p>
            <p className="pricing-toggle__billed" aria-live="polite">
              {yearly ? `${currency}${Math.round(perMonth(p) * 12)} billed yearly` : 'Billed monthly'}
            </p>
            <ul className="pricing-toggle__features">
              {p.features.map((f) => (
                <li key={f}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 8.4l2.6 2.6L12 5.6" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <button type="button" className="pricing-toggle__cta">
              Choose {p.name}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

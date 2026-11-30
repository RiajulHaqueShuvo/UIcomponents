import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import './WalletCard.css';

interface WalletCardProps {
  holder?: string;
  /** Only the last four digits are ever shown. */
  last4?: string;
  expiry?: string;
  brand?: 'visa' | 'mastercard' | 'amex';
  /** Two gradient colours for the card face. */
  colors?: [string, string];
  /** Tilt toward the pointer. */
  tilt?: boolean;
}

function BrandMark({ brand }: { brand: NonNullable<WalletCardProps['brand']> }) {
  if (brand === 'mastercard') {
    return (
      <svg className="wallet-card__brand" viewBox="0 0 48 30" aria-label="Mastercard">
        <circle cx="17" cy="15" r="12" fill="#eb001b" />
        <circle cx="31" cy="15" r="12" fill="#f79e1b" fillOpacity="0.9" />
      </svg>
    );
  }
  return (
    <span className="wallet-card__brand wallet-card__brand--text" aria-label={brand === 'amex' ? 'American Express' : 'Visa'}>
      {brand === 'amex' ? 'AMEX' : 'VISA'}
    </span>
  );
}

export default function WalletCard({
  holder = 'Riya Rahman',
  last4 = '4821',
  expiry = '08/29',
  brand = 'visa',
  colors = ['#6d28d9', '#0ea5e9'],
  tilt = true,
}: WalletCardProps) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const digits = (last4.replace(/\D/g, '') + '0000').slice(0, 4);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty('--wc-rx', `${(0.5 - y) * 14}deg`);
    ref.current.style.setProperty('--wc-ry', `${(x - 0.5) * 18}deg`);
    ref.current.style.setProperty('--wc-gx', `${x * 100}%`);
    ref.current.style.setProperty('--wc-gy', `${y * 100}%`);
  };

  const reset = () => {
    ref.current?.style.setProperty('--wc-rx', '0deg');
    ref.current?.style.setProperty('--wc-ry', '0deg');
  };

  return (
    <div
      ref={ref}
      className={`wallet-card ${flipped ? 'wallet-card--flipped' : ''}`}
      style={{ '--wc-c1': colors[0], '--wc-c2': colors[1] } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <button
        type="button"
        className="wallet-card__inner"
        aria-pressed={flipped}
        aria-label={flipped ? 'Show card front' : 'Show card back'}
        onClick={() => setFlipped((f) => !f)}
      >
        <span className="wallet-card__face wallet-card__face--front">
          <span className="wallet-card__shine" aria-hidden="true" />
          <span className="wallet-card__top">
            <span className="wallet-card__chip" aria-hidden="true" />
            <svg className="wallet-card__contactless" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 6a8 8 0 0 1 0 12M12 4a12 12 0 0 1 0 16M4 8.5a4.5 4.5 0 0 1 0 7" />
            </svg>
          </span>
          <span className="wallet-card__number" aria-label={`Card ending in ${digits}`}>
            <span aria-hidden="true">••••</span>
            <span aria-hidden="true">••••</span>
            <span aria-hidden="true">••••</span>
            <span>{digits}</span>
          </span>
          <span className="wallet-card__bottom">
            <span>
              <span className="wallet-card__caption">Card holder</span>
              <span className="wallet-card__value">{holder}</span>
            </span>
            <span>
              <span className="wallet-card__caption">Expires</span>
              <span className="wallet-card__value">{expiry}</span>
            </span>
            <BrandMark brand={brand} />
          </span>
        </span>

        <span className="wallet-card__face wallet-card__face--back" aria-hidden={!flipped}>
          <span className="wallet-card__stripe" />
          <span className="wallet-card__sign">
            <span className="wallet-card__sign-strip">{holder}</span>
            <span className="wallet-card__cvv">•••</span>
          </span>
          <span className="wallet-card__note">Demo card · numbers are hidden · tap to flip back</span>
        </span>
      </button>
    </div>
  );
}

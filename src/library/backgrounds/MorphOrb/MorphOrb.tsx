import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import './MorphOrb.css';

interface MorphOrbProps {
  children?: ReactNode;
  /** Three colours that swirl inside the orb. */
  colors?: [string, string, string];
  /** Seconds for one full morph. */
  speed?: number;
  /** Orb size as a share of the smaller side of the box. */
  size?: number;
  /** The orb leans gently toward the pointer. */
  follow?: boolean;
}

export default function MorphOrb({
  children = (
    <div className="morph-orb__copy">
      <p className="morph-orb__eyebrow">New collection</p>
      <h2 className="morph-orb__title">Made to move</h2>
    </div>
  ),
  colors = ['#8b5cf6', '#ec4899', '#22d3ee'],
  speed = 12,
  size = 60,
  follow = true,
}: MorphOrbProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!follow || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mo-x', `${((e.clientX - r.left) / r.width - 0.5) * 40}px`);
    ref.current.style.setProperty('--mo-y', `${((e.clientY - r.top) / r.height - 0.5) * 40}px`);
  };

  const vars = {
    '--mo-1': colors[0],
    '--mo-2': colors[1],
    '--mo-3': colors[2],
    '--mo-speed': `${speed}s`,
    '--mo-size': `${size}`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className="morph-orb"
      style={vars}
      onPointerMove={onMove}
      onPointerLeave={() => {
        ref.current?.style.setProperty('--mo-x', '0px');
        ref.current?.style.setProperty('--mo-y', '0px');
      }}
    >
      <div className="morph-orb__stage" aria-hidden="true">
        <div className="morph-orb__halo" />
        <div className="morph-orb__orb">
          <span className="morph-orb__swirl" />
          <span className="morph-orb__gloss" />
        </div>
      </div>
      <div className="morph-orb__grain" aria-hidden="true" />
      <div className="morph-orb__content">{children}</div>
    </div>
  );
}

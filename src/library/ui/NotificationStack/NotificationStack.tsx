import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './NotificationStack.css';

export interface StackNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  /** Short emoji or letter shown in the icon bubble. */
  icon?: string;
  color?: string;
}

interface NotificationStackProps {
  items?: StackNotification[];
  /** How the stack opens into a list. */
  expandOn?: 'hover' | 'click';
  /** Add a demo notification every few seconds (preview only). */
  demo?: boolean;
  accent?: string;
}

const DEFAULT_ITEMS: StackNotification[] = [
  { id: 'n1', title: 'New order #1042', body: 'Red silk saree × 2 · ৳ 8,400', time: 'now', icon: '🛍️', color: '#f472b6' },
  { id: 'n2', title: 'Payment received', body: 'bKash payment confirmed for #1039', time: '2m', icon: '✓', color: '#34d399' },
  { id: 'n3', title: 'Low stock', body: 'Only 3 left: Indigo cotton kurti', time: '18m', icon: '!', color: '#fbbf24' },
  { id: 'n4', title: 'New review ★★★★★', body: '“Beautiful colour, fast delivery.”', time: '1h', icon: '★', color: '#a78bfa' },
];

const DEMO_POOL: Omit<StackNotification, 'id' | 'time'>[] = [
  { title: 'New follower', body: 'nusrat.designs started following you', icon: '+', color: '#60a5fa' },
  { title: 'Order shipped', body: '#1036 is on its way to Chattogram', icon: '🚚', color: '#38bdf8' },
  { title: 'Message', body: '“Is the blue one still available?”', icon: '💬', color: '#f472b6' },
];

const VISIBLE_STACKED = 3;

export default function NotificationStack({
  items = DEFAULT_ITEMS,
  expandOn = 'hover',
  demo = true,
  accent = '#a78bfa',
}: NotificationStackProps) {
  const [list, setList] = useState(items);
  const [open, setOpen] = useState(false);
  const counter = useRef(0);

  useEffect(() => setList(items), [items]);

  useEffect(() => {
    if (!demo) return;
    const timer = setInterval(() => {
      const next = DEMO_POOL[counter.current % DEMO_POOL.length];
      counter.current += 1;
      setList((l) => [{ ...next, id: `demo-${Date.now()}`, time: 'now' }, ...l].slice(0, 8));
    }, 6000);
    return () => clearInterval(timer);
  }, [demo]);

  const dismiss = (id: string) => setList((l) => l.filter((n) => n.id !== id));
  const hover = expandOn === 'hover';

  return (
    <div
      className={`notification-stack ${open ? 'notification-stack--open' : ''}`}
      style={{ '--ns-accent': accent, '--ns-count': Math.min(list.length, VISIBLE_STACKED) } as CSSProperties}
      onMouseEnter={hover ? () => setOpen(true) : undefined}
      onMouseLeave={hover ? () => setOpen(false) : undefined}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="notification-stack__bar">
        <span className="notification-stack__heading">
          Notifications <span className="notification-stack__badge">{list.length}</span>
        </span>
        <div className="notification-stack__actions">
          {!hover && (
            <button type="button" className="notification-stack__link" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? 'Show less' : 'Show all'}
            </button>
          )}
          {list.length > 0 && (
            <button type="button" className="notification-stack__link" onClick={() => setList([])}>
              Clear
            </button>
          )}
        </div>
      </div>

      <ol className="notification-stack__list" aria-live="polite">
        {list.length === 0 && <li className="notification-stack__empty">You're all caught up.</li>}
        {list.map((n, i) => (
          <li
            key={n.id}
            className="notification-stack__item"
            style={{ '--i': i, zIndex: list.length - i } as CSSProperties}
            aria-hidden={!open && i >= VISIBLE_STACKED ? true : undefined}
          >
            <span className="notification-stack__icon" style={{ background: n.color ?? accent }} aria-hidden="true">
              {n.icon ?? '•'}
            </span>
            <span className="notification-stack__text">
              <span className="notification-stack__title">
                {n.title}
                <time>{n.time}</time>
              </span>
              <span className="notification-stack__body">{n.body}</span>
            </span>
            <button
              type="button"
              className="notification-stack__close"
              aria-label={`Dismiss ${n.title}`}
              tabIndex={open || i === 0 ? 0 : -1}
              onClick={() => dismiss(n.id)}
            >
              ×
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

import { useMemo, useRef, useState, type CSSProperties, type DragEvent, type FormEvent, type KeyboardEvent } from 'react';
import './KanbanBoard.css';

export interface KanbanCard {
  id: string;
  title: string;
  tag?: string;
  date?: string;
  /** Initials shown as avatars, e.g. ['AK', 'MR']. */
  people?: string[];
}

export interface KanbanColumn {
  id: string;
  title: string;
  /** Dot colour next to the column title. */
  color: string;
  /** Cards in this column count as finished (tick + progress). */
  done?: boolean;
  cards: KanbanCard[];
}

interface KanbanBoardProps {
  title?: string;
  subtitle?: string;
  columns?: KanbanColumn[];
  /** Colour of the progress bar and focus rings. */
  accent?: string;
  showProgress?: boolean;
  /** Called after a card moves or is added. */
  onChange?: (columns: KanbanColumn[]) => void;
}

const TAG_COLORS: Record<string, string> = {
  Design: '#a78bfa',
  Bug: '#f87171',
  Feature: '#38bdf8',
  Research: '#fbbf24',
  Docs: '#34d399',
};

const AVATAR_COLORS = ['#f472b6', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#fb923c'];

const DEFAULT_COLUMNS: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    color: '#a1a1aa',
    cards: [
      { id: 'c1', title: 'New landing page layout', tag: 'Design', date: 'Dec 2', people: ['RH', 'NS'] },
      { id: 'c2', title: 'Checkout total rounds wrong', tag: 'Bug', date: 'Nov 29', people: ['TA'] },
      { id: 'c3', title: 'Talk to five returning customers', tag: 'Research', date: 'Dec 5', people: ['RH', 'MK', 'JL'] },
    ],
  },
  {
    id: 'doing',
    title: 'In progress',
    color: '#fbbf24',
    cards: [
      { id: 'c4', title: 'Saved addresses', tag: 'Feature', date: 'Nov 30', people: ['NS', 'TA'] },
      { id: 'c5', title: 'Product photo guidelines', tag: 'Design', date: 'Dec 1', people: ['MK'] },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    color: '#34d399',
    done: true,
    cards: [
      { id: 'c6', title: 'Release notes v2.4', tag: 'Docs', date: 'Nov 25', people: ['JL'] },
      { id: 'c7', title: 'Colour contrast check', tag: 'Design', date: 'Nov 25', people: ['RH', 'NS'] },
    ],
  },
];

let nextId = 0;
const newId = () => `kb-${Date.now().toString(36)}-${nextId++}`;

function avatarColor(initials: string) {
  let h = 0;
  for (const ch of initials) h = (h * 31 + ch.charCodeAt(0)) % AVATAR_COLORS.length;
  return AVATAR_COLORS[h];
}

export default function KanbanBoard({
  title = 'Sprint 12',
  subtitle = 'Shop refresh · ends Dec 6',
  columns: initialColumns = DEFAULT_COLUMNS,
  accent = '#34d399',
  showProgress = true,
  onChange,
}: KanbanBoardProps) {
  const [columns, setColumns] = useState(initialColumns);
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<{ col: string; index: number } | null>(null);
  const [adding, setAdding] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [announce, setAnnounce] = useState('');
  const cardRefs = useRef(new Map<string, HTMLElement>());
  // Enter submits and the input then blurs: add the card only once.
  const committed = useRef(false);

  const total = columns.reduce((n, c) => n + c.cards.length, 0);
  const finished = columns.filter((c) => c.done).reduce((n, c) => n + c.cards.length, 0);
  const percent = total ? Math.round((finished / total) * 100) : 0;
  const team = useMemo(
    () => [...new Set(columns.flatMap((c) => c.cards.flatMap((k) => k.people ?? [])))].slice(0, 4),
    [columns]
  );

  const update = (next: KanbanColumn[]) => {
    setColumns(next);
    onChange?.(next);
  };

  /** Move a card to another column at a position (end when index is omitted). */
  const move = (cardId: string, toCol: string, index?: number) => {
    const from = columns.find((c) => c.cards.some((k) => k.id === cardId));
    const card = from?.cards.find((k) => k.id === cardId);
    if (!from || !card) return;
    const without = columns.map((c) => ({ ...c, cards: c.cards.filter((k) => k.id !== cardId) }));
    const target = without.find((c) => c.id === toCol)!;
    let at = index ?? target.cards.length;
    // Dropping lower in the same column: the card's own old slot is gone.
    if (from.id === toCol && index !== undefined && from.cards.indexOf(card) < index) at -= 1;
    target.cards.splice(Math.max(0, Math.min(at, target.cards.length)), 0, card);
    update(without);
    setAnnounce(`${card.title} moved to ${target.title}`);
    // Keep keyboard focus on the moved card.
    requestAnimationFrame(() => cardRefs.current.get(cardId)?.focus());
  };

  const onDragOverColumn = (e: DragEvent<HTMLElement>, col: string) => {
    if (!dragging) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    // Find the slot under the pointer from the cards' vertical centres.
    const cards = [...e.currentTarget.querySelectorAll<HTMLElement>('[data-card]')];
    const index = cards.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return e.clientY < r.top + r.height / 2;
    });
    const at = index === -1 ? cards.length : index;
    if (over?.col !== col || over.index !== at) setOver({ col, index: at });
  };

  const onDrop = (e: DragEvent<HTMLElement>, col: string) => {
    e.preventDefault();
    if (dragging) move(dragging, col, over?.col === col ? over.index : undefined);
    setDragging(null);
    setOver(null);
  };

  const onCardKey = (e: KeyboardEvent<HTMLElement>, cardId: string, colIndex: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const target = columns[colIndex + step];
    if (!target) return;
    e.preventDefault();
    move(cardId, target.id);
  };

  const addCard = (e: FormEvent, col: string) => {
    e.preventDefault();
    if (committed.current) return;
    committed.current = true;
    const text = draft.trim();
    if (text) {
      update(columns.map((c) => (c.id === col ? { ...c, cards: [...c.cards, { id: newId(), title: text, tag: 'Feature' }] } : c)));
    }
    setDraft('');
    setAdding(null);
  };

  return (
    <section className="kanban-board" style={{ '--kanban-accent': accent } as CSSProperties} aria-label={title}>
      <header className="kanban-board__head">
        <div>
          <h3 className="kanban-board__title">{title}</h3>
          {subtitle && <p className="kanban-board__subtitle">{subtitle}</p>}
        </div>
        {showProgress && (
          <div className="kanban-board__meta">
            <div className="kanban-board__progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Done">
              <span style={{ width: `${percent}%` }} />
            </div>
            <span className="kanban-board__percent">{percent}%</span>
            <div className="kanban-board__team">
              {team.map((p) => (
                <span key={p} className="kanban-board__avatar" style={{ background: avatarColor(p) }}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </header>

      <div className="kanban-board__columns">
        {columns.map((col, colIndex) => (
          <div
            key={col.id}
            className={`kanban-board__column ${over?.col === col.id ? 'kanban-board__column--over' : ''}`}
            onDragOver={(e) => onDragOverColumn(e, col.id)}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null);
            }}
            onDrop={(e) => onDrop(e, col.id)}
          >
            <div className="kanban-board__column-head">
              <span className="kanban-board__dot" style={{ background: col.color }} />
              <span className="kanban-board__column-title">{col.title}</span>
              <span className="kanban-board__count">{col.cards.length}</span>
            </div>

            <ul className="kanban-board__list">
              {col.cards.map((card, i) => (
                <li key={card.id} className="kanban-board__slot">
                  {over?.col === col.id && over.index === i && <div className="kanban-board__marker" />}
                  <article
                    data-card
                    ref={(el) => {
                      if (el) cardRefs.current.set(card.id, el);
                      else cardRefs.current.delete(card.id);
                    }}
                    className={`kanban-board__card ${dragging === card.id ? 'kanban-board__card--dragging' : ''}`}
                    draggable
                    tabIndex={0}
                    aria-label={`${card.title}. ${col.title}. Use left and right arrows to move.`}
                    onDragStart={(e) => {
                      e.dataTransfer.effectAllowed = 'move';
                      e.dataTransfer.setData('text/plain', card.id);
                      setDragging(card.id);
                    }}
                    onDragEnd={() => {
                      setDragging(null);
                      setOver(null);
                    }}
                    onKeyDown={(e) => onCardKey(e, card.id, colIndex)}
                  >
                    <p className="kanban-board__card-title">
                      {col.done && (
                        <svg className="kanban-board__check" viewBox="0 0 16 16" aria-hidden="true">
                          <circle cx="8" cy="8" r="7" />
                          <path d="M5 8.2l2 2 4-4.2" />
                        </svg>
                      )}
                      {card.title}
                    </p>
                    <div className="kanban-board__card-foot">
                      {card.tag && (
                        <span className="kanban-board__tag" style={{ '--tag': TAG_COLORS[card.tag] ?? '#a1a1aa' } as CSSProperties}>
                          {card.tag}
                        </span>
                      )}
                      {card.date && (
                        <span className="kanban-board__date">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="2" y="3" width="12" height="11" rx="2" />
                            <path d="M2 7h12M5 1.5v3M11 1.5v3" />
                          </svg>
                          {card.date}
                        </span>
                      )}
                      <span className="kanban-board__people">
                        {(card.people ?? []).slice(0, 2).map((p) => (
                          <span key={p} className="kanban-board__avatar kanban-board__avatar--sm" style={{ background: avatarColor(p) }}>
                            {p}
                          </span>
                        ))}
                        {(card.people?.length ?? 0) > 2 && (
                          <span className="kanban-board__avatar kanban-board__avatar--sm kanban-board__avatar--more">
                            +{card.people!.length - 2}
                          </span>
                        )}
                      </span>
                    </div>
                  </article>
                </li>
              ))}
              {over?.col === col.id && over.index === col.cards.length && <li className="kanban-board__marker" />}
            </ul>

            {adding === col.id ? (
              <form className="kanban-board__add-form" onSubmit={(e) => addCard(e, col.id)}>
                <input
                  autoFocus
                  value={draft}
                  placeholder="Card title"
                  aria-label={`New card in ${col.title}`}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={(e) => addCard(e, col.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setDraft('');
                      setAdding(null);
                    }
                  }}
                />
              </form>
            ) : (
              <button type="button" className="kanban-board__add" onClick={() => {
                  committed.current = false;
                  setAdding(col.id);
                }}>
                <span aria-hidden="true">+</span> Add card
              </button>
            )}
          </div>
        ))}
      </div>
      <p className="kanban-board__sr" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}

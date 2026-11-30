import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Kanban Board',
  slug: 'kanban-board',
  description:
    'A compact task board: drag cards between columns, add new ones, and watch the progress bar fill. Arrow keys move cards too.',
  isNew: true,
  usage: `const columns = [
  { id: 'todo', title: 'To do', color: '#a1a1aa', cards: [
    { id: '1', title: 'Write the brief', tag: 'Docs', date: 'Dec 2', people: ['RH'] },
  ] },
  { id: 'doing', title: 'In progress', color: '#fbbf24', cards: [] },
  { id: 'done', title: 'Done', color: '#34d399', done: true, cards: [] },
];

<KanbanBoard
  title="Website launch"
  columns={columns}
  onChange={(next) => save(next)}
/>`,
  controls: [
    { prop: 'title', label: 'Title', type: 'text', default: 'Sprint 12' },
    { prop: 'subtitle', label: 'Subtitle', type: 'text', default: 'Shop refresh · ends Dec 6' },
    { prop: 'accent', label: 'Accent', type: 'color', default: '#34d399' },
    { prop: 'showProgress', label: 'Progress bar', type: 'boolean', default: true },
  ],
  props: [
    { name: 'title', type: 'string', default: "'Sprint 12'", description: 'Board heading.' },
    { name: 'subtitle', type: 'string', default: 'demo text', description: 'Small line under the title.' },
    { name: 'columns', type: 'KanbanColumn[]', default: '3 demo columns', description: 'Columns and their cards. A column with done: true counts toward progress and shows ticks.' },
    { name: 'accent', type: 'string', default: "'#34d399'", description: 'Progress bar, drop marker and focus colour.' },
    { name: 'showProgress', type: 'boolean', default: 'true', description: 'Show the progress bar and team avatars.' },
    { name: 'onChange', type: '(columns) => void', default: '-', description: 'Called after a card is moved or added.' },
  ],
};

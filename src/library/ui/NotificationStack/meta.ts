import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Notification Stack',
  slug: 'notification-stack',
  description:
    'Notifications pile up as a neat stack and fan out into a list on hover or click. New ones slide in on top; each can be dismissed.',
  isNew: true,
  usage: `<NotificationStack
  expandOn="click"
  demo={false}
  items={[
    { id: '1', title: 'New order #1042', body: 'Red silk saree × 2', time: 'now', icon: '🛍️', color: '#f472b6' },
    { id: '2', title: 'Payment received', body: 'Order #1039', time: '2m', icon: '✓', color: '#34d399' },
  ]}
/>`,
  controls: [
    { prop: 'expandOn', label: 'Open on', type: 'select', default: 'hover', options: ['hover', 'click'] },
    { prop: 'demo', label: 'Demo: new every 6 s', type: 'boolean', default: true },
    { prop: 'accent', label: 'Accent', type: 'color', default: '#a78bfa' },
  ],
  props: [
    { name: 'items', type: 'StackNotification[]', default: '4 demo items', description: 'id, title, body, time, plus optional icon and color.' },
    { name: 'expandOn', type: "'hover' | 'click'", default: "'hover'", description: 'How the stack opens into a list. Keyboard focus always opens it.' },
    { name: 'demo', type: 'boolean', default: 'true', description: 'Adds a sample notification every 6 seconds. Turn off in real use.' },
    { name: 'accent', type: 'string', default: "'#a78bfa'", description: 'Badge colour and default icon colour.' },
  ],
};

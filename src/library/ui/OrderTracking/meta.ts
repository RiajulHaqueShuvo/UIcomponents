import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Order Tracking',
  slug: 'order-tracking',
  description:
    'A delivery timeline for an order: the line fills up to the current step, done steps get a tick and the current one glows.',
  isNew: true,
  usage: `<OrderTracking
  orderId="BN-20418"
  item="Jamdani saree · Teal"
  current={order.stepIndex}
  steps={[
    { label: 'Order placed', time: 'Nov 26, 10:12', icon: '🧾' },
    { label: 'Shipped', time: 'Nov 27', icon: '🚚' },
    { label: 'Delivered', time: 'Expected Nov 28', icon: '🏠' },
  ]}
/>`,
  controls: [
    { prop: 'current', label: 'Current step', type: 'number', default: 2, min: 0, max: 4 },
    { prop: 'orderId', label: 'Order ID', type: 'text', default: 'BN-20418' },
    { prop: 'item', label: 'Item', type: 'text', default: 'Jamdani saree · Teal' },
    { prop: 'accent', label: 'Accent', type: 'color', default: '#38bdf8' },
  ],
  props: [
    { name: 'orderId', type: 'string', default: "'BN-20418'", description: 'Shown after #.' },
    { name: 'item', type: 'string', default: 'demo item', description: 'What was ordered.' },
    { name: 'current', type: 'number', default: '2', description: 'Index of the step the order is at (0 = first).' },
    { name: 'steps', type: 'TrackingStep[]', default: '5 demo steps', description: 'label, time and an emoji icon for each step.' },
    { name: 'accent', type: 'string', default: "'#38bdf8'", description: 'Line and node colour.' },
  ],
};

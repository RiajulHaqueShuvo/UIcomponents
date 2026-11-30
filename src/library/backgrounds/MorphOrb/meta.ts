import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Morph Orb',
  slug: 'morph-orb',
  description:
    'A glowing liquid orb that keeps changing shape while colours swirl inside it. Leans toward the pointer. Pure CSS, no canvas.',
  isNew: true,
  stage: 'fill',
  usage: `<section style={{ height: 560 }}>
  <MorphOrb colors={['#f59e0b', '#ef4444', '#ec4899']} speed={10}>
    <h1>Your headline</h1>
  </MorphOrb>
</section>`,
  controls: [
    { prop: 'colors', label: 'Colours (3)', type: 'colorList', default: ['#8b5cf6', '#ec4899', '#22d3ee'], min: 3, max: 3 },
    { prop: 'speed', label: 'Morph time', type: 'number', default: 12, min: 3, max: 30, unit: 's' },
    { prop: 'size', label: 'Orb size', type: 'number', default: 60, min: 30, max: 90, unit: '%' },
    { prop: 'follow', label: 'Follow pointer', type: 'boolean', default: true },
  ],
  props: [
    { name: 'children', type: 'ReactNode', default: 'demo headline', description: 'Content on top of the orb.' },
    { name: 'colors', type: '[string, string, string]', default: '[violet, pink, cyan]', description: 'Colours inside the orb and its glow.' },
    { name: 'speed', type: 'number', default: '12', description: 'Seconds for one morph cycle.' },
    { name: 'size', type: 'number', default: '60', description: 'Orb size, % of the smaller side of the box.' },
    { name: 'follow', type: 'boolean', default: 'true', description: 'Orb drifts toward the pointer.' },
  ],
};

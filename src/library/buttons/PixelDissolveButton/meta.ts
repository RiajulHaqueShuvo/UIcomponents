import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Pixel Dissolve Button',
  slug: 'pixel-dissolve-button',
  description:
    'Click and the button breaks into pixels that scatter from the click point, then they fly back to rebuild it with a success label.',
  isNew: true,
  usage: `<PixelDissolveButton doneLabel="Added ✓" onClick={addToCart}>
  Add to cart
</PixelDissolveButton>`,
  controls: [
    { prop: 'children', label: 'Label', type: 'text', default: 'Send message' },
    { prop: 'doneLabel', label: 'Done label', type: 'text', default: 'Sent ✓' },
    { prop: 'color', label: 'Colour', type: 'color', default: '#6366f1' },
    { prop: 'pixelSize', label: 'Pixel size', type: 'number', default: 8, min: 4, max: 16, unit: 'px' },
  ],
  props: [
    { name: 'children', type: 'ReactNode', default: "'Send message'", description: 'Button label.' },
    { name: 'doneLabel', type: 'string', default: "'Sent ✓'", description: 'Label after the pixels rebuild the button.' },
    { name: 'color', type: 'string', default: "'#6366f1'", description: 'Button and pixel colour.' },
    { name: 'pixelSize', type: 'number', default: '8', description: 'Pixel size in px (grows automatically on large buttons).' },
    { name: 'onClick', type: '(e) => void', default: '-', description: 'Your click handler; runs right away.' },
  ],
};

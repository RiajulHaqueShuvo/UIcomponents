import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Slice Rise Text',
  slug: 'slice-rise-text',
  description:
    'Each letter is cut into horizontal strips that rise into place one after another, flashing a colour as they settle.',
  isNew: true,
  usage: `<SliceRiseText text="New season" slices={4} flash="#f472b6" as="h1" />`,
  controls: [
    { prop: 'text', label: 'Text', type: 'text', default: 'Slice by slice' },
    { prop: 'slices', label: 'Slices per letter', type: 'number', default: 3, min: 1, max: 6 },
    { prop: 'delay', label: 'Delay per letter', type: 'number', default: 45, min: 0, max: 200, step: 5, unit: 'ms' },
    { prop: 'duration', label: 'Rise time', type: 'number', default: 0.7, min: 0.2, max: 2, step: 0.1, unit: 's' },
    { prop: 'color', label: 'Colour', type: 'color', default: '#fafafa' },
    { prop: 'flash', label: 'Flash colour', type: 'color', default: '#a78bfa' },
  ],
  props: [
    { name: 'text', type: 'string', default: "'Slice by slice'", description: 'The text to animate.' },
    { name: 'slices', type: 'number', default: '3', description: 'Strips per letter (1–6).' },
    { name: 'delay', type: 'number', default: '45', description: 'Milliseconds between letters.' },
    { name: 'duration', type: 'number', default: '0.7', description: 'Seconds for one strip to rise.' },
    { name: 'color', type: 'string', default: "'#fafafa'", description: 'Final text colour.' },
    { name: 'flash', type: 'string', default: "'#a78bfa'", description: 'Colour while the strips are moving.' },
    { name: 'as', type: 'ElementType', default: "'h2'", description: 'HTML tag to render.' },
  ],
};

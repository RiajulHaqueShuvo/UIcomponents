import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Runway Lookbook',
  slug: 'runway-lookbook',
  description:
    'A fashion lookbook on a runway: scroll and each outfit walks to the front while the next ones wait, blurred, further back. The look number rolls and the shop column shows what she wears.',
  isNew: true,
  stage: 'fill',
  usage: `<section style={{ height: 640 }}>
  <RunwayLookbook
    season="Puja Collection 2026"
    startNumber={1}
    looks={[
      {
        image: '/looks/red-saree.jpg',
        title: 'Red Banarasi saree',
        items: [{ name: 'Banarasi silk saree', price: 18500 }, { name: 'Gold jhumka', price: 2400 }],
      },
      // …one entry per look (portrait photos work best)
    ]}
  />
</section>`,
  controls: [
    { prop: 'season', label: 'Season title', type: 'text', default: 'Eid & Wedding 2026' },
    { prop: 'startNumber', label: 'First look number', type: 'number', default: 21, min: 1, max: 90 },
    { prop: 'currency', label: 'Currency', type: 'select', default: '৳', options: ['৳', '$', '€', '£', '₹'] },
    { prop: 'accent', label: 'Accent', type: 'color', default: '#b4232c' },
    { prop: 'showProducts', label: 'Shop column', type: 'boolean', default: true },
  ],
  props: [
    { name: 'looks', type: 'Look[]', default: '6 demo looks', description: 'image (portrait photo), title, items: { name, price }[].' },
    { name: 'season', type: 'string', default: "'Eid & Wedding 2026'", description: 'Heading at the top left.' },
    { name: 'intro', type: 'string', default: 'demo text', description: 'Short text under the heading.' },
    { name: 'startNumber', type: 'number', default: '21', description: 'Number of the first look.' },
    { name: 'currency', type: 'string', default: "'৳'", description: 'Sign before prices.' },
    { name: 'accent', type: 'string', default: "'#b4232c'", description: 'Add-to-bag and total colour.' },
    { name: 'showProducts', type: 'boolean', default: 'true', description: 'Show the shop column.' },
  ],
};

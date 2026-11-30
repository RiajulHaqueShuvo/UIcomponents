import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Wallet Card',
  slug: 'wallet-card',
  description:
    'A payment card with a chip, light reflection and 3D tilt that flips to its back on click. Only the last four digits are shown.',
  isNew: true,
  usage: `<WalletCard
  holder="Riya Rahman"
  last4="4821"
  expiry="08/29"
  brand="mastercard"
  colors={['#0f766e', '#22d3ee']}
/>`,
  controls: [
    { prop: 'holder', label: 'Card holder', type: 'text', default: 'Riya Rahman' },
    { prop: 'last4', label: 'Last 4 digits', type: 'text', default: '4821' },
    { prop: 'expiry', label: 'Expires', type: 'text', default: '08/29' },
    { prop: 'brand', label: 'Brand', type: 'select', default: 'visa', options: ['visa', 'mastercard', 'amex'] },
    { prop: 'colors', label: 'Colours (2)', type: 'colorList', default: ['#6d28d9', '#0ea5e9'], min: 2, max: 2 },
    { prop: 'tilt', label: '3D tilt', type: 'boolean', default: true },
  ],
  props: [
    { name: 'holder', type: 'string', default: "'Riya Rahman'", description: 'Name on the card.' },
    { name: 'last4', type: 'string', default: "'4821'", description: 'Last four digits. Never pass a full card number.' },
    { name: 'expiry', type: 'string', default: "'08/29'", description: 'MM/YY.' },
    { name: 'brand', type: "'visa' | 'mastercard' | 'amex'", default: "'visa'", description: 'Logo in the corner.' },
    { name: 'colors', type: '[string, string]', default: '[violet, sky]', description: 'Gradient colours of the card.' },
    { name: 'tilt', type: 'boolean', default: 'true', description: 'Tilt toward the mouse.' },
  ],
};

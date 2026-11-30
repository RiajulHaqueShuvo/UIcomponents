import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Pricing Toggle',
  slug: 'pricing-toggle',
  description:
    'Monthly / yearly pricing plans: a springy switch, prices that count to their new value, and a highlighted “most popular” plan.',
  isNew: true,
  usage: `<PricingToggle
  currency="৳"
  yearlyDiscount={25}
  plans={[
    { name: 'Basic', monthly: 499, blurb: 'For one shop', features: ['100 products', 'Email support'] },
    { name: 'Plus', monthly: 999, blurb: 'Most shops', features: ['Unlimited products', 'Priority support'], highlight: true },
  ]}
/>`,
  controls: [
    { prop: 'yearlyDiscount', label: 'Yearly discount', type: 'number', default: 20, min: 0, max: 50, unit: '%' },
    { prop: 'defaultYearly', label: 'Start on yearly', type: 'boolean', default: false },
    { prop: 'currency', label: 'Currency', type: 'select', default: '$', options: ['$', '€', '£', '৳', '₹'] },
    { prop: 'accent', label: 'Accent', type: 'color', default: '#8b5cf6' },
  ],
  props: [
    { name: 'plans', type: 'Plan[]', default: '3 demo plans', description: 'name, monthly price, blurb, features; highlight: true marks one plan.' },
    { name: 'yearlyDiscount', type: 'number', default: '20', description: 'Percent off when billed yearly.' },
    { name: 'defaultYearly', type: 'boolean', default: 'false', description: 'Start on the yearly tab.' },
    { name: 'currency', type: 'string', default: "'$'", description: 'Currency sign before prices.' },
    { name: 'accent', type: 'string', default: "'#8b5cf6'", description: 'Switch, highlight and tick colour.' },
  ],
};

import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Weather Widget',
  slug: 'weather-widget',
  description:
    'A weather card with animated CSS icons (sun, clouds, rain, storm, snow), a background that matches the sky, °C/°F switch and an hourly strip.',
  isNew: true,
  usage: `// Pass real data from your weather API.
<WeatherWidget
  city="Dhaka"
  condition="rainy"
  temperature={26}
  humidity={88}
  wind={18}
  hourly={[
    { hour: 'Now', condition: 'rainy', temp: 26 },
    { hour: '15', condition: 'storm', temp: 25 },
  ]}
/>`,
  controls: [
    { prop: 'city', label: 'City', type: 'text', default: 'Chattogram' },
    { prop: 'condition', label: 'Weather', type: 'select', default: 'sunny', options: ['sunny', 'cloudy', 'rainy', 'storm', 'snow'] },
    { prop: 'temperature', label: 'Temperature', type: 'number', default: 29, min: -20, max: 45, unit: '°C' },
    { prop: 'unit', label: 'Unit', type: 'select', default: 'C', options: ['C', 'F'] },
  ],
  props: [
    { name: 'city', type: 'string', default: "'Chattogram'", description: 'Place name.' },
    { name: 'condition', type: "'sunny' | 'cloudy' | 'rainy' | 'storm' | 'snow'", default: "'sunny'", description: 'Sets the icon and background.' },
    { name: 'temperature', type: 'number', default: '29', description: 'Current temperature in °C.' },
    { name: 'unit', type: "'C' | 'F'", default: "'C'", description: 'Start unit; visitors can switch.' },
    { name: 'hourly', type: 'HourForecast[]', default: '6 demo hours', description: 'hour, condition and temp (°C). The first one follows the current values.' },
    { name: 'humidity', type: 'number', default: '72', description: 'Percent.' },
    { name: 'wind', type: 'number', default: '14', description: 'km/h.' },
  ],
};

import { useEffect, useState } from 'react';
import './WeatherWidget.css';

export type Condition = 'sunny' | 'cloudy' | 'rainy' | 'storm' | 'snow';

export interface HourForecast {
  hour: string;
  condition: Condition;
  /** Temperature in °C. */
  temp: number;
}

interface WeatherWidgetProps {
  city?: string;
  condition?: Condition;
  /** Current temperature in °C (converted when unit is °F). */
  temperature?: number;
  unit?: 'C' | 'F';
  hourly?: HourForecast[];
  humidity?: number;
  wind?: number;
}

const LABELS: Record<Condition, string> = {
  sunny: 'Sunny',
  cloudy: 'Cloudy',
  rainy: 'Light rain',
  storm: 'Thunderstorm',
  snow: 'Snow',
};

const DEFAULT_HOURLY: HourForecast[] = [
  { hour: 'Now', condition: 'sunny', temp: 29 },
  { hour: '13', condition: 'sunny', temp: 31 },
  { hour: '14', condition: 'cloudy', temp: 30 },
  { hour: '15', condition: 'rainy', temp: 27 },
  { hour: '16', condition: 'storm', temp: 26 },
  { hour: '17', condition: 'cloudy', temp: 27 },
];

const toUnit = (c: number, unit: 'C' | 'F') => Math.round(unit === 'F' ? c * 1.8 + 32 : c);

/** The animated weather picture (pure CSS shapes). */
export function WeatherIcon({ condition, small = false }: { condition: Condition; small?: boolean }) {
  return (
    <span className={`weather-icon weather-icon--${condition} ${small ? 'weather-icon--sm' : ''}`} aria-hidden="true">
      {(condition === 'sunny' || condition === 'cloudy') && <span className="weather-icon__sun" />}
      {condition !== 'sunny' && <span className="weather-icon__cloud" />}
      {condition === 'cloudy' && <span className="weather-icon__cloud weather-icon__cloud--back" />}
      {(condition === 'rainy' || condition === 'storm') && (
        <span className="weather-icon__drops">
          <i />
          <i />
          <i />
        </span>
      )}
      {condition === 'storm' && <span className="weather-icon__bolt" />}
      {condition === 'snow' && (
        <span className="weather-icon__flakes">
          <i />
          <i />
          <i />
        </span>
      )}
    </span>
  );
}

export default function WeatherWidget({
  city = 'Chattogram',
  condition = 'sunny',
  temperature = 29,
  unit: initialUnit = 'C',
  hourly = DEFAULT_HOURLY,
  humidity = 72,
  wind = 14,
}: WeatherWidgetProps) {
  const [unit, setUnit] = useState(initialUnit);
  useEffect(() => setUnit(initialUnit), [initialUnit]);

  const hours = hourly.map((h, i) => (i === 0 ? { ...h, condition, temp: temperature } : h));
  const temps = hours.map((h) => h.temp);
  const high = Math.max(...temps);
  const low = Math.min(...temps);

  return (
    <article className={`weather-widget weather-widget--${condition}`} aria-label={`Weather in ${city}`}>
      <header className="weather-widget__head">
        <div>
          <h3 className="weather-widget__city">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 15s5-4.6 5-8.5a5 5 0 1 0-10 0C3 10.4 8 15 8 15z" />
              <circle cx="8" cy="6.5" r="1.8" />
            </svg>
            {city}
          </h3>
          <p className="weather-widget__cond">{LABELS[condition]}</p>
        </div>
        <div className="weather-widget__units" role="radiogroup" aria-label="Temperature unit">
          {(['C', 'F'] as const).map((u) => (
            <button key={u} type="button" role="radio" aria-checked={unit === u} onClick={() => setUnit(u)}>
              °{u}
            </button>
          ))}
        </div>
      </header>

      <div className="weather-widget__now">
        <WeatherIcon condition={condition} />
        <p className="weather-widget__temp">
          {toUnit(temperature, unit)}
          <span>°{unit}</span>
        </p>
      </div>

      <dl className="weather-widget__stats">
        <div>
          <dt>High / Low</dt>
          <dd>
            {toUnit(high, unit)}° / {toUnit(low, unit)}°
          </dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{unit === 'F' ? `${Math.round(wind * 0.621)} mph` : `${wind} km/h`}</dd>
        </div>
      </dl>

      <ol className="weather-widget__hours">
        {hours.map((h) => (
          <li key={h.hour}>
            <span className="weather-widget__hour">{h.hour}</span>
            <WeatherIcon condition={h.condition} small />
            <span className="weather-widget__hour-temp">{toUnit(h.temp, unit)}°</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

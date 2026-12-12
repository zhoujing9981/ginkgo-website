import type { ReactNode } from 'react'
import { useId } from 'react'
import { lifecycle } from '../content/methodology'
import { sectors, sharedDimensions } from '../content/consulting'

function Figure({ title, description, label = 'Conceptual illustration', children, className = '' }: {
  title: string; description: string; label?: string; children: ReactNode; className?: string
}) {
  const id = useId()
  return <figure className={`figure ${className}`} aria-labelledby={id}>
    {children}
    <figcaption id={id}><span>{label}</span><strong>{title}</strong><p>{description}</p></figcaption>
  </figure>
}

const networkPaths = [
  'M12 44H260 M52 44L80 17H156L187 44 M111 44L142 68H225',
  'M12 44H64L109 15H199L256 45 M64 44L109 72H196L232 45 M153 15V72 M199 15L232 45',
  'M12 45H101L145 14H247 M101 45L145 74H247 M145 14V74 M145 45H219L251 24 M189 74V45',
]
const networkNodes = [
  [[12, 44], [52, 44], [111, 44], [187, 44], [260, 44], [80, 17], [156, 17], [225, 68]],
  [[12, 44], [64, 44], [109, 15], [153, 15], [199, 15], [109, 72], [153, 72], [196, 72], [232, 45], [256, 45]],
  [[12, 45], [101, 45], [145, 14], [145, 45], [145, 74], [189, 45], [189, 74], [247, 14], [247, 74], [251, 24]],
]

function Network({ index }: { index: number }) {
  const id = useId()
  return <svg className="network-svg" viewBox="0 0 272 88" aria-hidden="true">
    <defs><pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#c8d7ce" /></pattern></defs>
    <rect width="272" height="88" fill={`url(#${id})`} />
    <path d={networkPaths[index]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    {networkNodes[index].map(([x, y], i) => <circle key={`${x}-${y}`} cx={x} cy={y} r={i === 1 || i === 4 ? 4.8 : 3.2} fill={i === 1 || i === 4 ? '#b58a42' : '#fff'} stroke="currentColor" strokeWidth="1.45" />)}
  </svg>
}

export function HeroNetworks() {
  return <Figure title="Infrastructure network topology" description="Three conceptual network structures with distinct connectivity patterns." className="hero-figure">
    <div className="network-stack">
      {sectors.map(({ name, focus }, index) => <div className="network-row" key={name}>
        <div><span className="network-index">0{index + 1}</span><strong>{name}</strong><small>{focus}</small></div>
        <Network index={index} />
      </div>)}
    </div>
  </Figure>
}

export function CrossSectorFigure() {
  return <figure className="cross-sector">
    <div className="sector-row">{sectors.map(({ name }) => <div key={name}>{name}</div>)}</div>
    <svg className="cross-connector" viewBox="0 0 600 43" preserveAspectRatio="none" aria-hidden="true">
      <path d="M100 0V17H500V0 M300 0V43" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      <circle cx="300" cy="17" r="4" fill="#b58a42" />
    </svg>
    <div className="dimensions">{sharedDimensions.map(({ title, text }) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
    <figcaption><span>Conceptual illustration</span><strong>Engineering-Driven Machine Learning</strong><p>A unified analytical approach across infrastructure networks.</p></figcaption>
  </figure>
}

const iconPaths = {
  gis: 'M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3zM9 4v13m6-10v13',
  scada: 'M3 4v16h18M4 14h4l3-6 4 8 3-5h3',
  geocoding: 'M12 13s4-4 4-6a4 4 0 0 0-8 0c0 2 4 6 4 6zM12 7h.01M8 14l-5 3v3h18v-3l-5-3',
  graph: 'M8 6l8 3m-8-1 1 8m3 2 5-5M7 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM9 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
}

export function AnalyticsIcon({ kind }: { kind: keyof typeof iconPaths }) {
  return <svg className="analytics-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={iconPaths[kind]} fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

const syntheticForecast = [5.4, 5.5, 5.6, 5.5, 5.8, 5.9, 6.4, 6.8, 6.6, 6.2, 5.9, 5.8]
const syntheticObserved = [5.4, 5.7, 5.4, 5.5, 5.9, 6.0, 7.4, 10.6, 8.4, 6.3, 5.8, 5.6]

export function ForecastFigure({ extreme = false }: { extreme?: boolean }) {
  const forecast = extreme ? syntheticForecast : [5.1, 5.2, 5.3, 5.5, 5.8, 6.1, 6.4, 6.7, 7.2, 7.8, 8.3, 8.7]
  const x = (i: number) => 37 + i * 27
  const y = (value: number) => 165 - (value - 4) * 20
  const points = (series: number[]) => series.map((value, i) => `${x(i)},${y(value)}`).join(' ')
  const band = [
    ...forecast.map((v, i) => `${x(i)},${y(v + (extreme ? 0.55 : 0.35 + i * 0.065))}`),
    ...forecast.map((v, i) => `${x(i)},${y(v - (extreme ? 0.55 : 0.35 + i * 0.065))}`).reverse(),
  ].join(' ')
  return <Figure className="chart-figure" label="Illustrative example · Synthetic data" title={extreme ? 'A model can miss the peak' : 'Demand forecast and uncertainty'} description={extreme ? 'Predicted and observed demand are similar on typical days. During the illustrative extreme event, observed demand exceeds the forecast and its interval.' : 'The illustrative prediction interval widens over the forecast horizon as uncertainty increases.'}>
    <div className="chart-title">Daily demand <span>ML/day</span></div>
    <svg className="forecast-svg" viewBox="0 0 355 200" aria-hidden="true">
      {extreme && <rect x={x(6) - 10} y="18" width="75" height="147" fill="#fbf3e4" />}
      {[4, 6, 8, 10].map((value) => <g key={value}><path d={`M37 ${y(value)}H334`} stroke="#d5dde3" /><text x="30" y={y(value) + 4} textAnchor="end">{value}</text></g>)}
      <polygon points={band} fill="#dce9e1" />
      <polyline points={points(forecast)} fill="none" stroke="#246044" strokeWidth="2.2" strokeDasharray="5 4" />
      {extreme && <>
        <polyline points={points(syntheticObserved)} fill="none" stroke="#17251d" strokeWidth="2.2" />
        <circle cx={x(7)} cy={y(syntheticObserved[7])} r="4" fill="#b58a42" stroke="#17251d" />
        <text x={x(7) + 8} y={y(syntheticObserved[7]) - 6}>Extreme event</text>
      </>}
      {[0, 3, 7, 11].map((i) => <text key={i} x={x(i)} y="183" textAnchor="middle">Day {i + 1}</text>)}
    </svg>
    <div className="chart-legend">{extreme && <span className="observed">Observed</span>}<span className="forecast">Forecast</span><span className="interval">Prediction interval</span></div>
  </Figure>
}

export function DataIntegrationFigure() {
  return <Figure title="From separate records to an analytical dataset" description="Preserve source records and provenance while resolving timestamp, location, and asset-identifier differences.">
    <div className="integration-flow">
      <div><strong>Source records</strong><span>GIS layers, telemetry, asset registers, and weather</span></div>
      <div><strong>Reconciliation</strong><span>Align time, units, and identifiers. Review ambiguous matches.</span></div>
      <div><strong>Validated dataset</strong><span>Link measurements to assets and record remaining uncertainty.</span></div>
    </div>
  </Figure>
}

export function Lifecycle({ compact = false }: { compact?: boolean }) {
  const marker = useId()
  return <figure className="lifecycle">
    <ol>{lifecycle.map(({ title, short, text }, index) => <li key={title}>
      <span className="stage-number">0{index + 1}</span>
      <strong>{compact ? short : title}</strong>
      {!compact && <p>{text}</p>}
    </li>)}</ol>
    <svg className="lifecycle-feedback" viewBox="0 0 600 45" preserveAspectRatio="none" aria-hidden="true">
      <defs><marker id={marker} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="currentColor" /></marker></defs>
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M350 0V16H150V1" markerEnd={`url(#${marker})`} />
        <path d="M250 16V1" markerEnd={`url(#${marker})`} />
        <path d="M550 0V33H50V1" strokeDasharray="4 3" markerEnd={`url(#${marker})`} />
      </g>
    </svg>
    <figcaption><span aria-hidden="true">↶</span> Validation feeds back into data assessment and modeling. Monitoring can reopen the problem definition.</figcaption>
  </figure>
}

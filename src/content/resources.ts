import type { ComponentType } from 'react'

export type Article = {
  slug: string
  title: string
  description: string
  author: string
  date: string
  category: string
  body: string
  related?: readonly string[]
  figures?: Readonly<Record<string, ComponentType>>
}

export const articles: readonly Article[] = []

export const topics = [
  'Why RMSE Is Not Enough for Infrastructure Forecasting',
  'Forecasting Water Demand for Long-Term Resource Planning',
  'Understanding Peak Demand Under Extreme Weather',
  'Integrating GIS and SCADA Data',
  'Graph-Based Machine Learning for Infrastructure Networks',
]

export const applications = [
  { title: 'Forecast Evaluation Tool', summary: 'Compare forecast error, bias, peak performance, and interval coverage.' },
  { title: 'Demand Forecasting Explorer', summary: 'Explore how demand assumptions change long-term scenarios.' },
  { title: 'Model Sensitivity Explorer', summary: 'Identify the inputs and assumptions that drive analytical results.' },
  { title: 'Time-Series Analytics Tool', summary: 'Examine trends, missing observations, and changes in operational measurements.' },
  { title: 'Network Analytics Tool', summary: 'Explore topology, connectivity, and network-level relationships.' },
  { title: 'Engineering Document Assistant', summary: 'Explore human-supervised use of technical documents and references.' },
].map((app) => ({ ...app, status: 'Planned' as const }))

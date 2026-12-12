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
  { photo: 'night', title: 'Why RMSE Is Not Enough for Infrastructure Forecasting' },
  { photo: 'water-800', title: 'Forecasting Water Demand for Long-Term Resource Planning' },
  { photo: 'winter', title: 'Understanding Peak Demand Under Extreme Weather' },
  { photo: 'plant', title: 'Integrating GIS and SCADA Data' },
  { photo: 'tracks', title: 'Graph-Based Machine Learning for Infrastructure Networks' },
]

export const applications = [
  { photo: 'power-800', title: 'Forecast Evaluation Tool', summary: 'Compare forecast error, bias, peak performance, and interval coverage.' },
  { photo: 'city', title: 'Demand Forecasting Explorer', summary: 'Explore how demand assumptions change long-term scenarios.' },
  { photo: 'solar', title: 'Model Sensitivity Explorer', summary: 'Identify the inputs and assumptions that drive analytical results.' },
  { photo: 'wind', title: 'Time-Series Analytics Tool', summary: 'Examine trends, missing observations, and changes in operational measurements.' },
  { photo: 'tracks', title: 'Network Analytics Tool', summary: 'Explore topology, connectivity, and network-level relationships.' },
  { photo: 'plans', title: 'Engineering Document Assistant', summary: 'Explore human-supervised use of technical documents and references.' },
].map((app) => ({ ...app, status: 'Planned' as const }))

export const company = {
  name: 'Ginkgo Lab LLC',
  headline: 'Data Science with an Engineering Mindset.',
  value: 'Engineering-driven machine learning for infrastructure, complex networks, and long-term decision-making.',
  mindset: 'We start with the decision an engineer has to make. What limits the system, and what happens if the model is wrong?',
  scope: 'Our experience in rail, electric power, and water planning informs how we approach other infrastructure systems with shared capacity limits, connected assets, or long planning horizons.',
  statement: 'Grounded in engineering. Driven by data. Built for reliability.',
  experience: 'The owner’s professional experience spans railway networks, electric power delivery, and water resources planning.',
  email: '',
  logo: '/images/brand/Ginkgo-lab-logo.png',
} as const

export const routes = [
  { path: '/', label: 'Home', title: 'Infrastructure Data Science & Machine Learning Consulting | Ginkgo Lab', description: 'Infrastructure data science consulting grounded in engineering judgment, physical constraints, and the consequences of forecast errors.' },
  { path: '/industries', label: 'Industries', title: 'Infrastructure Planning Across Industries | Ginkgo Lab', description: 'Forecasting, model validation, and infrastructure data science for utilities, municipalities, transportation agencies, and engineering teams.' },
  { path: '/capabilities', label: 'Services', title: 'Infrastructure Analytics & Forecasting Services | Ginkgo Lab', description: 'Explore services for demand forecasting, GIS and SCADA data integration, machine learning, and independent model validation.' },
  { path: '/infrastructure-machine-learning', label: 'Infrastructure ML', title: 'Why Infrastructure Machine Learning Is Different | Ginkgo Lab', description: 'Explore how physical constraints, network dependencies, data quality, extreme events, and long-term reliability shape machine learning for infrastructure systems.' },
  { path: '/philosophy', label: 'Our Approach', title: 'Engineering-Driven Machine Learning | Ginkgo Lab', description: 'Learn how physical limits, the consequences of error, and long-term maintenance guide our work in infrastructure data science.' },
  { path: '/insights', label: 'Technical Insights', title: 'Infrastructure Data Science Insights | Ginkgo Lab', description: 'Technical notes and research topics in infrastructure forecasting, operational data, and model validation.' },
  { path: '/lab', label: 'Ginkgo AI Lab', title: 'Infrastructure Analytics Tools | Ginkgo AI Lab', description: 'Explore planned tools for forecast evaluation, scenario analysis, time series, and infrastructure analytics.' },
  { path: '/about', label: 'About', title: 'About Ginkgo Lab LLC', description: 'Meet an engineering-driven data science consultancy informed by professional experience in rail, electric power, and water resources planning.' },
  { path: '/contact', label: 'Contact', title: 'Contact Ginkgo Lab LLC', description: 'Discuss a forecasting, data integration, independent model validation, or infrastructure analytics engagement.' },
] as const

export const notFound = {
  path: '/404', label: 'Page Not Found', title: 'Page Not Found | Ginkgo Lab', description: 'The requested Ginkgo Lab page could not be found.',
} as const

export type SiteRoute = (typeof routes)[number] | typeof notFound

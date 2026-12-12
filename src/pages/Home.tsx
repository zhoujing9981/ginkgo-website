import { advantages, principles, themes } from '../content/methodology'
import { analytics, customers, services } from '../content/consulting'
import { company } from '../content/site'
import { AnalyticsIcon, CrossSectorFigure, ForecastFigure, HeroNetworks, Lifecycle } from '../components/Figures'
import { ButtonLink, ContactCTA, TextLink } from '../components/Layout'

export function Home() {
  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Infrastructure data science</p>
          <h1>{company.headline}</h1>
          <p className="lede">{company.value}</p>
          <p className="hero-sectors">{company.sectors}</p>
          <div className="actions">
            <ButtonLink to="/philosophy">Explore Our Approach</ButtonLink>
            <ButtonLink to="/contact" secondary>Discuss Your Project</ButtonLink>
          </div>
        </div>
        <HeroNetworks />
      </div>
    </section>

    <section className="section" aria-labelledby="experience">
      <div className="container">
        <p className="eyebrow">Cross-sector infrastructure experience</p>
        <div className="section-lead">
          <h2 id="experience">Different Networks.<br />Shared Engineering Challenges.</h2>
          <p>{company.experience} Each sector follows different physical principles. Across them, planners face related questions about data quality, demand, capacity, and reliability.</p>
        </div>
        <CrossSectorFigure />
        <div className="analytics-header"><h3>Specialized Infrastructure Analytics</h3><TextLink to="/industries">Explore Industries</TextLink></div>
        <div className="analytics-grid">
          {analytics.map(({ id, title, summary }) => <a className="analytics-card" href={`/infrastructure-machine-learning#${id}`} key={id}>
            <AnalyticsIcon kind={id} /><h4>{title}</h4><p>{summary}</p>
          </a>)}
        </div>
      </div>
    </section>

    <section className="section tint">
      <div className="container split feature-grid">
        <div>
          <p className="eyebrow">Technical feature</p>
          <h2>Why Infrastructure Machine Learning Is Different</h2>
          <p>Infrastructure models inform decisions about physical systems and investments. Their usefulness depends on how they handle real operating conditions, including the rare events that can drive capacity decisions.</p>
          <ul className="theme-list">{themes.map(({ title }) => <li key={title}>{title}</li>)}</ul>
          <ButtonLink to="/infrastructure-machine-learning">Explore Infrastructure Machine Learning</ButtonLink>
        </div>
        <ForecastFigure extreme />
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-lead"><h2>Who We Help</h2><p>Analytical support for small and midsized infrastructure decision-makers and the engineering teams that advise them.</p></div>
        <div className="card-grid four">
          {[['Independent Utilities', 'Forecast water, electric, or gas demand and understand the risk around peak conditions.', customers[0].id],
            ['Cities & Municipalities', 'Evaluate growth scenarios and long-term infrastructure needs.', customers[1].id],
            ['Transportation Agencies', 'Understand network performance, mobility demand, and capacity constraints.', customers[2].id],
            ['Engineering Consulting Firms', 'Add specialized analysis, forecasting, or independent model review to an engineering study.', customers[6].id]].map(([title, text, id]) =>
              <div className="simple-card" key={id}><h3>{title}</h3><p>{text}</p><TextLink to={`/industries#${id}`}>Planning needs</TextLink></div>)}
        </div>
        <div className="analytics-header"><h3>Consulting Capabilities</h3><TextLink to="/capabilities">Explore all services</TextLink></div>
        <div className="service-links">{[services[1], services[0], services[3], services[2], services[4], services[5]].map(({ id, title }) => <TextLink key={id} to={`/capabilities#${id}`}>{id === 'validation' ? 'Independent Model Validation' : title}</TextLink>)}</div>
      </div>
    </section>

    <section className="section tint">
      <div className="container">
        <div className="section-lead"><h2>Our Engineering Approach</h2><p>Start with the physical system and the decision. Build evidence through validation and plan for the full life of the model.</p></div>
        <div className="card-grid three">{advantages.map(({ title, text }) => <div className="lined-card" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
        <h3 className="subsection-heading">Engineering Philosophy</h3>
        <div className="principle-strip">{principles.map(({ title }, i) => <div key={title}><span>0{i + 1}</span><strong>{title}</strong></div>)}</div>
        <h3 className="subsection-heading">The Engineering-Driven Machine Learning Lifecycle</h3>
        <Lifecycle compact />
        <TextLink to="/philosophy">Read our engineering philosophy and methodology</TextLink>
      </div>
    </section>

    <section className="section resources-section">
      <div className="container card-grid two">
        <div className="lined-card"><h2>Technical Insights</h2><p>Research topics in infrastructure forecasting, operational data, and model evaluation.</p><TextLink to="/insights">Explore technical topics</TextLink></div>
        <div className="lined-card"><h2>Ginkgo AI Lab</h2><p>Planned tools for forecast evaluation, sensitivity analysis, and technical workflows.</p><TextLink to="/lab">View planned applications</TextLink></div>
      </div>
    </section>
    <ContactCTA />
  </>
}

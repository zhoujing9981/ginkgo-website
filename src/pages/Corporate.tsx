import { customers, sectors, services } from '../content/consulting'
import { principles } from '../content/methodology'
import { company } from '../content/site'
import { CrossSectorFigure, ForecastFigure, Lifecycle } from '../components/Figures'
import { ButtonLink, ContactCTA, PageIntro, TextLink } from '../components/Layout'

function SectorCards() {
  return <div className="card-grid three">{sectors.map(({ name, summary, example }) =>
    <article className="simple-card" key={name}><h3>{name}</h3><p>{summary}</p><p className="quiet">Analytical topics include {example.charAt(0).toLowerCase() + example.slice(1)}</p></article>)}</div>
}

export function Industries() {
  return <>
    <PageIntro label="Industries" title="Infrastructure Industries and Planning Challenges" intro="Cross-sector data science experience for the analytical needs of utilities, municipalities, transportation agencies, and engineering teams." />
    <section className="section"><div className="container">
      <div className="section-lead"><h2>Our Cross-Sector Experience</h2><p>{company.experience}</p></div>
      <SectorCards />
    </div></section>
    <section className="section tint"><div className="container">
      <h2>Decisions We Can Help You Evaluate</h2>
      <div className="customer-index" aria-label="Find your organization">{customers.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}</div>
      <div className="detail-grid">{customers.map(({ id, title, decision, data, support, service }) =>
        <article className="detail-card" id={id} key={id}><h3>{title}</h3><p className="question">{decision}</p>
          <dl><dt>Common data challenges</dt><dd>{data}</dd><dt>How we can help</dt><dd>{support}</dd></dl>
          <TextLink to={`/capabilities#${service}`}>Related consulting service</TextLink>
        </article>)}</div>
    </div></section>
    <section className="section"><div className="container"><h2>Different Networks. Shared Engineering Challenges.</h2><CrossSectorFigure /></div></section>
    <ContactCTA />
  </>
}

export function Capabilities() {
  return <>
    <PageIntro label="Capabilities" title="Consulting Capabilities" intro="Data assessment, forecasting, model evaluation, and decision support for physical infrastructure and the teams that plan and operate it." />
    <section className="section"><div className="container split feature-grid">
      <div><h2>Already Have a Forecasting Model?</h2><p>An independent technical assessment can help identify model limitations, data quality issues, uncertainty, and performance risks before important infrastructure decisions are made.</p><ButtonLink to="/contact">Discuss Independent Model Validation</ButtonLink></div>
      <ForecastFigure />
    </div></section>
    <section className="section tint"><div className="container">
      <h2>Consulting Services</h2>
      <div className="detail-grid">{services.map(({ id, title, question, methods, deliverable, sectors }) =>
        <article className="detail-card" id={id} key={id}><h3>{title}</h3><p className="question">{question}</p>
          <dl><dt>Analytical methods</dt><dd>{methods}</dd><dt>Potential deliverables</dt><dd>{deliverable}</dd><dt>Relevant sectors</dt><dd>{sectors}</dd></dl>
        </article>)}</div>
    </div></section>
    <ContactCTA />
  </>
}

export function Philosophy() {
  return <>
    <PageIntro label="Our Approach" title="Engineering Philosophy" intro="We develop analytical solutions with attention to the physical system, the consequences of error, and the people who will use and maintain them." />
    <section className="section"><div className="container detail-grid">
      {principles.map(({ title, text, quote }, i) => <article className="detail-card" key={title}>
        <p className="eyebrow">Principle 0{i + 1}</p><h2>{title}</h2><p>{text}</p><blockquote>{quote}</blockquote>
      </article>)}
    </div><div className="container"><p className="conclusion">We do not simply build models that perform well in experiments. We engineer analytical solutions designed to remain trustworthy in the real world.</p></div></section>
    <section className="section tint"><div className="container">
      <h2>The Engineering-Driven Machine Learning Lifecycle</h2>
      <Lifecycle />
      <div className="service-links"><TextLink to="/infrastructure-machine-learning">Why Infrastructure Machine Learning Is Different</TextLink></div>
    </div></section>
    <ContactCTA />
  </>
}

export function About() {
  return <>
    <PageIntro label="About" title={company.name} intro={company.value} />
    <section className="section"><div className="container">
      <div className="section-lead"><h2>Cross-Sector Professional Background</h2><p>{company.experience} That background informs how Ginkgo Lab approaches infrastructure decisions across physical networks.</p></div>
      <SectorCards />
      <p className="conclusion">{company.statement}</p>
      <TextLink to="/philosophy">Explore our engineering approach</TextLink>
    </div></section>
    <ContactCTA />
  </>
}

export function Contact() {
  return <>
    <PageIntro label="Contact" title="Let’s discuss your infrastructure and analytical challenges." intro="Start with the decision, the infrastructure involved, and what you need to learn from your data or existing model." />
    <section className="section"><div className="container split">
      <div><h2>Business Inquiries</h2>
        {company.email ? <><p>Send a brief description of your project and planning timeline.</p><ButtonLink to={`mailto:${company.email}`}>{company.email}</ButtonLink></> :
          <p>Business contact details will be posted here when available.</p>}
      </div>
      <div className="simple-card"><h3>Topics for a Project Discussion</h3><ul className="theme-list">
        <li>Demand forecasting and capacity planning</li><li>Infrastructure data assessment and integration</li><li>Independent model validation</li><li>Analytical support for engineering consulting teams</li>
      </ul></div>
    </div></section>
  </>
}

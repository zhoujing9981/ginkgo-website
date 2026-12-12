import { PhotoTile } from '../components/PhotoTile'
import { customers, sectors, services } from '../content/consulting'
import { advantages, principles } from '../content/methodology'
import { company } from '../content/site'
import { CrossSectorFigure, ForecastFigure, Lifecycle } from '../components/Figures'
import { ButtonLink, ContactCTA, PageIntro, TextLink } from '../components/Layout'

const sectorPhotos = [
  { image: 'rail', target: 'railway', alt: 'Railway viaduct across a river' },
  { image: 'power', target: 'electric-utilities', alt: 'Transmission towers across open fields' },
  { image: 'water', target: 'water-districts', alt: 'An aerial view of a reservoir and dam' },
]

function SectorCards() {
  return <div className="card-grid three">{sectors.map(({ name, summary, example }, index) =>
    <article className="sector-photo" key={name}>
      <img loading="lazy" src={`/images/infrastructure/${sectorPhotos[index].image}-800.webp`} alt={sectorPhotos[index].alt} />
      <h3><TextLink to={`/industries#${sectorPhotos[index].target}`}>{name}</TextLink></h3><p>{summary}</p><p className="quiet">Analytical topics include {example.charAt(0).toLowerCase() + example.slice(1)}</p></article>)}</div>
}

export function Industries() {
  return <>
    <PageIntro label="Industries" title="Infrastructure Industries and Planning Challenges" intro="Does a bottleneck in one part of your system affect service elsewhere? Does a short peak drive a long-term investment? These are questions we can help investigate across infrastructure sectors." />
    <section className="section"><div className="container">
      <div className="section-lead"><h2>Our Cross-Sector Experience</h2><p>{company.experience}</p></div>
      <SectorCards />
    </div></section>
    <section className="section tint"><div className="container">
      <h2>Decisions We Can Help You Evaluate</h2>
      <p className="lede">These examples are a starting point. If your system has similar constraints, we can work with your engineers to identify the operating limits, data, and time scales that matter.</p>
      <div className="photo-grid audience-grid">
        {customers.map(({ id, photo, title, decision, data, support, service }) =>
          <PhotoTile key={id} id={id} photo={photo} title={title}>
            <p>{decision}</p>
            <details>
              <summary>Data and analytical support</summary>
              <p>{data}</p><p>{support}</p>
              <TextLink to={`/capabilities#${service}`}>Related consulting service</TextLink>
            </details>
          </PhotoTile>)}
      </div>
    </div></section>
    <section className="section"><div className="container"><h2>Different Networks. Shared Engineering Challenges.</h2><CrossSectorFigure /></div></section>
    <ContactCTA />
  </>
}

export function Capabilities() {
  return <>
    <PageIntro label="Services" photo="port" title="Consulting Capabilities" intro="Data assessment, forecasting, model evaluation, and decision support for physical infrastructure and the teams that plan and operate it." />
    <section className="section"><div className="container split feature-grid">
      <div><h2>Already Have a Forecasting Model?</h2><p>An independent technical assessment can help identify model limitations, data quality issues, uncertainty, and performance risks before important infrastructure decisions are made.</p><ButtonLink to="/contact">Discuss Independent Model Validation</ButtonLink></div>
      <ForecastFigure />
    </div></section>
    <section className="section tint"><div className="container">
      <h2>Consulting Services</h2>
      <div className="photo-grid">
        {services.map(({ id, photo, title, question, methods, deliverable, sectors }) =>
          <PhotoTile key={id} id={id} photo={photo} title={title}>
            <p>{question}</p>
            <details>
              <summary>Methods and deliverables</summary>
              <p>{methods}</p><p><strong>Potential deliverables</strong> — {deliverable}</p>
              <p><strong>Example sectors</strong> — {sectors}</p>
            </details>
          </PhotoTile>)}
      </div>
    </div></section>
    <ContactCTA />
  </>
}

export function Philosophy() {
  return <>
    <PageIntro label="Our Approach" photo="plans" title="Engineering Philosophy" intro="An engineering mindset changes how we define success. A useful model helps someone make a decision under real operating constraints.">
      <p className="intro-question">Before selecting a model, we ask who will act on the result, what could go wrong, and how the team will recognize when the model needs review.</p>
    </PageIntro>
    <section className="container section split">
      <h2>What would change the recommendation?</h2>
      <div>
        <p>Suppose a planner must decide whether to expand a facility. We would first establish its usable capacity, the lead time for expansion, and the consequences of acting too early or too late.</p>
        <p>We would then test whether plausible changes in demand bring the expansion date forward. If two models give similar average errors but suggest different investment dates, we would show the planner which assumptions explain the difference.</p>
        <TextLink to="/infrastructure-machine-learning#extreme-events">Explore a peak demand example</TextLink>
      </div>
    </section>
    <section className="section principles"><h2 className="container">Our engineering principles</h2><div className="container photo-grid pairs">
      {principles.map(({ title, text, quote, photo }) =>
        <PhotoTile key={title} title={title} photo={photo}>
          <p>{text}</p><blockquote>{quote}</blockquote>
        </PhotoTile>)}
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
      <div className="section-lead"><h2>Cross-Sector Professional Background</h2><p>{company.experience} We bring that perspective to other infrastructure sectors by working with local engineers to understand their operating rules, risks, and planning decisions.</p></div>
      <SectorCards />
      <div className="photo-grid">{advantages.map(({ title, text, photo }) =>
        <PhotoTile key={title} photo={photo} title={title}><p>{text}</p></PhotoTile>)}</div>
      <p className="conclusion">{company.statement}</p>
      <TextLink to="/philosophy">Explore our engineering approach</TextLink>
    </div></section>
    <ContactCTA />
  </>
}

export function Contact() {
  return <>
    <PageIntro label="Contact" photo="city" title="Let’s discuss your infrastructure and analytical challenges." intro="Start with the decision, the infrastructure involved, and what you need to learn from your data or existing model." />
    <section className="section"><div className="container">
      <div><h2>Business Inquiries</h2>
        {company.email ? <><p>Send a brief description of your project and planning timeline.</p><ButtonLink to={`mailto:${company.email}`}>{company.email}</ButtonLink></> :
          <p>Business contact details will be posted here when available.</p>}
      </div>
      <div className="photo-grid pairs">
        <PhotoTile photo="water-800" title="Demand forecasting" href="/capabilities#forecasting" />
        <PhotoTile photo="plant" title="Infrastructure data integration" href="/capabilities#data-integration" />
        <PhotoTile photo="plans" title="Independent model validation" href="/capabilities#validation" />
        <PhotoTile photo="field" title="Support for engineering teams" href="/industries#engineering" />
      </div>
    </div></section>
  </>
}

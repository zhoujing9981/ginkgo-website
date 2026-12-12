import { PhotoTile } from '../components/PhotoTile'
import { analytics, customers } from '../content/consulting'
import { company } from '../content/site'
import { ForecastFigure } from '../components/Figures'
import { TextLink } from '../components/Layout'

export function Home() {
  return <>
    <section className="hero">
      <img className="panorama" alt="A train crosses a stone viaduct over a river"
        src="/images/infrastructure/rail-1440.webp"
        srcSet="/images/infrastructure/rail-800.webp 800w, /images/infrastructure/rail-1440.webp 1440w, /images/infrastructure/rail-2240.webp 2240w"
        sizes="100vw" fetchPriority="high" />
      <div className="container hero-grid">
        <h1>{company.headline}</h1>
        <div>
          <p className="lede">{company.mindset}</p>
          <p>{company.scope}</p>
          <div className="actions">
            <TextLink to="/philosophy">Explore Our Approach</TextLink>
            <TextLink to="/contact">Discuss Your Project</TextLink>
          </div>
        </div>
      </div>
    </section>

    <section className="section tint">
      <div className="container">
        <div className="split feature-grid">
          <div>
            <h2>Why Infrastructure Machine Learning Is Different</h2>
            <p className="lede">How large an error would change the decision?</p>
            <p>A forecast can look accurate for most of the year and still miss the peak that determines capacity. For a water district, that peak may come during a heat wave. For a freight terminal, it may come when several ships arrive together.</p>
            <TextLink to="/infrastructure-machine-learning">See how we evaluate peak demand</TextLink>
          </div>
          <ForecastFigure extreme />
        </div>
        <nav className="method-links" aria-label="Specialized Infrastructure Analytics">
          {analytics.map(({ id, title }) => (
            <TextLink key={id} to={`/infrastructure-machine-learning#${id}`}>{title}</TextLink>
          ))}
        </nav>
      </div>
    </section>

    <section className="container section questions" aria-labelledby="who-we-serve">
      <div className="section-lead">
        <h2 id="who-we-serve">Who we serve and the questions we help answer</h2>
        <p>We work with infrastructure decision-makers and engineering teams, with a focus on small and midsized organizations. These are some of the decisions our analysis can support.</p>
      </div>
      <div className="photo-grid audience-grid home-audience">
        {customers.map(({ id, title, photo, homepageQuestion }) => (
          <PhotoTile
            key={id}
            photo={id === 'railway' || id === 'engineering' ? undefined : photo}
            label={title}
            title={homepageQuestion}
            href={`/industries#${id}`}
          />
        ))}
      </div>
      <TextLink to="/capabilities">Explore our services</TextLink>
    </section>
  </>
}

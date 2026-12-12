import { PhotoTile } from '../components/PhotoTile'
import { analytics } from '../content/consulting'
import { comparison, metrics, themes } from '../content/methodology'
import { DataIntegrationFigure, ForecastFigure, HeroNetworks } from '../components/Figures'
import { ButtonLink, PageIntro, TextLink } from '../components/Layout'

export function InfrastructureML() {
  return <>
    <PageIntro label="Technical perspective" title="Why Infrastructure Machine Learning Is Different" intro="An error of the same size can have very different consequences on a quiet day and at the limit of a system’s capacity.">
      <p className="intro-question">Which operating conditions should carry the most weight when we evaluate a model?</p>
    </PageIntro>
    <div className="container"><img className="article-photo" src="/images/infrastructure/water-800.webp" alt="A reservoir above a curved dam in the Elan Valley" /></div>
    <div className="container article-grid section">
      <aside className="article-aside"><nav aria-label="On this page">
        <p>On this page</p>
        <a href="#comparison">Application contexts</a>
        {themes.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        <a href="#graph">Network-level machine learning</a>
      </nav></aside>
      <article className="technical-article">
        <section id="comparison">
          <h2>Infrastructure Decisions Have Physical Consequences</h2>
          <p>A water utility uses demand estimates to judge how much supply to plan for under specific operating conditions. Repeatedly underestimating a hot-weather peak can change the apparent margin between demand and capacity. A useful forecast makes assumptions, uncertainty, and operating limits clear to the people making that decision.</p>
          <h3>When the same question applies to another network</h3>
          <p>Consider a freight terminal. A daily total can be accurate even when the forecast misses several ships arriving in the same hour. If unloading capacity is limited, a queue can delay trucks and trains downstream.</p>
          <p>For a water utility, we might check the maximum day against available supply. For a terminal, we might compare hourly arrivals with handling capacity and track how long the queue persists. In both cases, the physical constraint tells us which errors to measure and over what interval.</p>
          <h3>Comparing Machine Learning Contexts</h3>
          <div className="photo-grid pairs">
            {comparison.map(({ title, photo, text }) =>
              <PhotoTile key={title} photo={photo} title={title}><p>{text}</p></PhotoTile>)}
          </div>
          <p className="quiet">These examples describe common contexts. Requirements vary by application, and domains such as healthcare and finance may also require rigorous validation and risk management.</p>
        </section>
        <section id="system-awareness">
          <h2>{themes[0].title}</h2>
          <p>A model should reflect the operating rules, physical limits, and network relationships relevant to the decision. Rail arrival estimates may depend on upstream delays and terminal capacity. Peak electricity demand can depend on temperature and electrification. Water demand planning can depend on weather, population, and long-run consumption patterns.</p>
          <p>Define the decision and map the physical system before selecting inputs, targets, and validation periods. Challenge results that conflict with known operating conditions.</p>
        </section>
        <section id="data-integrity">
          <h2>{themes[1].title}</h2>
          <p>Industrial control systems, operational historians, event logs, asset registers, and weather records can describe the same system using different identifiers, units, time zones, and sampling intervals. Changes in sensors, topology, and operating rules can change what historical measurements mean.</p>
          <p>Document provenance, reconcile identifiers, and check for missing or implausible observations. Evaluate what a model would have known when the decision was made to prevent data leakage. Test sensitivity to missing inputs and changes in operating conditions.</p>
          <DataIntegrationFigure />
          <div className="photo-grid pairs">
            {analytics.map(({ id, title, detail, photo }) =>
              <PhotoTile key={id} id={id === 'graph' ? undefined : id} photo={photo} title={title}>
                {id === 'graph' ? <TextLink to="#graph">Explore network modeling</TextLink> : <p>{detail}</p>}
              </PhotoTile>)}
          </div>
        </section>
        <section id="extreme-events">
          <h2>{themes[2].title}</h2>
          <p>The periods that matter most to infrastructure planners may be the periods least represented in historical data. Evaluate extreme heat, severe cold, drought, disruptions, and growth scenarios in the context of the decision. Explain what drives predictions and when their assumptions become uncertain.</p>
          <h3>Why Average Accuracy Is Not Enough</h3>
          <ForecastFigure extreme />
          <p>In this synthetic example, the day 8 forecast is 6.8 million liters per day and observed demand reaches 10.6. With an illustrative supply limit of 9 million liters per day, the forecast suggests spare capacity of 2.2, while actual demand exceeds the limit by 1.6 million liters per day.</p>
          <dl className="metric-list">{metrics.map(([name, purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}</dl>
        </section>
        <section id="lifecycle">
          <h2>{themes[3].title}</h2>
          <p>Infrastructure assets and planning assumptions evolve over years. A model can degrade when demand, sensor behavior, or network configuration shifts. Document when the model is valid, how to reproduce its results, who reviews exceptions, and what fallback to use when data or predictions are unreliable.</p>
          <p>Monitor data quality and model performance, version significant changes, and revisit assumptions when the decision or system changes. Tailor the oversight to the operational, economic, environmental, and safety consequences of error.</p>
        </section>
        <section id="graph">
          <h2>Network-Level Machine Learning</h2>
          <p>{analytics[3].detail}</p>
          <p>Network analysis can quantify connectivity directly. Conventional models can use upstream conditions or network distances as features. Graph neural networks can learn relationships across connected assets when data support that complexity. Spatial and temporal holdouts help show whether those relationships generalize.</p>
          <HeroNetworks />
        </section>
        <div className="actions"><ButtonLink to="/philosophy">Explore Our Engineering Approach</ButtonLink><TextLink to="/contact">Discuss a Model Validation Project</TextLink></div>
      </article>
    </div>
  </>
}

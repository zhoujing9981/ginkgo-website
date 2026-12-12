import MarkdownIt from 'markdown-it'
import { applications, articles, topics } from '../content/resources'
import type { Article } from '../content/resources'
import { PageIntro, TextLink } from '../components/Layout'

const markdown = new MarkdownIt({ html: false })

export function Insights() {
  return <>
    <PageIntro label="Resources" title="Technical Insights" intro="Technical notes and research topics in infrastructure data science, forecasting, and model validation." />
    <section className="section"><div className="container">
      {articles.length > 0 ? <><h2>Published Articles</h2><div className="card-grid three">{articles.map(({ title, slug, description }) =>
        <article className="simple-card" key={slug}><h3><a href={`/insights/${slug}`}>{title}</a></h3><p>{description}</p></article>)}</div></> :
        <><h2>Topics in Development</h2><p>There are no published articles yet.</p><ul className="theme-list">{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></>}
    </div></section>
  </>
}

export function InsightArticle({ article }: { article: Article }) {
  const { title, description, category, author, date, body, figures, related } = article
  return <>
    <PageIntro label={category} title={title} intro={description}><p className="quiet">{author} · <time dateTime={date}>{date}</time></p></PageIntro>
    <div className="container section"><article className="technical-article article-body">
      {body.split(/^\[\[figure:([a-z0-9-]+)\]\]$/m).map((part, i) => {
        if (i % 2 === 1) {
          const Figure = figures && Object.hasOwn(figures, part) ? figures[part] : undefined
          if (!Figure) throw new Error(`Unknown technical figure: ${part}`)
          return <Figure key={i} />
        }
        return <div key={i} dangerouslySetInnerHTML={{ __html: markdown.render(part) }} />
      })}
      {related && related.length > 0 && <section><h2>Related Articles</h2><ul>{related.map((slug) => {
        const entry = articles.find((item) => item.slug === slug)
        if (!entry) throw new Error(`Unknown related article: ${slug}`)
        return <li key={slug}><a href={`/insights/${slug}`}>{entry.title}</a></li>
      })}</ul></section>}
    </article></div>
  </>
}

export function Lab() {
  return <>
    <PageIntro label="Resources" title="Ginkgo AI Lab" intro="Planned analytical tools and artificial intelligence applications for infrastructure decision-making." />
    <section className="section"><div className="container">
      <h2>Planned Applications</h2><p>These tools are in planning and are not available to use.</p>
      <div className="card-grid three">{applications.map(({ title, summary, status }) =>
        <article className="simple-card" key={title}><p className="status">{status}</p><h3>{title}</h3><p>{summary}</p></article>)}</div>
      <p className="subsection-heading"><TextLink to="/capabilities#applied-ai">Explore applied AI consulting</TextLink></p>
    </div></section>
  </>
}

import { SiteLayout, PageIntro, ButtonLink } from './components/Layout'
import { articles } from './content/resources'
import { resolvePage } from './content/routing'
import type { SiteRoute } from './content/site'
import { About, Capabilities, Contact, Industries, Philosophy } from './pages/Corporate'
import { Home } from './pages/Home'
import { InfrastructureML } from './pages/InfrastructureML'
import { InsightArticle, Insights, Lab } from './pages/Resources'

const pages = {
  '/': Home,
  '/industries': Industries,
  '/capabilities': Capabilities,
  '/infrastructure-machine-learning': InfrastructureML,
  '/philosophy': Philosophy,
  '/insights': Insights,
  '/lab': Lab,
  '/about': About,
  '/contact': Contact,
} satisfies Record<Exclude<SiteRoute['path'], '/404'>, () => React.JSX.Element>

export default function App({ pathname }: { pathname: string }) {
  const page = resolvePage(pathname)
  const Page = Object.hasOwn(pages, page.path) ? pages[page.path as keyof typeof pages] : undefined
  const article = articles.find(({ slug }) => page.path === `/insights/${slug}`)
  return <SiteLayout current={article ? '/insights' : page.path}>
    {Page ? <Page /> : article ? <InsightArticle article={article} /> :
      <PageIntro label="404" title="Page Not Found" intro="The page you requested could not be found.">
        <ButtonLink to="/">Return Home</ButtonLink>
      </PageIntro>}
  </SiteLayout>
}

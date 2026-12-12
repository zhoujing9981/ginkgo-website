import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import { publicRoutes } from './content/routing'
import { notFound } from './content/site'

export const documents = [...publicRoutes, notFound]

export function renderPage(pathname: string) {
  return renderToStaticMarkup(<App pathname={pathname} />)
}

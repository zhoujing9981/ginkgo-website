import { articles } from './resources.ts'
import { notFound, routes } from './site.ts'

export const publicRoutes = [
  ...routes,
  ...articles.map(({ slug, title, description }) => ({ path: `/insights/${slug}`, label: title, title: `${title} | Ginkgo Lab`, description })),
]

export function resolvePage(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return publicRoutes.find((route) => route.path === path) ?? notFound
}

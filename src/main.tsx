import './index.css'
import './App.css'

async function renderDevelopmentPage() {
  const [{ createRoot }, { default: App }, { resolvePage }] = await Promise.all([
    import('react-dom/client'),
    import('./App'),
    import('./content/routing'),
  ])
  const root = document.getElementById('root')
  if (!root) return
  document.title = resolvePage(location.pathname).title
  createRoot(root).render(<App pathname={location.pathname} />)
}

if (import.meta.env.DEV) void renderDevelopmentPage()

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !(event.target instanceof Element)) return
  const menu = event.target.closest<HTMLDetailsElement>('details[data-menu][open]')
  if (menu) {
    menu.open = false
    menu.querySelector('summary')?.focus()
  }
})

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Node)) return
  const target = event.target
  document.querySelectorAll<HTMLDetailsElement>('details[data-menu][open]').forEach((menu) => {
    if (!menu.contains(target)) menu.open = false
  })
})

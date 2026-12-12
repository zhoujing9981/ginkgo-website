import type { ReactNode } from 'react'
import { company, routes } from '../content/site'

const primary = routes.slice(1, 5)
const resources = routes.slice(5, 7)

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

export function ButtonLink({ to, children, secondary = false }: { to: string; children: ReactNode; secondary?: boolean }) {
  return <a className={secondary ? 'button button-secondary' : 'button'} href={to}>{children}<Arrow /></a>
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <a className="text-link" href={to}>{children}<Arrow diagonal /></a>
}

function Navigation({ current, mobile = false }: { current: string; mobile?: boolean }) {
  const link = ({ path, label }: { path: string; label: string }) => (
    <a key={path} href={path} aria-current={current === path ? 'page' : undefined}>{label}</a>
  )
  return <nav aria-label="Main navigation" className={mobile ? 'mobile-navigation' : 'desktop-navigation'}>
    {mobile && link(routes[0])}
    {primary.map(link)}
    {mobile ? resources.map(link) : <details className="resources-menu" data-menu>
      <summary>Resources <span aria-hidden="true">⌄</span></summary>
      <div className="resources-panel">{resources.map(link)}</div>
    </details>}
    {link(routes[7])}
    <a className="nav-contact" href="/contact" aria-current={current === '/contact' ? 'page' : undefined}>Contact <Arrow diagonal /></a>
  </nav>
}

export function SiteLayout({ current, children }: { current: string; children: ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/"><img src={company.logo} width="1184" height="864" alt={company.name} /></a>
        <Navigation current={current} />
        <details className="mobile-menu" data-menu>
          <summary><span aria-hidden="true">☰</span> Menu</summary>
          <Navigation current={current} mobile />
        </details>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div><a className="footer-name" href="/">{company.name}</a><p>{company.statement}</p>
            {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
          </div>
          <nav aria-label="Footer navigation">{routes.map(({ path, label }) => <a key={path} href={path}>{label}</a>)}</nav>
        </div>
        <div className="footer-base">© {new Date().getUTCFullYear()} {company.name}</div>
      </div>
    </footer>
  </>
}

export function PageIntro({ label, title, intro, children }: { label?: string; title: string; intro: string; children?: ReactNode }) {
  return <section className="page-intro">
    <div className="container">
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      <p className="lede">{intro}</p>
      {children}
    </div>
  </section>
}

export function ContactCTA() {
  return <section className="contact-band">
    <div className="container contact-inner">
      <h2>Let’s discuss your infrastructure and analytical challenges.</h2>
      <ButtonLink to="/contact">Contact Ginkgo Lab</ButtonLink>
    </div>
  </section>
}

import type { ReactNode } from 'react'
import { Arrow } from './Layout'

type TileProps = {
  photo?: string
  title: string
  label?: string
  href?: string
  id?: string
  children?: ReactNode
}

export function PhotoTile({ photo, title, label, href, id, children }: TileProps) {
  const content = <>
    {photo && <div className="tile-image">
      <img loading="lazy" width="840" height="560" src={`/images/infrastructure/${photo}.webp`} alt="" />
    </div>}
    {label && <span className="tile-label">{label}</span>}
    <h3>{title}{href && <Arrow diagonal />}</h3>
  </>
  return <article className={photo ? 'photo-tile' : 'photo-tile text-only'} id={id}>
    {href ? <a href={href}>{content}</a> : content}
    {children}
  </article>
}

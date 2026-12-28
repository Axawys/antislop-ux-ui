import type { ReactNode } from 'react'
import css from '../styles/site.css?inline'

export function Site({
  brand,
  meta,
  nav,
  children,
  media,
}: {
  brand: ReactNode
  meta?: ReactNode
  nav: ReactNode
  children: ReactNode
  media: ReactNode
}) {
  return (
    <main className="site">
      <style>{css}</style>
      <header>
        <b>{brand}</b>
        {meta}
        <nav>{nav}</nav>
      </header>
      <article>
        <section>{children}</section>
        <figure>{media}</figure>
      </article>
    </main>
  )
}

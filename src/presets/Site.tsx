import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useContent } from '../components/Content'
import css from '../styles/site.css?inline'

export function Site({
  brand,
  meta,
  nav,
  children,
  media,
  detail,
}: {
  brand: ReactNode
  meta?: ReactNode
  nav?: ReactNode
  children: ReactNode
  media?: ReactNode
  detail: { title: string; label: string; body: ReactNode; image?: ReactNode; back?: string }
}) {
  const { second, showPage } = useContent()
  const main = useRef<HTMLElement>(null)
  const previous = useRef(second)
  useLayoutEffect(() => {
    const node = main.current!
    const screen = node.parentElement!
    screen.scrollTop = 0
    if (previous.current !== second && !screen.classList.contains('thumb')) {
      node.querySelector('h1')?.focus({ preventScroll: true })
    }
    previous.current = second
  }, [second])
  return (
    <main ref={main} className="site">
      <style>{css}</style>
      <header>
        <b>{brand}</b>
        {meta}
        <nav>
          {second ? (
            <button onClick={() => showPage(false)}>
              <ArrowLeft size={18} />
              {detail.back ?? 'На главную'}
            </button>
          ) : (
            nav
          )}
        </nav>
      </header>
      {second ? (
        <article className="detail">
          {(detail.image ?? media) && <figure>{detail.image ?? media}</figure>}
          <section>
            <b className="rubric">{detail.label}</b>
            <h1 tabIndex={-1}>{detail.title}</h1>
            {detail.body}
          </section>
        </article>
      ) : (
        <article>
          <section>{children}</section>
          {media && <figure>{media}</figure>}
        </article>
      )}
    </main>
  )
}

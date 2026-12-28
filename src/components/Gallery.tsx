import { memo, useEffect, useRef, useState } from 'react'
import { Gamepad2, Globe, LayoutGrid, Monitor, Smartphone } from 'lucide-react'
import type { Direction, Preset } from '../presets/model'
import { labels } from '../locale'
import { Preview } from './Preview'
import s from '../styles/app.module.css'
const { directions } = labels
const categories = { all: labels.all, ...directions }
const icons = { all: LayoutGrid, web: Globe, desktop: Monitor, mobile: Smartphone, games: Gamepad2 }
type Category = Direction | 'all'
const Thumbnail = memo(function Thumbnail({ preset }: { preset: Preset }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, set] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          set(true)
          observer.disconnect()
        }
      },
      { rootMargin: '500px' },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={s.picture} data-type={preset.category}>
      {show && <Preview preset={preset} tokens={preset.tokens} thumbnail />}
    </div>
  )
})
export function Gallery({ presets }: { presets: Preset[] }) {
  const [category, setCategory] = useState<Category>('all')
  const visible = category === 'all' ? presets : presets.filter((p) => p.category === category)
  return (
    <main className={s.gallery}>
      <nav className={s.categories} aria-label="Направления">
        {(Object.keys(categories) as Category[]).map((k) => {
          const Icon = icons[k]
          return (
            <button key={k} aria-pressed={category === k} onClick={() => setCategory(k)}>
              <Icon />
              {categories[k]}
              <span>{presets.filter((p) => k === 'all' || p.category === k).length}</span>
            </button>
          )
        })}
      </nav>
      <div className={s.grid + ' ' + (category === 'mobile' ? s.phones : '')}>
        {visible.map((p) => {
          const Icon = icons[p.category]
          return (
            <article key={p.id} className={s.card}>
              <a href={'#' + p.id}>
                <Thumbnail preset={p} />
                <h2>{p.name}</h2>
                <div className={s.subtitle}>
                  <Icon />
                  {p.description}
                </div>
              </a>
            </article>
          )
        })}
      </div>
    </main>
  )
}

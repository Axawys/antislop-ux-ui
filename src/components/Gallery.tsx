import { memo, useEffect, useRef, useState } from 'react'
import {
  Gamepad2,
  Globe,
  Heart,
  LayoutGrid,
  Monitor,
  Search,
  SlidersHorizontal,
  Smartphone,
  X,
} from 'lucide-react'
import { presets } from '../presets'
import type { Direction, Preset } from '../presets/model'
import { labels } from '../locale'
import { Preview } from './Preview'
import s from '../styles/app.module.css'
const { directions } = labels
const categories = { all: labels.all, ...directions }
const icons = { all: LayoutGrid, web: Globe, desktop: Monitor, mobile: Smartphone, games: Gamepad2 }
type Category = Direction | 'all'
const filters = ['Все', 'Светлые', 'Тёмные']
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
export function Gallery({
  saved,
  favorites,
  toggle,
}: {
  saved: boolean
  favorites: string[]
  toggle: (id: string) => void
}) {
  const [category, setCategory] = useState<Category>('all')
  const [search, setSearch] = useState('')
  const [palette, setPalette] = useState(0)
  const [filter, show] = useState(false)
  const filtersRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!filter) return
    function close(e: PointerEvent) {
      if (!filtersRef.current?.contains(e.target as Node)) show(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        show(false)
        filtersRef.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', escape)
    }
  }, [filter])
  const source = saved ? presets.filter((p) => favorites.includes(p.id)) : presets
  const visible = source.filter(
    (p) =>
      (category === 'all' || category === p.category) &&
      (!palette || p.tags.includes(palette === 1 ? 'светлый' : 'тёмный')) &&
      [p.name, p.description, directions[p.category], ...p.tags]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  )
  function reset() {
    setCategory('all')
    setSearch('')
    setPalette(0)
    show(false)
  }
  return (
    <main className={s.gallery}>
      <div className={s.heading}>
        <h1>{saved ? labels.favorites : labels.styles}</h1>
        <div className={s.search} ref={filtersRef}>
          <label>
            <Search />
            <input
              placeholder={labels.search}
              type="search"
              aria-label={labels.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <button className={s.outline} aria-expanded={filter} onClick={() => show(!filter)}>
            <SlidersHorizontal />
            {labels.filters}
            {palette > 0 && ' · 1'}
          </button>
          {filter && (
            <div className={s.popover}>
              <div>
                <b>Палитра</b>
                <button aria-label="Закрыть фильтры" onClick={() => show(false)}>
                  <X />
                </button>
              </div>
              {filters.map((v, i) => (
                <label key={v}>
                  <input
                    type="radio"
                    name="palette"
                    checked={palette === i}
                    onChange={() => setPalette(i)}
                  />
                  {v}
                </label>
              ))}
              <button className={s.link} onClick={reset}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </div>
      <nav className={s.categories} aria-label="Направления">
        {(Object.keys(categories) as Category[]).map((k) => {
          const Icon = icons[k]
          return (
            <button key={k} aria-pressed={category === k} onClick={() => setCategory(k)}>
              <Icon />
              {categories[k]}
              <span>{source.filter((p) => k === 'all' || p.category === k).length}</span>
            </button>
          )
        })}
      </nav>
      <div className={s.grid + ' ' + (category === 'mobile' ? s.phones : '')}>
        {visible.map((p) => {
          const liked = favorites.includes(p.id)
          const Icon = icons[p.category]
          return (
            <article key={p.id} className={s.card}>
              <a
                href={'#' + p.id}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey) return
                  e.preventDefault()
                  history.pushState({ from: saved ? 'favorites' : 'catalog' }, '', '#' + p.id)
                  window.dispatchEvent(new HashChangeEvent('hashchange'))
                }}
              >
                <Thumbnail preset={p} />
                <h2>{p.name}</h2>
                <div className={s.subtitle}>
                  <Icon />
                  {p.description}
                </div>
              </a>
              <button
                className={s.icon + ' ' + s.favorite}
                aria-pressed={liked}
                aria-label={(liked ? 'Убрать из избранного · ' : 'В избранное · ') + p.name}
                onClick={() => toggle(p.id)}
              >
                <Heart fill={liked ? 'currentColor' : 'none'} />
              </button>
            </article>
          )
        })}
      </div>
      {!visible.length && (
        <div className={s.empty}>
          {saved && !favorites.length ? (
            <>
              <p>Здесь появятся стили, отмеченные сердцем.</p>
              <a className={s.link} href="#">
                Открыть каталог
              </a>
            </>
          ) : (
            <>
              <p>По этим условиям стилей нет.</p>
              <button className={s.link} onClick={reset}>
                Сбросить фильтры
              </button>
            </>
          )}
        </div>
      )}
    </main>
  )
}

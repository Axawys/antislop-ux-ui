import { ContentPicker, useExample, useContent, type Category } from './Content'
import { memo, useEffect, useRef, useState } from 'react'
import { Gamepad2, Globe, LayoutGrid, Monitor, Smartphone, Type } from 'lucide-react'
import type { Preset } from '../presets/model'
import { labels } from '../locale'
import { Preview } from './Preview'
import { FontCatalog } from './FontCatalog'
import { localFonts } from '../tokens'
import s from '../styles/app.module.css'
const { directions } = labels
const categories = { all: labels.all, ...directions }
const grids: Partial<Record<Category, string>> = { mobile: s.phones, web: s.web, games: s.games }
const icons = { all: LayoutGrid, web: Globe, desktop: Monitor, mobile: Smartphone, games: Gamepad2 }
const Thumbnail = memo(function Thumbnail({ preset }: { preset: Preset }) {
  const { category, selection } = useContent()
  const all = category === 'all'
  const ownContent = category !== 'games' && !selection[preset.category]
  const Icon = icons[preset.category]
  const example = useExample(preset)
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
    <>
      <div ref={ref} className={s.picture} data-type={preset.category}>
        {show && <Preview preset={preset} example={example} tokens={preset.tokens} thumbnail />}
      </div>
      <h2>{preset.name}</h2>
      {(all || ownContent) && (
        <div className={s.subtitle}>
          {all && <Icon aria-hidden="true" />}
          {example.description}
        </div>
      )}
    </>
  )
})
export function Gallery({ presets, showFonts }: { presets: Preset[]; showFonts: boolean }) {
  const { category, setCategory, second } = useContent()
  const visible = category === 'all' ? presets : presets.filter((p) => p.category === category)
  return (
    <main className={s.gallery}>
      <div className={s.filters}>
        <nav className={s.categories} aria-label="Направления">
          {(Object.keys(categories) as Category[]).map((k) => {
            const Icon = icons[k]
            return (
              <button
                key={k}
                aria-pressed={!showFonts && category === k}
                onClick={() => {
                  setCategory(k)
                  if (showFonts) location.hash = ''
                }}
              >
                <Icon />
                {categories[k]}
                <span>{presets.filter((p) => k === 'all' || p.category === k).length}</span>
              </button>
            )
          })}
          <button
            aria-pressed={showFonts}
            onClick={() => {
              location.hash = 'fonts'
            }}
          >
            <Type /> Шрифты <span>{localFonts.length + 1}</span>
          </button>
        </nav>
        {!showFonts && category !== 'all' && <ContentPicker direction={category} />}
      </div>
      <div hidden={!showFonts}>
        <FontCatalog />
      </div>
      {!showFonts && (
        <div className={s.grid + ' ' + (grids[category] ?? '')}>
          {visible.map((p) => (
            <article key={p.id} className={s.card}>
              <a href={'#' + p.id + (category === 'web' && second ? '/2' : '')}>
                <Thumbnail preset={p} />
              </a>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

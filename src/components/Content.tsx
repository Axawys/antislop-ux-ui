import { createContext, lazy, useContext, useState, type ReactNode } from 'react'
import { palettes } from '../presets'
import type { Direction, Preset } from '../presets/model'
import { useStorage } from '../hooks/storage'
import s from '../styles/app.module.css'

export type Category = Direction | 'all'
export type Example = Pick<Preset, 'id' | 'description' | 'Preview'>
type Selection = Record<Direction, string>
const menu: Example = {
  id: 'menu',
  description: 'Главное меню',
  Preview: lazy(() => import('../presets/GameMenu')),
}
const photos: Example = {
  id: 'photos',
  description: 'Фототека',
  Preview: lazy(() => import('../presets/PhotoLibrary')),
}
function options(category: Direction): Example[] {
  const examples = palettes.light.filter((p) => p.category === category)
  if (category !== 'desktop') return examples
  return [...examples.map((p) => (p.id === 'liquid-glass' ? { ...p, id: 'maps' } : p)), photos]
}

export function restoreContent(value: unknown): Selection {
  // The original picker stored just the web example ID.
  const saved = (typeof value === 'string' ? { web: value } : value) as Partial<Selection> | null
  const valid = (category: Direction) => {
    const id = saved?.[category]
    if (category === 'desktop' && (id === 'apple-glass' || id === 'liquid-glass')) return photos.id
    return options(category).find((p) => p.id === id)?.id ?? ''
  }
  return { web: valid('web'), desktop: valid('desktop'), mobile: valid('mobile'), games: valid('games') }
}

type Controls = {
  category: Category
  setCategory: (category: Category) => void
  selection: Selection
  select: (category: Direction, id: string) => void
  second: boolean
  showPage: (second: boolean) => void
}
const Content = createContext<Controls | null>(null)
export function useContent() {
  return useContext(Content)!
}

export function ContentProvider({
  children,
  preset,
  detail,
}: {
  children: ReactNode
  preset?: Preset
  detail: boolean
}) {
  const [selection, save, error] = useStorage('site-content', restoreContent)
  const [category, setCategory] = useState<Category>(preset?.category ?? 'all')
  const [galleryDetail, setGalleryDetail] = useState(detail)
  const second = preset ? detail : category === 'web' && galleryDetail
  function select(direction: Direction, id: string) {
    setCategory(direction)
    save({ ...selection, [direction]: id })
  }
  function showPage(next: boolean) {
    if (preset) location.hash = preset.id + (next ? '/2' : '')
    else setGalleryDetail(next)
  }
  return (
    <Content.Provider value={{ category, setCategory, selection, select, second, showPage }}>
      {error && <p role="alert">Не удалось сохранить выбор содержания.</p>}
      {children}
    </Content.Provider>
  )
}

export function useExample(preset: Preset): Example {
  const { category, selection } = useContent()
  const id = category === 'all' ? '' : selection[preset.category]
  return (
    options(preset.category).find((p) => p.id === id) ?? (preset.category === 'games' ? menu : preset)
  )
}

export function ContentPicker({ direction }: { direction: Direction }) {
  const { category, selection, select, second, showPage } = useContent()
  return (
    <section className={s.picker}>
      <label className={s.content}>
        <span>{direction === 'web' ? 'Содержание сайтов' : 'Содержание'}</span>
        <select
          value={category === 'all' ? '' : selection[direction]}
          onChange={(e) => select(direction, e.target.value)}
        >
          <option value="">{direction === 'games' ? menu.description : 'Своё для каждого стиля'}</option>
          {options(direction).map((p) => (
            <option key={p.id} value={p.id}>
              {p.description}
            </option>
          ))}
        </select>
      </label>
      {direction === 'web' && (
        <span className={s.pages} role="group" aria-label="Страница сайта">
          Страница
          {[1, 2].map((n) => (
            <button
              key={n}
              aria-label={'Страница ' + n}
              aria-pressed={second === (n === 2)}
              onClick={() => showPage(n === 2)}
            >
              {n}
            </button>
          ))}
        </span>
      )}
    </section>
  )
}

import { createContext, useContext, type ReactNode } from 'react'
import { palettes } from '../presets'
import type { Preset } from '../presets/model'
import { useStorage } from '../hooks/storage'
import s from '../styles/app.module.css'

const sites = palettes.light.filter((p) => p.category === 'web')
export function restoreContent(id: unknown) {
  return sites.find((p) => p.id === id)?.id ?? ''
}

const Content = createContext<{ site?: Preset; select: (id: string) => void } | null>(null)

export function SiteContent({ children }: { children: ReactNode }) {
  const [id, select, error] = useStorage('site-content', restoreContent)
  const site = sites.find((p) => p.id === id)
  return (
    <Content.Provider value={{ site, select }}>
      {error && <p role="alert">Не удалось сохранить выбор содержания сайтов.</p>}
      {children}
    </Content.Provider>
  )
}

export function useExample(preset: Preset) {
  const content = useContext(Content)
  return preset.category === 'web' ? (content?.site ?? preset) : preset
}

export function ContentPicker() {
  const { site, select } = useContext(Content)!
  return (
    <label className={s.content}>
      Содержание сайтов
      <select value={site?.id ?? ''} onChange={(e) => select(e.target.value)}>
        <option value="">Своё для каждого стиля</option>
        {sites.map((p) => (
          <option key={p.id} value={p.id}>
            {p.description}
          </option>
        ))}
      </select>
    </label>
  )
}

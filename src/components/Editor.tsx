import { ContentPicker, useContent, useExample } from './Content'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  Maximize,
  Minimize,
  PanelRight,
  Redo2,
  Undo2,
  Download,
  SlidersHorizontal,
  RotateCcw,
  Monitor,
  Smartphone,
  Columns2,
  X,
} from 'lucide-react'
import { Preview } from './Preview'
import { Settings } from './Settings'
import { Export } from './Export'
import { restore, useStorage } from '../hooks/storage'
import type { Design, Preset } from '../presets/model'
import s from '../styles/editor.module.css'
function useDesign(preset: Preset) {
  const [design, save, error] = useStorage(preset.storageKey, (v) => restore(preset, v))
  const [past, undo] = useState<Design[]>([])
  const [future, redo] = useState<Design[]>([])
  const last = useRef({ key: '', time: 0 })
  function change(next: Design, key: string) {
    const time = Date.now()
    if (last.current.key !== key || time - last.current.time > 450) undo([...past.slice(-79), design])
    last.current = { key, time }
    redo([])
    save(next)
  }
  function step(back: boolean) {
    const source = back ? past : future
    if (!source.length) return
    last.current.key = ''
    save(source.at(-1)!)
    if (back) {
      undo(past.slice(0, -1))
      redo([...future, design])
    } else {
      redo(future.slice(0, -1))
      undo([...past, design])
    }
  }
  return { design, change, step, canUndo: past.length > 0, canRedo: future.length > 0, error }
}
export function Editor({ preset }: { preset: Preset }) {
  const { design, change, step, canUndo, canRedo, error } = useDesign(preset)
  const [original, compare] = useState(false)
  const [hidden, hide] = useState(false)
  const [panel, show] = useState(false)
  const [full, expand] = useState(false)
  const responsive = preset.category === 'web' || preset.category === 'games'
  const [compact, resize] = useState(responsive && window.matchMedia('(max-width: 560px)').matches)
  const [zoom, zoomTo] = useState(false)
  const [exporting, open] = useState(false)
  const example = useExample(preset)
  const { second } = useContent()
  const tokens = original ? preset.tokens : design.tokens
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    root.current?.focus()
  }, [])
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (exporting || document.querySelector('dialog[open]')) return
      if (e.key === 'Escape') {
        expand(false)
        show(false)
      }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [exporting])
  function reset() {
    compare(false)
    change({ tokens: preset.tokens, rules: preset.rules }, 'reset')
  }
  return (
    <main ref={root} tabIndex={-1} className={s.editor + (full ? ' ' + s.full : '')}>
      {!full && (
        <header className={s.toolbar}>
          <a href="#" aria-label="Назад" title="Назад">
            <ArrowLeft />
          </a>
          <h1>{preset.name}</h1>
          <a
            className={s.guideLink}
            href={'#' + preset.id + (second ? '/2' : '') + '/guide'}
            aria-label="Документация и лицензия"
            title="Документация и лицензия"
            aria-haspopup="dialog"
          >
            <BookOpen />
            <span>Документация и лицензия</span>
          </a>
          <div className={s.history}>
            <button
              aria-label="Отменить"
              title="Отменить"
              disabled={!canUndo}
              onClick={() => {
                compare(false)
                step(true)
              }}
            >
              <Undo2 />
            </button>
            <button
              aria-label="Повторить"
              title="Повторить"
              disabled={!canRedo}
              onClick={() => {
                compare(false)
                step(false)
              }}
            >
              <Redo2 />
            </button>
            <button aria-label="Сбросить всё" title="Сбросить всё" onClick={reset}>
              <RotateCcw />
              <span>Сбросить всё</span>
            </button>
          </div>
          <button className={s.primary} onClick={() => open(true)}>
            <Download />
            Экспорт
          </button>
        </header>
      )}
      <div className={s.workspace}>
        <section className={s.stage}>
          <div className={s.previewTools}>
            {responsive && (
              <div>
                <button aria-label="Широкий экран" aria-pressed={!compact} onClick={() => resize(false)}>
                  <Monitor />
                </button>
                <button aria-label="Смартфон" aria-pressed={compact} onClick={() => resize(true)}>
                  <Smartphone />
                </button>
              </div>
            )}
            <button
              className={s.mobile}
              aria-label="Масштаб 100%"
              aria-pressed={zoom}
              onClick={() => zoomTo(!zoom)}
            >
              1:1
            </button>
            <button
              aria-pressed={original}
              title={original ? 'Вернуть мои настройки' : 'Показать оригинал'}
              onClick={() => compare(!original)}
            >
              <Columns2 />
              {original ? 'Оригинал' : 'Сравнить'}
            </button>
            {!full && (
              <>
                <button
                  className={s.desktop}
                  aria-label={hidden ? 'Показать настройки' : 'Скрыть настройки'}
                  title={hidden ? 'Показать настройки' : 'Скрыть настройки'}
                  onClick={() => hide(!hidden)}
                >
                  <PanelRight />
                </button>
                <button className={s.mobile} aria-expanded={panel} onClick={() => show(!panel)}>
                  <SlidersHorizontal />
                  Настройки
                </button>
              </>
            )}
            <button
              aria-label={full ? 'Выйти из полноэкранного режима' : 'На весь экран'}
              title={full ? 'Выйти из полноэкранного режима' : 'На весь экран'}
              onClick={() => expand(!full)}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
            <ContentPicker direction={preset.category} />
          </div>
          <div className={s.canvas}>
            <Preview preset={preset} example={example} tokens={tokens} compact={compact} zoom={zoom} />
          </div>
        </section>
        {!full && (
          <aside className={(hidden ? s.hidden : '') + ' ' + (panel ? s.visible : '')}>
            <header>
              <h2>Настройки</h2>
              <button className={s.mobile} aria-label="Закрыть настройки" onClick={() => show(false)}>
                <X />
              </button>
            </header>
            {error && <p role="alert">Сохранение недоступно</p>}
            <Settings
              design={design}
              preset={preset}
              change={(next, k) => {
                compare(false)
                change(next, k)
              }}
            />
          </aside>
        )}
      </div>
      {exporting && (
        <Export design={original ? preset : design} preset={preset} close={() => open(false)} />
      )}
    </main>
  )
}

import { useState } from 'react'
import { Copy, Download, Check } from 'lucide-react'
import { Dialog } from './Dialog'
import { generate, formats, stacks, type Options, type Format } from '../exporters'
import type { Design, Preset } from '../presets/model'
import { download } from '../presets/shared'
import s from '../styles/editor.module.css'
export function Export({
  design,
  preset,
  close,
}: {
  design: Design
  preset: Preset
  close: () => void
}) {
  const [options, set] = useState<Options>({
    format: 'Готовый промпт',
    lang: 'ru',
    detail: 1,
    project: '',
    redesign: false,
    technology: '',
  })
  const [stack, choose] = useState(stacks[0])
  const [status, notify] = useState('')
  const { format, lang, project, detail, redesign, technology } = options
  const text = generate(preset, design, options)
  const file = formats[format]
  const prose = file.endsWith('.txt') || file.endsWith('.md')
  function update(change: Partial<Options>) {
    set({ ...options, ...change })
    notify('')
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      notify('Скопировано')
    } catch {
      const field = document.querySelector<HTMLTextAreaElement>('dialog textarea[readonly]')
      field?.select()
      notify(document.execCommand('copy') ? 'Скопировано' : 'Скопируйте выделенный текст вручную')
    }
  }
  return (
    <Dialog title={'Экспорт · ' + preset.name} close={close} wide>
      <div className={s.export}>
        <section className={s.fields}>
          <label>
            Формат
            <select value={format} onChange={(e) => update({ format: e.target.value as Format })}>
              {Object.keys(formats).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          {prose && (
            <>
              <label>
                Язык
                <select
                  value={lang}
                  onChange={(e) => update({ lang: e.target.value as Options['lang'] })}
                >
                  <option value="ru">Русский</option>
                  <option value="en">English</option>
                </select>
              </label>
              <label>
                Детализация
                <select value={detail} onChange={(e) => update({ detail: +e.target.value })}>
                  {['Краткий', 'Стандартный', 'Подробный'].map((v, i) => (
                    <option key={v} value={i}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Сценарий
                <select
                  value={Number(redesign)}
                  onChange={(e) => update({ redesign: e.target.value === '1' })}
                >
                  <option value="0">Новый интерфейс</option>
                  <option value="1">Редизайн</option>
                </select>
              </label>
              <label>
                Технология
                <select
                  value={stack}
                  onChange={(e) => {
                    choose(e.target.value)
                    update({
                      technology:
                        e.target.selectedIndex === 0 || e.target.value === 'Другая'
                          ? ''
                          : e.target.value,
                    })
                  }}
                >
                  {stacks.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              {stack === 'Другая' && (
                <input
                  aria-label="Своя технология"
                  value={technology}
                  placeholder="Укажите технологию"
                  onChange={(e) => update({ technology: e.target.value })}
                />
              )}
              <label>
                Описание моего проекта
                <textarea
                  rows={4}
                  value={project}
                  placeholder="Необязательно"
                  onChange={(e) => update({ project: e.target.value })}
                />
              </label>
            </>
          )}
        </section>
        <section className={s.output}>
          <textarea readOnly value={text} aria-label="Результат экспорта" spellCheck={false} />
          <div className={s.buttons}>
            <button onClick={copy} className={s.primary}>
              {status === 'Скопировано' ? <Check /> : <Copy />}Копировать
            </button>
            <button
              onClick={() =>
                download(file, text, file.endsWith('.json') ? 'application/json' : 'text/plain')
              }
            >
              <Download />
              Скачать {file}
            </button>
          </div>
          <span role="status">{status}</span>
        </section>
      </div>
    </Dialog>
  )
}

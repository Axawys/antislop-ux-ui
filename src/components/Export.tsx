import { useContent } from './Content'
import { useState } from 'react'
import { Copy, Download, Check } from 'lucide-react'
import { Dialog } from './Dialog'
import { generate, formats, type Options, type Format } from '../exporters'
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
    redesign: false,
  })
  const [status, notify] = useState('')
  const { format, lang, redesign } = options
  const { gameScreen } = useContent()
  const text = generate(preset, design, { ...options, gameScreen: gameScreen.id })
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
              <div className={s.scenario}>
                Сценарий
                <button
                  type="button"
                  role="switch"
                  aria-label="Редизайн"
                  aria-checked={redesign}
                  onClick={() => update({ redesign: !redesign })}
                >
                  <span>Новый интерфейс</span>
                  <i aria-hidden="true" />
                  <span>Редизайн</span>
                </button>
              </div>
            </>
          )}
        </section>
        <section className={s.output}>
          <textarea
            key={format + lang + redesign}
            readOnly
            value={text}
            aria-label="Результат экспорта"
            spellCheck={false}
          />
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

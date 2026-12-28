import { useEffect, useRef, useState } from 'react'
import { Download, X } from 'lucide-react'
import { localFonts } from '../tokens'
import s from '../styles/fonts.module.css'

const sample = 'Съешь ещё этих мягких французских булок, да выпей чаю. 0123456789'

export const specimens = localFonts.map((family) => {
  const name = family.replace(/ Variable$/, '')
  const slug = name.toLowerCase().replaceAll(' ', '')
  return { family, name, file: 'fonts/' + slug + '.zip' }
})

export function FontCatalog() {
  const [impact, setImpact] = useState<boolean>()
  useEffect(() => {
    const face = new FontFace('Impact', 'local("Impact")')
    face.load().then(
      () => setImpact(true),
      () => setImpact(false),
    )
  }, [])
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const [size, setSize] = useState(28)
  return (
    <section aria-label="Образцы шрифтов">
      <div className={s.options}>
        <label htmlFor="specimen-text">Текст для всех шрифтов</label>
        <div className={s.input}>
          <input
            ref={input}
            id="specimen-text"
            value={text}
            placeholder={sample}
            onChange={(event) => setText(event.target.value)}
          />
          {text && (
            <button
              type="button"
              aria-label="Вернуть стандартный текст"
              title="Вернуть стандартный текст"
              onClick={() => {
                setText('')
                input.current?.focus()
              }}
            >
              <X />
            </button>
          )}
        </div>
        <label className={s.size}>
          Размер
          <input
            type="range"
            min="14"
            max="64"
            value={size}
            aria-valuetext={size + ' пикс.'}
            onChange={(event) => setSize(event.target.valueAsNumber)}
          />
          <span>{size} px</span>
        </label>
      </div>
      <p className={s.note}>
        В ZIP-архивах есть шрифты с кириллицей в формате TTF и лицензия SIL OFL 1.1.
      </p>
      <div className={s.list}>
        {specimens.map(({ family, name, file }) => (
          <article key={family}>
            <header>
              <h2>{name}</h2>
              <a
                href={import.meta.env.BASE_URL + file}
                download
                aria-label={'Скачать ' + name + ' в ZIP'}
              >
                <Download /> Скачать ZIP
              </a>
            </header>
            <p dir="auto" style={{ fontFamily: '"' + family + '"', fontSize: size }}>
              {text.trim() ? text : sample}
            </p>
          </article>
        ))}
        <article>
          <header>
            <h2>Impact</h2>
            <a
              href="https://learn.microsoft.com/en-us/typography/font-list/impact"
              target="_blank"
              rel="noreferrer"
            >
              Лицензия Microsoft
            </a>
          </header>
          {impact ? (
            <p dir="auto" style={{ fontFamily: 'Impact', fontSize: size }}>
              {text.trim() ? text : sample}
            </p>
          ) : (
            <span className={s.note} role="status">
              {impact === false
                ? 'Для просмотра установите Impact на устройстве.'
                : 'Проверяем наличие Impact…'}
            </span>
          )}
        </article>
      </div>
    </section>
  )
}

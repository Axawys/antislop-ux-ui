import { red, lake } from './photos'
import { useContent } from '../components/Content'
import { Site } from './Site'
import { useState } from 'react'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
export default function Brutal() {
  const { showPage } = useContent()
  const [page, set] = useState(0)
  const [work, changeWork] = useState(0)
  const [shape, flip] = useState(false)
  return (
    <Site
      detail={{
        title: work ? 'Берег' : 'Кадр',
        label: work ? '02 / 02 · Упаковка' : '01 / 02 · Айдентика',
        image: <img src={work ? lake : red} alt={work ? 'Горное озеро' : 'Красная петля'} />,
        body: (
          <>
            <p>
              {work
                ? 'Серия этикеток для минеральной воды «Берег». Цвет каждой этикетки повторяет оттенок озера в разное время суток.'
                : 'Айдентика кинофестиваля «Кадр». Красная петля связывает афиши, билеты и заставки перед сеансами.'}
            </p>
            <dl>
              <dt>Год</dt>
              <dd>{work ? '2025' : '2026'}</dd>
              <dt>Команда</dt>
              <dd>BOLD Studio</dd>
            </dl>
            <button className="cta" onClick={() => changeWork(1 - work)}>
              Следующая работа <ArrowUpRight size={18} />
            </button>
          </>
        ),
      }}
      brand={
        <>
          BOLD<span style={{ color: 'var(--secondary)' }}>.</span>
        </>
      }
      nav={
        <>
          <button onClick={() => showPage(true)}>Работы</button>
          <button onClick={() => set(1)}>О нас</button>
          <button onClick={() => set(2)}>
            Контакты <ArrowUpRight size={18} />
          </button>
        </>
      }
      media={
        <button className="mascot" onClick={() => flip(!shape)} aria-label="Изменить фигуру">
          <svg viewBox="0 0 320 320">
            <path
              fill="var(--secondary)"
              stroke="var(--text)"
              strokeWidth="var(--stroke)"
              strokeLinejoin="round"
              d={
                shape
                  ? 'M28 34H290V290H28Z'
                  : 'M160 4L192 68 258 36 249 106 315 116 266 163 313 215 245 220 257 288 189 256 156 315 127 252 58 288 70 217 4 209 54 160 6 109 75 102 64 34 130 69Z'
              }
            />
            {[128, 192].map((x) => (
              <g key={x}>
                <ellipse
                  cx={x}
                  cy="130"
                  rx="33"
                  ry="48"
                  stroke="var(--text)"
                  strokeWidth="5"
                  fill="var(--surface)"
                />
                <ellipse cx={x - 8} cy="134" rx="14" ry="27" fill="var(--text)" />
              </g>
            ))}
            <path
              d="M92 195Q158 281 230 190"
              fill="none"
              stroke="var(--text)"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </svg>
        </button>
      }
    >
      <h1 tabIndex={-1}>{['BOLD STUDIO', 'О НАС', 'СВЯЗЬ'][page]}</h1>
      <p>
        {
          [
            'Брендинг, дизайн и digital.',
            'Мы студия из трёх дизайнеров. Работаем в Казани.',
            'hello@bold.example',
          ][page]
        }
      </p>
      <button className="cta" onClick={() => (page ? set(0) : showPage(true))}>
        {page ? (
          <>
            <ArrowLeft />
            Назад
          </>
        ) : (
          <>
            Смотреть работы
            <ArrowUpRight />
          </>
        )}
      </button>
    </Site>
  )
}

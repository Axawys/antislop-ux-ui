import { useContent } from '../components/Content'
import { Site } from './Site'
import { useState } from 'react'
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { photo, lake, red } from './photos'
const works = [
  ['Haus am Hang', 'Zürich · 2025', photo],
  ['Talstation', 'Bern · 2024', lake],
  ['Kunsthalle', 'Basel · 2023', red],
]
export default function Swiss() {
  const { showPage } = useContent()
  const [page, setPage] = useState(0)
  const [index, setIndex] = useState(0)
  const [name, place, image] = works[index]
  return (
    <Site
      brand="Bauwerk"
      detail={{
        title: name,
        label: place,
        image: <img src={image} alt={name} />,
        body: (
          <>
            <p>
              {
                [
                  'Два бетонных объёма соединяет открытая терраса. Верхний этаж выступает над склоном и защищает нижний двор от дождя.',
                  'Панорамные окна станции выходят на озеро. Вдоль фасада проходит пешеходная галерея с видом на горы.',
                  'Бывший цех стал выставочным залом. Центральный пролёт оставили открытым для крупной скульптуры.',
                ][index]
              }
            </p>
            <dl>
              <dt>Площадь</dt>
              <dd>{[240, 820, 1560][index]} м²</dd>
              <dt>Команда</dt>
              <dd>Bauwerk · Zürich</dd>
            </dl>
            <button className="cta" onClick={() => setIndex((index + 1) % works.length)}>
              Следующий проект <ArrowRight size={18} />
            </button>
          </>
        ),
      }}
      nav={
        <>
          {['Projekte', 'Büro', 'Kontakt'].map((title, i) => (
            <button key={title} className={page === i ? 'active' : ''} onClick={() => setPage(i)}>
              {title}
              {i === 2 && <ArrowUpRight size={18} />}
            </button>
          ))}
        </>
      }
      media={
        <>
          <img alt={page === 0 ? name : works[0][0]} src={page === 0 ? image : photo} />
          <figcaption>{page === 0 ? place : 'Zürich · Schweiz'}</figcaption>
        </>
      }
    >
      <span className="num">{page === 0 ? '0' + (index + 1) + ' / 03' : 'Bauwerk · CH'}</span>
      <h1 tabIndex={-1}>{page === 0 ? name : page === 1 ? 'Unser Büro' : 'Kontakt'}</h1>
      {page === 0 ? (
        <footer className="row">
          <button aria-label="Предыдущий проект" onClick={() => setIndex((index + 2) % 3)}>
            <ArrowLeft />
          </button>
          <button className="cta" onClick={() => showPage(true)}>
            О проекте
          </button>
          <button aria-label="Следующий проект" onClick={() => setIndex((index + 1) % 3)}>
            <ArrowRight />
          </button>
        </footer>
      ) : (
        <p>
          {page === 1
            ? 'Wir entwerfen Räume für Kunst, Wohnen und Stadt. Seit 2012 in Zürich.'
            : 'Limmatstrasse 42, Zürich · studio@bauwerk.example'}
        </p>
      )}
    </Site>
  )
}

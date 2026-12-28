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
  const [page, setPage] = useState(0)
  const [index, setIndex] = useState(0)
  const [name, place, image] = works[index]
  return (
    <Site
      brand="Bauwerk"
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
      <h1>{page === 0 ? name : page === 1 ? 'Unser Büro' : 'Kontakt'}</h1>
      {page === 0 ? (
        <footer className="row">
          <button aria-label="Предыдущий проект" onClick={() => setIndex((index + 2) % 3)}>
            <ArrowLeft />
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

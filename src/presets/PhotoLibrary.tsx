import { useState, type CSSProperties } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Images,
  Info,
  PanelLeft,
  Mountain,
  Shapes,
} from 'lucide-react'
import { lake, photo, red, vase } from './photos'
import css from '../styles/photos.css?inline'

const pictures = [
  { src: lake, title: 'Тихие Альпы', alt: 'Озеро у подножия Альп', date: '18 июня 2026', album: 2 },
  {
    src: photo,
    title: 'Дом на склоне',
    alt: 'Бетонный фасад с глубокими тенями',
    date: '15 июня 2026',
    album: 2,
  },
  {
    src: red,
    title: 'Красная петля',
    alt: 'Красная стальная скульптура',
    date: '6 июня 2026',
    album: 3,
  },
  { src: vase, title: 'Сора', alt: 'Керамическая ваза с веткой', date: '3 июня 2026', album: 3 },
]
const albums = [
  ['Все фото', Images],
  ['Избранное', Heart],
  ['Поездки', Mountain],
  ['Дизайн', Shapes],
] as const

export default function PhotoLibrary() {
  const [album, choose] = useState(0)
  const [current, select] = useState(0)
  const [liked, save] = useState([1, 2])
  const [info, show] = useState(false)
  const [sidebar, expand] = useState(true)
  const visible = pictures
    .map((_, i) => i)
    .filter((i) => album === 0 || (album === 1 ? liked.includes(i) : pictures[i].album === album))
  const id = visible.includes(current) ? current : visible[0]
  const picture = pictures[id]
  function turn(step: number) {
    if (visible.length) select(visible[(visible.indexOf(id) + step + visible.length) % visible.length])
  }
  return (
    <main
      className="photos"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          turn(e.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <style>{css}</style>
      {picture && <img className="photo" src={picture.src} alt={picture.alt} />}
      <aside className="stack">
        <div className="row">
          <button
            aria-label={sidebar ? 'Свернуть меню' : 'Развернуть меню'}
            onClick={() => expand(!sidebar)}
          >
            <PanelLeft size={20} />
          </button>
          {sidebar && <h2>Фото</h2>}
        </div>
        {sidebar && (
          <nav
            aria-label="Альбомы"
            style={{ '--album': album, '--albums': albums.length } as CSSProperties}
          >
            {albums.map(([name, Icon], i) => (
              <button
                key={name}
                aria-pressed={i === album}
                onClick={() => {
                  choose(i)
                  show(false)
                }}
              >
                <Icon size={18} />
                {name}
              </button>
            ))}
          </nav>
        )}
      </aside>
      {picture ? (
        <section className="stack">
          <header className="row between">
            <div className="row">
              <button
                aria-label="Предыдущее фото"
                disabled={visible.length < 2}
                onClick={() => turn(-1)}
              >
                <ChevronLeft />
              </button>
              <b aria-live="polite">{picture.title}</b>
              <button aria-label="Следующее фото" disabled={visible.length < 2} onClick={() => turn(1)}>
                <ChevronRight />
              </button>
            </div>
            <div className="row">
              <button
                aria-label="В избранное"
                aria-pressed={liked.includes(id)}
                onClick={() => save(liked.includes(id) ? liked.filter((i) => i !== id) : [...liked, id])}
              >
                <Heart size={20} fill={liked.includes(id) ? 'currentColor' : 'none'} />
              </button>
              <button aria-label="Сведения о фото" aria-expanded={info} onClick={() => show(!info)}>
                <Info size={20} />
              </button>
            </div>
          </header>
          {info && (
            <div className="caption stack">
              <b>{picture.date}</b>
              <small>
                {albums[picture.album][0]} · {visible.indexOf(id) + 1} / {visible.length}
              </small>
              {picture.alt}
            </div>
          )}
          <footer className="row">
            {visible.map((i) => (
              <button key={i} onClick={() => select(i)} aria-pressed={i === id}>
                <img alt={pictures[i].title} src={pictures[i].src} />
              </button>
            ))}
          </footer>
        </section>
      ) : (
        <div className="caption stack">
          <h2>В избранном пока пусто</h2>
          <button onClick={() => choose(0)}>Показать все фото</button>
        </div>
      )}
    </main>
  )
}

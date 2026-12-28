import { useState } from 'react'
import { Bookmark, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react'
import sea from '../assets/art-3.webp'
import { useSwipe } from './shared'
const pages = [
  'Вечером море стало гладким, как стекло. Мы подняли парус и вышли из бухты. На берегу ещё горели окна рыбацких домов.',
  'Когда взошла луна, её отражение вытянулось в узкую полосу. Лодка шла по ней, будто по дороге. Ветер пах солью и мокрым деревом.',
  'На рассвете из тумана показался мыс. Я узнал его по двум соснам, которые росли на самом краю обрыва. До дома оставался час.',
]
export default function Reader() {
  const [page, set] = useState(0)
  const [bookmark, save] = useState(-1)
  function turn(d: number) {
    set(Math.max(0, Math.min(pages.length - 1, page + d)))
  }
  const swipe = useSwipe(turn)
  return (
    <main className="phone" {...swipe}>
      <header className="row between">
        <small>МАРИЯ ЛЕВИНА</small>
        <button
          aria-label="Закладка"
          className="accent"
          onClick={() => save(bookmark === page ? -1 : page)}
        >
          <Bookmark fill={bookmark === page ? 'currentColor' : 'none'} />
        </button>
      </header>
      <img
        src={sea}
        alt="Лодка на волнах при луне"
        style={{ height: 230, width: '100%', borderRadius: 'var(--radius)', boxShadow: 'var(--lift)' }}
      />
      <div className="panel" style={{ border: 0 }}>
        <small className="accent">Глава {page + 1}</small>
        <h1>{['Ночное море', 'Лунный путь', 'Возвращение'][page]}</h1>
        <p style={{ marginTop: 'var(--g)' }}>{pages[page]}</p>
      </div>
      {bookmark >= 0 && (
        <button className="accent" onClick={() => set(bookmark)}>
          <BookOpen />К закладке · {bookmark + 1}
        </button>
      )}
      <footer>
        <button disabled={page === 0} onClick={() => turn(-1)} aria-label="Назад">
          <ChevronLeft />
        </button>
        <span>
          {page + 1} / {pages.length}
        </span>
        <button disabled={page === pages.length - 1} onClick={() => turn(1)} aria-label="Далее">
          <ChevronRight />
        </button>
      </footer>
    </main>
  )
}

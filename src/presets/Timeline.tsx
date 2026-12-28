import { useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Grid2X2, Grid3X3, Heart, Images } from 'lucide-react'
import { lake, photo, vase, red } from './photos'
import sea from '../assets/art-3.webp'
import stream from '../assets/art-2.webp'
import forest from '../assets/art-1.webp'
import { useDetailFocus, useSwipe } from './shared'

const files = [
  { src: lake, name: 'Озеро в горах', day: '18 июня', time: '18:20' },
  { src: photo, name: 'Бетонный фасад', day: '18 июня', time: '15:45' },
  { src: red, name: 'Красная петля', day: '18 июня', time: '14:05' },
  { src: vase, name: 'Ваза с веткой', day: '18 июня', time: '12:48' },
  { src: sea, name: 'Ночное море', day: '12 июня', time: '21:07' },
  { src: stream, name: 'Лесной ручей', day: '12 июня', time: '17:28' },
  { src: forest, name: 'Пиксельный закат', day: '12 июня', time: '16:55' },
]
const dates = [...new Set(files.map((f) => f.day))]
export default function Timeline() {
  const [dense, resize] = useState(false)
  const [only, filter] = useState(false)
  const [likes, save] = useState([lake, sea])
  const [current, open] = useState('')
  const list = files.filter((f) => !only || likes.includes(f.src))
  const index = list.findIndex((f) => f.src === current)
  const file = list[index]
  const root = useDetailFocus(file?.name)
  function move(d: number) {
    open(list[(index + d + list.length) % list.length].src)
  }
  const swipe = useSwipe(move)
  if (file) {
    const liked = likes.includes(file.src)
    return (
      <main ref={root} className="phone viewer" {...swipe}>
        <header className="row between">
          <button aria-label="К снимкам" onClick={() => open('')}>
            <ArrowLeft />
          </button>
          <b>
            {file.day} · {file.time}
          </b>
          <button
            aria-pressed={liked}
            aria-label="Избранное"
            onClick={() => {
              save(liked ? likes.filter((src) => src !== file.src) : [...likes, file.src])
              if (only) open(list.length === 1 ? '' : list[(index + 1) % list.length].src)
            }}
          >
            <Heart fill={liked ? 'currentColor' : 'none'} />
          </button>
        </header>
        <figure className="grow">
          <img alt={file.name} src={file.src} />
        </figure>
        <h1>{file.name}</h1>
        <footer>
          <button aria-label="Предыдущий снимок" disabled={list.length < 2} onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {index + 1} / {list.length}
          </span>
          <button aria-label="Следующий снимок" disabled={list.length < 2} onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </footer>
      </main>
    )
  }
  return (
    <main ref={root} className="phone timeline">
      <header className="row between">
        <h1>{only ? 'Избранное' : 'Снимки'}</h1>
        <button aria-label={dense ? 'Две колонки' : 'Три колонки'} onClick={() => resize(!dense)}>
          {dense ? <Grid2X2 /> : <Grid3X3 />}
        </button>
      </header>
      {dates.map((day) => {
        const dayFiles = list.filter((f) => f.day === day)
        return (
          dayFiles.length > 0 && (
            <section key={day}>
              <h2>{day}</h2>
              <div
                className="prints"
                style={{ gridTemplateColumns: dense ? 'repeat(3,1fr)' : 'repeat(2,1fr)' }}
              >
                {dayFiles.map((f) => (
                  <button key={f.name} data-entry={f.name} onClick={() => open(f.src)}>
                    <img src={f.src} alt={f.name} />
                    {likes.includes(f.src) && (
                      <Heart aria-label="В избранном" size={18} fill="currentColor" />
                    )}
                  </button>
                ))}
              </div>
            </section>
          )
        )
      })}
      {!list.length && (
        <p role="status">Откройте снимок и нажмите на сердце, чтобы добавить его сюда.</p>
      )}
      <footer>
        <button aria-pressed={!only} onClick={() => filter(false)}>
          <Images />
          Снимки
        </button>
        <button aria-pressed={only} onClick={() => filter(true)}>
          <Heart />
          Избранное
        </button>
      </footer>
    </main>
  )
}

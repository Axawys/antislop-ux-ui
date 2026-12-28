import { useState } from 'react'
import { Pin, ChevronLeft, SquarePen, Notebook, Search, Trash2 } from 'lucide-react'
import { useSwipe } from './shared'
const initial = [
  'Поездка в Тбилиси\nКупить билеты на поезд до Батуми',
  'Идеи для мастерской\nСделать стеллаж у окна',
  'Рецепт хлеба\nМука, вода, соль и закваска',
  'Выставка\nЗабрать афиши из типографии',
  'На выходные\nПарк у реки',
]
export default function Notes() {
  const [notes, set] = useState(initial)
  const [selected, open] = useState(-1)
  const [pinned, pin] = useState([0])
  const [query, search] = useState('')
  const [only, filter] = useState(false)
  function toggle(i: number) {
    pin(pinned.includes(i) ? pinned.filter((n) => n !== i) : [...pinned, i])
  }
  return (
    <main className="phone">
      {selected < 0 ? (
        <>
          <h1>Заметки</h1>
          <label className="row">
            <Search className="muted" />
            <input placeholder="Поиск" value={query} onChange={(e) => search(e.target.value)} />
          </label>
          <section className="panel">
            {notes
              .map((v, i) => ({ v, i }))
              .filter(
                ({ v, i }) =>
                  (!only || pinned.includes(i)) && v.toLowerCase().includes(query.toLowerCase()),
              )
              .sort((a, b) => Number(pinned.includes(b.i)) - Number(pinned.includes(a.i)))
              .map(({ v, i }) => (
                <Note
                  key={i}
                  text={v}
                  pinned={pinned.includes(i)}
                  open={() => open(i)}
                  toggle={() => toggle(i)}
                />
              ))}
          </section>
          <footer>
            <button className={!only ? 'accent' : ''} onClick={() => filter(false)}>
              <Notebook />
              Все
            </button>
            <button className={only ? 'accent' : ''} onClick={() => filter(true)}>
              <Pin />
              Закреплённые
            </button>
            <button
              className="accent"
              onClick={() => {
                set([...notes, ''])
                open(notes.length)
                filter(false)
                search('')
              }}
            >
              <SquarePen />
              Создать
            </button>
          </footer>
        </>
      ) : (
        <>
          <div className="row between">
            <button className="accent" onClick={() => open(-1)}>
              <ChevronLeft />
              Назад
            </button>
            <button
              aria-label="Закрепить"
              className={pinned.includes(selected) ? 'accent' : ''}
              onClick={() => toggle(selected)}
            >
              <Pin />
            </button>
          </div>
          <textarea
            autoFocus
            aria-label="Заметка"
            className="grow"
            value={notes[selected]}
            onChange={(e) => set(notes.map((v, i) => (i === selected ? e.target.value : v)))}
          />
          <footer>
            <button
              onClick={() => {
                set(notes.filter((_, i) => i !== selected))
                pin(pinned.filter((i) => i !== selected).map((i) => (i > selected ? i - 1 : i)))
                open(-1)
              }}
            >
              <Trash2 />
              Удалить
            </button>
          </footer>
        </>
      )}
    </main>
  )
}
function Note({
  text,
  pinned,
  open,
  toggle,
}: {
  text: string
  pinned: boolean
  open: () => void
  toggle: () => void
}) {
  const swipe = useSwipe(toggle)
  const [title, body] = text.split('\n')
  return (
    <button className="item" onClick={open} {...swipe}>
      <span className="grow">
        <b>{title || 'Новая заметка'}</b>
        <br />
        <small>{body || 'Без текста'}</small>
      </span>
      {pinned && <Pin className="accent" size={18} />}
    </button>
  )
}

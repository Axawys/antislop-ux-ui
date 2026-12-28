import { useState } from 'react'
import { Bookmark, BookmarkCheck, CalendarDays } from 'lucide-react'
import { useContent } from '../components/Content'
import { Site } from './Site'
import { lake, red, vase } from './photos'

const classes = [
  {
    title: 'Пейзажная съёмка',
    date: '12 июля',
    time: '10:00',
    duration: '3 часа',
    image: lake,
    place: 'Парк у озера',
    description:
      'Научимся выбирать ракурс и настраивать экспозицию для неба и воды. Возьмите камеру или смартфон.',
  },
  {
    title: 'Объём и цвет',
    date: '16 июля',
    time: '18:30',
    duration: '2 часа',
    image: red,
    place: 'Студия 4',
    description:
      'Соберём объёмную композицию из цветной бумаги и посмотрим, как направленный свет меняет её силуэт. Материалы есть в студии.',
  },
  {
    title: 'Ручная лепка',
    date: '19 июля',
    time: '12:00',
    duration: '2,5 часа',
    image: vase,
    place: 'Гончарная мастерская',
    description:
      'Сформуем небольшую вазу из шамотной глины и подберём глазурь. Готовую работу можно забрать через неделю после обжига.',
  },
]

export default function Bootstrap() {
  const { showPage } = useContent()
  const [current, select] = useState(classes[0])
  const [saved, save] = useState<string[]>([])
  const [favorites, filter] = useState(false)
  const [query, search] = useState('')
  const visible = classes.filter(
    ({ title }) =>
      (!favorites || saved.includes(title)) && title.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const marked = saved.includes(current.title)
  function showFavorites(value: boolean) {
    filter(value)
    search('')
  }
  return (
    <Site
      brand="Практика"
      nav={
        <>
          <button aria-pressed={!favorites} onClick={() => showFavorites(false)}>
            Афиша
          </button>
          <button aria-pressed={favorites} onClick={() => showFavorites(true)}>
            Избранное ({saved.length})
          </button>
        </>
      }
      media={
        <div className="workshops">
          {visible.map((item) => (
            <div className="workshop" key={item.title}>
              <img src={item.image} alt="" />
              <div>
                <small>
                  <CalendarDays size={16} /> {item.date} · {item.time}
                </small>
                <h2>{item.title}</h2>
                <button
                  className="cta"
                  aria-label={'Подробнее · ' + item.title}
                  onClick={() => {
                    select(item)
                    showPage(true)
                  }}
                >
                  Подробнее
                </button>
              </div>
            </div>
          ))}
          {!visible.length && (
            <div role="status">
              <p>{query.trim() ? 'Занятий с таким названием нет.' : 'В избранном пока нет занятий.'}</p>
              <button className="cta" onClick={() => showFavorites(false)}>
                Все занятия
              </button>
            </div>
          )}
        </div>
      }
      detail={{
        title: current.title,
        label: current.date + ' · ' + current.time,
        image: <img alt={current.title} src={current.image} />,
        body: (
          <>
            <p>{current.description}</p>
            <dl>
              <dt>Место</dt>
              <dd>{current.place}</dd>
              <dt>Длительность</dt>
              <dd>{current.duration}</dd>
            </dl>
            <button
              className="cta"
              aria-pressed={marked}
              onClick={() =>
                save(marked ? saved.filter((t) => t !== current.title) : [...saved, current.title])
              }
            >
              {marked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              {marked ? 'В избранном' : 'В избранное'}
            </button>
          </>
        ),
      }}
    >
      <h1 tabIndex={-1}>{favorites ? 'Избранное' : 'Мастер-классы'}</h1>
      <input
        type="search"
        value={query}
        aria-label="Поиск мастер-классов"
        placeholder="Поиск по названию"
        onChange={(e) => search(e.target.value)}
      />
    </Site>
  )
}

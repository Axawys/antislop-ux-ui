import { useState } from 'react'
import { BookMarked, CircleCheck, CircleDot, MessagesSquare } from 'lucide-react'
import { useContent } from '../components/Content'
import { Site } from './Site'

const issues = [
  {
    id: 126,
    title: 'В поиске не учитывается буква «ё»',
    author: 'Катя',
    time: 'сегодня в 14:32',
    text: 'По запросу «Три сестры» книга находится сразу. А если искать «Вишневый сад», поиск пропускает издание с буквой «ё» в названии.',
  },
  {
    id: 124,
    title: 'Сохранять позицию при возврате к списку',
    author: 'Ян',
    time: 'вчера в 19:10',
    text: 'Если открыть пятнадцатую книгу и вернуться, список прокручивается к началу. Хочу вернуться к той же строке.',
  },
  {
    id: 119,
    title: 'Добавить выгрузку закладок в CSV',
    author: 'Фёдор',
    time: '12 мая',
    text: 'Для книжного клуба собираю список цитат. Нужны столбцы с автором, названием книги, страницей и текстом закладки.',
  },
  {
    id: 115,
    title: 'Тёмная тема для режима чтения',
    author: 'Саша',
    time: '10 мая',
    text: 'Фон страницы меняется вместе с системной темой, но поля по краям остаются белыми.',
  },
  {
    id: 108,
    title: 'Показывать переводчика рядом с автором',
    author: 'Ира',
    time: '4 мая',
    text: 'У одного романа есть несколько переводов. Сейчас различить их можно только по году издания.',
  },
]
export default function Primer() {
  const { showPage } = useContent()
  const [closed, setClosed] = useState([108])
  const [done, filter] = useState(false)
  const [query, search] = useState('')
  const [issue, select] = useState(issues[0])
  const visible = issues.filter(
    ({ id, title }) =>
      closed.includes(id) === done && title.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const Status = done ? CircleCheck : CircleDot
  const resolved = closed.includes(issue.id)
  return (
    <Site
      brand={
        <>
          <BookMarked size={19} /> полка / reader
        </>
      }
      nav={[false, true].map((v) => (
        <button
          key={String(v)}
          aria-pressed={done === v}
          onClick={() => {
            filter(v)
            search('')
          }}
        >
          {v ? <CircleCheck size={18} /> : <CircleDot size={18} />}
          {v ? 'Закрытые' : 'Открытые'} <span>{v ? closed.length : issues.length - closed.length}</span>
        </button>
      ))}
      detail={{
        title: issue.title,
        label: '#' + issue.id + (resolved ? ' · Закрыта' : ' · Открыта'),
        back: 'Все задачи',
        body: (
          <>
            <div className="thread">
              <div>
                <MessagesSquare size={18} /> {issue.author} · {issue.time}
              </div>
              <p>{issue.text}</p>
            </div>
            <button
              className="cta"
              onClick={() => {
                setClosed(resolved ? closed.filter((id) => id !== issue.id) : [...closed, issue.id])
                filter(!resolved)
              }}
            >
              {resolved ? <CircleDot size={18} /> : <CircleCheck size={18} />}
              {resolved ? 'Открыть заново' : 'Закрыть задачу'}
            </button>
          </>
        ),
      }}
    >
      <div className="issueTools">
        <h1 tabIndex={-1}>Задачи</h1>
        <input
          type="search"
          aria-label="Поиск задач"
          placeholder="Поиск по названию"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      <div className="issues">
        <div>
          Название <small>Найдено · {visible.length}</small>
        </div>
        {visible.map((row) => (
          <button
            key={row.id}
            onClick={() => {
              select(row)
              showPage(true)
            }}
          >
            <Status size={18} aria-label={done ? 'Закрыта' : 'Открыта'} />
            <span>
              <strong>{row.title}</strong>
              <small>
                #{row.id} · {row.author}
              </small>
            </span>
            <small>{row.time}</small>
          </button>
        ))}
        {!visible.length && (
          <div role="status">
            Задач не найдено
            <button
              onClick={() => {
                search('')
                filter(closed.length === issues.length)
              }}
            >
              Сбросить фильтр
            </button>
          </div>
        )}
      </div>
    </Site>
  )
}

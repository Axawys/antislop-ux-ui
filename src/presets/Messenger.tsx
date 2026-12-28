import { useDetailFocus } from './shared'
import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, Search, Send, X } from 'lucide-react'
import { lake, photo, vase, red } from './photos'

const conversations = [
  {
    name: 'Аня Соколова',
    time: '14:26',
    initial: 'АС',
    unread: 2,
    messages: ['Слушай, я нашла тропу к озеру.', 'В субботу идём в горы?'],
  },
  {
    name: 'Студия 12',
    time: '13:40',
    image: red,
    unread: 1,
    messages: ['Илья забрал макеты из печати.', 'Лена · Привезу их к трём.'],
  },
  {
    name: 'Олег Фомин',
    time: '12:15',
    initial: 'ОФ',
    unread: 0,
    messages: ['Возьму палатку и котелок.', 'А термос у тебя остался?'],
  },
  {
    name: 'Походы выходного дня',
    time: '11:03',
    image: lake,
    unread: 4,
    messages: [
      'Встречаемся в 8:00 у вокзала.',
      'Маршрут пройдёт вдоль реки.',
      'После моста будет крутой подъём.',
      'Не забудьте треккинговые палки.',
    ],
  },
  {
    name: 'Керамика',
    time: '10:22',
    image: vase,
    unread: 0,
    messages: ['Завтра открываем печь.', 'Чашки можно забирать после 16:00.'],
  },
  {
    name: 'Света Миронова',
    time: '09:51',
    initial: 'СМ',
    unread: 0,
    messages: ['Спасибо за фотографии!', 'На обложку выбрала третью.'],
  },
  {
    name: 'Архитектурное бюро',
    time: 'Вчера',
    image: photo,
    unread: 0,
    messages: ['Заказчик утвердил план двора.', 'Разрезы лежат в общей папке.'],
  },
  {
    name: 'Никита',
    time: 'Вчера',
    initial: 'Н',
    unread: 0,
    messages: ['Твой велосипед готов.', 'Поменял цепь и настроил тормоза.'],
  },
]
export default function Messenger() {
  const [threads, set] = useState(() =>
    conversations.map((chat) => ({ ...chat, replies: [] as string[] })),
  )
  const [current, open] = useState('')
  const [query, search] = useState<string>()
  const [only, filter] = useState(false)
  const [draft, write] = useState('')
  const last = useRef<HTMLDivElement>(null)
  const chat = threads.find((t) => t.name === current)
  const root = useDetailFocus(chat?.name)
  const unread = threads.filter((t) => t.unread)
  const visible = (only ? unread : threads).filter((t) =>
    t.name.toLowerCase().includes(query?.trim().toLowerCase() ?? ''),
  )
  useLayoutEffect(() => {
    if (last.current) last.current.scrollTop = last.current.scrollHeight
  }, [chat])
  if (chat)
    return (
      <main ref={root} className="phone messenger conversationView">
        <header className="row">
          <button
            aria-label="К чатам"
            onClick={() => {
              open('')
              write('')
            }}
          >
            <ArrowLeft />
          </button>
          <h1>{chat.name}</h1>
        </header>
        <div className="messages stack" role="log" ref={last}>
          {chat.messages.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {chat.replies.map((text, i) => (
            <p className="mine" key={i}>
              {text}
            </p>
          ))}
        </div>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault()
            if (!draft.trim()) return
            set([
              { ...chat, replies: [...chat.replies, draft.trim()], time: 'Сейчас' },
              ...threads.filter((t) => t !== chat),
            ])
            write('')
          }}
        >
          <input
            aria-label="Сообщение"
            placeholder="Сообщение"
            value={draft}
            onChange={(e) => write(e.target.value)}
          />
          <button aria-label="Отправить" className="action" disabled={!draft.trim()}>
            <Send size={20} />
          </button>
        </form>
      </main>
    )
  return (
    <main ref={root} className="phone messenger">
      <header>
        <div className="row between">
          {query === undefined ? (
            <h1>Чаты</h1>
          ) : (
            <input
              type="search"
              autoFocus
              aria-label="Поиск чатов"
              placeholder="Имя или группа"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          )}
          <button
            aria-label={query === undefined ? 'Поиск чатов' : 'Закрыть поиск'}
            onClick={() => search(query === undefined ? '' : undefined)}
          >
            {query === undefined ? <Search /> : <X />}
          </button>
        </div>
        <div className="folders row">
          <button aria-pressed={!only} onClick={() => filter(false)}>
            Все чаты
          </button>
          <button aria-pressed={only} onClick={() => filter(true)}>
            Непрочитанные · {unread.length}
          </button>
        </div>
      </header>
      <section>
        {visible.map((t) => (
          <button
            key={t.name}
            data-entry={t.name}
            className="chatRow"
            onClick={() => {
              open(t.name)
              set(threads.map((row) => (row === t ? { ...row, unread: 0 } : row)))
            }}
          >
            {t.image ? (
              <img alt="" src={t.image} />
            ) : (
              <span className="initial" aria-hidden="true">
                {t.initial}
              </span>
            )}
            <span className="summary">
              <b>{t.name}</b>
              <small>{t.time}</small>
              <span>{t.replies.length ? 'Вы · ' + t.replies.at(-1) : t.messages.at(-1)}</span>
              {!!t.unread && (
                <small className="unread" aria-label={'Непрочитанных сообщений ' + t.unread}>
                  {t.unread}
                </small>
              )}
            </span>
          </button>
        ))}
        {!visible.length && <p role="status">{query ? 'Чаты не найдены' : 'Все сообщения прочитаны'}</p>}
      </section>
    </main>
  )
}

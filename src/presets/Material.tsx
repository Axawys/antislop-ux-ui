import { useLayoutEffect, useRef, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Trash2, X } from 'lucide-react'

type Meeting = { id: number; day: number; hour: number; title: string; tone: string }
const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт']
const hours = [9, 10, 11, 12, 13, 14, 15, 16]
const initial: Meeting[] = [
  { id: 1, day: 0, hour: 9, title: 'Планёрка', tone: 'accent' },
  { id: 2, day: 0, hour: 13, title: 'Макеты', tone: 'success' },
  { id: 3, day: 1, hour: 11, title: 'Съёмка', tone: 'danger' },
  { id: 4, day: 2, hour: 10, title: 'Обзор проекта', tone: 'accent' },
  { id: 5, day: 2, hour: 15, title: 'Встреча', tone: 'success' },
  { id: 6, day: 3, hour: 12, title: 'Обед с Лизой', tone: 'danger' },
  { id: 7, day: 4, hour: 9, title: 'Показ работ', tone: 'success' },
  { id: 8, day: 4, hour: 14, title: 'Итоги недели', tone: 'accent' },
]
const start = new Date()
const today = (start.getDay() + 6) % 7
function date(day: number) {
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() - today + day)
}
function dayLabel(day: number) {
  return date(day).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
}
function weekLabel(first: number) {
  const from = date(first)
  const to = date(first + 4)
  const month = (value: Date) => value.toLocaleDateString('ru-RU', { month: 'long' })
  if (from.getFullYear() !== to.getFullYear()) {
    return month(from) + ' ' + from.getFullYear() + ' – ' + month(to) + ' ' + to.getFullYear()
  }
  const months = from.getMonth() === to.getMonth() ? month(from) : month(from) + ' – ' + month(to)
  return months + ' ' + from.getFullYear()
}
export default function Material() {
  const [week, setWeek] = useState(0)
  const [meetings, setMeetings] = useState(initial)
  const [draft, setDraft] = useState<Meeting>()
  const trigger = useRef<HTMLButtonElement>(null)
  const editing = !!draft
  useLayoutEffect(() => {
    if (!editing) trigger.current?.focus()
  }, [editing])
  const first = week * 7
  const days = weekdays.map((_, i) => first + i)
  const occupied =
    draft && meetings.some((m) => m.id !== draft.id && m.day === draft.day && m.hour === draft.hour)
  function edit(day: number, hour: number) {
    setDraft(
      meetings.find((m) => m.day === day && m.hour === hour) ?? {
        id: 0,
        day,
        hour,
        title: '',
        tone: 'accent',
      },
    )
  }
  function create() {
    for (const day of days) {
      const hour = hours.find((h) => !meetings.some((m) => m.day === day && m.hour === h))
      if (hour !== undefined) {
        edit(day, hour)
        return
      }
    }
  }
  function save() {
    if (!draft || occupied || !draft.title.trim()) return
    const event = { ...draft, title: draft.title.trim() }
    setMeetings(
      event.id
        ? meetings.map((m) => (m.id === event.id ? event : m))
        : [...meetings, { ...event, id: Date.now() }],
    )
    setDraft(undefined)
  }
  return (
    <main className="calendar">
      <style>{`
.calendar{padding:var(--space);min-height:100%;display:flex;flex-direction:column;gap:var(--g);background:var(--secondary)}
.calendar header{flex-wrap:wrap}
.calendar header h1{font-size:1.55em;letter-spacing:-.02em}
.calendar header h1::first-letter{text-transform:uppercase}
.calendar header button{min-width:2.35em;min-height:2.35em}
.calendar header .current{border:var(--edge);padding:0 .9em}
.calendar .agenda{display:grid;grid-template-columns:4.3em repeat(5,minmax(7em,1fr));grid-template-rows:auto repeat(8,minmax(2.6em,1fr));flex:1;background:var(--panel);border-radius:var(--radius);box-shadow:var(--lift);padding:var(--g);text-align:center;border:var(--edge)}
.calendar .date{display:grid;justify-items:center;gap:4px;padding-bottom:.6em}
.calendar .date b{font-size:1.25em;display:grid;place-items:center;width:1.8em;height:1.8em;border-radius:50%;font-weight:500}
.calendar .date .today{background:var(--accent);color:var(--on-accent)}
.calendar .time{text-align:right;padding:.25em .7em 0 0;border-top:var(--edge)}
.calendar .cell{padding:3px;border-top:var(--edge);border-left:var(--edge);display:flex;min-width:0}
.calendar .cell button{flex:1;justify-content:start;padding:.25em .65em;text-align:left;overflow-wrap:anywhere;font-size:.86em;border-radius:calc(var(--radius)*.55);position:relative}
.calendar .cell .event{background:color-mix(in srgb,var(--tone) 17%,var(--surface));border-left:3px solid var(--tone);font-weight:500}
.calendar .cell button:hover{background:color-mix(in srgb,var(--accent) 15%,var(--surface));color:var(--text)}
.calendar .cell button:not(.event):hover:after{content:'+';margin:auto;color:var(--accent)}
.calendar .sheet{position:absolute;inset:0;background:#0005;display:grid;place-items:center;z-index:2;padding:var(--space)}
.calendar form{width:min(410px,100%);background:var(--surface)}
.calendar form label{display:grid;gap:5px}
.calendar form input,.calendar form select{padding:.5em;border:var(--edge);border-radius:calc(var(--radius)*.5);background:var(--bg)}
.calendar form button{min-height:2.3em}
.calendar .invalid{color:var(--danger)}
.calendar .action:disabled{opacity:.5}
.calendar button:active{background:color-mix(in srgb,var(--accent) 20%,var(--surface));color:var(--text)}
`}</style>
      <header className="row" inert={editing}>
        <CalendarDays className="accent" size={28} />
        <h1 className="grow">{weekLabel(first)}</h1>
        <button className="current" onClick={() => setWeek(0)}>
          Сегодня
        </button>
        <button aria-label="Предыдущая неделя" onClick={() => setWeek(week - 1)}>
          <ChevronLeft />
        </button>
        <button aria-label="Следующая неделя" onClick={() => setWeek(week + 1)}>
          <ChevronRight />
        </button>
        <button
          className="action"
          disabled={meetings.filter((m) => days.includes(m.day)).length === days.length * hours.length}
          onClick={(e) => {
            trigger.current = e.currentTarget
            create()
          }}
        >
          <Plus size={19} />
          Событие
        </button>
      </header>
      <section className="agenda" aria-label="Расписание недели" inert={editing}>
        <span />
        {days.map((day, i) => (
          <div className="date" key={day}>
            <small>{weekdays[i]}</small>
            <b className={day === today ? 'today' : ''}>{date(day).getDate()}</b>
          </div>
        ))}
        {hours.map((hour) => (
          <div key={hour} style={{ display: 'contents' }}>
            <small className="time">{hour}:00</small>
            {days.map((day) => {
              const event = meetings.find((m) => m.day === day && m.hour === hour)
              return (
                <div key={day} className="cell">
                  <button
                    className={event ? 'event' : ''}
                    style={
                      event
                        ? ({ '--tone': 'var(--' + event.tone + ')' } as React.CSSProperties)
                        : undefined
                    }
                    aria-label={
                      (event?.title ?? 'Добавить событие') + ' · ' + dayLabel(day) + ' ' + hour + ':00'
                    }
                    onClick={(e) => {
                      trigger.current = e.currentTarget
                      edit(day, hour)
                    }}
                  >
                    {event?.title}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </section>
      {draft && (
        <div
          className="sheet"
          onKeyDown={(e) => {
            if (e.key === 'Escape') setDraft(undefined)
          }}
        >
          <form
            className="panel stack"
            role="dialog"
            aria-label="Событие"
            onSubmit={(e) => {
              e.preventDefault()
              save()
            }}
          >
            <div className="row between">
              <h2>{draft.id ? 'Изменить событие' : 'Новое событие'}</h2>
              <button type="button" aria-label="Закрыть" onClick={() => setDraft(undefined)}>
                <X />
              </button>
            </div>
            <label>
              Название
              <input
                autoFocus
                required
                maxLength={32}
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </label>
            <div className="row">
              <label className="grow">
                День
                <select value={draft.day} onChange={(e) => setDraft({ ...draft, day: +e.target.value })}>
                  {days.map((day) => (
                    <option key={day} value={day}>
                      {dayLabel(day)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Время
                <select
                  value={draft.hour}
                  onChange={(e) => setDraft({ ...draft, hour: +e.target.value })}
                >
                  {hours.map((hour) => (
                    <option key={hour} value={hour}>
                      {hour}:00
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {occupied && (
              <small role="alert" className="invalid">
                Это время уже занято
              </small>
            )}
            <div className="row between">
              {draft.id !== 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMeetings(meetings.filter((m) => m.id !== draft.id))
                    setDraft(undefined)
                  }}
                >
                  <Trash2 size={18} />
                  Удалить
                </button>
              )}
              <button type="submit" className="action" disabled={!!occupied || !draft.title.trim()}>
                Сохранить
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

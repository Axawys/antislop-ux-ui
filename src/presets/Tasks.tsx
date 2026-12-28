import { useState } from 'react'
import { Plus, Check, CalendarDays, ListChecks, CheckCircle2, X } from 'lucide-react'
const initial = [
  'Подготовить макет',
  'Позвонить в студию',
  'Забрать посылку',
  'Отправить смету',
  'Купить билеты',
]
export default function Tasks() {
  const [tasks, set] = useState(initial)
  const [done, mark] = useState([3])
  const [complete, filter] = useState(false)
  const [draft, edit] = useState<string>()
  return (
    <main className="phone">
      <div className="row accent">
        <CalendarDays /> Понедельник, 15 июня
      </div>
      <h1>Мой день</h1>
      <section className="panel" style={{ background: 'var(--secondary)', padding: 'var(--space)' }}>
        <b aria-live="polite">Осталось задач: {tasks.length - done.length}</b>
        <div style={{ marginTop: 10, height: 8, background: 'var(--surface)', borderRadius: 8 }}>
          <div
            style={{
              width: (done.length / tasks.length) * 100 + '%',
              height: '100%',
              background: 'var(--accent)',
              borderRadius: 8,
            }}
          />
        </div>
      </section>
      <section className="stack grow">
        {tasks.map(
          (v, i) =>
            done.includes(i) === complete && (
              <button
                className="item panel"
                key={i}
                onClick={() => mark(complete ? done.filter((n) => n !== i) : [...done, i])}
              >
                <span
                  style={{
                    border: 'var(--edge)',
                    width: 24,
                    height: 24,
                    flexShrink: 0,
                    background: complete ? 'var(--success)' : 'var(--bg)',
                    color: 'white',
                    borderRadius: 5,
                  }}
                >
                  {complete && <Check size={20} />}
                </span>
                <span style={{ textDecoration: complete ? 'line-through' : '' }}>{v}</span>
              </button>
            ),
        )}
      </section>
      {draft !== undefined ? (
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) {
              set([...tasks, draft.trim()])
              edit(undefined)
              filter(false)
            }
          }}
        >
          <input autoFocus aria-label="Задача" value={draft} onChange={(e) => edit(e.target.value)} />
          <button type="submit" aria-label="Сохранить">
            <Check />
          </button>
          <button type="button" aria-label="Отменить" onClick={() => edit(undefined)}>
            <X />
          </button>
        </form>
      ) : (
        <button className="action" style={{ alignSelf: 'flex-end' }} onClick={() => edit('')}>
          <Plus />
          Задача
        </button>
      )}
      <footer>
        <button className={!complete ? 'accent' : ''} onClick={() => filter(false)}>
          <ListChecks />В работе
        </button>
        <button className={complete ? 'accent' : ''} onClick={() => filter(true)}>
          <CheckCircle2 />
          Выполнено
        </button>
      </footer>
    </main>
  )
}

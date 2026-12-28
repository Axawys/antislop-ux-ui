import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownToLine,
  Check,
  File,
  FileText,
  Image,
  Laptop,
  Monitor,
  Send,
  Settings,
  Smartphone,
  Star,
  X,
} from 'lucide-react'
import css from '../styles/localSend.css?inline'

const tabs = [
  { title: 'Получить', Icon: ArrowDownToLine },
  { title: 'Отправить', Icon: Send },
  { title: 'Настройки', Icon: Settings },
]
const devices = [
  { name: 'Тихая панда', code: '27', system: 'Windows', favorite: true, Icon: Laptop },
  { name: 'Быстрый кит', code: '09', system: 'Android', Icon: Smartphone },
  { name: 'Лесной кот', code: '42', system: 'Linux', Icon: Monitor },
]
const receivedFile = 'Билеты.pdf · 760 КБ'
const files = [
  { name: 'Маршрут.pdf', kind: 'Файл', size: '420 КБ', Icon: File },
  { name: 'Маяк.jpg', kind: 'Фото', size: '3,8 МБ', Icon: Image },
  { name: 'Адрес.txt', kind: 'Текст', size: '84 Б', Icon: FileText },
]

function Progress({
  device,
  receive,
  selection,
  close,
}: {
  device: string
  receive: boolean
  selection: number[]
  close: (done: boolean) => void
}) {
  const [percent, setPercent] = useState(0)
  const done = percent === 100
  useEffect(() => {
    if (done) return
    const timer = window.setInterval(() => setPercent((value) => Math.min(value + 2, 100)), 60)
    return () => clearInterval(timer)
  }, [done])
  return (
    <div className="transfer stack">
      <h2 role="status">{done ? 'Демонстрация завершена' : receive ? 'Получение' : 'Отправка'}</h2>
      <p>
        {receive ? 'Отправитель' : 'Получатель'} · {device}
      </p>
      <small>{receive ? receivedFile : selection.map((i) => files[i].name).join(', ')}</small>
      <progress value={percent} max={100} aria-label="Ход операции" />
      <strong>{percent}%</strong>
      <button className="action" autoFocus onClick={() => close(done)}>
        {done ? 'Готово' : 'Отменить'}
      </button>
    </div>
  )
}

export default function LocalSend() {
  const [tab, setTab] = useState('Отправить')
  const [name, setName] = useState('Синий лис')
  const [selected, setSelected] = useState([0])
  const [favorites, setFavorites] = useState(false)
  const [peer, setPeer] = useState('')
  const [incoming, setIncoming] = useState(true)
  const currentTab = useRef<HTMLButtonElement>(null)
  function close(done: boolean) {
    if (done && tab === 'Получить') setIncoming(false)
    setPeer('')
    requestAnimationFrame(() => currentTab.current?.focus())
  }
  function toggle(i: number) {
    setSelected(selected.includes(i) ? selected.filter((item) => item !== i) : [...selected, i])
  }
  return (
    <main className="sharing">
      <style>{css}</style>
      <nav aria-label="Разделы LocalSend">
        {tabs.map(({ title, Icon }) => (
          <button
            key={title}
            ref={tab === title ? currentTab : null}
            aria-pressed={tab === title}
            onClick={() => setTab(title)}
            disabled={!!peer}
          >
            <span>
              <Icon />
            </span>
            {title}
          </button>
        ))}
      </nav>
      <section className="workspace stack">
        <header className="row between">
          <h1>{tab}</h1>
          <small>Демо без передачи данных</small>
        </header>
        {peer ? (
          <Progress device={peer} receive={tab === 'Получить'} selection={selected} close={close} />
        ) : tab === 'Получить' ? (
          <div className="transfer stack">
            <small>На этом устройстве</small>
            <h2 className="accent">{name.trim() || 'Синий лис'} #15</h2>
            {incoming ? (
              <div className="panel stack">
                <p>
                  <b>{devices[0].name}</b> отправляет файл
                </p>
                <span>{receivedFile}</span>
                <div className="row">
                  <button onClick={() => setIncoming(false)}>Отклонить</button>
                  <button className="action" onClick={() => setPeer(devices[0].name)}>
                    Принять
                  </button>
                </div>
              </div>
            ) : (
              <button className="action" onClick={() => setIncoming(true)}>
                Повторить запрос
              </button>
            )}
          </div>
        ) : tab === 'Настройки' ? (
          <div className="settings stack">
            <label className="stack">
              Имя устройства
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Синий лис"
                maxLength={24}
              />
            </label>
            <small>Имя отображается в разделе «Получить».</small>
            <button onClick={() => setName('Синий лис')} disabled={name === 'Синий лис'}>
              Вернуть исходное имя
            </button>
          </div>
        ) : (
          <>
            <h2>Выбрано · {selected.length}</h2>
            <div className="chosenFiles">
              {selected.length ? (
                selected.map((index) => {
                  const { name, size, Icon } = files[index]
                  return (
                    <button key={name} onClick={() => toggle(index)} aria-label={'Убрать ' + name}>
                      <Icon />
                      <span>
                        {name}
                        <small>{size}</small>
                      </span>
                      <X size={18} />
                    </button>
                  )
                })
              ) : (
                <span>Выберите пример файла ниже</span>
              )}
            </div>
            <div className="row types">
              {files.map(({ kind, Icon }, i) => (
                <button key={kind} aria-pressed={selected.includes(i)} onClick={() => toggle(i)}>
                  {selected.includes(i) ? <Check /> : <Icon />}
                  {kind}
                </button>
              ))}
            </div>
            <div className="row between targets">
              <h2>Устройства рядом</h2>
              <button
                aria-pressed={favorites}
                onClick={() => setFavorites(!favorites)}
                title="Только избранные"
                aria-label="Только избранные"
              >
                <Star fill={favorites ? 'currentColor' : 'none'} size={21} />
              </button>
            </div>
            <div className="devices">
              {devices
                .filter((d) => !favorites || d.favorite)
                .map(({ name, Icon, code, system, favorite }) => (
                  <button
                    key={name}
                    className="panel"
                    disabled={!selected.length}
                    onClick={() => setPeer(name)}
                  >
                    <Icon size={34} />
                    <span>
                      <strong>{name}</strong>
                      <small>
                        {system} · #{code}{' '}
                        {favorite && <Star size={14} fill="currentColor" aria-label="В избранном" />}
                      </small>
                    </span>
                  </button>
                ))}
            </div>
          </>
        )}
      </section>
    </main>
  )
}

import { useLayoutEffect, useRef, useState } from 'react'
import {
  Apple,
  ArrowLeft,
  ArrowRight,
  Backpack,
  CarFront,
  Navigation,
  ShieldCheck,
  Check,
  FolderOpen,
  Gamepad2,
  Heart,
  KeyRound,
  Leaf,
  Map,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Star,
  Volume2,
} from 'lucide-react'
import { useContent } from '../components/Content'
import type { GameScreen } from './gameScreens'
import GameBackdrop from './GameBackdrop'
import css from '../styles/game.css?inline'

const defaults = { volume: 60, scale: 100, hints: true, solid: false }
const saves = [
  { title: 'Старый мост', time: '18:42', step: 7 },
  { title: 'У ручья', time: '18:26', step: 4 },
  { title: 'Опушка', time: '18:05', step: 0 },
]
const apple = { icon: Apple, name: 'Яблоко', info: 'Лисёнок Рен обменяет его на ключ от домика.' }
const key = {
  icon: KeyRound,
  name: 'Ключ',
  info: 'Рен дал его в обмен на яблоко. Открывает домик у моста.',
}
const items = [
  { icon: Map, name: 'Карта', info: 'Тропа идёт от опушки к ручью и заканчивается у старого моста.' },
  { icon: Leaf, name: 'Лист клёна', info: 'Засушенный лист из гербария лесника.' },
]
const playerIcons: Partial<Record<string, typeof Navigation>> = {
  command: Navigation,
  rally: CarFront,
  heraldry: ShieldCheck,
}
const stars = [2, 5, 8]

function sound(volume: number) {
  if (!volume || !window.AudioContext) return
  const context = new AudioContext()
  const tone = context.createOscillator()
  const gain = context.createGain()
  gain.gain.value = volume / 700
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18)
  tone.frequency.value = 740
  tone.connect(gain).connect(context.destination)
  tone.onended = () => void context.close()
  tone.start()
  tone.stop(context.currentTime + 0.2)
}

export default function GameMenu({ styleId, compact }: { styleId: string; compact: boolean }) {
  const { gameScreen, select } = useContent()
  const Player = playerIcons[styleId]
  const page = gameScreen.id
  const [settings, configure] = useState(defaults)
  const [letters, setLetters] = useState(false)
  const [slot, setSlot] = useState(0)
  const [position, move] = useState(0)
  const [furthest, progress] = useState(0)
  const [selected, inspect] = useState(0)
  const [equipped, equip] = useState(1)
  const [traded, trade] = useState(false)
  const [asked, ask] = useState(false)
  const bag = [traded ? key : apple, ...items]
  const item = bag[selected]
  const Equipped = bag[equipped].icon
  const count = stars.filter((n) => n <= furthest).length
  const root = useRef<HTMLElement>(null)
  const previous = useRef(page)
  const parent = useRef<GameScreen>('')
  const focusNext = useRef(false)
  useLayoutEffect(() => {
    const node = root.current!
    if (node.closest('.thumb')) return
    const from = previous.current
    if (page === 'settings' || page === 'load') parent.current = from === 'pause' ? 'pause' : ''
    previous.current = page
    node.parentElement!.scrollTop = 0
    if (!focusNext.current) return
    focusNext.current = false
    const target =
      node.querySelector<HTMLElement>('[data-opens="' + from + '"]') ??
      node.querySelector<HTMLElement>('button, input')
    target?.focus({ preventScroll: true })
  }, [page])

  function go(next: GameScreen) {
    focusNext.current = true
    select('games', next)
  }
  function back() {
    if (page === 'settings' || page === 'load') go(parent.current)
    else if (page === 'hud') go('pause')
    else if (page === 'controls') go('')
    else go('hud')
  }
  function start(step: number) {
    move(step)
    progress(step)
    trade(false)
    ask(false)
    equip(1)
    inspect(0)
    go('hud')
  }
  function walk(delta: number) {
    const next = Math.min(9, Math.max(0, position + delta))
    if (next > furthest && stars.includes(next)) sound(settings.volume)
    move(next)
    progress(Math.max(next, furthest))
  }
  const backButton = (
    <button onClick={back}>
      <ArrowLeft size={18} />
      Назад
    </button>
  )
  const settingsButton = (
    <button data-opens="settings" onClick={() => go('settings')}>
      <Settings size={18} />
      Настройки
    </button>
  )
  const keys = letters ? ['KeyA', 'KeyD'] : ['ArrowLeft', 'ArrowRight']
  return (
    <main
      ref={root}
      className={'game' + (settings.solid ? ' solid' : '')}
      style={{ fontSize: settings.scale + '%' }}
      aria-label={gameScreen.description}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && page) {
          e.stopPropagation()
          back()
          return
        }
        if (page === 'hud' && keys.includes(e.code)) {
          e.preventDefault()
          walk(e.code === keys[0] ? -1 : 1)
          return
        }
        const horizontal = styleId === 'rally' && !compact && !page
        const next = horizontal ? 'ArrowRight' : 'ArrowDown'
        const prev = horizontal ? 'ArrowLeft' : 'ArrowUp'
        if (e.key !== prev && e.key !== next) return
        e.preventDefault()
        const controls = Array.from(
          e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), input'),
        )
        const current = controls.findIndex((b) => b === e.target)
        controls[(current + (e.key === next ? 1 : -1) + controls.length) % controls.length]?.focus()
      }}
    >
      <style>{css}</style>
      <GameBackdrop styleId={styleId} />
      {page === '' && (
        <section className="titleMenu panel stack">
          <h1>Лесные тропы</h1>
          <button className="primary" data-opens="hud" onClick={() => start(0)}>
            <Play size={18} />
            Начать игру
          </button>
          {settingsButton}
          <button data-opens="controls" onClick={() => go('controls')}>
            <Gamepad2 size={18} />
            Управление
          </button>
        </section>
      )}
      {page === 'settings' && (
        <section className="options gameSettings panel stack">
          <h1>Настройки игры</h1>
          <label>
            Громкость эффектов
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={settings.volume}
              aria-valuetext={settings.volume + '%'}
              onChange={(e) => configure({ ...settings, volume: e.target.valueAsNumber })}
            />
            <output>{settings.volume}%</output>
          </label>
          <label>
            Размер текста
            <input
              type="range"
              min="90"
              max="120"
              step="5"
              value={settings.scale}
              aria-valuetext={settings.scale + '%'}
              onChange={(e) => configure({ ...settings, scale: e.target.valueAsNumber })}
            />
            <output>{settings.scale}%</output>
          </label>
          {(['hints', 'solid'] as const).map((id) => (
            <button
              key={id}
              role="switch"
              aria-checked={settings[id]}
              onClick={() => configure({ ...settings, [id]: !settings[id] })}
            >
              {id === 'hints' ? 'Подсказки в игре' : 'Плотный фон меню'}
              <span aria-hidden="true">
                {settings[id] && <Check size={16} />}
                {settings[id] ? 'Вкл' : 'Выкл'}
              </span>
            </button>
          ))}
          <footer className="row">
            {backButton}
            <button onClick={() => configure(defaults)}>
              <RotateCcw size={16} />
              Сбросить
            </button>
            <button disabled={!settings.volume} onClick={() => sound(settings.volume)}>
              <Volume2 size={18} />
              Проверить звук
            </button>
          </footer>
        </section>
      )}
      {page === 'controls' && (
        <section className="panel stack options">
          <h1>Управление</h1>
          <div className="row between">
            Движение
            <div className="row">
              <button aria-pressed={!letters} onClick={() => setLetters(false)}>
                ← →
              </button>
              <button aria-pressed={letters} onClick={() => setLetters(true)}>
                A D
              </button>
            </div>
          </div>
          <p>
            Выбор в меню <kbd>{styleId === 'rally' && !compact ? '← → / ↑ ↓' : '↑ ↓'}</kbd>
          </p>
          <p>
            Подтвердить <kbd>Enter</kbd>
          </p>
          <p>
            Назад или пауза <kbd>Esc</kbd>
          </p>
          <small>Геймпад · крестовина для выбора, A для подтверждения, B для возврата.</small>
          {backButton}
        </section>
      )}
      {page === 'pause' && (
        <section className="panel stack pause">
          <h1>Пауза</h1>
          <button className="primary" data-opens="hud" onClick={back}>
            <Play size={18} />
            Продолжить
          </button>
          {settingsButton}
          <button data-opens="load" onClick={() => go('load')}>
            <FolderOpen size={18} />
            Загрузить игру
          </button>
          <button onClick={() => start(0)}>
            <RotateCcw size={18} />
            Начать заново
          </button>
          <button onClick={() => go('')}>Главное меню</button>
        </section>
      )}
      {page === 'load' && (
        <section className="panel stack options">
          <h1>Загрузка игры</h1>
          {saves.map(({ title, time, step }, i) => (
            <button key={title} aria-pressed={i === slot} className="slot" onClick={() => setSlot(i)}>
              <span>{title}</span>
              <Star size={18} />
              {stars.filter((n) => n <= step).length} / 3<time>{time}</time>
            </button>
          ))}
          <footer className="row between">
            {backButton}
            <button className="primary" onClick={() => start(saves[slot].step)}>
              Загрузить
            </button>
          </footer>
        </section>
      )}
      {page === 'hud' && (
        <>
          <header className="row between">
            <div className="row panel" aria-label="Здоровье 3 из 3" role="img">
              {[1, 2, 3].map((i) => (
                <Heart key={i} color="var(--danger)" fill="var(--danger)" />
              ))}
            </div>
            <div className="row panel" role="status">
              <Star className="accent" fill="currentColor" />
              {count === 3 ? 'Собрано' : 'Звёзды'} {count} / 3
            </div>
            <button data-opens="pause" aria-label="Пауза" onClick={back}>
              <Pause />
            </button>
          </header>
          <div className="trail" aria-hidden="true">
            {stars
              .filter((n) => n > furthest)
              .map((n) => (
                <Star
                  key={n}
                  style={{ left: n * 10 + '%' }}
                  size={34}
                  fill="var(--accent)"
                  stroke="var(--bg)"
                />
              ))}
            {Player ? (
              <Player className="hero marker" style={{ left: position * 10 + '%' }} />
            ) : (
              <svg className="hero" style={{ left: position * 10 + '%' }} viewBox="0 0 8 10">
                <path fill="var(--bg)" d="M1 0h6v1h1v5H7v4H5V8H3v2H1V6H0V2H1Z" />
                <path fill="var(--accent)" d="M2 1h4v1h1v3H2zM1 6h6v1H1Z" />
                <path d="M3 3h1v1H3ZM5 3h1v1H5Z" />
              </svg>
            )}
          </div>
          <footer className="row">
            <button aria-label="Влево" onClick={() => walk(-1)}>
              <ArrowLeft />
              {settings.hints && (letters ? 'A' : 'Влево')}
            </button>
            <button aria-label="Вправо" onClick={() => walk(1)}>
              <ArrowRight />
              {settings.hints && (letters ? 'D' : 'Вправо')}
            </button>
            <button data-opens="dialogue" aria-label="Диалог" onClick={() => go('dialogue')}>
              <MessageCircle />
              {settings.hints && 'Говорить'}
            </button>
            <button
              data-opens="inventory"
              aria-label={'Инвентарь · ' + bag[equipped].name}
              onClick={() => go('inventory')}
            >
              <Backpack />
              {settings.hints && 'Сумка'}
              <Equipped size={18} />
            </button>
          </footer>
        </>
      )}
      {page === 'inventory' && (
        <section className="panel stack options">
          <h1>Инвентарь</h1>
          <div className="bag">
            <div className="slots">
              {bag.map(({ icon: Icon, name }, i) => (
                <button
                  key={name}
                  aria-label={name + (i === equipped ? ' · в руке' : '')}
                  aria-pressed={selected === i}
                  onClick={() => inspect(i)}
                >
                  <Icon size={34} />
                  {i === equipped && <Check size={18} />}
                </button>
              ))}
              {[1, 2, 3].map((n) => (
                <span key={n} />
              ))}
            </div>
            <div className="stack" aria-live="polite">
              <h2>{item.name}</h2>
              <p>{item.info}</p>
              <button
                disabled={selected === equipped}
                onClick={() => {
                  equip(selected)
                  root.current?.querySelector<HTMLButtonElement>('.slots [aria-pressed=true]')?.focus()
                }}
              >
                {selected === equipped ? 'В руке' : 'Взять в руку'}
              </button>
            </div>
          </div>
          {backButton}
        </section>
      )}
      {page === 'dialogue' && (
        <section className="panel stack conversation">
          <h2>Лисёнок Рен</h2>
          <p aria-live="polite">
            {traded
              ? 'Спасибо! Вот ключ от домика за мостом.'
              : asked
                ? 'За водопадом, у старого моста. Хочешь заглянуть?'
                : 'Привет! Обменяем твоё яблоко на ключ от домика?'}
          </p>
          <footer className="row">
            <button
              className="primary"
              onClick={() => {
                if (!traded) return trade(true)
                inspect(0)
                go('inventory')
              }}
            >
              {traded ? 'Посмотреть ключ' : 'Обменять'}
            </button>
            {!traded && <button onClick={() => ask(!asked)}>{asked ? 'Ещё раз' : 'Где домик?'}</button>}
            <button onClick={back}>К игре</button>
          </footer>
        </section>
      )}
    </main>
  )
}

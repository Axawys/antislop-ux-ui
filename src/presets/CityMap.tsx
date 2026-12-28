import { useState } from 'react'
import {
  Coffee,
  Heart,
  Landmark,
  Minus,
  Plus,
  Search,
  Trees,
  Sailboat,
  Scan,
  PanelLeft,
} from 'lucide-react'
import css from '../styles/city.css?inline'

const places = [
  {
    name: 'Галерея «Волна»',
    kind: 'Музей',
    address: 'Мостовая, 12',
    icon: Landmark,
    color: '#9052ce',
    x: 535,
    y: 205,
  },
  {
    name: 'Парк на холме',
    kind: 'Парк',
    address: 'Сосновая, 3',
    icon: Trees,
    color: '#198258',
    x: 386,
    y: 117,
  },
  {
    name: 'Зёрна',
    kind: 'Кофейня',
    address: 'Озёрная, 18',
    icon: Coffee,
    color: '#c85619',
    x: 670,
    y: 110,
  },
  {
    name: 'Южный причал',
    kind: 'Лодочная станция',
    address: 'Набережная, 5',
    icon: Sailboat,
    color: '#2074c1',
    x: 428,
    y: 340,
  },
]

const streets = [
  'M-10 340 Q170 338 280 248 T535 166 L880 18',
  'M157 -20 L258 181 Q302 275 492 315 L855 376',
  'M525 -10 L662 276 Q692 348 783 530',
  'M-10 24 L153 92 Q202 118 238 165 L413 510',
  'M168 539 L335 311 L530 235 L866 201',
]
function Streets() {
  return (
    <svg className="streets" viewBox="0 0 840 510" aria-hidden="true">
      <defs>
        <pattern
          id="block"
          width="100"
          height="76"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-21)"
        >
          <rect width="100" height="76" fill="var(--road)" />
          <g fill="var(--block)">
            <rect x="3" y="3" width="57" height="31" rx="4" />
            <rect x="65" y="3" width="32" height="31" rx="4" />
            <rect x="3" y="39" width="38" height="34" rx="4" />
            <rect x="46" y="39" width="51" height="34" rx="4" />
          </g>
          <path
            d="M9 29V10H45M51 12v16M70 25V10H90M9 46H34V64M52 56V46H88V66H70"
            fill="none"
            stroke="var(--building)"
            strokeWidth="6"
          />
        </pattern>
      </defs>
      <rect width="840" height="510" fill="url(#block)" />
      <path
        fill="var(--park)"
        d="M294 58L438 0H476L461 80L478 130L365 174L319 150ZM594 411L756 347L818 466L702 519H634ZM0 324L136 265L194 403L0 478ZM665 0H840V118L767 147Z"
      />
      <path
        fill="var(--water)"
        d="M-20 92Q92 82 164 152T346 205Q496 161 485 370L542 439Q609 506 675 508L677 532H-10V447Q91 385 206 410T430 359Q466 194 346 239Q213 273 132 176T-20 140Z"
      />
      <g fill="none" strokeLinecap="round">
        {streets.map((path) => (
          <g key={path}>
            <path d={path} stroke="var(--building)" strokeWidth="13" />
            <path d={path} stroke="var(--road)" strokeWidth="10" />
          </g>
        ))}
        <path
          d="M-10 437Q145 344 261 389T475 418L589 360Q664 309 675 242L736 -10"
          stroke="var(--road)"
          strokeWidth="15"
        />
        <path
          d="M-10 437Q145 344 261 389T475 418L589 360Q664 309 675 242L736 -10"
          stroke="#f3bc61"
          strokeWidth="10"
        />
        <path
          d="M320 77Q396 12 438 58L375 133Z M395 37L421 126 M693 401L749 478"
          stroke="var(--road)"
          strokeWidth="3"
        />
      </g>
      <g
        fill="var(--muted)"
        stroke="var(--block)"
        strokeWidth="3"
        paintOrder="stroke"
        textAnchor="middle"
        fontSize="12"
      >
        <text x="536" y="77" transform="rotate(-21 536 77)">
          Мостовая ул.
        </text>
        <text x="364" y="286" transform="rotate(-21 364 286)">
          Набережная
        </text>
        <text x="746" y="204" transform="rotate(-6 746 204)">
          Озёрная ул.
        </text>
        <text x="621" y="287" fontSize="16" letterSpacing="2">
          ЦЕНТР
        </text>
        <text x="716" y="430">
          Ботанический сад
        </text>
        <text x="390" y="471" stroke="var(--water)" letterSpacing="4" fontStyle="italic">
          Озеро Лунное
        </text>
      </g>
    </svg>
  )
}

export default function CityMap() {
  const [selected, select] = useState(0)
  const [query, search] = useState('')
  const [zoom, scale] = useState(1)
  const [favorites, save] = useState([1])
  const [only, filter] = useState(false)
  const [open, expand] = useState(true)
  const current = places[selected]
  const liked = favorites.includes(selected)
  const results = places
    .map((p, i) => ({ ...p, i }))
    .filter(
      (p) =>
        (!only || favorites.includes(p.i)) &&
        [p.name, p.address, p.kind].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
    )
  function go(i: number) {
    select(i)
    scale(1.5)
  }
  return (
    <main className="city">
      <style>{css}</style>
      <div
        className="map"
        style={{
          transformOrigin: current.x + 'px ' + current.y + 'px',
          transform: 'scale(' + zoom + ')',
        }}
      >
        <Streets />
        {places.map(({ icon: Icon, name, x, y, color }, i) => (
          <div
            className="point"
            key={name}
            style={{ left: x, top: y, transform: 'translate(-50%, -50%) scale(' + 1 / zoom + ')' }}
          >
            <button
              aria-pressed={i === selected}
              aria-label={'На карте · ' + name}
              style={{ background: color }}
              onClick={() => go(i)}
            >
              <Icon size={20} />
            </button>
            <span>{name}</span>
          </div>
        ))}
      </div>
      <aside className="panel lens stack">
        <div className="row">
          <button onClick={() => expand(!open)} aria-label={open ? 'Скрыть места' : 'Показать места'}>
            <PanelLeft size={20} />
          </button>
          {open && <h2>Карты</h2>}
        </div>
        {open && (
          <>
            <label className="row">
              <Search size={17} />
              <input
                aria-label="Поиск на карте"
                type="search"
                placeholder="Поиск на карте"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <nav className="row">
              <button aria-pressed={!only} onClick={() => filter(false)}>
                Все места
              </button>
              <button aria-pressed={only} onClick={() => filter(true)}>
                Избранное
              </button>
            </nav>
            {results.map(({ i, icon: Icon, name, kind, color }) => (
              <button key={i} className="place" aria-pressed={selected === i} onClick={() => go(i)}>
                <Icon color={color} size={22} />
                <span>
                  {name}
                  <small>{kind}</small>
                </span>
              </button>
            ))}
            {!results.length && (
              <p role="status">{query ? 'Места не найдены' : 'В избранном пока пусто'}</p>
            )}
          </>
        )}
      </aside>
      <nav className="lens capsule panel row" aria-label="Масштаб карты">
        <button disabled={zoom === 1} aria-label="Уменьшить" onClick={() => scale(zoom - 0.25)}>
          <Minus size={20} />
        </button>
        <button aria-label="Вся карта" onClick={() => scale(1)}>
          <Scan size={20} />
        </button>
        <button disabled={zoom === 2} aria-label="Увеличить" onClick={() => scale(zoom + 0.25)}>
          <Plus size={20} />
        </button>
      </nav>
      <section className="panel lens row">
        <div className="grow" aria-live="polite">
          <b>{current.name}</b>
          <small>{current.address}</small>
        </div>
        <button
          aria-label="В избранное"
          aria-pressed={liked}
          onClick={() =>
            save(liked ? favorites.filter((i) => i !== selected) : [...favorites, selected])
          }
        >
          <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </section>
    </main>
  )
}

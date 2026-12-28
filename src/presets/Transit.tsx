import { useState } from 'react'
import { ArrowDownUp, BusFront, ChevronDown, Star, TramFront } from 'lucide-react'
const trips = [
  {
    number: '7',
    type: 'Трамвай',
    time: '08:15',
    returnTime: '08:23',
    duration: 18,
    stops: ['Центральный парк', 'Площадь Мира'],
    path: 'M38 115H118L174 59H247L272 34H318',
    dots: [
      [118, 115],
      [247, 59],
    ],
  },
  {
    number: '24',
    type: 'Автобус',
    time: '08:21',
    returnTime: '08:30',
    duration: 23,
    stops: ['Стадион', 'Книжный рынок'],
    path: 'M38 115V73L77 34H318',
    dots: [
      [77, 34],
      [205, 34],
    ],
  },
  {
    number: '3',
    type: 'Трамвай',
    time: '08:26',
    returnTime: '08:42',
    duration: 20,
    stops: ['Речной порт', 'Театр кукол'],
    path: 'M38 115H237L318 34',
    dots: [
      [118, 115],
      [237, 115],
    ],
  },
  {
    number: '51',
    type: 'Автобус',
    time: '08:32',
    returnTime: '08:55',
    duration: 26,
    stops: ['Кинотеатр «Маяк»', 'Улица Гоголя'],
    path: 'M38 115L99 54H162L202 94H258L318 34',
    dots: [
      [99, 54],
      [202, 94],
    ],
  },
]
export default function Transit() {
  const [reverse, flip] = useState(false)
  const [active, select] = useState(trips[0])
  const [expanded, expand] = useState(false)
  const [saved, save] = useState(['7'])
  const [only, filter] = useState(false)
  const [from, to] = reverse ? ['Вокзал', 'Набережная'] : ['Набережная', 'Вокзал']
  const visible = trips.filter((t) => !only || saved.includes(t.number))
  const route = visible.includes(active) ? active : visible[0]
  return (
    <main className="phone transit">
      <header className="row between">
        <h1>Маршруты</h1>
        <button
          aria-pressed={only}
          onClick={() => {
            filter(!only)
            expand(false)
          }}
        >
          <Star size={18} fill={only ? 'currentColor' : 'none'} />
          {only ? 'Все рейсы' : 'Избранное'}
        </button>
      </header>
      <div className="stationPair panel row between">
        <div>
          <b>{from}</b>
          <b>{to}</b>
        </div>
        <button aria-label="Обратное направление" onClick={() => flip(!reverse)}>
          <ArrowDownUp />
        </button>
      </div>
      {route ? (
        <>
          <svg
            className="tripMap"
            viewBox="0 0 356 150"
            role="img"
            aria-label={
              route.type + ' ' + route.number + ' от остановки «' + from + '» до остановки «' + to + '»'
            }
          >
            <defs>
              <pattern
                id="blocks"
                width="56"
                height="44"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-16)"
              >
                <rect width="56" height="44" fill="var(--secondary)" />
                <path
                  d="M0 0H56V44H0Z M25 0V44 M25 19H56"
                  fill="none"
                  stroke="var(--surface)"
                  strokeWidth="4"
                />
              </pattern>
            </defs>
            <rect width="356" height="150" fill="url(#blocks)" />
            <path
              d="M150 -5C160 55 215 82 182 158"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity=".24"
              strokeWidth="23"
            />
            <g stroke="var(--accent)" strokeWidth="4" fill="var(--surface)">
              <path d={route.path} fill="none" strokeLinejoin="round" strokeWidth="6" />
              {route.dots.map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r={5} />
              ))}
              <circle cx={reverse ? 318 : 38} cy={reverse ? 34 : 115} r="8" />
            </g>
            <circle cx={reverse ? 318 : 38} cy={reverse ? 34 : 115} r={3} fill="var(--accent)" />
            <rect
              x={reverse ? 31 : 311}
              y={reverse ? 108 : 27}
              width="14"
              height="14"
              fill="var(--accent)"
            />
            <g fill="var(--text)" fontSize="12" fontWeight="600">
              <text x="12" y="139">
                Набережная
              </text>
              <text x="270" y="18">
                Вокзал
              </text>
            </g>
          </svg>
          <h2>Ближайшие отправления</h2>
          <section className="panel trips">
            {visible.map((t) => {
              const marked = saved.includes(t.number)
              const show = route === t && expanded
              const Icon = t.type === 'Трамвай' ? TramFront : BusFront
              return (
                <div key={t.number} className={route === t ? 'currentTrip' : ''}>
                  <div className="row">
                    <button
                      className="grow"
                      aria-expanded={show}
                      onClick={() => {
                        select(t)
                        expand(!show)
                      }}
                    >
                      <b>
                        <Icon aria-label={t.type} size={19} />
                        {t.number}
                      </b>
                      <time>{reverse ? t.returnTime : t.time}</time>
                      <small>{t.duration} мин</small>
                      <ChevronDown size={16} />
                    </button>
                    <button
                      aria-label={'В избранное · ' + t.number}
                      aria-pressed={marked}
                      onClick={() => {
                        save(marked ? saved.filter((n) => n !== t.number) : [...saved, t.number])
                        if (only && t === route) expand(false)
                      }}
                    >
                      <Star size={20} fill={marked ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  {show && (
                    <ol>
                      {[from, ...(reverse ? [...t.stops].reverse() : t.stops), to].map((stop) => (
                        <li key={stop}>{stop}</li>
                      ))}
                    </ol>
                  )}
                </div>
              )
            })}
          </section>
        </>
      ) : (
        <p role="status">Нет избранных рейсов. Откройте все рейсы и отметьте нужные звёздочкой.</p>
      )}
    </main>
  )
}

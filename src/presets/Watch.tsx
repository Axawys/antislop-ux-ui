import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { useContent } from '../components/Content'
import { Site } from './Site'

const finishes = [
  { name: 'Кобальт', band: '#325dce', light: '#98deff', shade: '#111c49' },
  { name: 'Мандарин', band: '#f36c30', light: '#ffde88', shade: '#631838' },
  { name: 'Мята', band: '#42a59c', light: '#c3ffdc', shade: '#083643' },
] as const

// Every preview has its own shadow root, so SVG paint servers stay local to the dial.
function Dial({ finish }: { finish: (typeof finishes)[number] }) {
  const { name, band, light, shade } = finish
  return (
    <svg className="watch" viewBox="0 0 430 430" role="img" aria-label={'Часы Orbit S · ' + name}>
      <defs>
        <linearGradient id="titanium" x2="0.85" y2="0.55">
          {['#696969', '#f7f5ee', '#aba9a4', '#535452', '#bbb9b3', '#fafaf9', '#797875'].map(
            (stop, i) => (
              <stop key={i} offset={i / 6} stopColor={stop} />
            ),
          )}
        </linearGradient>
        <linearGradient id="band">
          {['#060910', shade, band, band, light, band, shade].map((stop, i) => (
            <stop key={i} offset={[0, 0.03, 0.13, 0.73, 0.92, 0.97, 1][i]} stopColor={stop} />
          ))}
        </linearGradient>
        <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0h4" stroke="#0005" strokeWidth="2" />
          <path d="M0 1h4" stroke="#fff4" />
        </pattern>
        <linearGradient id="dial" x2="1" y2=".8">
          <stop stopColor={light} />
          <stop offset=".48" stopColor={band} />
          <stop offset="1" stopColor={shade} />
        </linearGradient>
        <linearGradient id="shine" x2="0.4" y2="1">
          <stop stopColor="white" stopOpacity=".33" />
          <stop offset=".42" stopColor="white" stopOpacity=".04" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <clipPath id="face">
          <rect x="-99" y="-117" width="198" height="234" rx="46" />
        </clipPath>
      </defs>
      <g transform="translate(213 214) rotate(23) skewX(-5)">
        <rect x="-91" y="-215" width="175" height="430" rx="62" fill="url(#band)" />
        <rect x="-91" y="-215" width="175" height="430" rx="62" fill="url(#weave)" />
        <rect x="108" y="-72" width="24" height="48" rx="9" fill="url(#titanium)" />
        <rect x="108" y="-72" width="24" height="48" rx="9" fill="url(#weave)" />
        <rect x="109" y="12" width="15" height="70" rx="7" fill="url(#titanium)" stroke="#333" />
        <rect
          x="-114"
          y="-134"
          width="235"
          height="270"
          rx="62"
          fill="url(#titanium)"
          stroke="#918f8a"
        />
        <rect
          x="-114"
          y="-132"
          width="227"
          height="264"
          rx="60"
          fill="#060709"
          stroke="#fafafa"
          strokeWidth="1.5"
        />
        <g clipPath="url(#face)">
          <rect x="-99" y="-117" width="198" height="234" fill="#050718" />
          {Array.from({ length: 42 }, (_, i) => (
            <ellipse
              key={i}
              rx={56 + i * 1.7}
              ry={37 + i * 2.35}
              transform={`rotate(${i * 3.5 - 40})`}
              stroke="url(#dial)"
              strokeWidth="2.1"
              fill="none"
            />
          ))}
          <circle r="88" fill={shade} opacity=".35" />
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              transform={'rotate(' + i * 6 + ')'}
              d={i % 5 ? 'M0 -88v3' : 'M0 -88v9'}
              stroke="white"
              strokeWidth={i % 5 ? 1 : 3.5}
              strokeLinecap="round"
            />
          ))}
          <g fill="white" textAnchor="middle" fontFamily="system-ui" fontWeight="600" fontSize="16">
            <text y="-52">ORBIT</text>
            <text y="64">ПТ 17</text>
          </g>
          <path d="M-39 -24L0 0L53 -39" stroke="#050816" strokeLinecap="round" strokeWidth="12" />
          <path d="M-39 -24L0 0L53 -39" stroke="white" strokeLinecap="round" strokeWidth="8" />
          <path d="M-10 -16L43 76" stroke="#ff9d38" strokeWidth="2" />
          <circle r="6" fill="#ff9d38" />
          <circle r="3" fill="#141414" />
        </g>
        <rect x="-110" y="-128" width="218" height="254" rx="56" fill="url(#shine)" />
      </g>
    </svg>
  )
}

export default function Watch() {
  const { showPage } = useContent()
  const [index, select] = useState(0)
  const finish = finishes[index]
  const colors = (
    <div className="finishes row" role="group" aria-label="Цвет ремешка">
      {finishes.map((v, i) => (
        <button
          key={v.name}
          aria-pressed={i === index}
          aria-label={v.name}
          title={v.name}
          onClick={() => select(i)}
        >
          <span style={{ background: v.band }}>{index === i && <Check size={17} />}</span>
        </button>
      ))}
      <small aria-live="polite">{finish.name}</small>
    </div>
  )
  return (
    <Site
      brand="Orbit"
      nav={
        <button onClick={() => showPage(true)}>
          Характеристики <ArrowUpRight size={16} />
        </button>
      }
      media={<Dial finish={finish} />}
      detail={{
        label: 'Характеристики · 44 мм',
        title: 'Orbit S',
        body: (
          <>
            <dl>
              <dt>Корпус</dt>
              <dd>Титан, 32 г</dd>
              <dt>Дисплей</dt>
              <dd>OLED, 1,9″</dd>
              <dt>Стекло</dt>
              <dd>Сапфировое</dd>
              <dt>Автономность</dt>
              <dd>До 5 дней</dd>
            </dl>
            {colors}
            <button className="cta" onClick={() => showPage(false)}>
              К обзору
            </button>
          </>
        ),
      }}
    >
      <h1 tabIndex={-1}>Orbit S</h1>
      <p>
        Лёгкий титан. Яркий экран.
        <br />
        Пять дней без подзарядки.
      </p>
      {colors}
      <button className="cta" onClick={() => showPage(true)}>
        Подробнее
      </button>
    </Site>
  )
}

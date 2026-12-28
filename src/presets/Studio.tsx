import { useState } from 'react'
import {
  SlidersHorizontal,
  Crop,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  SplitSquareHorizontal,
  Image,
} from 'lucide-react'
import { lake, photo, vase } from './photos'
export default function Studio() {
  const [brightness, light] = useState(100)
  const [saturation, color] = useState(100)
  const [scale, zoom] = useState(100)
  const [raw, compare] = useState(false)
  const [tool, choose] = useState(0)
  const [img, select] = useState(0)
  function reset() {
    light(100)
    color(100)
    zoom(100)
    compare(false)
  }
  return (
    <main className="studio">
      <style>{`
.studio{min-height:100%;display:grid;grid-template-columns:7% 66% 27%;grid-template-rows:auto 1fr}
.studio header{grid-column:1/-1;padding:var(--space);border-bottom:var(--edge)}
.studio aside{padding:var(--space);background:var(--panel);border-right:var(--edge)}
.studio aside button{padding:.5em}
.studio .selected{background:var(--secondary);color:var(--accent)}
.studio figure{position:relative;overflow:hidden;background:var(--secondary)}
.studio figure img{position:absolute;width:100%;height:100%;object-fit:contain;transition:transform var(--duration)}
.studio section{padding:var(--space);background:var(--panel);border-radius:var(--radius);box-shadow:var(--lift)}
.studio input{accent-color:var(--accent);width:100%}
.studio section img{height:60px;width:100%;border-radius:var(--radius)}
`}</style>
      <header className="row">
        <b className="grow">Frame / {['Alps', 'Bauwerk', 'Sora'][img]}.jpg</b>
        <button aria-label="Уменьшить" onClick={() => zoom(Math.max(50, scale - 10))}>
          <ZoomOut />
        </button>
        <span className="mono">{scale}%</span>
        <button aria-label="Увеличить" onClick={() => zoom(Math.min(180, scale + 10))}>
          <ZoomIn />
        </button>
        <button className={raw ? 'accent' : ''} onClick={() => compare(!raw)}>
          <SplitSquareHorizontal size={20} />
          Оригинал
        </button>
        <button aria-label="Сбросить" onClick={reset}>
          <RotateCcw />
        </button>
      </header>
      <aside className="stack">
        {[SlidersHorizontal, Crop, Image].map((Icon, i) => (
          <button
            aria-label={['Цвет', 'Масштаб', 'Снимки'][i]}
            key={i}
            className={tool === i ? 'selected' : ''}
            onClick={() => choose(i)}
          >
            <Icon />
          </button>
        ))}
      </aside>
      <figure>
        <img
          alt="Фотография"
          src={[lake, photo, vase][img]}
          style={{
            transform: 'scale(' + scale / 100 + ')',
            filter: raw ? 'none' : 'brightness(' + brightness + '%) saturate(' + saturation + '%)',
          }}
        />
      </figure>
      <section className="stack">
        <h2>{['Коррекция', 'Масштаб', 'Снимки'][tool]}</h2>
        {tool === 2
          ? [lake, photo, vase].map((v, i) => (
              <button
                key={v}
                onClick={() => {
                  select(i)
                  reset()
                }}
              >
                <img src={v} alt={['Альпы', 'Здание', 'Ваза'][i]} />
              </button>
            ))
          : (tool === 0
              ? [
                  { title: 'Яркость', value: brightness, set: light },
                  { title: 'Насыщенность', value: saturation, set: color },
                ]
              : [{ title: 'Масштаб', value: scale, set: zoom }]
            ).map(({ title, value, set }) => (
              <label key={title}>
                <span className="row between">
                  {title}
                  <small>{value}%</small>
                </span>
                <input
                  type="range"
                  min={tool === 0 ? 0 : 50}
                  max="180"
                  value={value}
                  onChange={(e) => {
                    compare(false)
                    set(+e.target.value)
                  }}
                />
              </label>
            ))}
        <small>{raw ? 'Исходный снимок' : 'Изменения применены'}</small>
      </section>
    </main>
  )
}

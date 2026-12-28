import { useState } from 'react'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import { red, lake, photo, vase } from './shared'
const stories = [
  [
    'Искусство',
    'Цвет и форма',
    'Лев Орлов',
    red,
    'Красная петля кажется лёгкой, хотя сделана из стали. При обходе скульптуры её силуэт меняется. Сначала виден круг, затем тонкая линия.',
  ],
  [
    'Архитектура',
    'Тени зданий',
    'Вера Литва',
    photo,
    'В полдень бетонная стена разрезает двор на две части. Архитектор оставил узкий проход для света.',
  ],
  [
    'Дизайн',
    'След руки',
    'Анна Рэй',
    vase,
    'Отпечаток пальца на сырой глине становится подписью мастера. Здесь каждая ваза хранит память о движении руки.',
  ],
  [
    'Путешествия',
    'Тихие Альпы',
    'Иван Мэй',
    lake,
    'Тропа у озера начинает подъём с южной стороны. На рассвете здесь слышно, как вода перекатывает мелкие камни.',
  ],
]
export default function Editorial() {
  const [index, set] = useState(0)
  const [read, open] = useState(false)
  const [topic, title, author, image, story] = stories[index]
  return (
    <main className="journal">
      <style>{`
.journal{padding:0 var(--space) var(--space);display:grid;gap:var(--g);min-height:100%;grid-template-rows:auto auto 1fr}
.journal header{display:grid;grid-template-columns:1fr 2fr 1fr;align-items:center;text-align:center;border-bottom:var(--edge)}
.journal header h1{font-size:4.7em;font-weight:700;letter-spacing:-.075em}
.journal header small:first-child{text-align:left}
.journal nav{display:flex;justify-content:center;gap:calc(2 * var(--g));flex-wrap:wrap;border-bottom:var(--edge);padding-bottom:var(--g)}
.journal article{display:grid;grid-template-columns:2fr 3fr;gap:var(--g)}
.journal section{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:var(--g);padding:var(--g)}
.journal h2{font-size:3.7em;line-height:1.05;font-weight:var(--weight);overflow-wrap:anywhere}
.journal figure{position:relative;min-height:260px;box-shadow:var(--lift);background:var(--secondary)}
.journal img{position:absolute;width:100%;height:100%;border-radius:var(--radius)}
.journal article button{background:var(--panel);padding:.4em .6em;border-bottom:var(--edge)}
.journal .rubric{color:var(--accent);font-size:.82em;letter-spacing:.13em;text-transform:uppercase}
@container(max-width:600px){.journal article{grid-template-columns:1fr}.journal h2{font-size:2.6em}.journal header h1{font-size:3em}.journal nav{gap:var(--g)}}
`}</style>
      <header>
        <small>№ 08 / 2026</small>
        <h1>Forma</h1>
        <small>
          Журнал
          <br />о культуре
        </small>
      </header>
      <nav>
        {stories.map(([name], i) => (
          <button
            key={name}
            onClick={() => {
              set(i)
              open(false)
            }}
            className={index === i ? 'active' : ''}
          >
            {name}
          </button>
        ))}
      </nav>
      <article>
        <section>
          <b className="rubric">{topic}</b>
          <h2>{title}</h2>
          <small>{author} · 3 мин</small>
          {read && <p>{story}</p>}
          <button onClick={() => open(!read)}>
            {read ? (
              <>
                <ArrowLeft />К обзору
              </>
            ) : (
              <>
                Читать
                <ArrowUpRight size={20} />
              </>
            )}
          </button>
        </section>
        <figure>
          <img alt={title} src={image} />
        </figure>
      </article>
    </main>
  )
}

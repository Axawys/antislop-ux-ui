import { Site } from './Site'
import { useState } from 'react'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import { red, lake, photo, vase } from './photos'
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
    <Site
      brand="Forma"
      meta={
        <>
          <small>№ 08 / 2026</small>
          <small>Журнал о культуре</small>
        </>
      }
      nav={
        <>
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
        </>
      }
      media={<img alt={title} src={image} />}
    >
      <b className="rubric">{topic}</b>
      <h1>{title}</h1>
      <small>{author} · 3 мин</small>
      {read && <p>{story}</p>}
      <button className="cta" onClick={() => open(!read)}>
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
    </Site>
  )
}

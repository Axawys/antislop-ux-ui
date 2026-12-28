import { useContent } from '../components/Content'
import { Site } from './Site'
import { useState } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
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
  const { showPage } = useContent()
  const [index, set] = useState(0)
  const [topic, title, author, image, story] = stories[index]
  return (
    <Site
      brand="Forma"
      detail={{
        title,
        label: topic + ' · ' + author,
        body: (
          <>
            <p>{story}</p>
            <p>
              {
                [
                  'На закате тень замыкает петлю на земле. В этот момент у работы появляется второй контур, который исчезает через несколько минут.',
                  'К вечеру полоска света доходит до дальней скамьи. В жаркие дни здесь собираются соседи с книгами и холодным чаем.',
                  'После обжига на сгибах проступают тёмные точки. Мастер оставляет поверхность без глазури, чтобы рельеф можно было почувствовать ладонью.',
                  'К середине пути лес расступается. Отсюда хорошо видна узкая пристань, где утром мы оставили лодку.',
                ][index]
              }
            </p>
            <button className="cta" onClick={() => set((index + 1) % stories.length)}>
              Следующая статья <ArrowRight size={18} />
            </button>
          </>
        ),
      }}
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
      <h1 tabIndex={-1}>{title}</h1>
      <small>{author} · 3 мин</small>
      <button className="cta" onClick={() => showPage(true)}>
        Читать <ArrowUpRight size={20} />
      </button>
    </Site>
  )
}

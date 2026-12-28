import { useState } from 'react'
import { useContent } from '../components/Content'
import { Site } from './Site'

const posts = [
  {
    title: 'Снимать против солнца',
    date: '18 июня',
    topic: 'Практика',
    lead: 'Обычно я жду, пока солнце спрячется за крышей.',
    text: 'Вчера опоздал на поезд и попробовал оставить солнце в кадре. На перроне я встал за чугунную колонну. Стоило шагнуть в сторону на полботинка, и на стекле вагона появлялся второй, перевёрнутый вокзал. Лучший кадр получился, когда поезд уже тронулся.',
  },
  {
    title: 'Две остановки пешком',
    date: '2 июня',
    topic: 'Прогулки',
    lead: 'Каждую пятницу выхожу из трамвая у старого рынка.',
    text: 'В семь утра там уже меняют вывески и моют окна. За месяц собрал шесть снимков одной витрины. Продавщица узнала меня и попросила прислать тот, на котором за её спиной в отражении проезжает красный автобус.',
  },
  {
    title: 'Первый отпечаток',
    date: '14 мая',
    topic: 'Практика',
    lead: 'На фотобумаге проступили затёртые края ступеней.',
    text: 'На экране лестница казалась чёрной. Я отрезал узкую полоску фотобумаги и засветил её по частям. На девятой секунде ещё были видны швы между плитами. На двенадцатой осталась только полоса света.',
  },
]
export default function PaperMod() {
  const { showPage } = useContent()
  const [topic, filter] = useState('Все')
  const [post, read] = useState(posts[0])
  return (
    <Site
      brand="Полкадра"
      nav={['Все', 'Практика', 'Прогулки'].map((name) => (
        <button key={name} aria-pressed={topic === name} onClick={() => filter(name)}>
          {name}
        </button>
      ))}
      detail={{
        label: post.date + ' · ' + post.topic,
        title: post.title,
        back: 'К заметкам',
        body: (
          <>
            <p>{post.lead}</p>
            <p>{post.text}</p>
            <button
              className="cta"
              onClick={() => read(posts[(posts.indexOf(post) + 1) % posts.length])}
            >
              Следующая заметка →
            </button>
          </>
        ),
      }}
    >
      <h1 tabIndex={-1}>Дневник фотографа</h1>
      <p>Я Миша. Снимаю на плёнку и печатаю дома, в ванной.</p>
      <div className="postList">
        {posts
          .filter((p) => topic === 'Все' || p.topic === topic)
          .map((p) => (
            <button
              key={p.title}
              onClick={() => {
                read(p)
                showPage(true)
              }}
            >
              <strong>{p.title}</strong>
              <span>{p.lead}</span>
              <small>
                {p.date} · {p.topic}
              </small>
            </button>
          ))}
      </div>
    </Site>
  )
}

import { useState } from 'react'
import { MapPinned, ChevronRight, Lightbulb } from 'lucide-react'
import { useContent } from '../components/Content'
import { Site } from './Site'

const chapters = [
  {
    title: 'Первый маршрут',
    section: 'Поставьте две точки',
    text: 'Откройте карту и выберите начало пути. Затем отметьте место финиша. Между точками появится линия.',
    note: 'Чтобы обойти закрытый участок, перетащите линию на соседнюю тропу.',
    example: 'Станция → Перевал → Озеро',
  },
  {
    title: 'Экспорт в GPX',
    section: 'Подготовьте файл',
    text: 'Выберите маршрут в списке поездок. В меню «Поделиться» укажите формат GPX и сохраните файл на устройство.',
    note: 'Перед поездкой откройте файл в навигаторе без доступа к сети.',
    example: 'Переход до озера.gpx',
  },
]
export default function Docusaurus() {
  const { second, showPage } = useContent()
  const [example, toggle] = useState(false)
  const current = chapters[Number(second)]
  const path = 'Руководство / Маршруты'
  const content = (
    <>
      <h2>{current.section}</h2>
      <p>{current.text}</p>
      <div className="hint">
        <Lightbulb size={20} />
        {current.note}
      </div>
      <button className="sample" aria-expanded={example} onClick={() => toggle(!example)}>
        <ChevronRight size={16} />
        Пример
      </button>
      {example && <code>{current.example}</code>}
      <button className="cta" onClick={() => showPage(!second)}>
        {second ? '← ' + chapters[0].title : chapters[1].title + ' →'}
      </button>
    </>
  )
  return (
    <Site
      brand={
        <>
          <MapPinned size={24} /> Тропа
        </>
      }
      meta={<small>Справка · версия 2.4</small>}
      media={
        <div className="chapters">
          <b>Маршруты</b>
          {chapters.map(({ title }, i) => (
            <button
              key={title}
              aria-current={second === (i === 1) ? 'page' : undefined}
              onClick={() => showPage(i === 1)}
            >
              {title}
            </button>
          ))}
        </div>
      }
      detail={{ label: path, title: chapters[1].title, body: content, back: 'К началу' }}
    >
      <b className="rubric">{path}</b>
      <h1 tabIndex={-1}>{chapters[0].title}</h1>
      {content}
    </Site>
  )
}

import { useState } from 'react'
import {
  Folder,
  FolderOpen,
  HardDrive,
  FileText,
  FileImage,
  ChevronRight,
  Info,
  LayoutGrid,
  List,
  Search,
  ArrowUpDown,
  House,
} from 'lucide-react'
const files = [
  ['Документы', 'Проекты', 'Отчёт.pdf', 'Смета.xlsx', 'Сценарий.txt', 'Письмо.docx'],
  ['Изображения', 'Альбом', 'Море.jpg', 'Берег.png', 'Озеро.jpg'],
  ['Загрузки', 'Архив', 'Договор.pdf', 'Кафе.jpg'],
  ['Проекты', 'Команда', 'Схема.png', 'План.txt'],
  ['Альбом', 'Дача.jpg', 'Зима.png'],
  ['Архив', 'Бюджет.xlsx'],
  ['Команда', 'Идеи.txt'],
]
export default function Native() {
  const [folder, set] = useState(0)
  const [selected, select] = useState('')
  const [grid, toggle] = useState(false)
  const [ascending, sort] = useState(false)
  const [info, show] = useState(false)
  const [query, search] = useState('')
  const [name, ...rows] = files[folder]
  const visible = rows.filter((v) => v.toLowerCase().includes(query.toLowerCase()))
  if (ascending) visible.sort()
  function open(i: number) {
    set(i)
    select('')
    search('')
    show(false)
  }
  return (
    <main className="files">
      <style>{`
.files{min-height:100%;background:var(--secondary);display:grid;grid-template-columns:23% 1fr;grid-template-rows:auto 1fr auto}
.files header,.files footer{grid-column:1/-1;padding:var(--space);border-bottom:var(--edge)}
.files aside{padding:var(--space);border-right:var(--edge)}
.files aside button{justify-content:flex-start;padding:.64em;width:100%;gap:.55em}
.files .chosen{background:var(--accent);color:var(--on-accent)}
.files article{background:var(--panel);box-shadow:var(--lift);border-radius:var(--radius);padding:var(--space)}
.files .path{border:var(--edge);background:var(--bg);padding:.5em;gap:.45em;border-radius:var(--radius)}
.files .list{display:grid;grid-template-columns:1fr 25% 17%;text-align:left;gap:var(--g);padding:.7em;border-bottom:var(--edge);width:100%;justify-items:start}
.files .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--g)}
.files .grid button{padding:1em;flex-direction:column}
.files .grid small{display:none}
.files .file{color:var(--accent)}
.files .chosen :is(small,.file){color:inherit}
.files input{width:7em}
`}</style>
      <header className="row">
        <FolderOpen className="accent" />
        <b>Файлы</b>
        <div className="path row grow">
          <House size={18} />
          <ChevronRight size={17} />
          {name}
        </div>
        <button aria-label="Вид" onClick={() => toggle(!grid)}>
          {grid ? <List /> : <LayoutGrid />}
        </button>
        <button aria-label="Свойства" onClick={() => show(!info)}>
          <Info />
        </button>
        <label className="row path">
          <Search size={18} />
          <input
            aria-label="Поиск файлов"
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder="Поиск"
          />
        </label>
      </header>
      <aside>
        <small>Избранное</small>
        {files.slice(0, 3).map(([v], i) => (
          <button key={v} onClick={() => open(i)} className={folder === i ? 'chosen' : ''}>
            <Folder size={20} />
            {v}
          </button>
        ))}
        <small>Устройства</small>
        <button onClick={() => open(0)}>
          <HardDrive size={20} />
          Диск C:
        </button>
      </aside>
      <article>
        <div className="list">
          <button onClick={() => sort(!ascending)}>
            Имя <ArrowUpDown size={16} />
          </button>
          <small>Изменён</small>
          <small>Размер</small>
        </div>
        <div className={grid ? 'grid' : ''}>
          {visible.map((v) => {
            const i = rows.indexOf(v),
              dir = files.findIndex((d) => d[0] === v),
              Icon = dir >= 0 ? Folder : /jpg|png/.test(v) ? FileImage : FileText
            return (
              <button
                key={v}
                className={(grid ? '' : 'list ') + (selected === v ? 'chosen' : '')}
                onContextMenu={(e) => {
                  e.preventDefault()
                  select(v)
                  show(true)
                }}
                onClick={() => (dir >= 0 ? open(dir) : select(v))}
              >
                <span className="row">
                  <Icon className="file" size={grid ? 40 : 23} />
                  {v}
                </span>
                <small>{23 - i}.06.2026</small>
                <small>{dir >= 0 ? '—' : (i + 2) * 32 + ' КБ'}</small>
              </button>
            )
          })}
        </div>
      </article>
      <footer>
        {info
          ? selected
            ? files.some((d) => d[0] === selected)
              ? 'Папка · ' + selected
              : 'Свойства · ' + selected + ' · ' + (rows.indexOf(selected) + 2) * 32 + ' КБ'
            : 'Папка · ' + name
          : visible.length + ' элементов'}
      </footer>
    </main>
  )
}

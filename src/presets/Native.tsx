import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Download,
  Images,
  Menu,
  FileSpreadsheet,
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
export default function Native({ styleId }: { styleId: string }) {
  const win = styleId === 'winui'
  const [collapsed, collapse] = useState(false)
  const [history, visit] = useState([0])
  const [cursor, go] = useState(0)
  const folder = history[cursor]
  const [selected, select] = useState('')
  const [grid, toggle] = useState(false)
  const [order, sort] = useState(0)
  const [info, show] = useState(false)
  const [query, search] = useState('')
  const [name, ...rows] = files[folder]
  const visible = rows.filter((v) => v.toLowerCase().includes(query.toLowerCase()))
  if (order) visible.sort((a, b) => order * a.localeCompare(b, 'ru'))
  function navigate(i: number) {
    go(i)
    select('')
    search('')
    show(false)
  }
  function open(i: number) {
    if (i === folder) return navigate(cursor)
    visit(win ? [...history.slice(0, cursor + 1), i] : [i])
    navigate(win ? cursor + 1 : 0)
  }
  const up = files.findIndex((d) => d.slice(1).includes(name))
  const sortToggle = () => sort(order === 1 ? -1 : 1)
  const viewButton = (
    <button aria-label="Вид" title={grid ? 'Список' : 'Плитки'} onClick={() => toggle(!grid)}>
      {grid ? <List size={19} /> : <LayoutGrid size={19} />}
      {win && (grid ? 'Список' : 'Плитки')}
    </button>
  )
  const infoButton = (
    <button aria-label="Свойства" aria-pressed={info} title="Свойства" onClick={() => show(!info)}>
      <Info size={19} />
      {win && 'Свойства'}
    </button>
  )
  return (
    <main className={'files' + (collapsed ? ' collapsed' : '')}>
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
        {win ? (
          <>
            <button
              aria-label={collapsed ? 'Развернуть меню' : 'Свернуть меню'}
              onClick={() => collapse(!collapsed)}
            >
              <Menu size={19} />
            </button>
            <button aria-label="Назад по папкам" disabled={!cursor} onClick={() => navigate(cursor - 1)}>
              <ArrowLeft size={18} />
            </button>
            <button
              aria-label="Вперёд по папкам"
              disabled={cursor === history.length - 1}
              onClick={() => navigate(cursor + 1)}
            >
              <ArrowRight size={18} />
            </button>
            <button aria-label="На уровень выше" disabled={up < 0} onClick={() => open(up)}>
              <ArrowUp size={18} />
            </button>
          </>
        ) : (
          <>
            <FolderOpen className="accent" />
            <b>Файлы</b>
          </>
        )}
        <div className="path row grow">
          <House size={18} />
          <ChevronRight size={17} />
          {win && up >= 0 && (
            <>
              <button onClick={() => open(up)}>{files[up][0]}</button>
              <ChevronRight size={16} />
            </>
          )}
          {name}
        </div>
        {!win && (
          <>
            {viewButton}
            {infoButton}
          </>
        )}
        <label className="row path">
          <Search size={18} />
          <input
            aria-label="Поиск файлов"
            value={query}
            onChange={(e) => {
              search(e.target.value)
              select('')
              show(false)
            }}
            placeholder="Поиск"
          />
        </label>
      </header>
      <aside>
        <small>Избранное</small>
        {files.slice(0, 3).map(([v], i) => {
          const Icon = win ? [FileText, Images, Download][i] : Folder
          return (
            <button
              key={v}
              title={v}
              aria-label={v}
              aria-pressed={folder === i}
              onClick={() => open(i)}
              className={folder === i ? 'chosen' : ''}
            >
              <Icon size={19} />
              {!collapsed && v}
            </button>
          )
        })}
        <small>Устройства</small>
        <button aria-label="Диск C:" title="Диск C:" onClick={() => open(0)}>
          <HardDrive size={19} />
          {!collapsed && 'Диск C:'}
        </button>
      </aside>
      <article>
        {win && (
          <div className="fileCommands row">
            <h1 className="grow">{name}</h1>
            <button onClick={sortToggle}>
              <ArrowUpDown size={17} />
              Сортировка
            </button>
            {viewButton}
            {infoButton}
          </div>
        )}
        <div className="list columns">
          <button onClick={sortToggle}>
            Имя{' '}
            {order === 0 ? (
              <ArrowUpDown size={16} />
            ) : order === 1 ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </button>
          <small>Изменён</small>
          {win && <small>Тип</small>}
          <small>Размер</small>
        </div>
        <div className={grid ? 'grid' : ''}>
          {visible.map((v) => {
            const i = rows.indexOf(v),
              dir = files.findIndex((d) => d[0] === v),
              extension = v.split('.').at(-1)!,
              Icon =
                dir >= 0
                  ? Folder
                  : /jpg|png/.test(v)
                    ? FileImage
                    : extension === 'xlsx'
                      ? FileSpreadsheet
                      : FileText
            return (
              <button
                key={v}
                data-kind={dir >= 0 ? 'folder' : extension}
                aria-pressed={dir < 0 ? selected === v : undefined}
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
                {win && <small>{dir >= 0 ? 'Папка' : extension.toUpperCase()}</small>}
                <small>{dir >= 0 ? '—' : (i + 2) * 32 + ' КБ'}</small>
              </button>
            )
          })}
          {!visible.length && <p className="muted">Ничего не найдено</p>}
        </div>
      </article>
      <footer>
        {info
          ? selected
            ? files.some((d) => d[0] === selected)
              ? 'Папка · ' + selected
              : 'Свойства · ' + selected + ' · ' + (rows.indexOf(selected) + 2) * 32 + ' КБ'
            : 'Папка · ' + name
          : 'Элементов: ' + visible.length}
      </footer>
    </main>
  )
}

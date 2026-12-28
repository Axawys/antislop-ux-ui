import { useState } from 'react'
import {
  ALargeSmall,
  CaseSensitive,
  Rows3,
  Grid2X2,
  ChevronLeft,
  Type,
  BookOpen,
  Braces,
  Library,
  PanelLeft,
  RotateCcw,
} from 'lucide-react'
import { fonts } from '../tokens'

const families = [
  { name: 'Inter', font: fonts[0], group: 1 },
  { name: 'PT Serif', font: fonts[5], group: 2 },
  { name: 'Manrope', font: fonts[1], group: 1 },
  { name: 'IBM Plex Mono', font: fonts[7], group: 3 },
  { name: 'Oswald', font: fonts[4], group: 1 },
  { name: 'Georgia', font: 'Georgia', group: 2 },
]
const sections = [
  { title: 'Все шрифты', icon: Library },
  { title: 'Без засечек', icon: Type },
  { title: 'С засечками', icon: BookOpen },
  { title: 'Моноширинные', icon: Braces },
]
const sample = 'Аа Бб Вв'
export default function WinUI() {
  const [section, setSection] = useState(0)
  const [text, setText] = useState('')
  const [list, setList] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [selected, select] = useState<(typeof families)[number]>()
  const [size, resize] = useState(52)
  const familyList = families.filter((f) => !section || f.group === section)
  const preview = text.trim() || sample
  return (
    <main className="library">
      <style>{`
.library{display:flex;flex-direction:column;min-height:100%;background:var(--secondary)}
.library header{padding:var(--g) var(--space);font-size:.92em;gap:.7em}
.library header svg{color:var(--accent)}
.library .body{display:flex;flex:1;gap:var(--g);padding:0 var(--space) var(--space)}
.library nav{display:flex;flex-direction:column;gap:4px;padding-top:var(--g)}
.library nav button{position:relative;justify-content:start;padding:.75em .85em;gap:.8em;font-size:.95em}
.library nav button[aria-pressed=true]{background:var(--panel);color:var(--text)}
.library nav button[aria-pressed=true]:before{content:'';position:absolute;left:2px;top:25%;bottom:25%;width:3px;background:var(--accent);border-radius:3px}
.library .content{flex:1;min-width:0;background:var(--panel);padding:var(--space);border:var(--edge);border-radius:var(--radius);box-shadow:var(--lift)}
.library h1{font-size:1.75em;letter-spacing:-.02em}
.library .command{gap:7px;flex-wrap:wrap}
.library .command button{padding:.5em}
.library .command button[aria-pressed=true]{color:var(--accent);background:var(--secondary)}
.library .command label{padding:.55em .7em;background:var(--bg);border:var(--edge);border-radius:var(--radius);border-bottom-color:var(--accent);gap:10px}
.library .command input{width:100%}
.library .families{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--g)}
.library .family{display:grid;justify-content:stretch;justify-items:start;gap:4px;text-align:left;background:var(--bg);padding:var(--g);border:var(--edge);min-height:92px;min-width:0}
.library .family:hover{border-color:var(--accent)}
.library .family b{font-weight:550;font-size:.95em}
.library .preview{font-size:2.4em;line-height:1.12;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.library .list{grid-template-columns:1fr;gap:6px}
.library .list .family{display:flex;justify-content:space-between;min-height:0;padding:8px 12px}
.library .list .preview{font-size:1.45em}
.library .detail{padding:var(--space);background:var(--bg);border:var(--edge);border-radius:var(--radius);overflow-wrap:anywhere;line-height:1.3}
.library input[type=range]{accent-color:var(--accent);width:100%}
.library .back{justify-content:start}
`}</style>
      <header className="row">
        <ALargeSmall size={24} />
        <b>Шрифты</b>
      </header>
      <div className="body">
        <nav aria-label="Категории шрифтов">
          <button
            aria-label={collapsed ? 'Развернуть меню' : 'Свернуть меню'}
            onClick={() => setCollapsed(!collapsed)}
          >
            <PanelLeft size={19} />
          </button>
          {sections.map(({ title, icon: Icon }, i) => (
            <button
              key={title}
              aria-label={title}
              title={title}
              aria-pressed={section === i}
              onClick={() => {
                setSection(i)
                select(undefined)
              }}
            >
              <Icon size={20} />
              {!collapsed && title}
            </button>
          ))}
        </nav>
        <section className="content stack">
          {selected ? (
            <button className="back" aria-label="Назад к шрифтам" onClick={() => select(undefined)}>
              <ChevronLeft size={20} />
              {sections[section].title}
            </button>
          ) : (
            <h1>{sections[section].title}</h1>
          )}
          <div className="row command">
            <label className="grow row">
              <CaseSensitive className="muted" size={23} />
              <input
                aria-label="Текст образца"
                placeholder="Введите текст для образца"
                maxLength={70}
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </label>
            {selected ? (
              <button
                aria-label="Сбросить образец"
                onClick={() => {
                  setText('')
                  resize(52)
                }}
              >
                <RotateCcw size={19} />
              </button>
            ) : (
              <>
                <button aria-label="Плитки" aria-pressed={!list} onClick={() => setList(false)}>
                  <Grid2X2 size={20} />
                </button>
                <button aria-label="Список" aria-pressed={list} onClick={() => setList(true)}>
                  <Rows3 size={20} />
                </button>
              </>
            )}
          </div>
          {selected ? (
            <>
              <h1>{selected.name}</h1>
              <div className="detail grow" style={{ fontFamily: selected.font, fontSize: size }}>
                {preview}
              </div>
              <label className="row">
                Размер{' '}
                <input
                  className="grow"
                  type="range"
                  min={18}
                  max={90}
                  value={size}
                  onChange={(e) => resize(+e.target.value)}
                />
                {size} px
              </label>
            </>
          ) : (
            <div className={'families' + (list ? ' list' : '')}>
              {familyList.map((f) => (
                <button key={f.name} className="family" onClick={() => select(f)}>
                  <b>{f.name}</b>
                  <span className="preview" style={{ fontFamily: f.font }}>
                    {preview}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

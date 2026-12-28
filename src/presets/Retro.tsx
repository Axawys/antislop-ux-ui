import { useState } from 'react'
import { download } from './shared'
export default function Retro() {
  const [text, set] = useState(
    'Запись № 07\n\nСегодня мы поднялись к старой обсерватории. С вершины видны три озера и тонкая линия железной дороги.\n\nЗавтра — на север.',
  )
  const [wrap, toggle] = useState(true)
  const [large, resize] = useState(false)
  return (
    <main className="old">
      <style>{`
.old{height:100%;padding:var(--space);display:grid;place-items:center}
.old section{display:grid;grid-template-rows:auto auto 1fr auto;width:90%;height:94%;background:var(--panel);border:var(--edge);border-radius:var(--radius);padding:4px;box-shadow:var(--shadow) var(--shadow) #0006;gap:calc(var(--g)/2)}
.old header{padding:.35em;background:var(--accent);color:var(--on-accent);font-family:var(--heading)}
.old button{background:var(--surface);padding:.2em .6em;border:var(--edge);border-color:white var(--line) var(--line) white}
.old textarea{padding:var(--space);font-family:var(--mono);resize:none;border:var(--edge);border-color:var(--line) white white var(--line);background:var(--secondary)}
.old footer{padding:.3em}
`}</style>
      <section style={large ? { width: '100%', height: '100%' } : {}}>
        <header className="row">
          <b className="grow">Блокнот — Путешествие.txt</b>
          <button
            style={{ color: 'var(--text)' }}
            aria-label="Размер окна"
            onClick={() => resize(!large)}
          >
            □
          </button>
        </header>
        <nav className="row">
          <button onClick={() => download('Путешествие.txt', text)}>Сохранить</button>
          <button onClick={() => toggle(!wrap)}>Перенос {wrap ? '✓' : '×'}</button>
          <button onClick={() => set(text + '\n' + new Date().toLocaleDateString('ru'))}>Дата</button>
        </nav>
        <textarea
          wrap={wrap ? 'soft' : 'off'}
          aria-label="Текст"
          value={text}
          onChange={(e) => set(e.target.value)}
        />
        <footer className="row between">
          <small>{text.length} символов</small>
          <small>Строк {text.split('\n').length}</small>
        </footer>
      </section>
    </main>
  )
}

import { useState } from 'react'
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { photo, lake, red } from './photos'
const works = [
  ['Haus am Hang', 'Zürich · 2025', photo],
  ['Talstation', 'Bern · 2024', lake],
  ['Kunsthalle', 'Basel · 2023', red],
]
export default function Swiss() {
  const [page, setPage] = useState(0)
  const [index, setIndex] = useState(0)
  const [name, place, image] = works[index]
  return (
    <main className="bau">
      <style>{`
.bau{padding:var(--space);min-height:100%;display:flex;flex-direction:column;gap:var(--g)}
.bau header{border-bottom:var(--edge);padding-bottom:var(--g);font-weight:600;flex-wrap:wrap}
.bau header b{font-size:1.55em;letter-spacing:-.05em;display:flex;align-items:center;gap:9px}
.bau header i{background:var(--accent);width:1em;height:1em}
.bau article{display:grid;grid-template-columns:5fr 7fr;gap:var(--g);flex:1}
.bau section{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:var(--g);padding:var(--g) 0}
.bau h1{font-size:4.7em;font-weight:calc(var(--weight) + 150);line-height:.96;letter-spacing:-.065em;max-width:5.2em;overflow-wrap:anywhere}
.bau img{height:100%;width:100%;position:absolute;inset:0;border-radius:var(--radius);box-shadow:var(--lift)}
.bau figure{position:relative;min-height:300px;background:var(--secondary)}
.bau figcaption{position:absolute;bottom:0;right:0;background:var(--panel);padding:.6em 1em;color:var(--muted)}
.bau footer button{border:var(--edge);padding:.6em}
.bau .num{color:var(--accent);font-size:1.15em}
@container(max-width:600px){.bau article{grid-template-columns:1fr}.bau h1{font-size:3.1em}.bau figure{min-height:270px}.bau header b.grow{flex:1 0 100%}.bau header button{min-height:40px}.bau{--space:calc(var(--pad)*var(--density)*.75)}}
`}</style>
      <header className="row">
        <b className="grow">
          <i />
          Bauwerk
        </b>
        {['Projekte', 'Büro', 'Kontakt'].map((title, i) => (
          <button key={title} className={page === i ? 'active' : ''} onClick={() => setPage(i)}>
            {title}
            {i === 2 && <ArrowUpRight size={18} />}
          </button>
        ))}
      </header>
      <article>
        <section>
          <span className="mono num">{page === 0 ? '0' + (index + 1) + ' / 03' : 'Bauwerk · CH'}</span>
          <h1>{page === 0 ? name : page === 1 ? 'Unser Büro' : 'Kontakt'}</h1>
          {page === 0 ? (
            <footer className="row">
              <button aria-label="Предыдущий проект" onClick={() => setIndex((index + 2) % 3)}>
                <ArrowLeft />
              </button>
              <button aria-label="Следующий проект" onClick={() => setIndex((index + 1) % 3)}>
                <ArrowRight />
              </button>
            </footer>
          ) : (
            <p>
              {page === 1
                ? 'Wir entwerfen Räume für Kunst, Wohnen und Stadt. Seit 2012 in Zürich.'
                : 'Limmatstrasse 42, Zürich · studio@bauwerk.example'}
            </p>
          )}
        </section>
        <figure>
          <img alt={name} src={page === 0 ? image : photo} />
          <figcaption>{page === 0 ? place : 'Zürich · Schweiz'}</figcaption>
        </figure>
      </article>
    </main>
  )
}

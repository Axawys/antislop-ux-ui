import { useState } from 'react'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
export default function Brutal() {
  const [page, set] = useState(0)
  const [shape, flip] = useState(false)
  return (
    <main className="bold">
      <style>{`
.bold{min-height:100%;padding:var(--space);display:flex;flex-direction:column;gap:var(--g);--hard:var(--shadow) var(--shadow) 0 var(--text)}
.bold header{border-bottom:var(--edge);padding-bottom:var(--g);flex-wrap:wrap}
.bold header b{font-size:1.65em;letter-spacing:-.06em}
.bold header button{padding:.35em .7em}
.bold header button:last-child{border:var(--edge);background:var(--panel)}
.bold article{flex:1;display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:var(--g)}
.bold h1{font-size:6.4em;font-weight:var(--weight);letter-spacing:-.055em;line-height:.94;overflow-wrap:anywhere}
.bold p{font-size:1.2em;color:var(--muted)}
.bold .cta{align-self:start;padding:.65em 1.25em;border:var(--edge);box-shadow:var(--hard);background:var(--panel);margin-top:var(--g)}
.bold .cta:active{box-shadow:none;transform:translate(var(--shadow),var(--shadow))}
.bold .mascot{transform:rotate(-12deg);width:90%;margin:auto;aspect-ratio:1;transition:rotate var(--duration)}
.bold .mascot:hover{rotate:calc(var(--motion) * 1deg)}
.bold .mascot svg{width:100%;height:auto;overflow:visible}
@container(max-width:600px){.bold article{grid-template-columns:1fr}.bold h1{font-size:4.3em}.bold header b.grow{flex:1 0 100%}.bold .mascot{width:76%;margin:auto}}
`}</style>
      <header className="row">
        <b className="grow">
          BOLD<span style={{ color: 'var(--secondary)' }}>.</span>
        </b>
        <button onClick={() => set(1)}>Работы</button>
        <button onClick={() => set(2)}>О нас</button>
        <button onClick={() => set(3)}>
          Контакты <ArrowUpRight size={18} />
        </button>
      </header>
      <article>
        <section className="stack">
          <h1>
            {['BOLD', 'НАШИ', 'О НАС', 'СВЯЗЬ'][page]}
            <br />
            {['STUDIO', 'РАБОТЫ', '', ''][page]}
          </h1>
          <p>
            {
              [
                'Брендинг, дизайн и digital.',
                'Айдентика кинофестиваля «Кадр».',
                'Мы студия из трёх дизайнеров. Работаем в Казани.',
                'hello@bold.example',
              ][page]
            }
          </p>
          <button className="cta" onClick={() => set(page ? 0 : 1)}>
            {page ? (
              <>
                <ArrowLeft />
                Назад
              </>
            ) : (
              <>
                Смотреть работы
                <ArrowUpRight />
              </>
            )}
          </button>
        </section>
        <button className="mascot" onClick={() => flip(!shape)} aria-label="Изменить фигуру">
          <svg viewBox="0 0 320 320">
            <path
              fill="var(--secondary)"
              stroke="var(--text)"
              strokeWidth="var(--stroke)"
              strokeLinejoin="round"
              d={
                shape
                  ? 'M28 34H290V290H28Z'
                  : 'M160 4L192 68 258 36 249 106 315 116 266 163 313 215 245 220 257 288 189 256 156 315 127 252 58 288 70 217 4 209 54 160 6 109 75 102 64 34 130 69Z'
              }
            />
            {[128, 192].map((x) => (
              <g key={x}>
                <ellipse
                  cx={x}
                  cy="130"
                  rx="33"
                  ry="48"
                  stroke="var(--text)"
                  strokeWidth="5"
                  fill="var(--surface)"
                />
                <ellipse cx={x - 8} cy="134" rx="14" ry="27" fill="var(--text)" />
              </g>
            ))}
            <path
              d="M92 195Q158 281 230 190"
              fill="none"
              stroke="var(--text)"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </article>
    </main>
  )
}

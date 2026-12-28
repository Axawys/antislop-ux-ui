import { useState } from 'react'
import { ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react'
import { vase } from './shared'
export default function Japanese() {
  const [count, set] = useState(0)
  const [cart, open] = useState(false)
  const [about, show] = useState(false)
  return (
    <main className="ceramic">
      <style>{`
.ceramic{padding:var(--space);display:grid;min-height:100%;grid-template-rows:auto 1fr;gap:var(--g)}
.ceramic header{border-bottom:var(--edge);padding-bottom:var(--g);flex-wrap:wrap}
.ceramic header b{font:1.8em var(--heading);letter-spacing:.26em}
.ceramic article{display:grid;grid-template-columns:55% 1fr;gap:var(--g);align-items:center}
.ceramic figure{height:100%;min-height:300px;position:relative;background:var(--secondary)}
.ceramic img{width:100%;height:100%;position:absolute;border-radius:var(--radius);box-shadow:var(--lift)}
.ceramic section{padding:var(--g);align-items:flex-start}
.ceramic h1{font-size:2.8em;font-weight:var(--weight)}
.ceramic .buy{padding:.65em 0;border-bottom:var(--edge);border-color:var(--accent);color:var(--accent)}
@container(max-width:600px){.ceramic article{grid-template-columns:1fr}.ceramic header b.grow{flex:1 0 100%}}
`}</style>
      <header className="row">
        <b className="grow">KŌYO</b>
        <button
          onClick={() => {
            show(false)
            open(false)
          }}
        >
          Коллекция
        </button>
        <button
          onClick={() => {
            show(true)
            open(false)
          }}
        >
          Мастерская
        </button>
        <button onClick={() => open(!cart)}>
          <ShoppingBag size={21} />
          {count}
        </button>
      </header>
      <article>
        <figure>
          <img src={vase} alt="Ваза из шамота с веткой" />
        </figure>
        <section className="stack">
          <small>工房 · KŌYO</small>
          {cart ? (
            <>
              <h1>Корзина</h1>
              {count ? (
                <>
                  <p>Ваза «Сора»</p>
                  <div className="row">
                    <button aria-label="Убрать" onClick={() => set(count - 1)}>
                      <Minus />
                    </button>
                    {count}
                    <button aria-label="Добавить" onClick={() => set(count + 1)}>
                      <Plus />
                    </button>
                  </div>
                  <b>Итого {count * 4800} ₽</b>
                </>
              ) : (
                <p>Корзина пуста</p>
              )}
              <button className="buy" onClick={() => open(false)}>
                К коллекции
              </button>
            </>
          ) : about ? (
            <>
              <h1>Мастерская</h1>
              <p>Вручную формуем сосуды из местной глины в маленькой мастерской у моря.</p>
            </>
          ) : (
            <>
              <h1>Ваза «Сора»</h1>
              <p className="muted">
                Шамотная глина
                <br />
                Высота 21 см
              </p>
              <b>4 800 ₽</b>
              <button
                className="buy"
                onClick={() => {
                  set(count + 1)
                  open(true)
                }}
              >
                В корзину <ArrowRight size={20} />
              </button>
            </>
          )}
        </section>
      </article>
    </main>
  )
}

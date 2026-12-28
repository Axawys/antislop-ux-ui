import { Site } from './Site'
import { useState } from 'react'
import { ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react'
import { vase } from './photos'
export default function Japanese() {
  const [count, set] = useState(0)
  const [cart, open] = useState(false)
  const [about, show] = useState(false)
  return (
    <Site
      brand="KŌYO"
      nav={
        <>
          <button
            aria-pressed={!about && !cart}
            onClick={() => {
              show(false)
              open(false)
            }}
          >
            Коллекция
          </button>
          <button
            aria-pressed={about && !cart}
            onClick={() => {
              show(true)
              open(false)
            }}
          >
            Мастерская
          </button>
          <button aria-label={'Корзина · ' + count} onClick={() => open(!cart)}>
            <ShoppingBag size={21} />
            {count}
          </button>
        </>
      }
      media={<img src={vase} alt="Ваза из шамота с веткой" />}
    >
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
          <button className="cta" onClick={() => open(false)}>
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
            className="cta"
            onClick={() => {
              set(count + 1)
              open(true)
            }}
          >
            В корзину <ArrowRight size={20} />
          </button>
        </>
      )}
    </Site>
  )
}

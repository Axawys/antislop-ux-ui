import { useContent } from '../components/Content'
import { Site } from './Site'
import { useState } from 'react'
import { ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react'
import { vase } from './photos'
export default function Japanese() {
  const { showPage } = useContent()
  const [count, set] = useState(0)
  const [cart, open] = useState(false)

  return (
    <Site
      brand="KŌYO"
      detail={{
        title: 'Мастерская',
        label: 'KŌYO · Процесс',
        body: (
          <>
            <p>
              Вручную формуем сосуды из местной глины в маленькой мастерской у моря. Песчинки в шамоте
              оставляют на поверхности тёплые золотистые точки.
            </p>
            <dl>
              <dt>Сушка</dt>
              <dd>7 дней</dd>
              <dt>Обжиг</dt>
              <dd>1 220 °C</dd>
            </dl>
            <button
              className="cta"
              onClick={() => {
                open(false)
                showPage(false)
              }}
            >
              К коллекции <ArrowRight size={18} />
            </button>
          </>
        ),
      }}
      nav={
        <>
          <button aria-pressed={!cart} onClick={() => open(false)}>
            Коллекция
          </button>
          <button onClick={() => showPage(true)}>Мастерская</button>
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
          <h1 tabIndex={-1}>Корзина</h1>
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
      ) : (
        <>
          <h1 tabIndex={-1}>Ваза «Сора»</h1>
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

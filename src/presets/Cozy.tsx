import { useState } from 'react'
import { Backpack, Leaf, KeyRound, Apple } from 'lucide-react'
import forest from '../assets/art-2.webp'
export default function Cozy() {
  const [bag, show] = useState(false)
  const [reward, take] = useState(false)
  const [ask, reply] = useState(false)
  return (
    <main className="game cozy">
      <style>{`
.cozy{background:var(--bg) url(${forest}) center/cover no-repeat}
.cozy header{align-self:flex-end}.cozy header button{background:var(--bg)}
.cozy section{margin-top:auto;align-self:center;width:92%}
.cozy section button{background:var(--secondary)}
.cozy h2{color:var(--accent)}
`}</style>
      <header>
        <button onClick={() => show(!bag)}>
          <Backpack />
          {bag ? 'К разговору' : 'Сумка · ' + (reward ? 2 : 1)}
        </button>
      </header>
      <section className="panel stack">
        {bag ? (
          <>
            <h2>Сумка</h2>
            <div className="row">
              {reward ? (
                <>
                  <KeyRound />
                  Ключ от домика
                </>
              ) : (
                <>
                  <Apple />
                  Яблоко
                </>
              )}
              <Leaf />
              Лист клёна
            </div>
          </>
        ) : (
          <>
            <h2>Лисёнок Рен</h2>
            <p>
              {reward
                ? 'Спасибо! Домик за мостом теперь открыт для тебя.'
                : ask
                  ? 'В конце тропы, за водопадом. Хочешь заглянуть?'
                  : 'Привет! Обменяем твоё яблоко на ключ от домика?'}
            </p>
            <div className="row">
              {reward ? (
                <button onClick={() => show(true)}>Посмотреть ключ</button>
              ) : (
                <>
                  <button onClick={() => take(true)}>Давай!</button>
                  <button onClick={() => reply(!ask)}>{ask ? 'Пока нет' : 'Где домик?'}</button>
                </>
              )}
            </div>
          </>
        )}
      </section>
    </main>
  )
}

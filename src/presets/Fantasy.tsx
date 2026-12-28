import { useState } from 'react'
import { Sword, Shield, ShieldHalf, Flame, Gem } from 'lucide-react'
import knight from '../assets/art-0.webp'
const items = [
  ['Клинок пепла', Sword, 12],
  ['Щит дозорного', Shield, 8],
  ['Шлем стража', ShieldHalf, 5],
  ['Амулет огня', Flame, 4],
  ['Лунный камень', Gem, 6],
] as const
export default function Fantasy() {
  const [item, select] = useState(0)
  const [gear, set] = useState([1])
  const [name, Icon, value] = items[item]
  const equipped = gear.includes(item)
  return (
    <main className="game knight">
      <style>{`
.knight{background:linear-gradient(90deg,var(--bg),transparent 40%,transparent 60%,var(--bg)),url(${knight}) center/cover no-repeat;background-blend-mode:normal}
.knight header{background:var(--panel);padding:var(--g);border-bottom:var(--edge)}
.knight article{display:grid;grid-template-columns:24% 1fr 30%;flex:1}
.knight nav button{justify-content:flex-start;background:var(--secondary);font-size:.92em}
.knight nav button svg{color:var(--accent)}
.knight section{align-self:center;text-align:center;box-shadow:var(--lift)}
.knight .rune{margin:auto;color:var(--accent)}
`}</style>
      <header className="row between">
        <h2>Снаряжение</h2>
        <b className="accent">Сила {gear.reduce((n, i) => n + items[i][2], 20)}</b>
      </header>
      <article>
        <nav className="stack">
          {items.map(([v, Icon], i) => (
            <button key={v} onClick={() => select(i)} aria-pressed={i === item}>
              <Icon size={28} />
              {v}
              {gear.includes(i) && ' ✓'}
            </button>
          ))}
        </nav>
        <div />
        <section className="panel stack">
          <Icon className="rune" size={60} strokeWidth={1.2} />
          <h2>{name}</h2>
          <small>{equipped ? 'Надето' : 'В сумке'}</small>
          <b className="accent">+{value} к силе</b>
          <button onClick={() => set(equipped ? gear.filter((i) => i !== item) : [...gear, item])}>
            {equipped ? 'Снять' : 'Надеть'}
          </button>
        </section>
      </article>
    </main>
  )
}

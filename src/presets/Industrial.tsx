import { useState } from 'react'
import { Activity, Server, TriangleAlert } from 'lucide-react'
const data = [
  [
    'CPU',
    '%',
    [21, 34, 26, 47, 38, 53, 43, 59, 46, 74, 63, 80, 56, 63, 57, 72, 48, 38, 50, 36, 49, 56, 64, 58, 68],
  ],
  [
    'RAM',
    '%',
    [25, 25, 32, 34, 37, 48, 46, 43, 45, 46, 47, 46, 60, 65, 57, 54, 49, 43, 45, 43, 40, 47, 47, 49, 52],
  ],
  [
    'NET',
    ' Mbps',
    [12, 24, 10, 26, 12, 56, 65, 14, 24, 10, 17, 28, 21, 49, 40, 26, 12, 21, 46, 28, 38, 51, 41, 38, 42],
  ],
] as const
export default function Industrial() {
  const [metric, set] = useState(0)
  const [alert, filter] = useState(false)
  const [title, unit, values] = data[metric]
  return (
    <main className="ops mono">
      <style>{`
.ops{padding:var(--space);display:grid;gap:var(--g);min-height:100%;grid-template-rows:auto auto 1fr auto}
.ops header{border-bottom:var(--edge);padding-bottom:var(--g)}
.ops header b{font-size:1.28em}
.ops .metric{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--g)}
.ops .metric button{justify-content:space-between;padding:var(--g)}
.ops .metric strong{font-size:1.7em}
.ops .metric button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.ops .plot{position:relative;min-height:130px;display:grid;grid-template-rows:auto 1fr auto;background:var(--secondary);padding:var(--g)}
.ops svg.chart{position:absolute;inset:0;width:100%;height:100%}
.ops .status{color:var(--success)}
.ops .warn{color:var(--danger)}
.ops .node{display:grid;grid-template-columns:2fr 1fr 1fr 1.5fr;gap:var(--g);padding:.48em .7em;border-bottom:var(--edge)}
`}</style>
      <header className="row">
        <Activity className="accent" />
        <b className="grow">NODE / MONITOR</b>
        <button className={alert ? 'warn' : 'muted'} onClick={() => filter(!alert)}>
          <TriangleAlert size={18} />
          {alert ? 'Все узлы' : '1 предупреждение'}
        </button>
      </header>
      <section className="metric">
        {data.map(([label, u, series], i) => (
          <button key={label} aria-pressed={metric === i} className="panel" onClick={() => set(i)}>
            <small>{label}</small>
            <strong>
              {series.at(-1)}
              {u}
            </strong>
          </button>
        ))}
      </section>
      <div className="plot panel">
        <small>
          {title} / 100{unit}
        </small>
        <div style={{ position: 'relative' }}>
          <svg
            className="chart"
            viewBox="0 0 720 100"
            preserveAspectRatio="none"
            aria-label={values.join(', ')}
          >
            {[0, 25, 50, 75, 100].map((y) => (
              <path key={y} stroke="var(--line)" d={'M0 ' + y + 'H720'} />
            ))}
            <polygon
              points={'0,100 ' + values.map((v, i) => i * 30 + ',' + (100 - v)).join(' ') + ' 720,100'}
              fill="var(--accent)"
              opacity=".15"
            />
            <polyline
              points={values.map((v, i) => i * 30 + ',' + (100 - v)).join(' ')}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
          </svg>
        </div>
        <div className="row between">
          <small>− 60 мин</small>
          <small>Сейчас</small>
        </div>
      </div>
      <section>
        <div className="node muted">
          <span>Узел</span>
          <span>CPU</span>
          <span>RAM</span>
          <span>Статус</span>
        </div>
        {['api-01', 'db-02', 'edge-03'].map(
          (node, i) =>
            (!alert || i === 1) && (
              <div className="node" key={node}>
                <span className="row">
                  <Server size={17} />
                  {node}
                </span>
                <span>{[34, 92, 18][i]}%</span>
                <span>{[58, 71, 26][i]}%</span>
                <span className={i === 1 ? 'warn' : 'status'}>
                  {i === 1 ? '! Нагрузка' : '● В норме'}
                </span>
              </div>
            ),
        )}
      </section>
    </main>
  )
}

import { useState } from 'react'
import { ChevronDown, RotateCcw } from 'lucide-react'
import { controls, groups, fonts, contrast, display, valid, type Key } from '../tokens'
import { restrictions, allowed, type Design, type Preset, type Rule } from '../presets/model'
import s from '../styles/editor.module.css'

function ColorField({
  value,
  change,
  label,
}: {
  value: string
  change: (v: string) => void
  label: string
}) {
  const [draft, set] = useState<string>()
  return (
    <div className={s.color}>
      <input
        aria-label={label + ' · палитра'}
        type="color"
        value={value}
        onChange={(e) => {
          set(undefined)
          change(e.target.value)
        }}
      />
      <input
        aria-label={label + ' · HEX'}
        aria-invalid={draft !== undefined && !valid('bg', draft.startsWith('#') ? draft : '#' + draft)}
        value={draft ?? value.toUpperCase()}
        onBlur={() => set(undefined)}
        onChange={(e) => {
          const v = e.target.value
          set(v)
          const hex = v.startsWith('#') ? v : '#' + v
          if (valid('bg', hex)) change(hex.toLowerCase())
        }}
        maxLength={7}
        spellCheck={false}
      />
    </div>
  )
}
export function Settings({
  design,
  preset,
  change,
}: {
  design: Design
  preset: Preset
  change: (design: Design, key: string) => void
}) {
  const [section, open] = useState(0)
  const { tokens, rules } = design
  const ratio = contrast(String(tokens.bg), String(tokens.text))
  function update(k: Key, v: string | number) {
    const next = { ...tokens, [k]: v }
    change({ tokens: next, rules: rules.filter((r) => allowed(r, next)) }, k)
  }
  function rule(r: Rule) {
    change({ tokens, rules: rules.includes(r) ? rules.filter((v) => v !== r) : [...rules, r] }, r)
  }
  return (
    <div>
      {[...groups, 'Антислоп'].map((title, i) => (
        <section className={s.group} key={title}>
          <button aria-expanded={section === i} onClick={() => open(section === i ? -1 : i)}>
            {title}
            <ChevronDown />
          </button>
          {section === i && (
            <div className={s.controls}>
              {i === 0 && (
                <p className={ratio < 4.5 ? s.warning : ''}>
                  Контраст текста и фона · {ratio.toFixed(2)}:1 {ratio < 4.5 ? ' · Ниже 4,5:1' : ''}
                </p>
              )}
              {i === 4 ? (
                <>
                  <p>Только для инструкций ИИ. Отметьте решения, которые нужно исключить.</p>
                  {(Object.keys(restrictions) as Rule[]).map((r) => (
                    <label key={r} className={s.rule}>
                      <input
                        type="checkbox"
                        disabled={!allowed(r, tokens)}
                        checked={rules.includes(r)}
                        onChange={() => rule(r)}
                      />
                      {restrictions[r][0]}
                      {!allowed(r, tokens) && ' · конфликт с настройками'}
                    </label>
                  ))}
                </>
              ) : (
                preset.active
                  .filter((k) => controls[k].group === i)
                  .map((k) => {
                    const c = controls[k],
                      value = tokens[k]
                    return (
                      <div key={k} className={s.field}>
                        <div>
                          <span>{c.label}</span>
                          {c.kind === 'color' ? (
                            <ColorField
                              label={c.label}
                              value={String(value)}
                              change={(v) => update(k, v)}
                            />
                          ) : c.kind === 'range' ? (
                            <output>{display(k, value)}</output>
                          ) : null}
                          <button
                            aria-label={'Сбросить · ' + c.label}
                            disabled={value === preset.tokens[k]}
                            onClick={() => update(k, preset.tokens[k])}
                          >
                            <RotateCcw />
                          </button>
                        </div>
                        {c.kind === 'font' && (
                          <select
                            aria-label={c.label}
                            value={value}
                            onChange={(e) => update(k, e.target.value)}
                          >
                            {fonts.map((v) => (
                              <option key={v} value={v}>
                                {v === 'Impact' ? 'Impact · системный' : v}
                              </option>
                            ))}
                          </select>
                        )}
                        {c.kind === 'range' && (
                          <input
                            type="range"
                            aria-label={c.label}
                            value={value}
                            min={c.min}
                            max={c.max}
                            step={c.step}
                            onChange={(e) => update(k, Number(e.target.value))}
                          />
                        )}
                      </div>
                    )
                  })
              )}
            </div>
          )}
        </section>
      ))}
    </div>
  )
}

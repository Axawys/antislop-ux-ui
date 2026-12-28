import { useEffect, useState } from 'react'
import { keys, valid } from '../tokens'
import { allowed, type Design, type Preset, type Rule, restrictions } from '../presets/model'

export function restore(preset: Preset, value: unknown): Design {
  const tokens = { ...preset.tokens }
  const saved = value as Partial<Design> | null
  for (const key of keys) {
    const current = saved?.tokens?.[key]
    if (preset.active.includes(key) && valid(key, current)) tokens[key] = current!
  }
  const rules = Array.isArray(saved?.rules)
    ? [
        ...new Set(
          saved.rules.filter((r): r is Rule => typeof r === 'string' && Object.hasOwn(restrictions, r)),
        ),
      ]
    : preset.rules
  return { tokens, rules: rules.filter((r) => allowed(r, tokens)) }
}
export function useStorage<T>(name: string, parse: (data: unknown) => T) {
  const key = 'antislop:1:' + name
  const [value, setValue] = useState<T>(() => {
    try {
      return parse(JSON.parse(localStorage.getItem(key) ?? 'null'))
    } catch {
      return parse(null)
    }
  })
  const [error, setError] = useState(false)
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      setError(true)
    }
  }, [key, value])
  return [value, setValue, error] as const
}

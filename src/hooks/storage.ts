import { useEffect, useState } from 'react'
import { keys, valid } from '../tokens'
import { allowed, type Design, type Preset, type Rule, restrictions } from '../presets/model'

// The previous preset saved even untouched defaults on the first visit.
const oldGlassDefaults: Partial<Design['tokens']> = {
  blur: 24,
  opacity: 38,
  shadow: 16,
  radius: 24,
  pad: 16,
  motion: 1,
  duration: 200,
}

const oldGlassColors: Record<string, Partial<Design['tokens']>> = {
  'apple-glass': {
    bg: '#e5effc',
    secondary: '#c3d6f1',
    text: '#101829',
    muted: '#303c51',
    line: '#f9fcff',
  },
  'apple-glass-dark': {
    bg: '#111625',
    secondary: '#22344c',
    surface: '#101521',
    muted: '#dee7f5',
    accent: '#90ceff',
    line: '#627080',
  },
}

export function restore(preset: Preset, value: unknown): Design {
  const tokens = { ...preset.tokens }
  const saved = value as Partial<Design> | null
  const previous =
    preset.id === 'liquid-glass' && saved?.tokens?.refraction === undefined
      ? { ...oldGlassDefaults, ...oldGlassColors[preset.storageKey] }
      : null
  for (const key of keys) {
    const current = saved?.tokens?.[key]
    if (current === previous?.[key]) continue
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

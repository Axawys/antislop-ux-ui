import { lazy, type ComponentType } from 'react'
import { defaults, keys, type Tokens, type Key } from '../tokens'
export type Direction = 'web' | 'desktop' | 'mobile' | 'games'
export const restrictions = {
  gradient: ['Декоративные градиенты', 'Decorative gradients'],
  glow: ['Свечение элементов', 'Glowing elements'],
  glass: ['Необоснованный glassmorphism', 'Unmotivated glassmorphism'],
  round: ['Чрезмерные скругления', 'Excessive rounding'],
  shadow: ['Избыточные тени', 'Heavy shadows'],
  nested: ['Карточки внутри карточек', 'Nested cards'],
  emoji: ['Эмодзи вместо иконок', 'Emoji instead of icons'],
  decor: ['Бессмысленный декор', 'Purposeless decoration'],
  marketing: ['Шаблонные маркетинговые фразы', 'Generic marketing copy'],
  fake: ['Выдуманная статистика', 'Invented statistics'],
  motion: ['Необоснованные анимации', 'Unmotivated motion'],
  badges: ['Избыток бейджей', 'Excessive badges'],
  repeat: ['Однотипные секции', 'Repetitive sections'],
  huge: ['Чрезмерно крупные заголовки', 'Oversized headings'],
}
export type Rule = keyof typeof restrictions
export type Language = 'ru' | 'en'
export type Guide = {
  title?: string
  concept: string
  layout: string
  type: string
  actions: string
  check: string
}
export type Preset = {
  id: string
  storageKey: string
  name: string
  category: Direction
  description: string
  tokens: Tokens
  active: Key[]
  rules: Rule[]
  guide: Record<Language, Guide>
  Preview: ComponentType<{ compact: boolean; styleId: string }>
}
export type Design = { tokens: Tokens; rules: Rule[] }
type Palette = Pick<Tokens, 'bg' | 'surface' | 'secondary' | 'text' | 'muted' | 'accent' | 'line'> &
  Partial<Pick<Tokens, 'success' | 'danger'>>
export function allowed(rule: Rule, t: Tokens) {
  return !(
    (rule === 'round' && Number(t.radius) > 16) ||
    (rule === 'shadow' && Number(t.shadow) > 10) ||
    (rule === 'motion' && Number(t.motion) > 8) ||
    (rule === 'glass' && (Number(t.opacity) > 35 || Number(t.blur) > 0 || Number(t.refraction) > 0))
  )
}
export function preset(
  id: string,
  name: string,
  category: Direction,
  description: string,
  alternate: { dark: Palette } | { light: Palette },
  overrides: Partial<Tokens>,
  rules: Rule[],
  ru: Guide,
  en: Guide,
  load: () => Promise<{ default: Preset['Preview'] }>,
) {
  const tokens = { ...defaults, ...overrides }
  const active = keys.filter(
    (k) => !['mono', 'success', 'danger', 'blur', 'refraction'].includes(k) || k in overrides,
  )
  const storageKey = id === 'liquid-glass' ? 'apple-glass' : id
  const original: Preset = {
    id,
    storageKey,
    name,
    category,
    description,
    tokens,
    active,
    rules: rules.filter((r) => allowed(r, tokens)),
    guide: { ru, en },
    Preview: lazy(load),
  }
  // Keep the original storage key for existing edits and isolate changes to the other palette.
  const variant = (theme: string, colors: Palette): Preset => ({
    ...original,
    storageKey: storageKey + '-' + theme,
    tokens: { ...tokens, ...colors },
  })
  return 'dark' in alternate
    ? { light: original, dark: variant('dark', alternate.dark) }
    : { light: variant('light', alternate.light), dark: original }
}

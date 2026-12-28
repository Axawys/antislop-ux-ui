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
export type Guide = { concept: string; layout: string; actions: string; access: string; check: string }
export type Preset = {
  id: string
  name: string
  category: Direction
  description: string
  tags: string[]
  tokens: Tokens
  active: Key[]
  rules: Rule[]
  guide: Record<Language, Guide>
  Preview: ComponentType<{ compact: boolean }>
}
export type Design = { tokens: Tokens; rules: Rule[] }
export function allowed(rule: Rule, t: Tokens) {
  return !(
    (rule === 'round' && Number(t.radius) > 16) ||
    (rule === 'shadow' && Number(t.shadow) > 10) ||
    (rule === 'motion' && Number(t.motion) > 8) ||
    (rule === 'glass' && Number(t.opacity) > 35)
  )
}
export function preset(
  id: string,
  name: string,
  category: Direction,
  description: string,
  tags: string,
  overrides: Partial<Tokens>,
  rules: Rule[],
  ru: Guide,
  en: Guide,
  load: () => Promise<{ default: Preset['Preview'] }>,
): Preset {
  const tokens = { ...defaults, ...overrides }
  const active = keys.filter((k) => !['mono', 'success', 'danger'].includes(k) || k in overrides)
  return {
    id,
    name,
    category,
    description,
    tags: tags.split(' '),
    tokens,
    active,
    rules: rules.filter((r) => allowed(r, tokens)),
    guide: { ru, en },
    Preview: lazy(load),
  }
}

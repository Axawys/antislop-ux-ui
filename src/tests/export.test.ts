import { describe, expect, it } from 'vitest'
import { palettes } from '../presets'
import { restore } from '../hooks/storage'
import { generate, type Options } from '../exporters'
import { allowed, type Design } from '../presets/model'
import { contrast, variables } from '../tokens'
const presets = palettes.light
const options: Options = {
  detail: 1,
  lang: 'ru',
  format: 'Готовый промпт',
  redesign: false,
  project: '',
  technology: '',
}
describe('Каталог', () => {
  it('содержит уникальные пресеты по четырём направлениям', () => {
    expect(new Set(presets.map((p) => p.id)).size).toBe(presets.length)
    const counts = { web: 4, desktop: 6, mobile: 4, games: 2 }
    for (const [direction, count] of Object.entries(counts)) {
      expect(presets.filter((p) => p.category === direction)).toHaveLength(count)
    }
    const ids = presets.map((p) => p.id)
    expect(ids).toEqual(expect.arrayContaining(['material', 'winui']))
    expect(ids).not.toContain('fantasy')
    expect(ids).not.toContain('hud')
  })
  it('проверяет контраст текста', () => {
    expect(contrast('#ffffff', '#000000')).toBeCloseTo(21)
    for (const p of [...palettes.light, ...palettes.dark])
      expect(contrast(String(p.tokens.bg), String(p.tokens.text)), p.id).toBeGreaterThanOrEqual(4.5)
  })
  it('сохраняет состав каталога и разделяет настройки двух тем', () => {
    expect(palettes.dark.map((p) => p.id)).toEqual(palettes.light.map((p) => p.id))
    for (const [index, light] of palettes.light.entries()) {
      const dark = palettes.dark[index]
      expect(light.storageKey).not.toEqual(dark.storageKey)
      expect(light.tokens.bg).not.toEqual(dark.tokens.bg)
      expect(dark.active).toEqual(light.active)
      expect(generate(dark, dark, options)).toContain(dark.tokens.bg)
    }
  })
})
describe('Настройки', () => {
  it('восстанавливает только допустимые параметры и ограничения', () => {
    const p = presets[0]
    const restored = restore(p, {
      tokens: { size: 400, body: 'foo', bg: 'red', radius: 24, accent: '#123456' },
      rules: ['round', 'glass', 'glass', 'bad'],
    })
    expect(restored.tokens).toEqual({ ...p.tokens, radius: 24, accent: '#123456' })
    expect(restored.rules).toEqual(['glass'])
    expect(restore(p, null)).toEqual({ tokens: p.tokens, rules: p.rules })
  })
  it('исключает конфликты с выбранными эффектами', () => {
    const t = { ...presets[0].tokens, shadow: 20, opacity: 50, motion: 10 }
    expect(allowed('shadow', t)).toBe(false)
    expect(allowed('glass', t)).toBe(false)
    expect(allowed('motion', t)).toBe(false)
  })
})
describe('Экспорт', () => {
  it.each(presets)('$name · использует единую палитру и инструкции на двух языках', (p) => {
    const design: Design = { tokens: { ...p.tokens, accent: '#125a6f', pad: 19 }, rules: [] }
    const css = generate(p, design, { ...options, format: 'CSS Variables' })
    const json = JSON.parse(generate(p, design, { ...options, format: 'Design Tokens JSON' }))
    expect(Object.keys(json)).toEqual(p.active)
    expect(json.pad.$value).toEqual({ value: 19, unit: 'px' })
    for (const [k, v] of Object.entries(variables(design.tokens, p.active)))
      expect(css).toContain(k + ': ' + v + ';')
    for (const lang of ['ru', 'en'] as const) {
      const prompt = generate(p, design, {
        ...options,
        lang,
        format: 'DESIGN.md',
        project: 'My app',
        redesign: true,
      })
      expect(prompt).toContain(p.guide[lang].layout)
      expect(prompt).toContain(p.guide[lang].actions)
      expect(prompt).toContain('#125a6f')
      expect(prompt).toContain('My app')
      expect(prompt).toContain(lang === 'ru' ? 'бизнес-логику' : 'business logic')
    }
  })
  it('поддерживает уровни детализации и нативные технологии', () => {
    const p = presets.find((style) => style.category === 'games')!
    const result = [0, 1, 2].map((detail) => generate(p, p, { ...options, detail, technology: 'Godot' }))
    expect(result[0].length).toBeLessThan(result[1].length)
    expect(result[1].length).toBeLessThan(result[2].length)
    expect(result[2]).toContain('InputMap')
    expect(result[2]).not.toMatch(/CSS|px/)
  })
})

import { restoreContent } from '../components/Content'
import { describe, expect, it } from 'vitest'
import { palettes } from '../presets'
import { restore } from '../hooks/storage'
import { generate, type Options } from '../exporters'
import { allowed, type Design } from '../presets/model'
import { contrast, variables } from '../tokens'
const presets = palettes.light
const options: Options = {
  lang: 'ru',
  format: 'Готовый промпт',
  redesign: false,
}
describe('Каталог', () => {
  it('содержит уникальные пресеты по четырём направлениям', () => {
    expect(new Set(presets.map((p) => p.id)).size).toBe(presets.length)
    const counts = { web: 4, desktop: 7, mobile: 4, games: 2 }
    for (const [direction, count] of Object.entries(counts)) {
      expect(presets.filter((p) => p.category === direction)).toHaveLength(count)
    }
    const ids = presets.map((p) => p.id)
    expect(ids).toEqual(expect.arrayContaining(['material', 'winui', 'apple-glass']))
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
  it('переносит прежний выбор сайта и восстанавливает каждую категорию отдельно', () => {
    const empty = { web: '', desktop: '', mobile: '', games: '' }
    expect(restoreContent('swiss')).toEqual({ ...empty, web: 'swiss' })
    for (const preset of presets) {
      const choice = { ...empty, [preset.category]: preset.id }
      expect(restoreContent(choice)).toEqual(choice)
    }
    const selection = { web: 'brutal', desktop: 'industrial', mobile: 'notes', games: 'cozy' }
    expect(restoreContent(selection)).toEqual(selection)
    expect(restoreContent({ ...selection, web: 'pixel', games: 'notes' })).toEqual({
      ...selection,
      web: '',
      games: '',
    })
    for (const invalid of [null, 1, {}, 'bad', ['swiss'], '', { web: ['swiss'] }])
      expect(restoreContent(invalid)).toEqual(empty)
  })
  it('применяет размытие только в Apple Glass и учитывает его в ограничениях и экспорте', () => {
    for (const preset of [...palettes.light, ...palettes.dark]) {
      expect(preset.active.includes('blur')).toBe(preset.id === 'apple-glass')
      if (preset.id !== 'apple-glass') continue
      const design = restore(preset, { tokens: { blur: 32, opacity: 15 }, rules: ['glass', 'emoji'] })
      expect(design.rules).toEqual(['emoji'])
      expect(restore(preset, { tokens: { blur: 50 } }).tokens.blur).toBe(preset.tokens.blur)
      expect(generate(preset, design, { ...options, format: 'CSS Variables' })).toContain('--blur: 32px')
      expect(generate(preset, design, options)).toContain('Размытие фона — 32 ед.')
      expect(generate(preset, design, { ...options, lang: 'en' })).toContain('Backdrop blur — 32 units')
    }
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
        redesign: true,
      })
      expect(prompt).toContain(p.guide[lang].layout)
      expect(prompt).toContain(p.guide[lang].actions)
      expect(prompt).toContain('#125a6f')
      expect(prompt).toContain(p.guide[lang].type)
      expect(prompt).toContain(lang === 'ru' ? 'бизнес-логику' : 'business logic')
    }
  })
  it.each(presets)('$name · обе версии задания содержат полные правила стиля без данных демо', (p) => {
    for (const lang of ['ru', 'en'] as const) {
      const guide = p.guide[lang]
      for (const format of ['Готовый промпт', 'DESIGN.md'] as const) {
        const design = { ...p, tokens: { ...p.tokens, density: 85 } }
        const create = generate(p, design, { ...options, lang, format })
        const redesign = generate(p, design, { ...options, lang, format, redesign: true })
        expect(create).toContain(lang === 'ru' ? 'Создай новый' : 'Create a new')
        expect(redesign).toContain(lang === 'ru' ? 'Сохрани тексты' : 'Preserve copy')
        for (const text of [create, redesign]) {
          for (const instruction of Object.values(guide)) expect(text).toContain(instruction)
          expect(text).toContain('0.85')
          expect(text).toContain('3:1')
          expect(text).toContain(lang === 'ru' ? 'Состояния' : 'States')
          expect(text).not.toContain(p.description)
          expect(text).not.toMatch(/корзин|портфолио|заброниров|cart\b|portfolio|technology|технологи/i)
          if (p.category !== 'web') expect(text).not.toContain('px')
          if (lang === 'en') expect(text).not.toMatch(/[а-яё]/i)
        }
      }
    }
  })
})

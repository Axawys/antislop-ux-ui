import { gameScreens } from '../presets/gameScreens'
import { restoreContent } from '../components/Content'
import { describe, expect, it } from 'vitest'
import { palettes, resolveStyleId } from '../presets'
import { sources } from '../presets/sources'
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
    const counts = { web: 10, desktop: 9, mobile: 10, games: 5 }
    for (const [direction, count] of Object.entries(counts)) {
      expect(presets.filter((p) => p.category === direction)).toHaveLength(count)
    }
    const ids = presets.map((p) => p.id)
    expect(ids).toEqual(expect.arrayContaining(['bootstrap', 'material', 'winui', 'liquid-glass']))
    expect(ids).not.toContain('fantasy')
    expect(ids).not.toContain('hud')
  })
  it('связывает документацию разработчиков с лицензиями конкретных материалов', () => {
    for (const id of [
      'localsend',
      'localsend-mobile',
      'skeuomorphism',
      'skeuomorphism-mobile',
      'bootstrap',
      'primer',
      'docusaurus',
      'govuk',
      'papermod',
      'pixel',
      'cozy',
      'messenger',
      'timeline',
      'transit',
      'command',
      'heraldry',
      'rally',
      'material',
      'winui',
      'liquid-glass',
      'liquid-glass-web',
      'liquid-glass-mobile',
      'notes',
      'tasks',
    ]) {
      expect(presets.some((p) => p.id === id)).toBe(true)
      const source = sources[id]!
      expect(new URL(source.docs).protocol).toBe('https:')
      expect(source.terms.length).toBeGreaterThan(0)
      for (const term of source.terms) {
        expect(new URL(term.url).protocol).toBe('https:')
        expect(term.label).toContain(' · ')
      }
    }
    expect(sources.bootstrap?.terms.map((term) => term.label)).toEqual([
      'Код Bootstrap · MIT',
      'Документация Bootstrap · CC BY 3.0',
    ])
    expect(sources.swiss).toBeUndefined()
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
    for (const preset of presets.filter((p) => p.category !== 'games')) {
      const choice = { ...empty, [preset.category]: preset.id === 'liquid-glass' ? 'maps' : preset.id }
      expect(restoreContent(choice)).toEqual(choice)
    }
    const selection = { web: 'brutal', desktop: 'industrial', mobile: 'notes', games: 'inventory' }
    expect(restoreContent(selection)).toEqual(selection)
    expect(restoreContent({ ...selection, web: 'pixel', games: 'notes' })).toEqual({
      ...selection,
      web: '',
      games: '',
    })
    for (const invalid of [null, 1, {}, 'bad', ['swiss'], '', { web: ['swiss'] }])
      expect(restoreContent(invalid)).toEqual(empty)
  })
  it('разделяет игровые экраны и стили и переносит старые сцены', () => {
    expect(restoreContent({ games: 'pixel' }).games).toBe('pause')
    expect(restoreContent({ games: 'cozy' }).games).toBe('dialogue')
    expect(restoreContent({ games: 'unknown' }).games).toBe('')
    expect(new Set(gameScreens.map((s) => s.id)).size).toBe(gameScreens.length)
    for (const { id } of gameScreens) expect(restoreContent({ games: id }).games).toBe(id)
  })
  it.each([
    'messenger',
    'timeline',
    'transit',
    'command',
    'heraldry',
    'rally',
    'localsend',
    'localsend-mobile',
    'skeuomorphism',
    'skeuomorphism-mobile',
  ])('сохраняет собственные параметры %s в обеих темах', (id) => {
    for (const theme of Object.values(palettes)) {
      const style = theme.find((p) => p.id === id)!
      const restored = restore(style, {
        tokens: { size: 18, accent: '#943077', blur: 16 },
        rules: ['glass', 'unknown'],
      })
      expect(restored.tokens).toEqual({ ...style.tokens, size: 18, accent: '#943077' })
      expect(restored.rules).toEqual(['glass'])
      expect(restoreContent({ [style.category]: id })[style.category]).toBe(
        style.category === 'games' ? '' : id,
      )
      for (const lang of ['ru', 'en'] as const) {
        const text = generate(style, restored, { ...options, lang })
        expect(text).toContain('#943077')
        expect(text).toContain(style.guide[lang].layout)
        expect(text).not.toMatch(
          /Набережная|Чашки|Площадь Мира|Лесной ручей|Лесные тропы|Тихая панда|Маршрут.pdf|ХРОНОГРАФ/,
        )
      }
    }
  })
  it('восстанавливает афишу и передаёт настройки Bootstrap в обе версии промпта', () => {
    expect(restoreContent({ web: 'bootstrap' }).web).toBe('bootstrap')
    const preset = presets.find((p) => p.id === 'bootstrap')!
    const design = restore(preset, { tokens: { accent: '#234678', radius: 8, refraction: 5 } })
    expect(design.tokens).toEqual({ ...preset.tokens, accent: '#234678', radius: 8 })
    for (const lang of ['ru', 'en'] as const) {
      const prompt = generate(preset, design, { ...options, lang })
      expect(prompt).toContain('Bootstrap 5.3')
      expect(prompt).toContain('#234678')
      expect(prompt).not.toContain('Практика')
    }
  })
  it('открывает старые ссылки и переносит правки Apple Glass в обе темы Liquid Glass', () => {
    expect(resolveStyleId('apple-glass')).toBe('liquid-glass')
    expect(restoreContent({ desktop: 'apple-glass' }).desktop).toBe('photos')
    expect(restoreContent({ desktop: 'liquid-glass' }).desktop).toBe('photos')
    expect(restoreContent({ desktop: 'photos' }).desktop).toBe('photos')
    for (const theme of [palettes.light, palettes.dark]) {
      const preset = theme.find((p) => p.id === 'liquid-glass')!
      expect(preset.storageKey).toBe(theme === palettes.light ? 'apple-glass' : 'apple-glass-dark')
      const legacy = restore(preset, {
        tokens: {
          bg: theme === palettes.light ? '#e5effc' : '#111625',
          accent: '#123456',
          blur: 24,
          opacity: 38,
          radius: 13,
        },
      })
      expect(legacy.tokens).toEqual({ ...preset.tokens, accent: '#123456', radius: 13 })
      const edited = restore(preset, { tokens: { blur: 24, opacity: 38, refraction: 0 } })
      expect(edited.tokens).toEqual({ ...preset.tokens, blur: 24, opacity: 38, refraction: 0 })
    }
  })
  it('разделяет примеры, настройки и инструкции Liquid Glass по платформам', () => {
    const selection = {
      web: 'liquid-glass-web',
      desktop: 'maps',
      mobile: 'liquid-glass-mobile',
      games: '',
    }
    expect(restoreContent(selection)).toEqual(selection)
    const variants = presets.filter((p) => p.name === 'Liquid Glass')
    expect(variants.map((p) => p.category)).toEqual(['web', 'desktop', 'mobile'])
    expect(new Set(variants.map((p) => p.storageKey)).size).toBe(3)
    for (const lang of ['ru', 'en'] as const) {
      expect(new Set(variants.map((p) => p.guide[lang].layout)).size).toBe(3)
      for (const p of variants) {
        const prompt = generate(p, p, { ...options, lang })
        expect(prompt).toContain(p.guide[lang].layout)
        expect(prompt).not.toMatch(/Orbit|Цюрих|Мостовая/)
      }
    }
  })
  it('применяет размытие и преломление только в Liquid Glass и учитывает их в ограничениях и экспорте', () => {
    for (const preset of [...palettes.light, ...palettes.dark]) {
      const liquid = preset.name === 'Liquid Glass'
      expect(preset.active.includes('blur')).toBe(liquid)
      expect(preset.active.includes('refraction')).toBe(liquid)
      if (!liquid) continue
      const ruUnit = preset.category === 'web' ? 'px' : ' ед.'
      const enUnit = preset.category === 'web' ? 'px' : ' units'
      const lens = restore(preset, {
        tokens: { blur: 0, opacity: 15, refraction: 18 },
        rules: ['glass'],
      })
      expect(lens.rules).toEqual([])
      expect(restore(preset, { tokens: { refraction: 21 } }).tokens.refraction).toBe(
        preset.tokens.refraction,
      )
      expect(generate(preset, lens, { ...options, format: 'CSS Variables' })).toContain(
        '--refraction: 18px',
      )
      expect(generate(preset, lens, options)).toContain('Преломление по краям — 18' + ruUnit)
      expect(generate(preset, lens, { ...options, lang: 'en' })).toContain(
        'Edge refraction — 18' + enUnit,
      )
      const design = restore(preset, { tokens: { blur: 32, opacity: 15 }, rules: ['glass', 'emoji'] })
      expect(design.rules).toEqual(['emoji'])
      expect(restore(preset, { tokens: { blur: 50 } }).tokens.blur).toBe(preset.tokens.blur)
      expect(generate(preset, design, { ...options, format: 'CSS Variables' })).toContain('--blur: 32px')
      expect(generate(preset, design, options)).toContain('Размытие фона — 32' + ruUnit)
      expect(generate(preset, design, { ...options, lang: 'en' })).toContain(
        'Backdrop blur — 32' + enUnit,
      )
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
  it.each(gameScreens)(
    'добавляет правила экрана «$description» только в игровые инструкции',
    (screen) => {
      for (const lang of ['ru', 'en'] as const) {
        for (const format of ['Готовый промпт', 'DESIGN.md'] as const) {
          for (const p of presets.filter(
            (preset) => preset.category === 'games' || preset.id === 'primer',
          )) {
            const result = generate(p, p, { ...options, format, lang, gameScreen: screen.id })
            expect(result.includes(screen[lang])).toBe(p.category === 'games')
            expect(result).not.toMatch(/Лесные тропы|Рен|Старый мост/)
            if (lang === 'en') expect(result).not.toMatch(/[а-яё]/i)
          }
        }
      }
    },
  )
  it.each(['primer', 'docusaurus', 'govuk', 'papermod'])(
    'передаёт настройки %s без данных примера',
    (id) => {
      for (const palette of Object.values(palettes)) {
        const p = palette.find((preset) => preset.id === id)!
        const design = restore(p, { tokens: { size: 17, accent: '#09488f', blur: 16 } })
        expect(design.tokens).toEqual({ ...p.tokens, size: 17, accent: '#09488f' })
        for (const lang of ['ru', 'en'] as const) {
          const result = generate(p, design, { ...options, lang })
          expect(result).toContain('#09488f')
          expect(result).toContain('17px')
          expect(result).not.toMatch(/библиотек|Задачи|Полкадра|GPX/i)
        }
      }
    },
  )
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

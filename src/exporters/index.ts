import { controls, display, variables, type Key } from '../tokens'
import { restrictions, type Preset, type Design, type Language, type Direction } from '../presets/model'
export const formats = {
  'Готовый промпт': 'prompt.txt',
  'DESIGN.md': 'DESIGN.md',
  'CSS Variables': 'variables.css',
  'Design Tokens JSON': 'tokens.json',
}
export type Format = keyof typeof formats
export const stacks = [
  'Без привязки к технологии',
  'HTML/CSS/JavaScript',
  'React',
  'Vue',
  'Django Templates',
  'Flutter',
  'React Native',
  'Qt',
  'Electron',
  'Godot',
  'Unity',
  'Unreal Engine',
  'Другая',
]
export type Options = {
  format: Format
  lang: Language
  detail: number
  project: string
  redesign: boolean
  technology: string
}
const guidance: Record<Direction, [string, string]> = {
  web: [
    'Используйте семантические области и адаптивную сетку. При ширине до 600 px разместите колонки друг под другом. Проверьте клавиатурную навигацию и масштаб 200%.',
    'Use semantic regions and a responsive grid. Stack columns at 600 px and below. Verify keyboard navigation and 200% zoom.',
  ],
  desktop: [
    'Поддержите изменение размера окна, сочетания клавиш и контекстные действия. При узком окне сворачивайте боковые панели. Проверьте масштаб системы 125% и 200%.',
    'Support resizable windows, shortcuts and contextual actions. Collapse side panels in narrow windows. Check 125% and 200% system scaling.',
  ],
  mobile: [
    'Учитывайте безопасные области и клавиатуру. Оставьте зоны касания от 44 × 44 логических единиц. Разместите частые действия внизу, продублируйте жесты кнопками. Проверьте ширину 320 и 390.',
    'Respect safe areas and the keyboard. Use touch targets of at least 44 × 44 logical units. Put frequent actions near the bottom and provide buttons for gestures. Test widths of 320 and 390.',
  ],
  games: [
    'Масштабируйте HUD относительно высоты экрана. Проверьте 16:9 и 4:3. Обеспечьте видимый фокус, навигацию стрелками и крестовиной, подтверждение кнопкой геймпада и мышью.',
    'Scale HUD relative to screen height. Test 16:9 and 4:3. Show focus, support arrow keys and D-pad navigation, accept gamepad and mouse confirmation.',
  ],
}
const platform: Record<string, string> = {
  'HTML/CSS/JavaScript': 'HTML landmarks, CSS custom properties, JavaScript event listeners',
  React: 'React components, props, local state',
  Vue: 'Vue SFC, props, composables',
  'Django Templates': 'Django template inheritance, includes, context',
  Flutter: 'ThemeData, TextTheme, widgets, MediaQuery',
  'React Native': 'StyleSheet, Pressable, accessibilityRole, safe areas',
  Qt: 'QPalette, QFont, layouts, focus policies',
  Electron: 'renderer components, native menus, keyboard shortcuts',
  Godot: 'Control, Theme, Container, InputMap',
  Unity: 'Canvas Scaler, RectTransform, EventSystem, Input System',
  'Unreal Engine': 'UMG, Widget Blueprint, DPI scaling, Enhanced Input',
}
export function generate(p: Preset, d: Design, o: Options) {
  const { tokens, rules } = d
  if (o.format === 'CSS Variables')
    return (
      ':root {\n' +
      Object.entries(variables(tokens, p.active))
        .map(([k, v]) => '  ' + k + ': ' + v + ';')
        .join('\n') +
      '\n}'
    )
  if (o.format === 'Design Tokens JSON')
    return JSON.stringify(
      Object.fromEntries(
        p.active.map((k) => {
          const c = controls[k]
          return [
            k,
            {
              $type:
                c.kind === 'font'
                  ? 'fontFamily'
                  : c.kind === 'color'
                    ? 'color'
                    : c.unit === 'px'
                      ? 'dimension'
                      : c.unit === 'ms'
                        ? 'duration'
                        : 'number',
              $value:
                c.unit === 'px' || c.unit === 'ms' ? { value: tokens[k], unit: c.unit } : tokens[k],
              ...(c.unit === '%' ? { $description: '%' } : {}),
            },
          ]
        }),
      ),
      null,
      2,
    )
  const en = o.lang === 'en',
    md = o.format === 'DESIGN.md',
    guide = p.guide[o.lang]
  const t = (ru: string, eng: string) => (en ? eng : ru)
  const section = (title: string, value: string) =>
    md ? '## ' + title + '\n\n' + value : title + '\n' + value
  const target = t(...guidance[p.category])
  const tech = o.technology.trim()
  const task = o.redesign
    ? t(
        'Обнови интерфейс существующего проекта. Сохрани всю функциональность, бизнес-логику, данные и пользовательские сценарии.',
        'Redesign the existing interface. Preserve all functionality, business logic, data and user flows.',
      )
    : t('Создай новый интерфейс.', 'Create a new interface.')
  const result = [(md ? '# ' : '') + p.name, task]
  if (o.project.trim()) result.push(section(t('Описание проекта', 'Project brief'), o.project.trim()))
  if (tech)
    result.push(
      section(
        t('Технология', 'Technology'),
        tech + (Object.hasOwn(platform, tech) ? ' · ' + platform[tech] : ''),
      ),
    )
  result.push(
    t(
      'Перенеси визуальные принципы на задачи проекта. Адаптируй названия, данные и действия к его предметной области.',
      'Apply these visual principles to the project. Adapt labels, data and actions to its domain.',
    ),
    guide.concept,
    section(t('Композиция', 'Composition'), guide.layout),
    section(t('Взаимодействие', 'Interactions'), guide.actions),
  )
  const group = (k: Key) => controls[k].group
  const native =
    ['Flutter', 'React Native', 'Qt', 'Godot', 'Unity', 'Unreal Engine'].includes(tech) ||
    (p.category !== 'web' &&
      !['HTML/CSS/JavaScript', 'React', 'Vue', 'Django Templates', 'Electron'].includes(tech))
  const label = (k: Key) => (en ? controls[k].en : controls[k].label)
  const value = (k: Key) =>
    native && controls[k].unit === 'px' ? tokens[k] + t(' ед.', ' units') : display(k, tokens[k])
  const headings = [
    t('Палитра', 'Palette'),
    t('Типографика', 'Typography'),
    t('Геометрия', 'Geometry'),
    t('Эффекты', 'Effects'),
  ]
  const lines = headings.map((title, i) =>
    section(
      title,
      p.active
        .filter((k) => group(k) === i)
        .map((k) => (o.detail && md ? '- ' : '') + label(k) + ' — ' + value(k))
        .join(o.detail ? '\n' : ', '),
    ),
  )
  result.push(...lines)
  if (o.detail === 2)
    result.push(
      section(
        t('Применение параметров', 'Implementation'),
        t(
          'Используй общий набор токенов. Умножай отступы и интервалы на коэффициент плотности ' +
            Number(tokens.density) / 100 +
            '. Применяй прозрачность к фону поверхностей. Амплитуда движения задаёт смещение при наведении и нажатии. Учитывай системное сокращение движения.',
          'Use a shared token set. Multiply padding and gaps by the density factor ' +
            Number(tokens.density) / 100 +
            '. Apply transparency to surface fills. Motion amplitude controls hover and pressed offsets. Respect system reduced motion.',
        ),
      ),
    )
  result.push(
    section(
      t('Адаптивность и доступность', 'Layout and accessibility'),
      target +
        ' ' +
        guide.access +
        ' ' +
        t(
          'Обеспечь контраст основного текста от 4,5:1 и заметный фокус.',
          'Ensure at least 4.5:1 body text contrast and visible focus.',
        ),
    ),
  )
  if (o.detail > 0)
    result.push(
      section(
        t('Состояния', 'States'),
        t(
          'Покажи обычное, активное, недоступное состояния и фокус. При изменении данных обновляй подписи и сохраняй положение пользователя.',
          'Show default, active, disabled and focused states. Update labels after data changes and preserve the user’s position.',
        ),
      ),
    )
  if (rules.length)
    result.push(section(t('Исключи', 'Avoid'), rules.map((r) => restrictions[r][en ? 1 : 0]).join(', ')))
  result.push(
    section(
      t('Проверка', 'Acceptance'),
      guide.check +
        (o.detail === 2
          ? t(
              ' Проверь самый длинный заголовок, пустой список, повторное действие и управление без мыши.',
              ' Test the longest heading, empty list, repeated actions and navigation without a mouse.',
            )
          : ''),
    ),
  )
  return result.join('\n\n')
}

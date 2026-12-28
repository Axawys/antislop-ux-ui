import { gameScreens, type GameScreen } from '../presets/gameScreens'
import { controls, display, variables, type Key } from '../tokens'
import { restrictions, type Preset, type Design, type Language, type Direction } from '../presets/model'
export const formats = {
  'Готовый промпт': 'prompt.txt',
  'DESIGN.md': 'DESIGN.md',
  'CSS Variables': 'variables.css',
  'Design Tokens JSON': 'tokens.json',
}
export type Format = keyof typeof formats
export type Options = {
  format: Format
  lang: Language
  redesign: boolean
  gameScreen?: GameScreen
}
const guidance: Record<Direction, [string, string]> = {
  web: [
    'Используй семантические области и адаптивную сетку. При ширине до 600 px размести колонки друг под другом. Проверь клавиатурную навигацию и масштаб 200%.',
    'Use semantic regions and a responsive grid. Stack columns at 600 px and below. Verify keyboard navigation and 200% zoom.',
  ],
  desktop: [
    'Поддержи изменение размера окна, сочетания клавиш и контекстные действия. При узком окне сворачивай боковые панели. Проверь масштаб системы 125% и 200%.',
    'Support resizable windows, shortcuts and contextual actions. Collapse side panels in narrow windows. Check 125% and 200% system scaling.',
  ],
  mobile: [
    'Учитывай безопасные области и клавиатуру. Оставь зоны касания от 44 × 44 логических единиц. Размести частые действия внизу, продублируй жесты кнопками. Проверь ширину 320 и 390.',
    'Respect safe areas and the keyboard. Use touch targets of at least 44 × 44 logical units. Put frequent actions near the bottom and provide buttons for gestures. Test widths of 320 and 390.',
  ],
  games: [
    'Масштабируй HUD относительно высоты экрана. Проверь 16:9 и 4:3. Обеспечь видимый фокус, навигацию стрелками и крестовиной, подтверждение кнопкой геймпада и мышью.',
    'Scale HUD relative to screen height. Test 16:9 and 4:3. Show focus, support arrow keys and D-pad navigation, accept gamepad and mouse confirmation.',
  ],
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
  const screen = p.category === 'games' && gameScreens.find((item) => item.id === (o.gameScreen ?? ''))
  const task = o.redesign
    ? t(
        'Обнови оформление существующего интерфейса. Сохрани тексты, данные, бизнес-логику, навигацию и все действия. Сначала сопоставь текущие компоненты с визуальными ролями ниже, затем обнови их на всех экранах и во всех состояниях.',
        'Redesign the existing interface. Preserve copy, data, business logic, navigation and every action. Map existing components to the visual roles below, then update them across screens and states.',
      )
    : t(
        'Создай новый интерфейс по требованиям проекта. Определи главное действие и порядок чтения каждого экрана. Собери основной сценарий из повторно используемых компонентов и распространи их оформление на остальные экраны.',
        'Create a new interface from the project requirements. Identify the primary action and reading order of each screen. Build the main flow from reusable components and carry their styling through the remaining screens.',
      )
  const result = [
    (md ? '# ' : '') + (guide.title ?? p.name),
    task,
    section(t('Характер стиля', 'Visual direction'), guide.concept),
    section(t('Композиция', 'Composition'), guide.layout),
    section(t('Типографическая иерархия', 'Type hierarchy'), guide.type),
    section(t('Элементы управления', 'Controls'), guide.actions),
    ...(screen ? [section(t('Игровой экран', 'Game screen'), screen[o.lang])] : []),
    t(
      'Применяй эти приёмы к содержанию проекта. Если для какого-то приёма нет подходящего элемента, пропусти его. Не добавляй разделы, данные или функции ради оформления.',
      'Apply these techniques to the project’s own content. Skip techniques with no matching element. Do not invent sections, data or features to demonstrate the style.',
    ),
  ]
  const group = (k: Key) => controls[k].group
  const native = p.category !== 'web'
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
        .map((k) => (md ? '- ' : '') + label(k) + ' — ' + value(k))
        .join('\n'),
    ),
  )
  const factor = Number(tokens.density) / 100
  result.push(
    ...lines,
    section(
      t('Применение параметров', 'Using the tokens'),
      t(
        `Задай параметры централизованно. Умножай отступы и интервалы на ${factor} ровно один раз. Группируй связанные элементы меньшим интервалом, между группами оставляй двойной. Фон используй для всего экрана, вторичный фон для групп, поверхность для самостоятельных слоёв. Прозрачность применяй только к заливке. Нулевые значения отключают соответствующий эффект.`,
        `Define tokens centrally. Multiply padding and gaps by ${factor} exactly once. Keep related items close and double the gap between groups. Use the background for the full screen, secondary background for groups and surface for separate layers. Apply transparency only to fills. Zero values disable the corresponding effect.`,
      ),
    ),
    section(
      t('Состояния', 'States'),
      t(
        'Различай наведение, нажатие, фокус и постоянный выбор. Дублируй выбор формой или маркером. Отключённые действия приглуши, сохрани читаемость подписей. При загрузке сохрани размеры блоков, ошибку и способ исправления покажи рядом с причиной. Для пустого состояния укажи доступный следующий шаг.',
        'Distinguish hover, press, focus and persistent selection. Reinforce selection with shape or a marker. Subdue disabled controls while keeping labels legible. Reserve layout space during loading, place errors and recovery actions beside their cause and show the next available step in empty states.',
      ),
    ),
    section(
      t('Адаптивность и доступность', 'Layout and accessibility'),
      target +
        ' ' +
        t(
          'Проверь контраст обычного текста от 4,5:1, крупных надписей, значимых контуров и индикатора фокуса от 3:1. Если акцент слишком светлый или тёмный, перенеси его на заливку и подбери контрастную подпись. Ограничь смещение заданной амплитудой, при сокращении движения оставь мгновенную смену состояния.',
          'Check at least 4.5:1 contrast for body text and 3:1 for large type, essential outlines and focus indicators. If the accent is too light or dark, use it as a fill with a contrasting label. Limit offsets to the motion amplitude and switch states instantly when reduced motion is requested.',
        ),
    ),
  )
  if (rules.length)
    result.push(section(t('Исключи', 'Avoid'), rules.map((r) => restrictions[r][en ? 1 : 0]).join(', ')))
  result.push(
    section(
      t('Проверка', 'Acceptance'),
      guide.check +
        t(
          ' Пройди основной сценарий без мыши. Повтори проверку с длинными подписями и увеличенным текстом. Устрани обрезку, наложения и скачки при смене состояния.',
          ' Complete the main flow without a mouse. Repeat with long labels and enlarged text. Fix clipping, overlap and layout shifts between states.',
        ),
    ),
  )
  return result.join('\n\n')
}

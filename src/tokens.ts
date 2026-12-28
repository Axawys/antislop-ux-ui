export const localFonts = [
  'Inter Variable',
  'Manrope Variable',
  'Roboto Variable',
  'IBM Plex Sans Variable',
  'Oswald Variable',
  'PT Serif',
  'Press Start 2P',
  'IBM Plex Mono',
  'Monocraft',
] as const
export const systemFonts = ['system-ui', 'Georgia', 'monospace', 'Impact'] as const
export const fonts = [...localFonts, ...systemFonts] as const
export type Font = (typeof fonts)[number]
export const groups = ['Цвета', 'Типографика', 'Геометрия', 'Эффекты'] as const
type Control = {
  label: string
  en: string
  group: number
  kind: 'color' | 'font' | 'range'
  unit?: string
  min?: number
  max?: number
  step?: number
}
function color(label: string, en: string): Control {
  return { label, en, group: 0, kind: 'color' }
}
function font(label: string, en: string): Control {
  return { label, en, group: 1, kind: 'font' }
}
function range(
  group: number,
  label: string,
  en: string,
  min: number,
  max: number,
  unit = 'px',
  step = 1,
): Control {
  return { group, label, en, min, max, unit, step, kind: 'range' }
}
export const controls = {
  bg: color('Основной фон', 'Background'),
  secondary: color('Вторичный фон', 'Secondary background'),
  surface: color('Поверхность', 'Surface'),
  text: color('Основной текст', 'Text'),
  muted: color('Второстепенный текст', 'Secondary text'),
  accent: color('Акцент', 'Accent'),
  line: color('Границы', 'Borders'),
  success: color('Успех', 'Success'),
  danger: color('Ошибка', 'Error'),
  heading: font('Заголовки', 'Headings'),
  body: font('Основной шрифт', 'Body font'),
  mono: font('Моноширинный', 'Monospace'),
  size: range(1, 'Размер текста', 'Text size', 12, 22),
  weight: range(1, 'Насыщенность', 'Weight', 300, 800, '', 100),
  leading: range(1, 'Межстрочный интервал', 'Line height', 1, 1.9, '', 0.05),
  tracking: range(1, 'Межбуквенный интервал', 'Tracking', -1, 2, 'px', 0.1),
  radius: range(2, 'Скругление', 'Corner radius', 0, 32),
  stroke: range(2, 'Толщина границ', 'Border width', 0, 5),
  pad: range(2, 'Отступы', 'Padding', 6, 32),
  density: range(2, 'Плотность', 'Density', 70, 130, '%'),
  gap: range(2, 'Между элементами', 'Gap', 4, 28),
  shadow: range(3, 'Тени', 'Shadow depth', 0, 24),
  blur: range(3, 'Размытие фона', 'Backdrop blur', 0, 40),
  refraction: range(3, 'Преломление по краям', 'Edge refraction', 0, 20),
  opacity: range(3, 'Прозрачность поверхностей', 'Surface transparency', 0, 60, '%'),
  motion: range(3, 'Интенсивность анимации', 'Motion amplitude', 0, 12),
  duration: range(3, 'Переходы', 'Transitions', 0, 600, 'ms', 25),
}
export type Key = keyof typeof controls
export type Tokens = Record<Key, string | number>
export const keys = Object.keys(controls) as Key[]
export const defaults: Tokens = {
  bg: '#ffffff',
  secondary: '#f2f2f2',
  surface: '#ffffff',
  text: '#111111',
  muted: '#565656',
  accent: '#da261b',
  line: '#d0d0d0',
  success: '#168659',
  danger: '#d43c36',
  heading: fonts[0],
  body: fonts[0],
  mono: fonts[7],
  size: 16,
  weight: 400,
  leading: 1.35,
  tracking: 0,
  radius: 0,
  stroke: 1,
  pad: 24,
  density: 100,
  gap: 16,
  shadow: 0,
  blur: 0,
  refraction: 0,
  opacity: 0,
  motion: 3,
  duration: 150,
}
export function display(k: Key, value: string | number) {
  return value + (controls[k].unit ?? '')
}
function cssValue(k: Key, value: string | number) {
  if (k === 'density') return Number(value) / 100
  if (controls[k].kind === 'font' && value !== 'system-ui' && value !== 'monospace')
    return '"' + value + '"'
  return display(k, value)
}
export function variables(t: Tokens, active: Key[]) {
  return Object.fromEntries(active.map((k) => ['--' + k, cssValue(k, t[k])]))
}
export function contrast(a: string, b: string) {
  function luminance(hex: string) {
    const [r, g, b] = hex
      .slice(1)
      .match(/../g)!
      .map((v) => parseInt(v, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05
  }
  const x = luminance(a),
    y = luminance(b)
  return Math.max(x, y) / Math.min(x, y)
}
export function valid(k: Key, v: unknown) {
  const c = controls[k]
  if (c.kind === 'font') return fonts.includes(v as Font)
  if (c.kind === 'color') return typeof v === 'string' && /^#[a-f0-9]{6}$/i.test(v)
  return typeof v === 'number' && v >= c.min! && v <= c.max!
}

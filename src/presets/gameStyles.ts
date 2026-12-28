import { fonts } from '../tokens'
import { preset } from './model'

const [, manrope, , plex, oswald, serif, , mono] = fonts
const menu = () => import('./GameMenu')

export const gameStyles = [
  preset(
    'command',
    'Tactical Map',
    'games',
    'Главное меню',
    {
      light: {
        bg: '#d4dace',
        secondary: '#dae3d6',
        surface: '#f1f5ea',
        text: '#152922',
        muted: '#465849',
        accent: '#235d35',
        line: '#718674',
        danger: '#aa3128',
      },
    },
    {
      bg: '#101f20',
      secondary: '#1e3634',
      surface: '#132827',
      text: '#ebf4e3',
      muted: '#b0c9bd',
      accent: '#c7f273',
      line: '#607e70',
      danger: '#ff857b',
      heading: oswald,
      body: plex,
      mono,
      size: 17,
      pad: 18,
      gap: 10,
      opacity: 4,
      motion: 0,
      weight: 500,
    },
    ['glass', 'gradient', 'round', 'glow', 'shadow', 'nested', 'emoji', 'marketing', 'fake', 'decor'],
    {
      concept:
        'Тактическая карта. Используй приём боковой командной панели OpenRA. Раздели пространство на непрерывное поле и плотную полосу команд. Применяй яркий цвет только к текущей цели и доступному действию.',
      layout:
        'Прижми команды к левому краю, оставь не меньше половины поля под обстановку. В меню настроек вынеси подписи и значения в соседние колонки. Статус читай по верхней кромке. На узком экране растяни панель по ширине.',
      type: 'Короткие названия секций набери узкими прописными буквами. Для параметров используй обычный гротеск, для координат, времени и значений шкал моноширинный шрифт. Выстрой числа по правому краю.',
      actions:
        'Выровняй пиктограммы в начале строк. Текущую команду отмечай сплошной заливкой и левой риской. Сохрани отдельный контур клавиатурного фокуса. Не перекрывай цель курсором или подсказкой.',
      check:
        'Пройди список крестовиной. Убедись, что линия фокуса не сливается с координатной сеткой, а выбранная строка отличается от соседней при отключённом цвете.',
    },
    {
      concept:
        'Tactical map. Use the command sidebar pattern from OpenRA. Divide space into a continuous field and a dense command strip. Reserve strong color for the current objective and actionable command.',
      layout:
        'Anchor commands to the left and leave at least half the field for situational context. Align settings labels and values in adjacent columns. Read status along the top edge. Expand the panel across narrow screens.',
      type: 'Use condensed capitals for short section names, a regular sans serif for labels and monospace for coordinates, time and scale values. Right-align numbers.',
      actions:
        'Align icons at the start of rows. Mark the current command with a solid fill and a leading tick. Keep a separate outline for keyboard focus. Keep cursors and hints clear of targets.',
      check:
        'Navigate the list with a D-pad. Check that the focus line stands apart from the map grid and the selected row remains distinct in grayscale.',
    },
    menu,
  ),
  preset(
    'heraldry',
    'Medieval Chronicle',
    'games',
    'Главное меню',
    {
      dark: {
        bg: '#272231',
        secondary: '#413041',
        surface: '#302535',
        text: '#fff1cd',
        muted: '#ddc4a4',
        accent: '#ffcf7e',
        line: '#b18a58',
        danger: '#ff8571',
      },
    },
    {
      bg: '#e5c789',
      secondary: '#efdaa9',
      surface: '#fff1cb',
      text: '#3b241d',
      muted: '#654939',
      accent: '#842921',
      line: '#946036',
      danger: '#9f2420',
      heading: serif,
      body: serif,
      size: 19,
      pad: 22,
      gap: 10,
      stroke: 2,
      radius: 3,
      shadow: 9,
      opacity: 2,
    },
    ['gradient', 'glass', 'glow', 'round', 'nested', 'emoji', 'fake', 'marketing', 'badges'],
    {
      concept:
        'Средневековая хроника. Как в меню Battle for Wesnoth, собери команды в вертикальную колонку над пейзажем. Оформи панель по мотивам книжного переплёта с двойным контуром и угловыми метками.',
      layout:
        'Оставь крупный силуэт сцены слева и сдвинь колонку действий вправо. Дай заголовку собственную строку над тонкой разделительной линейкой. Для длинного текста используй всю ширину листа с одинаковыми полями.',
      type: 'Выбери читаемую антикву с отчётливыми цифрами. Набери заголовки в два раза крупнее основного текста. Подписи команд оставь в обычном регистре, пояснения выровняй по левому краю.',
      actions:
        'Для главной команды используй плотную заливку, для остальных оставь цвет бумаги с обводкой. Отмечай выбор ромбом, а фокус внешним контуром. При нажатии смягчай рельеф края.',
      check:
        'На самом светлом участке пейзажа проверь различимость обеих линий рамки и текста. При переносе длинной команды угловые знаки остаются за пределами набора.',
    },
    {
      concept:
        'Medieval chronicle. As in the Battle for Wesnoth menu, stack commands in one column over a landscape. Frame the panel like a book cover with a double rule and corner marks.',
      layout:
        'Reserve the left for a strong landscape silhouette and offset the command column to the right. Place the heading on its own line above a fine rule. Use the full sheet with equal margins for longer text.',
      type: 'Choose a legible serif with clear numerals. Set titles at twice body size. Use sentence case for commands and left-align explanatory text.',
      actions:
        'Give the main action a solid fill and outline the rest on a paper surface. Mark selection with a diamond and focus with an outer outline. Soften the raised edge on press.',
      check:
        'Check both rules and the text over the brightest part of the landscape. Keep corner marks outside wrapped commands.',
    },
    menu,
  ),
  preset(
    'rally',
    'Rally Arcade',
    'games',
    'Главное меню',
    {
      dark: {
        bg: '#1a1637',
        secondary: '#342858',
        surface: '#241d46',
        text: '#fff6e6',
        muted: '#d3c7f0',
        accent: '#ffcf39',
        line: '#ab94de',
        danger: '#ff757c',
      },
    },
    {
      bg: '#fcd594',
      secondary: '#ffe8ad',
      surface: '#fff9eb',
      text: '#22183f',
      muted: '#5d4c6a',
      accent: '#9e2245',
      line: '#2d1a48',
      danger: '#bf2044',
      heading: oswald,
      body: manrope,
      size: 17,
      weight: 600,
      tracking: -0.2,
      pad: 18,
      gap: 13,
      stroke: 3,
      radius: 12,
      shadow: 6,
      motion: 2,
    },
    ['glass', 'gradient', 'glow', 'nested', 'emoji', 'marketing', 'fake', 'badges'],
    {
      concept:
        'Гоночная аркада. Возьми горизонтальный выбор режима из SuperTuxKart. Соедини крупный наклонный заголовок и ряд контрастных кнопок с выразительными силуэтами.',
      layout:
        'Собери название в верхней трети, оставь центр открытым и размести три основные команды вдоль нижней кромки. Поставь значки над подписями. На телефоне перестрой ряд в вертикальную колонку со значками слева.',
      type: 'Набери короткий заголовок узким жирным шрифтом с небольшим наклоном вправо и контрастным краем. Сохрани прямое начертание для команд, чисел и пояснений. Используй цифры одинаковой ширины.',
      actions:
        'Дай кнопкам жёсткую нижнюю тень. При нажатии сократи тень на величину смещения. Дублируй выбор указателем и инверсией цвета. Разреши переключение между соседями стрелками по оси ряда.',
      check:
        'Убедись, что подписи не сливаются с тенью, а при переходе к вертикальной раскладке порядок команд и навигация с клавиатуры совпадают.',
    },
    {
      concept:
        'Racing arcade. Use the horizontal mode selector from SuperTuxKart as a reference. Pair a bold slanted title with a row of high-contrast controls with distinctive silhouettes.',
      layout:
        'Put the title in the upper third, keep the center clear and arrange three main commands along the lower edge. Place icons above labels. On phones switch to a vertical column with leading icons.',
      type: 'Set a short title in a heavy condensed face with a slight forward slant and contrasting edge. Keep labels, numbers and explanations upright. Use tabular figures.',
      actions:
        'Give buttons a hard lower shadow. Shorten it by the press offset. Reinforce selection with a pointer and inverse colors. Allow arrow navigation along the row.',
      check:
        'Keep labels clear of shadows. When switching to a vertical layout, match the keyboard sequence to the order of commands.',
    },
    menu,
  ),
]

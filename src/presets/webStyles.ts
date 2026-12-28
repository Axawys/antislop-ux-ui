import { preset } from './model'
import { fonts } from '../tokens'

const system = { heading: 'system-ui', body: 'system-ui' }
export const webStyles = [
  preset(
    'primer',
    'GitHub Primer',
    'web',
    'Трекер задач',
    {
      dark: {
        bg: '#0d1117',
        secondary: '#151b23',
        surface: '#161b22',
        text: '#f0f6fc',
        muted: '#a7b2bf',
        accent: '#79b8ff',
        line: '#3d444d',
        success: '#56d364',
      },
    },
    {
      ...system,
      bg: '#ffffff',
      secondary: '#f6f8fa',
      surface: '#ffffff',
      text: '#1f2328',
      muted: '#59636e',
      accent: '#0969da',
      line: '#d1d9e0',
      success: '#1a7f37',
      size: 14,
      leading: 1.45,
      pad: 24,
      gap: 12,
      radius: 6,
      motion: 0,
    },
    ['gradient', 'glass', 'glow', 'shadow', 'nested', 'emoji', 'decor', 'fake', 'huge'],
    {
      concept:
        'GitHub Primer. Организуй рабочее пространство вокруг списка объектов. Отделяй инструменты вторичным фоном, а строки тонкими границами внутри одной общей рамки.',
      layout:
        'В верхней строке покажи контекст и разделы. Над данными поставь название и фильтр, под ними выровняй строки по трём осям — знак состояния, название с пояснением и крайнее действие. На телефоне перенеси пояснение под название.',
      type: 'Примени системный шрифт. Названия строк набери полужирным на одну ступень крупнее подписей. Для чисел включи табличные цифры. Сохрани короткий заголовок страницы в пределах двух базовых кеглей.',
      actions:
        'Обозначь активный раздел нижней чертой. При наведении подсвечивай всю строку и подчёркивай ссылку. Различай статусы формой значка и текстом. Покажи, как снять фильтр, если список пуст.',
      check:
        'После изменения статуса сверь счётчики и состав отфильтрованного списка. Проверь совпадение осей при двухстрочном названии и отсутствии метаданных.',
    },
    {
      concept:
        'GitHub Primer. Organize a workspace around a list of objects. Set tools on a secondary background and separate rows with fine rules inside a shared outline.',
      layout:
        'Show context and sections in the top bar. Place the heading and filter above the data, then align rows on three axes for status, title with context, and trailing action. Move metadata below the title on phones.',
      type: 'Use system type. Set row titles in semibold one step above captions. Use tabular numerals for counts. Keep the short page title within twice the base size.',
      actions:
        'Underline the active section. Highlight the row and underline its link on hover. Pair each status icon with a text equivalent. Offer a way to clear filters on empty results.',
      check:
        'Verify counts and filtered results after a status change. Check alignment with wrapped titles and missing metadata.',
    },
    () => import('./Primer'),
  ),
  preset(
    'docusaurus',
    'Docusaurus Classic',
    'web',
    'Руководство по карте',
    {
      dark: {
        bg: '#1b1b1d',
        secondary: '#253935',
        surface: '#242526',
        text: '#f5f6f7',
        muted: '#c4c6ca',
        accent: '#25c2a0',
        line: '#45464a',
      },
    },
    {
      ...system,
      bg: '#ffffff',
      secondary: '#edf7f0',
      surface: '#ffffff',
      text: '#1c1e21',
      muted: '#525860',
      accent: '#287348',
      line: '#dadde1',
      mono: fonts[7],
      leading: 1.6,
      radius: 6,
      pad: 24,
      gap: 14,
      shadow: 3,
      motion: 0,
    },
    ['gradient', 'glass', 'glow', 'nested', 'emoji', 'decor', 'marketing', 'fake', 'badges'],
    {
      concept:
        'Классическая тема Docusaurus. Построй интерфейс для последовательного чтения. Отдели постоянную навигацию тонкой тенью, локальное оглавление вертикальной линией.',
      layout:
        'Оставь сверху строку продукта. На широком экране займи четверть ширины оглавлением и отдай остальное тексту с полями. Размести путь до главы над заголовком. На телефоне перенеси разделы над текстом.',
      type: 'Набери заголовок главы в 2,5 раза крупнее текста, подзаголовки в полтора. Держи длину строки до 70 знаков. Команды выделяй моноширинным набором на тонированной подложке.',
      actions:
        'Отметь текущий пункт цветом, фоном и насыщенностью. Для примечания используй боковую полосу. В конце главы покажи направление перехода и название соседней главы внутри одной кликабельной границы.',
      check:
        'Перейди между главами в обе стороны. Проверь, что оглавление и путь соответствуют заголовку, а фокус попадает к началу материала.',
    },
    {
      concept:
        'Docusaurus classic theme. Structure the interface for continuous reading. Separate global navigation with a fine shadow and local navigation with a vertical rule.',
      layout:
        'Keep a product bar on top. On wide screens give one quarter to the chapter index and the rest to a padded reading column. Put the chapter path above the title. Move the index above the text on phones.',
      type: 'Set chapter titles at 2.5 times body size and subheads at 1.5 times. Limit lines to 70 characters. Use monospace type on a tinted surface for commands.',
      actions:
        'Mark the current entry with color, background and weight. Add a side rule to notes. End the chapter with direction and destination inside one outlined navigation target.',
      check:
        'Navigate between chapters in both directions. Check that the index and path match the title and focus reaches the start of the material.',
    },
    () => import('./Docusaurus'),
  ),
  preset(
    'govuk',
    'GOV.UK',
    'web',
    'Выбор библиотеки',
    {
      dark: {
        bg: '#14181c',
        secondary: '#242e36',
        surface: '#1f252a',
        text: '#f3f6f8',
        muted: '#c0c8ce',
        accent: '#8ecbff',
        line: '#9daab3',
        success: '#80dfaa',
        danger: '#ff938a',
      },
    },
    {
      ...system,
      bg: '#ffffff',
      secondary: '#f3f2f1',
      surface: '#ffffff',
      text: '#0b0c0c',
      muted: '#505a5f',
      accent: '#1d70b8',
      line: '#b1b4b6',
      success: '#00703c',
      danger: '#b10e1e',
      size: 18,
      leading: 1.35,
      pad: 28,
      gap: 14,
      shadow: 2,
      motion: 0,
      duration: 0,
    },
    [
      'gradient',
      'glass',
      'round',
      'glow',
      'shadow',
      'nested',
      'emoji',
      'decor',
      'marketing',
      'fake',
      'motion',
      'badges',
    ],
    {
      concept:
        'Принципы сервисов GOV.UK. Дай человеку одну понятную задачу на шаг. Используй обычные слова, высокий контраст и подчёркнутые ссылки. Сохрани собственную идентичность проекта.',
      layout:
        'Выстрой заголовок, пояснение, варианты ответа и продолжение вдоль левого края. На широком экране оставь около трети ширины свободной. Перед завершением покажи сводку с возможностью вернуться к ответу.',
      type: 'Используй простой гротеск, крупный вопрос с жирным начертанием и обычный регистр для ответов. Разделяй этапы отступами. Подсказку помести перед полем и сделай чуть тише.',
      actions:
        'Сделай подпись частью области выбора. Выдели единственную кнопку продолжения сплошной заливкой с нижней кромкой. Покажи ошибку текстом у поля и вертикальной чертой, переведи фокус к вопросу.',
      check:
        'Пройди шаг без ответа, исправь ошибку и вернись из сводки. Проверь сохранность выбора и видимость фокуса на каждом фоне.',
    },
    {
      concept:
        'GOV.UK service patterns. Give people one clear task per step. Use plain language, strong contrast and underlined links. Retain the project’s own identity.',
      layout:
        'Align the heading, hint, choices and continuation action on the left. Leave about a third of wide screens open. Before completion show a summary with a way to revisit the answer.',
      type: 'Use a plain sans serif, large bold questions and sentence case for options. Separate steps with spacing. Place slightly subdued hints before the field.',
      actions:
        'Include the label in the selection target. Give the single continuation button a solid fill and bottom edge. Mark errors with text beside the field and a vertical rule, then move focus to the question.',
      check:
        'Try continuing without an answer, correct the error and return from the summary. Check selection retention and visible focus on each surface.',
    },
    () => import('./GovUk'),
  ),
  preset(
    'papermod',
    'Hugo PaperMod',
    'web',
    'Дневник фотографа',
    {
      dark: {
        bg: '#1d1e20',
        secondary: '#393a3e',
        surface: '#2e2e33',
        text: '#e0e0e1',
        muted: '#b2b2b4',
        accent: '#f1f1f1',
        line: '#414244',
      },
    },
    {
      ...system,
      bg: '#f5f5f5',
      secondary: '#e4e4e4',
      surface: '#ffffff',
      text: '#1e1e1e',
      muted: '#606060',
      accent: '#292929',
      line: '#e6e6e6',
      leading: 1.6,
      radius: 8,
      pad: 24,
      gap: 16,
      motion: 1,
    },
    ['glass', 'gradient', 'glow', 'nested', 'emoji', 'marketing', 'shadow', 'badges', 'huge'],
    {
      concept:
        'Hugo PaperMod. Оставь на первом плане голос автора. Построй ленту из короткого вступления на общем фоне и самостоятельных белых или тёмных листов с анонсами.',
      layout:
        'Центрируй одну колонку до 720 пикселей. Раздвинь название и навигацию к краям более широкой шапки. Отдели вступление от ленты увеличенным интервалом. На странице записи убери рамку вокруг текста.',
      type: 'Возьми системный гротеск с межстрочным интервалом 1,6. Заголовки записей набери полужирным в полтора раза крупнее текста. Анонсы и дату различай размером, сохраняя спокойный вторичный тон.',
      actions:
        'Сделай всю область анонса одной ссылкой с видимым контуром фокуса. Подчеркни текущий раздел. При нажатии слегка сдвинь лист в пределах амплитуды, оставь соседние записи на месте.',
      check:
        'Сравни список с полной записью. Проверь постоянство ширины строки, порядок заголовков и доступность каждого анонса с клавиатуры.',
    },
    {
      concept:
        'Hugo PaperMod. Keep the author’s voice in the foreground. Start the feed with a short introduction on the page background followed by individual light or dark sheets for excerpts.',
      layout:
        'Center a single column up to 720 pixels wide. Align the name and navigation to opposite ends of a wider header. Leave extra room between introduction and feed. Remove the frame around full articles.',
      type: 'Use system sans serif type with 1.6 line height. Set semibold entry titles at 1.5 times body size. Distinguish excerpts from dates by size with a quiet secondary tone.',
      actions:
        'Turn each excerpt into a single link with a visible focus outline. Underline the current section. Shift a pressed entry slightly within the motion limit and keep adjacent entries still.',
      check:
        'Compare the list with a full entry. Verify consistent line length, heading order and keyboard access to each excerpt.',
    },
    () => import('./PaperMod'),
  ),
]

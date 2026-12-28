import { fonts } from '../tokens'
import { preset } from './model'

const [, manrope, roboto, plex, , , , mono] = fonts

export const mobileStyles = [
  preset(
    'messenger',
    'Telegram-inspired',
    'mobile',
    'Переписка',
    {
      dark: {
        bg: '#17212b',
        secondary: '#24384a',
        surface: '#1d2b39',
        text: '#f6f9fc',
        muted: '#aec1d1',
        accent: '#79c8ff',
        line: '#354553',
      },
    },
    {
      bg: '#ffffff',
      secondary: '#e7f2fa',
      surface: '#ffffff',
      text: '#152230',
      muted: '#526679',
      accent: '#286fa3',
      line: '#dce4eb',
      heading: roboto,
      body: roboto,
      size: 16,
      leading: 1.35,
      pad: 16,
      gap: 12,
      radius: 14,
      motion: 0,
    },
    ['gradient', 'glow', 'glass', 'shadow', 'nested', 'emoji', 'decor', 'marketing', 'huge'],
    {
      concept:
        'Возьми за основу список диалогов Telegram для Android. Выдели цветом верхнюю панель, остальной экран отдай ровным строкам. Для распознавания собеседника используй фотографию или инициалы.',
      layout:
        'Собери контекст и фильтры в шапке. В списке оставь слева место под круглый портрет, справа под время и счётчик. Начинай разделители у края текста. На экране разговора закрепи поле ответа у нижней границы.',
      type: 'Выровняй полужирное имя и небольшую отметку времени по первой строке. Последнее сообщение набери обычным весом и приглуши. В списке сократи длинное превью, внутри переписки покажи полный текст.',
      actions:
        'Подчеркни выбранную вкладку, рядом с ней покажи число непрочитанных записей. Открывай диалог по всей строке. Ответы пользователя смещай вправо. После отправки оставляй последнюю реплику в поле зрения.',
      check:
        'Открой непрочитанный диалог из отфильтрованного списка и вернись. Проверь счётчик, порядок строк и доступность поиска при пустой выдаче.',
    },
    {
      concept:
        'Use the Telegram Android chat list as a reference. Reserve strong color for the top bar and fill the remaining area with even rows. Identify people with photos or initials.',
      layout:
        'Group context and filters in the header. Reserve a round portrait slot on the left and time and count on the right. Inset dividers to the text edge. Keep the reply field at the bottom of a conversation.',
      type: 'Align a semibold name and a small timestamp on the first line. Use muted regular type for the latest message. Truncate long previews in the list and show full text in the conversation.',
      actions:
        'Underline the selected tab and show the unread count beside it. Make the whole row actionable. Align outgoing messages to the right. Keep the latest reply visible after sending.',
      check:
        'Open an unread conversation in a filtered list and return. Verify the count, row order and search access when the results are empty.',
    },
    () => import('./Messenger'),
  ),
  preset(
    'timeline',
    'Immich-inspired',
    'mobile',
    'Галерея снимков',
    {
      dark: {
        bg: '#101318',
        secondary: '#202e45',
        surface: '#191d25',
        text: '#edf1f8',
        muted: '#abb6c9',
        accent: '#a8c8ff',
        line: '#354054',
      },
    },
    {
      bg: '#ffffff',
      secondary: '#e4ecfc',
      surface: '#f5f7fb',
      text: '#182139',
      muted: '#505d77',
      accent: '#284dc1',
      line: '#d9dfeb',
      heading: manrope,
      body: manrope,
      pad: 14,
      gap: 14,
      radius: 5,
      size: 16,
      leading: 1.4,
      motion: 1,
    },
    ['gradient', 'glow', 'glass', 'shadow', 'nested', 'emoji', 'marketing', 'badges', 'huge'],
    {
      concept:
        'Хронологическая галерея в духе Immich. Оставь нейтральное поле вокруг изображений. Объединяй соседние объекты по дате и показывай общую подпись один раз над группой.',
      layout:
        'Собери миниатюры в сплошную сетку с узкими швами. Выровняй заголовки групп и верхнюю панель по полям. В подробном просмотре впиши целый кадр между двумя полосами действий.',
      type: 'Задай заголовкам дат средний вес. Отделяй группы увеличенным интервалом перед заголовком. Оставь счётчики и время на ступень мельче. Держи длинные подписи за пределами кадра.',
      actions:
        'При изменении плотности сохрани порядок и пропорции исходных изображений. Отмечай избранное заполненным значком на контрастной подложке. Продублируй пролистывание отдельными кнопками.',
      check:
        'Проверь сетку с неполным последним рядом. Открой вертикальный и горизонтальный кадры, убери последнюю отметку избранного и проверь путь к общему списку.',
    },
    {
      concept:
        'Use the chronological gallery in Immich as a reference. Surround media with neutral space. Group neighbors by date and show a single caption above each group.',
      layout:
        'Create a continuous thumbnail grid with narrow seams. Align group titles and the top bar to page margins. In the viewer, fit the full image between two strips of actions.',
      type: 'Give date headings medium weight. Separate groups with extra space before each heading. Step counts and times down one size. Place long captions outside the image.',
      actions:
        'Preserve order and source proportions when changing density. Mark favorites with a filled icon on a contrasting backing. Provide separate buttons for swipe navigation.',
      check:
        'Test an incomplete last row. Open portrait and landscape images, remove the last favorite and verify the way back to all items.',
    },
    () => import('./Timeline'),
  ),
  preset(
    'transit',
    'Transportr-inspired',
    'mobile',
    'Городской транспорт',
    {
      dark: {
        bg: '#111d21',
        secondary: '#203b3d',
        surface: '#19292d',
        text: '#edf6f6',
        muted: '#b6c8c9',
        accent: '#66ddc9',
        line: '#435b5e',
      },
    },
    {
      bg: '#eef2f1',
      secondary: '#dbecea',
      surface: '#ffffff',
      text: '#10272c',
      muted: '#435e61',
      accent: '#006154',
      line: '#c0d0ce',
      heading: plex,
      body: plex,
      mono,
      size: 16,
      pad: 14,
      gap: 10,
      radius: 3,
      shadow: 3,
      motion: 0,
    },
    ['gradient', 'glow', 'glass', 'round', 'nested', 'emoji', 'marketing', 'fake', 'decor'],
    {
      concept:
        'Возьми за ориентир Transportr. Соедини схему и расписание общей цветовой кодировкой. Дублируй цвет направлением линии, номером и названием.',
      layout:
        'Сверху размести две точки пути на одной вертикали. Ниже покажи схему и список вариантов. В каждой строке выровняй обозначение линии слева, ближайшее время по центру и длительность справа.',
      type: 'Для времени используй моноширинные цифры. Номер линии набери полужирным на сплошной плашке. Названия остановок переноси целиком, служебные пояснения сделай на один шаг меньше.',
      actions:
        'Отдели смену направления от выбора рейса. Раскрывай промежуточные остановки под выбранной строкой, соединяй их вертикальной линией. Оставь отметку избранного отдельной целью касания.',
      check:
        'Поменяй направление и сравни порядок остановок со схемой. При увеличенном тексте убедись, что время и номер читаются вместе, а избранное доступно без жестов.',
    },
    {
      concept:
        'Use Transportr as a reference. Link the diagram and timetable through common color coding. Reinforce color with direction, line number and name.',
      layout:
        'Place the two endpoints on one vertical axis at the top. Follow with the diagram and alternatives. Align the line marker on the left, next departure in the middle and duration on the right.',
      type: 'Use monospaced digits for times. Set line numbers in semibold on solid blocks. Wrap stop names at word boundaries and step supporting text down one size.',
      actions:
        'Separate reversing direction from selecting a trip. Expand intermediate stops below the selected row and connect them with a vertical rule. Give the favorite control a separate touch target.',
      check:
        'Reverse direction and compare the stop order with the diagram. With enlarged text, keep the time and line number together and favorites accessible without gestures.',
    },
    () => import('./Transit'),
  ),
]

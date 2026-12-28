import { fonts } from '../tokens'
import { preset } from './model'

const [, , roboto, plex, , , , mono] = fonts

export function appStyles(platform: 'desktop' | 'mobile') {
  const mobile = platform === 'mobile'
  const suffix = mobile ? '-mobile' : ''
  return [
    preset(
      'localsend' + suffix,
      'LocalSend',
      platform,
      'Обмен файлами',
      {
        dark: {
          bg: '#101514',
          secondary: '#174d46',
          surface: '#202b29',
          text: '#e1ebe7',
          muted: '#b1c6c1',
          accent: '#76dcc8',
          line: '#435653',
        },
      },
      {
        bg: '#f7fbf9',
        secondary: '#bfefe4',
        surface: '#e9f1ee',
        text: '#17201e',
        muted: '#465d58',
        accent: '#006b5d',
        line: '#c4d5d0',
        heading: roboto,
        body: roboto,
        size: mobile ? 16 : 15,
        radius: 22,
        gap: 14,
        pad: mobile ? 18 : 24,
        motion: 1,
        duration: 200,
      },
      ['gradient', 'glow', 'glass', 'shadow', 'nested', 'emoji', 'marketing', 'badges', 'huge'],
      {
        concept:
          'Ориентируйся на LocalSend. Раздели задачу на выбор содержимого и выбор цели. Светлый оттенок акцента связывает выделенные объекты, насыщенный отмечает доступное действие.',
        layout: mobile
          ? 'Закрепи внизу три раздела с иконками и подписями. Покажи выбор над списком целей. В каждой строке оставь место для пиктограммы, имени и короткого уточнения.'
          : 'Размести разделы на узкой вертикальной панели слева. Справа собери выбранные объекты в одну широкую область. Ниже выровняй равноправные цели по сетке.',
        type: 'Для заголовка раздела используй спокойное прямое начертание. Имя объекта выдели весом, вторую строку сделай мельче. Длинные имена переноси, сохраняя различимые окончания.',
        actions:
          'Подсвети подложку активной иконки. Дай убрать отдельный объект до запуска операции. Во время выполнения покажи получателя, ход операции и отмену в одном месте.',
        check:
          'Сними весь выбор и проверь подсказку. Прерви действие на середине, повтори с другим адресатом и убедись, что итог однозначен.',
      },
      {
        concept:
          'Follow LocalSend. Split a task into choosing content and choosing a destination. Use a soft accent tint for selected objects and full accent color for the available action.',
        layout: mobile
          ? 'Keep three labeled icons in bottom navigation. Place the selection above a list of destinations. Allow room in each row for a symbol, a name and a short qualifier.'
          : 'Use a narrow vertical navigation rail on the left. Group selected objects in one wide area on the right. Align equal destinations in a grid below it.',
        type: 'Set section headings in upright regular type. Emphasize object names by weight and reduce the second line. Wrap long names so their endings remain distinguishable.',
        actions:
          'Highlight the backplate of the active icon. Allow individual items to be removed before starting. Keep the recipient, progress and cancellation together during the operation.',
        check:
          'Clear the selection and check the hint. Interrupt a task halfway through, retry with a different target and verify that the outcome is clear.',
      },
      () => import('./LocalSend'),
    ),
    preset(
      'skeuomorphism' + suffix,
      'Скевоморфизм',
      platform,
      'Секундомер',
      {
        dark: {
          bg: '#292b30',
          secondary: '#383d42',
          surface: '#1e2125',
          text: '#f6f1e7',
          muted: '#c4c0b8',
          accent: '#ff9869',
          line: '#555b61',
        },
      },
      {
        bg: '#cecbc4',
        secondary: '#e3e0da',
        surface: '#fcfaf1',
        text: '#272823',
        muted: '#56554f',
        accent: '#b3350d',
        line: '#aba89e',
        heading: plex,
        body: plex,
        mono,
        size: mobile ? 16 : 15,
        radius: 9,
        shadow: 13,
        gap: 12,
        pad: mobile ? 17 : 24,
        motion: 2,
        duration: 100,
      },
      ['glow', 'glass', 'round', 'nested', 'emoji', 'marketing', 'badges', 'huge'],
      {
        concept:
          'Выбери знакомый физический прибор и повтори логику его устройства. Свет падает сверху слева. Блик обозначает край корпуса, внутренняя тень отделяет утопленную шкалу, цвет выделяет рабочую деталь.',
        layout: mobile
          ? 'Поставь основной индикатор над парой широких клавиш в пределах досягаемости пальца. Под ними оставь прокручиваемую ленту результатов с неподвижной шапкой.'
          : 'Отведи левую часть корпуса под индикатор и механические клавиши. Справа помести журнал с общей кромкой, тонкой разлиновкой и выравниванием по столбцам.',
        type: 'Нанеси короткие подписи на корпус. Цифры на шкале ориентируй горизонтально. Для изменяемых значений используй моноширинный шрифт и постоянное число разрядов.',
        actions:
          'При нажатии опускай лицевую поверхность клавиши и укорачивай тень. Различай паузу и сброс. Дублируй показание стрелки точным числом, сохраняй отметки до явного сброса.',
        check:
          'Проверь читаемость делений и фокус на светлых и тёмных материалах. При сокращении движения оставь текстовое значение и смену состояния клавиш.',
      },
      {
        title: 'Skeuomorphism',
        concept:
          'Choose a familiar physical instrument and follow its construction. Light comes from the upper left. Highlights trace the casing, inset shading separates recessed scales and color identifies the working part.',
        layout: mobile
          ? 'Place the main indicator above two wide keys within thumb reach. Keep a scrolling record strip with a fixed heading below them.'
          : 'Place the indicator and mechanical keys on the left side of the housing. Inset a ledger on the right with a shared edge, fine ruling and aligned columns.',
        type: 'Use brief labels on the housing. Keep dial numerals upright. Set changing values in fixed-width type with a consistent digit count.',
        actions:
          'Lower the key face and shorten its shadow on press. Distinguish pause from reset. Pair the hand with an exact number and preserve marks until explicit reset.',
        check:
          'Check scale legibility and keyboard focus on light and dark materials. Preserve values and key states with reduced motion enabled.',
      },
      () => import('./Stopwatch'),
    ),
  ]
}

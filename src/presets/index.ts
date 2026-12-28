import { appStyles } from './appStyles'
import { gameStyles } from './gameStyles'
import { mobileStyles } from './mobileStyles'
import { webStyles } from './webStyles'
import { liquidGlass } from './liquidGlass'
import { preset } from './model'
import { fonts } from '../tokens'
const [, manrope, roboto, plex, oswald, serif, pixel, mono] = fonts
const web = 'web',
  desktop = 'desktop',
  mobile = 'mobile',
  games = 'games'
const styles = [
  preset(
    'swiss',
    'Swiss Minimalism',
    web,
    'Архитектурное бюро',
    {
      dark: {
        bg: '#141414',
        secondary: '#202020',
        surface: '#262626',
        text: '#f8f8f8',
        muted: '#b7b7b7',
        accent: '#ff5245',
        line: '#444444',
      },
    },
    { size: 15, weight: 500, tracking: -0.3, pad: 30, accent: '#ef3023', mono },
    ['gradient', 'glow', 'glass', 'shadow', 'nested', 'emoji', 'decor', 'fake', 'badges'],
    {
      concept:
        'Швейцарская сетка. Строй иерархию на контрасте масштаба, точном выравнивании и свободных полях. Сосредоточь акцент в одной небольшой геометрической метке на каждой смысловой оси.',
      layout:
        'Раздели широкую область на 12 колонок. Отдай 5 вводному блоку и 7 основному материалу. Привяжи навигацию и заголовки к общим вертикалям, подписи и действия к нижней линии. На узком экране сохрани левую ось и порядок чтения.',
      type: 'Набери главный заголовок в 4–5 раз крупнее основного текста с интерлиньяжем около 1. Переноси по смысловым группам. Для индексов и коротких меток используй моноширинный шрифт и одинаковую ширину разрядов.',
      actions:
        'Оставь навигацию текстовой, текущий пункт подчеркни. Для парных действий используй равные квадратные области и стрелки одной толщины. Сохраняй позиции кнопок при смене материала.',
      check:
        'Мысленно убери акцентный цвет. Порядок чтения должен остаться очевидным по масштабу и совпадающим краям блоков.',
    },
    {
      concept:
        'Swiss grid. Build hierarchy through scale, precise alignment and open margins. Concentrate the accent in one small geometric mark per visual axis.',
      layout:
        'Divide wide layouts into 12 columns. Give 5 to the introduction and 7 to the main material. Align navigation and headings to shared verticals, captions and actions to a common baseline. Retain the left axis and reading order on narrow screens.',
      type: 'Set the lead heading at 4–5 times body size with line height near 1. Break at phrase boundaries. Use monospaced type and fixed digit widths for indices and short labels.',
      actions:
        'Use text navigation and underline the current item. Give paired actions equal square targets and arrows of matching stroke weight. Keep controls stationary as content changes.',
      check:
        'Remove the accent color mentally. Scale and aligned edges should still make the reading order clear.',
    },
    () => import('./Swiss'),
  ),
  preset(
    'editorial',
    'Editorial',
    web,
    'Журнал о культуре',
    {
      dark: {
        bg: '#211e1a',
        secondary: '#2d2923',
        surface: '#352f28',
        text: '#fbf3e5',
        muted: '#c8bbaa',
        accent: '#ff8055',
        line: '#9f9383',
      },
    },
    {
      bg: '#faf6ec',
      surface: '#fffcf4',
      secondary: '#efe7da',
      line: '#2d2923',
      text: '#211e1a',
      muted: '#655e54',
      accent: '#ba391b',
      heading: serif,
      body: serif,
      pad: 22,
      leading: 1.45,
    },
    ['glass', 'gradient', 'glow', 'nested', 'emoji', 'marketing', 'shadow', 'repeat'],
    {
      concept:
        'Собери экран как печатный разворот. Чередуй плотную строку навигации и широкие поля вокруг главного материала. Сохрани цельный фон бумаги, отделяй уровни горизонтальными линейками.',
      layout:
        'Центрируй название над навигацией, короткие служебные подписи поставь по краям. Ниже раздели полосу в пропорции 2:3 между вводным блоком и главным визуальным материалом. Если экран текстовый, оставь одну колонку до 65 знаков в строке.',
      type: 'Для названия используй плотный полужирный набор, для главного заголовка обычное начертание в 3–4 раза крупнее текста с интерлиньяжем 1,05. Короткие надзаголовки набери разреженными прописными в акцентном цвете. Второстепенные подписи сделай тише основного текста.',
      actions:
        'Сохраняй текстовый ритм ссылок. Подчеркни выбранный пункт, главное действие выдели нижней линией и небольшой стрелкой по направлению перехода. При раскрытии подробностей оставь заголовок на месте.',
      check:
        'Проверь, что взгляд идёт от названия к главному заголовку, затем к подписи и действию. При переносе заголовка линейки должны оставаться непрерывными, соседние блоки сохранять общую ось.',
    },
    {
      concept:
        'Compose the screen like a printed spread. Alternate a compact navigation line with broad margins around the lead material. Keep a continuous paper surface and separate levels with horizontal rules.',
      layout:
        'Center the masthead above navigation and place short metadata at the edges. Split the area below 2:3 between an introduction and the main visual. For text-only screens use a single column up to 65 characters wide.',
      type: 'Use tight bold type for the masthead and regular weight for the lead headline at 3–4 times body size with 1.05 line height. Set short kickers in spaced accent capitals. Subdue secondary captions.',
      actions:
        'Keep links in the rhythm of the text. Underline the current item and distinguish the primary action with a bottom rule and a small directional arrow. Anchor the heading when revealing details.',
      check:
        'Check that the eye travels from masthead to headline, caption and action. When the headline wraps, rules should stay continuous and adjacent blocks aligned.',
    },
    () => import('./Editorial'),
  ),
  preset(
    'brutal',
    'Neo-Brutalism',
    web,
    'Креативная студия',
    {
      dark: {
        bg: '#19161e',
        secondary: '#2a2336',
        surface: '#342940',
        text: '#ffda32',
        muted: '#efe2ff',
        accent: '#ff9fcc',
        line: '#ffda32',
      },
    },
    {
      bg: '#ffda32',
      surface: '#fffef2',
      secondary: '#b39aff',
      line: '#161513',
      accent: '#fab0d8',
      heading: oswald,
      weight: 700,
      stroke: 3,
      shadow: 5,
      tracking: -0.6,
      pad: 26,
    },
    ['glass', 'glow', 'gradient', 'emoji', 'fake', 'nested', 'marketing'],
    {
      concept:
        'Необрутализм в духе печатного плаката. Столкни крупные однотонные плоскости, плотные буквы и резкий контур. Оставь один доминирующий силуэт и свободное место вокруг него.',
      layout:
        'Раздели первый план на две слегка неравные части. Слева сгруппируй заголовок и действие, справа поставь самый выразительный элемент проекта. Допускай наклон внутри графики, сохраняй прямую ось текста и полей ввода.',
      type: 'Главный заголовок набери сжато в 5–6 раз крупнее текста, короткие строки сблизь до интерлиньяжа около 1. Прописные оставь для коротких фраз. Длинные пояснения набирай в обычном регистре с более свободным ритмом.',
      actions:
        'Обведи главную кнопку цветом границ. Смещай жёсткую тень по обеим осям без размытия. При нажатии убирай тень, сдвигай только саму кнопку в пределах амплитуды. Вторичные действия оставь плоскими.',
      check:
        'Убедись, что главная кнопка выделяется и без тени. При переносе заголовка буквы с выносными элементами не должны касаться соседней строки или контура.',
    },
    {
      concept:
        'Neo-brutalism with the impact of a printed poster. Contrast broad solid fields, dense lettering and sharp outlines. Leave clear space around one dominant silhouette.',
      layout:
        'Split the foreground into two slightly unequal areas. Group heading and action on the left, place the strongest project element on the right. Allow tilt within graphics and keep text and input axes straight.',
      type: 'Set a condensed lead heading at 5–6 times body size with short lines packed near a line height of 1. Reserve capitals for short phrases. Use mixed case and looser spacing for explanations.',
      actions:
        'Outline the main button in the border color. Offset its hard shadow equally on both axes with zero blur. On press remove the shadow and shift only the button within the motion limit. Keep secondary actions flat.',
      check:
        'Check that the main button stands out even without its shadow. Ascenders and descenders should clear adjacent lines and borders when the heading wraps.',
    },
    () => import('./Brutal'),
  ),
  preset(
    'japanese',
    'Japanese Minimalism',
    web,
    'Магазин керамики',
    {
      dark: {
        bg: '#201f1b',
        secondary: '#2b2924',
        surface: '#312e27',
        text: '#f5ede1',
        muted: '#c1b6a4',
        accent: '#dab28b',
        line: '#675f51',
      },
    },
    {
      bg: '#f6f3eb',
      secondary: '#e9e4d7',
      surface: '#fffdf8',
      text: '#302e24',
      accent: '#876549',
      line: '#bcb4a7',
      heading: serif,
      body: manrope,
      pad: 32,
      gap: 22,
      leading: 1.55,
    },
    ['gradient', 'glass', 'glow', 'shadow', 'nested', 'emoji', 'decor', 'marketing', 'badges', 'huge'],
    {
      concept:
        'Японский минимализм. Создай спокойную асимметрию за счёт неравных полей, естественной фактуры доступных изображений и редких цветовых акцентов. Сохрани заметные участки чистого фона.',
      layout:
        'Отведи около 55% ширины главному объекту слева. Справа собери компактную группу пояснений и действий на одной оси по центру высоты. Оставь по краям вдвое больше воздуха, чем внутри группы. На телефоне поставь объект первым.',
      type: 'Сопоставь заголовок обычного начертания в 2,5–3 раза крупнее текста с ровным набором пояснений. Увеличь трекинг коротких опознавательных надписей. Сгруппируй второстепенные характеристики по общей базовой линии.',
      actions:
        'Разделяй области тонкими линиями. Под главным действием проведи акцентную черту по ширине надписи. При наведении меняй её толщину без сдвига текста. Ответ на действие показывай рядом с ним.',
      check:
        'Проверь равновесие заполненной и свободной частей при коротком и длинном тексте. Главный объект сохраняет пропорции, действие остаётся рядом с пояснениями.',
    },
    {
      concept:
        'Japanese minimalism. Create calm asymmetry with unequal margins, natural textures in available imagery and sparse color accents. Preserve visible areas of clear background.',
      layout:
        'Give the main object about 55% of the width on the left. Vertically center a compact group of details and actions on a shared axis to the right. Keep outer margins twice the inner spacing. Place the object first on phones.',
      type: 'Pair a regular-weight heading at 2.5–3 times body size with evenly spaced supporting copy. Increase tracking for short identifiers. Align secondary attributes along a common baseline.',
      actions:
        'Divide regions with fine rules. Underline the primary action in the accent color to the width of its label. Thicken the line on hover without shifting text. Place feedback beside the action.',
      check:
        'Check the balance of occupied and open space with both short and long text. Preserve the main object’s proportions and keep the action near its explanation.',
    },
    () => import('./Japanese'),
  ),
  preset(
    'bootstrap',
    'Bootstrap',
    web,
    'Афиша мастер-классов',
    {
      dark: {
        bg: '#212529',
        secondary: '#343a40',
        surface: '#292e33',
        text: '#dee2e6',
        muted: '#adb5bd',
        line: '#495057',
        accent: '#6ea8fe',
      },
    },
    {
      bg: '#ffffff',
      secondary: '#f8f9fa',
      surface: '#ffffff',
      text: '#212529',
      muted: '#565e64',
      line: '#dee2e6',
      accent: '#0d6efd',
      heading: 'system-ui',
      body: 'system-ui',
      size: 16,
      leading: 1.5,
      radius: 6,
      gap: 16,
      pad: 24,
      motion: 0,
    },
    ['gradient', 'glow', 'glass', 'nested', 'emoji', 'decor', 'marketing', 'fake', 'badges', 'huge'],
    {
      concept:
        'Bootstrap 5.3. Построй интерфейс из предсказуемых компонентов на нейтральном фоне. Используй системную типографику, тонкие границы, умеренные скругления и один основной цвет для ссылок и ключевых действий.',
      layout:
        'Начни с одной колонки. На широком экране выровняй навигацию и содержимое по центру общего контейнера из 12 колонок. Для равнозначных элементов используй доли в 6 или 4 колонки с одинаковыми промежутками. Соблюдай шкалу отступов 0,25 / 0,5 / 1 / 1,5 / 3 от базового кегля. При переносе сохрани порядок чтения.',
      type: 'Для текста используй системный гротеск с межстрочным интервалом 1,5. Заголовки набери со средней насыщенностью и интервалом 1,2. Подписи сделай на одну ступень меньше, пояснения выдели вторичным цветом. Разделяй соседние уровни отступами.',
      actions:
        'Примени сплошную заливку primary к основному действию, контур к вторичному, текстовую ссылку к переходу. Согласуй высоту полей и кнопок, сохрани видимые подписи полей. При наведении усиливай заливку, при фокусе показывай внешнее кольцо. Для ошибки добавь пояснение под полем и свяжи его с вводом.',
      check:
        'Проверь сетку до и после каждого перехода между колонками. Длинные названия должны переноситься, действия в одном ряду оставаться на общей линии. Проверь контраст ссылок, состояний выбора и фокуса в обеих темах.',
    },
    {
      concept:
        'Bootstrap 5.3. Build predictable components on neutral surfaces. Use system typography, thin borders, moderate corner radii and one primary color for links and key actions.',
      layout:
        'Start with one column. On wide screens align navigation and content to one centered 12-column container. Use equal spans of 6 or 4 columns for peer items with consistent gutters. Follow a spacing scale of 0.25, 0.5, 1, 1.5 and 3 times the base font size. Preserve reading order when wrapping.',
      type: 'Use a system sans serif with 1.5 line height for body copy. Give headings medium weight and 1.2 line height. Step captions down one size and use secondary text color for supporting details. Separate levels with spacing.',
      actions:
        'Give the primary action a solid fill, secondary actions an outline and navigation a text link. Match input and button heights and keep field labels visible. Deepen fills on hover and add an outer focus ring. Link each invalid input to an explanation beneath it.',
      check:
        'Test the grid on both sides of each column breakpoint. Let long titles wrap and align actions across each row. Check contrast for links, selection and focus in both color modes.',
    },
    () => import('./Bootstrap'),
  ),
  liquidGlass(web, 'Витрина часов', () => import('./Watch')),
  ...webStyles,
  preset(
    'native',
    'Native Desktop',
    desktop,
    'Файловый менеджер',
    {
      dark: {
        bg: '#161b24',
        secondary: '#202733',
        surface: '#242c39',
        text: '#f0f3f7',
        muted: '#b2bece',
        accent: '#71a8ff',
        line: '#3f4a59',
      },
    },
    {
      bg: '#f8fafc',
      secondary: '#e9eef6',
      surface: '#ffffff',
      text: '#222b37',
      muted: '#556377',
      line: '#ccd4df',
      accent: '#256be2',
      body: roboto,
      heading: roboto,
      size: 16,
      pad: 12,
      gap: 10,
      radius: 6,
    },
    ['gradient', 'glow', 'glass', 'emoji', 'nested', 'decor', 'badges', 'huge'],
    {
      concept:
        'Собери компактное системное окно. Покажи иерархию через уровни нейтрального фона, знакомые контурные пиктограммы и ровные строки одинаковой высоты.',
      layout:
        'Закрепи общие команды сверху. Для многоуровневой навигации отведи около 22% ширины слева. Оставь центральную область гибкой, закрепи заголовки длинных списков над прокручиваемыми строками.',
      type: 'Сохраняй основной кегль в меню и строках, заголовок раздела выдели насыщенностью. Выровняй подписи по левому краю, числа по правому, используй табличные цифры.',
      actions:
        'Объединяй связанные команды небольшими промежутками, разделяй группы вертикальной линией. Подсвети выбранную строку заливкой во всю ширину, фокус обозначь отдельным контуром. Для кнопок без текста добавь подсказки и доступные имена.',
      check:
        'Перемести фокус между областями. Выбор должен оставаться видимым, а при сужении окна главная колонка должна получать ширину раньше второстепенных.',
    },
    {
      concept:
        'Build a compact native window. Establish hierarchy with neutral background levels, familiar outline icons and even rows of consistent height.',
      layout:
        'Anchor global commands at the top. Allow about 22% on the left for hierarchical navigation. Let the center flex and pin long list headers above scrolling rows.',
      type: 'Keep menus and rows at body size and distinguish section headings by weight. Align labels left and numbers right using tabular figures.',
      actions:
        'Group related commands with small gaps and separate groups with vertical rules. Fill the full selected row and draw an independent focus outline. Give icon buttons tooltips and accessible names.',
      check:
        'Move focus across regions. Selection should remain visible and the primary column should take priority over secondary columns as the window narrows.',
    },
    () => import('./Native'),
  ),
  preset(
    'industrial',
    'Industrial',
    desktop,
    'Мониторинг серверов',
    {
      light: {
        bg: '#f3f6f7',
        secondary: '#e4ebee',
        surface: '#ffffff',
        text: '#15212a',
        muted: '#485c69',
        accent: '#007765',
        line: '#b9c9cf',
        success: '#19743c',
        danger: '#b43a17',
      },
    },
    {
      bg: '#161b20',
      secondary: '#20282f',
      surface: '#1b2229',
      text: '#e6edf2',
      muted: '#9caebd',
      line: '#39444e',
      accent: '#3ad9bc',
      success: '#70da84',
      danger: '#ff8964',
      body: plex,
      heading: plex,
      mono,
      pad: 16,
      gap: 12,
      size: 15,
      weight: 500,
      radius: 3,
    },
    ['glass', 'gradient', 'emoji', 'nested', 'marketing', 'shadow', 'round', 'huge'],
    {
      concept:
        'Индустриальный пульт. Подчини поверхности строгой модульной сетке. Различай уровни холодными нейтральными тонами, используй акцент для текущего сигнала и отдельные цвета для статусов.',
      layout:
        'Размести сводную информацию узкой полосой над подробной областью. Привяжи границы модулей, деления шкал и колонки к одним вертикалям. Отделяй группы прямыми линиями с одинаковым шагом.',
      type: 'Используй моноширинные цифры с фиксированными разрядами. Значение сделай крупнее единицы измерения, единицу поставь на ту же базовую линию. Короткие метки выровняй над значениями.',
      actions:
        'Собери переключатели в плотные ряды. Активный режим выдели контуром и меткой, предупреждения сопровождай подписью. Для графики данных используй приглушённую сетку и более контрастную основную линию.',
      check:
        'Сравни соседние значения разной длины. Разряды должны совпадать, обновления не должны двигать подписи, а критическое состояние должно различаться в оттенках серого.',
    },
    {
      concept:
        'Industrial console. Lock surfaces to a strict modular grid. Separate levels with cool neutrals, use the accent for the current signal and reserve status colors for their meanings.',
      layout:
        'Place summaries in a shallow strip above the detailed area. Align module edges, scale ticks and columns to shared verticals. Divide groups with straight, evenly spaced rules.',
      type: 'Use fixed-width monospaced digits. Make the value larger than its unit and align them on the same baseline. Position short labels above values.',
      actions:
        'Arrange switches in tight rows. Mark the active mode with an outline and indicator, and label warnings. In data graphics keep the grid subdued and the main trace high contrast.',
      check:
        'Compare adjacent values of different lengths. Digit positions should align, live updates should leave labels stationary and critical states should survive grayscale.',
    },
    () => import('./Industrial'),
  ),
  preset(
    'studio',
    'Professional Tools',
    desktop,
    'Фоторедактор',
    {
      light: {
        bg: '#e9eaed',
        secondary: '#d9dce2',
        surface: '#f7f8fa',
        text: '#292c32',
        muted: '#555b64',
        accent: '#1d60c5',
        line: '#c3c6cd',
      },
    },
    {
      bg: '#252629',
      secondary: '#1c1c1e',
      surface: '#333539',
      text: '#f7f7f7',
      muted: '#b7b9bf',
      line: '#494b50',
      accent: '#77aaff',
      pad: 12,
      gap: 12,
      radius: 4,
      size: 14,
      mono,
    },
    ['glow', 'gradient', 'glass', 'shadow', 'emoji', 'marketing', 'badges', 'huge'],
    {
      concept:
        'Профессиональная рабочая среда. Самый выразительный цвет и максимальный контраст отдай рабочему материалу. Инструменты оставь на нейтральных поверхностях близкого тона.',
      layout:
        'Сохрани для рабочей области минимум 60% ширины. Сгруппируй инструменты слева, параметры текущего выбора справа, общие команды сверху. При нехватке места сверни второстепенные панели и сохрани читаемый масштаб содержимого.',
      type: 'Используй короткие полужирные заголовки групп и компактные подписи одного кегля. Значения набирай моноширинно в колонке фиксированной ширины рядом с регулятором.',
      actions:
        'Показывай выбранный инструмент контрастной подложкой. Для непрерывных параметров синхронизируй положение регулятора и числовое значение, сохрани точную настройку стрелками. Выдели точку возврата к исходному значению.',
      check:
        'Смени инструмент и разверни группу свойств. Рабочий материал должен оставаться в поле зрения, а подписи и значения в соседних строках сохранять выравнивание.',
    },
    {
      concept:
        'Professional workspace. Give the working material the strongest color and contrast. Keep tools on closely related neutral surfaces.',
      layout:
        'Reserve at least 60% of the width for the work area. Group tools on the left, contextual settings on the right and global commands above. Collapse secondary panels before content becomes illegible.',
      type: 'Use short semibold group headings and compact labels of a consistent size. Set values in a fixed-width monospaced column beside the corresponding control.',
      actions:
        'Highlight the active tool with a contrasting backplate. For continuous parameters synchronize the control position and numeric readout, support precise arrow adjustments and mark the reset point.',
      check:
        'Change tools and expand a property group. The working material should remain visible and adjacent labels and values should retain alignment.',
    },
    () => import('./Studio'),
  ),
  preset(
    'retro',
    'Retro Computing',
    desktop,
    'Текстовый редактор',
    {
      dark: {
        bg: '#092e31',
        secondary: '#181b20',
        surface: '#32363a',
        text: '#efefef',
        muted: '#bbc1c8',
        accent: '#394f9c',
        line: '#727d89',
      },
    },
    {
      bg: '#05908b',
      secondary: '#aaaead',
      surface: '#d6d6d6',
      line: '#343534',
      accent: '#152881',
      heading: mono,
      body: mono,
      mono,
      size: 15,
      stroke: 2,
      pad: 12,
      gap: 8,
      shadow: 4,
    },
    ['gradient', 'glass', 'glow', 'round', 'emoji', 'badges', 'huge'],
    {
      concept:
        'Классическое оконное окружение с пиксельным рельефом. Отдели рабочую поверхность от фона контрастной полосой заголовка. Используй плоские заливки и чёткие ступени света и тени.',
      layout:
        'Вложи содержимое в единую раму. Команды выстрой вплотную под заголовком, служебные сведения прижми к нижней границе. Выравнивай края и пиктограммы по целым пикселям.',
      type: 'Используй равномерную ширину знаков, полужирный заголовок и обычное начертание меню. Сохраняй достаточную высоту строки для курсора и подчёркиваний клавиш быстрого доступа.',
      actions:
        'Для рельефа поставь светлую кромку сверху и слева, тёмную снизу и справа. При нажатии поменяй их местами. Утопи поля ввода обратным рельефом. Фокус выдели внутренним пунктиром.',
      check:
        'Проверь, что выпуклые кнопки, утопленные поля и выбранные команды различимы без цвета и что при масштабировании парные линии остаются чёткими.',
    },
    {
      concept:
        'Classic window chrome with pixel bevels. Separate the work surface from the background with a contrasting title strip. Use flat fills with distinct steps of light and shade.',
      layout:
        'Enclose content in one frame. Pack commands directly below the title and anchor status information to the lower edge. Snap edges and icons to whole pixels.',
      type: 'Use consistent character widths, a bold title and regular menus. Leave enough line height for the caret and keyboard mnemonic underlines.',
      actions:
        'Build bevels with light top and left edges and dark bottom and right edges. Reverse them on press. Inset input fields with the opposite bevel. Draw focus as an inner dotted rectangle.',
      check:
        'Check that raised buttons, inset fields and selected commands read without color and paired lines stay crisp at different scales.',
    },
    () => import('./Retro'),
  ),
  preset(
    'material',
    'Material UI',
    desktop,
    'Календарь команды',
    {
      dark: {
        bg: '#201f26',
        secondary: '#282531',
        surface: '#1d1b23',
        text: '#e8e4ed',
        muted: '#bbb5c7',
        accent: '#cbb8ff',
        line: '#46424f',
        success: '#6ed8b2',
        danger: '#ffac92',
      },
    },
    {
      bg: '#f9f8ff',
      secondary: '#eeeafa',
      surface: '#ffffff',
      text: '#24222d',
      muted: '#686573',
      accent: '#6444b4',
      line: '#e1deea',
      success: '#087953',
      danger: '#ce4520',
      heading: roboto,
      body: roboto,
      radius: 16,
      pad: 18,
      gap: 12,
      size: 15,
      weight: 400,
      shadow: 3,
    },
    ['glow', 'glass', 'emoji', 'nested', 'marketing', 'fake', 'badges', 'huge'],
    {
      concept:
        'Material для большого экрана. Задай три уровня глубины через тон фона, рабочей поверхности и временных панелей. Выдели заливкой одно главное действие в текущей области.',
      layout:
        'Собери контекст и навигацию в верхней строке. Растяни рабочую поверхность на доступную ширину, оставь равные внутренние поля. Совмести края связанных элементов по сетке, для повторяющихся данных сохрани общий шаг строк.',
      type: 'Сделай заголовок области примерно в 1,5 раза крупнее текста. Используй среднюю насыщенность для команд, обычную для значений и меньший кегль для пояснений под полями.',
      actions:
        'Различай основные, контурные и текстовые кнопки по приоритету. Для наведения и нажатия накладывай на заливку усиливающийся тон. Поднимай временную панель над рабочей поверхностью, при закрытии возвращай фокус к источнику.',
      check:
        'Открой вторичный слой и закрой его с клавиатуры. Проверь, что тон отделяет его от фона, а выбор на основной поверхности сохраняется.',
    },
    {
      concept:
        'Material for wide screens. Establish three tonal levels for the background, working surface and temporary panels. Use a solid fill for one primary action per active region.',
      layout:
        'Combine context and navigation in the top row. Extend the working surface across available width with even inset margins. Align related edges on a grid and use a consistent row pitch for repeated data.',
      type: 'Set region titles around 1.5 times body size. Use medium weight for commands, regular for values and a smaller size for help below fields.',
      actions:
        'Rank filled, outlined and text buttons by priority. Increase the tonal overlay from hover to press. Elevate temporary panels over the work surface and restore focus to the trigger on close.',
      check:
        'Open a secondary layer and dismiss it by keyboard. Check that tone separates it from the background and the underlying selection persists.',
    },
    () => import('./Material'),
  ),
  preset(
    'winui',
    'WinUI',
    desktop,
    'Библиотека шрифтов',
    {
      dark: {
        bg: '#282828',
        secondary: '#202020',
        surface: '#303030',
        text: '#f2f3f5',
        muted: '#b2b6bf',
        accent: '#75baff',
        line: '#3e434b',
      },
    },
    {
      bg: '#ffffff',
      secondary: '#f3f3f3',
      surface: '#fafafa',
      text: '#1b1e24',
      muted: '#58616d',
      accent: '#005fb8',
      line: '#dfdfdf',
      heading: 'system-ui',
      body: 'system-ui',
      radius: 5,
      pad: 16,
      gap: 12,
      size: 14,
      motion: 0,
      weight: 400,
      shadow: 2,
    },
    ['glow', 'glass', 'gradient', 'round', 'nested', 'emoji', 'decor', 'marketing', 'badges', 'huge'],
    {
      concept:
        'WinUI с лёгкой нейтральной оболочкой. Раздели навигацию и рабочую область небольшим перепадом тона. Оставь насыщенный цвет для короткого указателя выбора и приоритетной команды.',
      layout:
        'Используй сворачиваемую левую панель и широкую область с заголовком и строкой локальных команд. Собери команды в группы с короткими вертикальными разделителями над содержимым. При переходе от нескольких колонок к одной сохрани взаимный порядок значка, названия и описания.',
      type: 'Используй системную шкалу текста. Название раздела сделай полужирным и вдвое крупнее подписей, команды оставь в обычном регистре. Выровняй по центру строки контурные значки размером 16–20 единиц и подписи. Для плотных списков задай шаг 32–36 единиц при базовом размере текста.',
      actions:
        'Пометь выбранный пункт вертикальной акцентной чертой внутри мягкой подложки. Наведение показывай нейтральной заливкой, активное поле ввода выделяй нижней линией. Для свёрнутых команд сохрани подсказки.',
      check:
        'Сверни навигацию до значков. Указатель текущего пункта должен оставаться видимым и отличаться от наведения на соседний пункт.',
    },
    {
      concept:
        'WinUI with a light visual footprint. Separate navigation and workspace by a small tonal step. Reserve saturated color for a short selection indicator and the priority command.',
      layout:
        'Use a collapsible left pane and a broad area with a heading and local command row. Use short vertical dividers between groups of commands above the content. Retain the order of icon, title and description when multiple columns collapse into one.',
      type: 'Use a system type scale. Set the section title in semibold at twice label size and keep commands in sentence case. Center 16–20 unit outline icons beside labels. Use a 32–36 unit row pitch for dense lists at the base text size.',
      actions:
        'Mark the selected item with a vertical accent bar on a subtle backplate. Show hover with a neutral fill and underline the focused input. Keep tooltips for collapsed commands.',
      check:
        'Collapse navigation to icons. The current item indicator should stay visible and distinct from hover on its neighbor.',
    },
    () => import('./WinUI'),
  ),
  liquidGlass(desktop, 'Карты', () => import('./CityMap')),
  ...appStyles(desktop),
  preset(
    'notes',
    'iOS-inspired',
    mobile,
    'Заметки',
    {
      dark: {
        bg: '#151517',
        secondary: '#242427',
        surface: '#212124',
        text: '#fafafa',
        muted: '#a5a5af',
        accent: '#ffbc44',
        line: '#36363c',
      },
    },
    {
      bg: '#f5f5f7',
      secondary: '#ececf0',
      surface: '#ffffff',
      accent: '#c27800',
      line: '#d9d9db',
      muted: '#696971',
      size: 17,
      radius: 14,
      pad: 18,
      gap: 12,
    },
    ['gradient', 'glow', 'glass', 'emoji', 'nested', 'marketing', 'badges'],
    {
      concept:
        'Лёгкая мобильная иерархия в духе iOS. Оставь цвет интерактивным подписям и пиктограммам. Объединяй связанные строки на общей поверхности со скруглением по внешнему контуру.',
      layout:
        'Размести крупное название у левого поля. Веди списки по одной вертикали, начинай внутренние разделители от текста после значка. Разведи навигацию назад и локальные действия по краям панели.',
      type: 'Задай заголовку двойной кегль и плотное полужирное начертание. В строке выдели первую строку весом, вторую приглуши. При увеличении текста наращивай высоту строки.',
      actions:
        'На касание отвечай краткой заливкой всей строки. Переход вглубь обозначь шевроном, переключение на месте отметкой или свитчем. Сохраняй позицию списка при возврате.',
      check:
        'Проверь, что по правому краю строки можно предсказать результат касания и что при крупном тексте подпись не наезжает на действие.',
    },
    {
      concept:
        'Lightweight iOS-inspired hierarchy. Reserve color for interactive labels and icons. Group related rows on a single surface with rounding along its outer perimeter.',
      layout:
        'Anchor a large title to the left margin. Align list text vertically and inset internal separators to start after the icon. Place back navigation and local actions at opposite ends of the bar.',
      type: 'Use a tight semibold title at twice body size. Emphasize the first line of a row by weight and subdue the second. Grow row height as text scales.',
      actions:
        'Respond to touch with a brief full-row fill. Indicate deeper navigation with a chevron and in-place changes with a check or switch. Retain scroll position on return.',
      check:
        'Check that trailing indicators predict what a tap does and enlarged labels clear the action.',
    },
    () => import('./Notes'),
  ),
  preset(
    'tasks',
    'Material-inspired',
    mobile,
    'Менеджер задач',
    {
      dark: {
        bg: '#201f2c',
        secondary: '#35314d',
        surface: '#2b293c',
        text: '#f2f0ff',
        muted: '#b6b3ca',
        accent: '#b8aeff',
        line: '#4d4965',
        success: '#358462',
      },
    },
    {
      bg: '#f9f8ff',
      secondary: '#e6e2fc',
      surface: '#ffffff',
      accent: '#4941a4',
      text: '#221f35',
      line: '#ccc8db',
      heading: roboto,
      body: roboto,
      size: 17,
      pad: 18,
      gap: 14,
      radius: 18,
      shadow: 5,
      success: '#137458',
    },
    ['gradient', 'glow', 'glass', 'emoji', 'nested', 'decor', 'fake'],
    {
      concept:
        'Мобильный Material. Разведи фон, группы и выбранное состояние тональными заливками одной палитры. Сделай главное действие самым заметным силуэтом в зоне большого пальца.',
      layout:
        'Отведи верх короткому контексту, середину прокрутке, нижнюю полосу частым переходам. Оставь под последней строкой запас высоты плавающих элементов с учётом безопасной области.',
      type: 'Для названия экрана используй крупный ровный набор, для строк обычную насыщенность, для коротких подписей среднюю. Различай уровни прежде всего размером и интервалом.',
      actions:
        'Отмечай текущий переход тональной капсулой вокруг значка и усиленной подписью. Дай основному действию отдельную заливку. Подтверждай смену состояния значком и текстом, сохраняя ширину строки.',
      check:
        'Прокрути экран до конца и открой клавиатуру. Убедись, что доступно последнее действие и текущий раздел отличается от нажатого соседнего.',
    },
    {
      concept:
        'Mobile Material. Separate background, groups and selection using tonal fills from one palette. Make the primary action the strongest silhouette within thumb reach.',
      layout:
        'Reserve the top for brief context, the middle for scrolling and the bottom bar for frequent destinations. Pad the final row by the height of floating controls plus safe area insets.',
      type: 'Give the screen title large even lettering, rows regular weight and short labels medium weight. Distinguish levels primarily by size and spacing.',
      actions:
        'Mark the active destination with a tonal pill around its icon and a stronger label. Give the primary action its own fill. Confirm changes with an icon and text while keeping the row width stable.',
      check:
        'Scroll to the end and open the keyboard. Check that the last action is reachable and the current destination remains distinct from a pressed neighbor.',
    },
    () => import('./Tasks'),
  ),
  preset(
    'habits',
    'Soft Minimalism',
    mobile,
    'Трекер привычек',
    {
      dark: {
        bg: '#19241e',
        secondary: '#273d31',
        surface: '#233229',
        text: '#eff6ef',
        muted: '#aec5b3',
        accent: '#8ad4a6',
        line: '#415849',
        success: '#357550',
      },
    },
    {
      bg: '#f7f6f1',
      secondary: '#e3ecdf',
      surface: '#ffffff',
      text: '#29392e',
      muted: '#5b6d60',
      accent: '#3f7957',
      line: '#d8e1d7',
      heading: manrope,
      body: manrope,
      size: 17,
      radius: 22,
      pad: 18,
      gap: 14,
      shadow: 4,
      success: '#377b54',
    },
    ['glow', 'glass', 'nested', 'emoji', 'marketing', 'fake', 'huge'],
    {
      concept:
        'Мягкий минимализм. Сочетай спокойные тональные переходы между поверхностями, округлые формы и щедрые поля. Повтори один мотив дуги или круга в индикаторах и точках касания.',
      layout:
        'Оставь один центр внимания в верхней половине. Сгруппируй подробности ниже на общей оси, выровняй элементы управления по противоположному краю. Отделяй группы воздухом.',
      type: 'Выдели главное значение размером около двух базовых кеглей. Используй полужирные короткие названия, спокойные пояснения и табличные цифры в изменяемых значениях.',
      actions:
        'Дай выбранному элементу мягкую заливку и чёткую отметку. Различай текущий и завершённый статус контуром и заполнением. Визуальные индикаторы сопровождай точным текстовым эквивалентом.',
      check:
        'Сравни экран с минимальным и максимальным заполнением. Сохрани свободное место вокруг главного значения и различимость соседних зон касания.',
    },
    {
      concept:
        'Soft minimalism. Combine gentle tonal steps between surfaces, rounded geometry and generous insets. Repeat a single arc or circle motif across indicators and touch targets.',
      layout:
        'Keep one focal point in the upper half. Group details on a shared axis below and align controls to the opposite edge. Separate groups with whitespace.',
      type: 'Emphasize the leading value at about twice body size. Use short semibold titles, subdued descriptions and tabular digits for changing values.',
      actions:
        'Give selected items a gentle fill and a clear mark. Distinguish current and completed states through outlines and fills. Pair visual indicators with precise text equivalents.',
      check:
        'Compare minimally and fully populated screens. Preserve space around the focal value and distinct boundaries between adjacent touch targets.',
    },
    () => import('./Habits'),
  ),
  preset(
    'reader',
    'Editorial Mobile',
    mobile,
    'Читалка',
    {
      dark: {
        bg: '#161f29',
        secondary: '#26323e',
        surface: '#1e2a35',
        text: '#f8edd6',
        muted: '#c8bda8',
        accent: '#f9a476',
        line: '#526071',
      },
    },
    {
      bg: '#f9f4e8',
      secondary: '#eee5d6',
      surface: '#fffaf0',
      text: '#1c2a38',
      muted: '#655b4e',
      accent: '#a94c2b',
      line: '#c8bda8',
      body: serif,
      heading: serif,
      size: 18,
      leading: 1.6,
      pad: 22,
      gap: 14,
    },
    ['glass', 'glow', 'emoji', 'nested', 'shadow', 'marketing', 'badges', 'huge'],
    {
      concept:
        'Мобильная издательская вёрстка. Сохрани цельное поле страницы и непрерывный ритм строк. Сведи служебную графику к коротким меткам на полях.',
      layout:
        'Веди материал одной колонкой с равными боковыми полями. Встрой изображения по ширине набора с подписью под ними. Панели управления размещай за пределами читаемой области.',
      type: 'Привяжи заголовок к первому абзацу, отступ до заголовка сделай больше отступа после него. Сохраняй левое выравнивание и свободный правый край. Разделяй абзацы единым интервалом.',
      actions:
        'Оставь вторичные действия компактными по рисунку с полной зоной касания. Для выбранного состояния используй заполненный силуэт. При смене кегля удерживай текущий фрагмент в поле зрения.',
      check:
        'Увеличь текст вдвое. Проверь, что последняя строка доступна над нижней панелью, а заголовки не отрываются от начала текста.',
    },
    {
      concept:
        'Mobile editorial layout. Preserve a continuous page surface and steady line rhythm. Reduce ancillary graphics to short markers in the margins.',
      layout:
        'Use one column with equal side margins. Fit images to the text measure with captions below. Keep control bars outside the reading area.',
      type: 'Keep headings with the following paragraph and use more space above than below them. Align left with a ragged right edge. Use consistent paragraph spacing.',
      actions:
        'Keep secondary controls visually small with full touch targets. Use a filled silhouette for selected states. Retain the current passage in view when text size changes.',
      check:
        'Double the text size. Verify that the final line clears the bottom bar and headings stay with the opening text.',
    },
    () => import('./Reader'),
  ),
  liquidGlass(mobile, 'Погода', () => import('./Weather')),
  ...mobileStyles,
  ...appStyles(mobile),
  preset(
    'pixel',
    'Retro Pixel',
    games,
    'Главное меню',
    {
      light: {
        bg: '#fff5cf',
        secondary: '#ffdfb4',
        surface: '#fff4de',
        text: '#301d42',
        muted: '#6d467d',
        accent: '#8c321a',
        line: '#4c2b61',
        danger: '#c03436',
      },
    },
    {
      bg: '#271e40',
      secondary: '#473358',
      surface: '#302544',
      text: '#fff7dd',
      muted: '#e4cbe7',
      accent: '#ffcf61',
      line: '#eff0cd',
      heading: pixel,
      body: pixel,
      mono,
      stroke: 3,
      pad: 18,
      gap: 15,
      size: 14,
      shadow: 5,
      danger: '#ff655a',
      opacity: 10,
    },
    ['glass', 'emoji', 'round', 'gradient', 'marketing', 'nested'],
    {
      concept:
        'Пиксельная игровая графика. Построй силуэты, рамки и указатели на общей целочисленной сетке. Различай планы ограниченными ступенями яркости с чётким краем.',
      layout:
        'Сгруппируй постоянные показатели по углам безопасной области. Сохрани центр для игрового действия, временное меню помести на контрастную подложку. Масштабируй растровую графику целыми множителями без сглаживания.',
      type: 'Короткие команды набирай крупным пиксельным шрифтом. Длинные пояснения разбивай на строки, оставляй просвет между глифами. Резервируй фиксированное число разрядов под меняющиеся значения.',
      actions:
        'Обозначь фокус ступенчатым указателем у начала строки и инверсией заливки. При нажатии смести кромку на целое деление в пределах амплитуды. Сохрани видимость выбора при отключённой анимации.',
      check:
        'Проверь границы на светлом и тёмном участке сцены. При переходе между форматами экрана указатель должен попадать в строку, пиксели оставаться резкими.',
    },
    {
      concept:
        'Pixel game graphics. Construct silhouettes, frames and pointers on one integer grid. Separate depth planes with a limited set of crisp brightness steps.',
      layout:
        'Group persistent readouts at the safe area corners. Keep the center open for gameplay and place temporary menus on contrasting backplates. Scale bitmaps by integer factors with nearest-neighbor sampling.',
      type: 'Set short commands in large pixel lettering. Wrap long explanations and leave visible space between glyphs. Reserve fixed digit slots for changing values.',
      actions:
        'Indicate focus with a stepped pointer at the start of the row and inverted fill. Move the pressed edge by a whole grid step within the motion limit. Keep selection visible with animation off.',
      check:
        'Check edges over light and dark scenery. Across aspect ratios the pointer should align with its row and pixels should stay sharp.',
    },
    () => import('./GameMenu'),
  ),
  preset(
    'cozy',
    'Cozy Adventure',
    games,
    'Главное меню',
    {
      dark: {
        bg: '#232b21',
        secondary: '#2f3e2e',
        surface: '#263626',
        text: '#fff3d8',
        muted: '#c7d2ba',
        accent: '#aed59e',
        danger: '#ff9389',
        line: '#957849',
      },
    },
    {
      bg: '#efe2c0',
      secondary: '#dfd2ad',
      surface: '#fff6df',
      text: '#3d3926',
      muted: '#635e49',
      accent: '#365e35',
      line: '#98713f',
      danger: '#b13030',
      heading: serif,
      body: manrope,
      pad: 20,
      gap: 12,
      stroke: 2,
      radius: 16,
      shadow: 6,
      opacity: 5,
    },
    ['glass', 'glow', 'emoji', 'marketing', 'fake', 'nested', 'huge'],
    {
      concept:
        'Мягкая рисованная игровая среда. Сочетай матовые поверхности в духе плотной бумаги, плавные контуры и рассеянную глубину. Детальную фактуру оставь по краям, под текстом сохрани ровный тон.',
      layout:
        'Сохраняй открытой значимую часть сцены. Собери контекстные действия на одной широкой нижней панели, постоянные индикаторы отнеси к краям. Повторяй радиус и толщину контура на связанных элементах.',
      type: 'Различай заголовки и основной текст характером набора. Используй более крупное выразительное начертание для коротких названий, длинные фразы размещай свободно в несколько строк.',
      actions:
        'Обозначай доступные действия светлотой поверхности и контуром. Для выбора добавляй небольшой рисованный указатель. Сопровождай значки подписями и оставляй важный текст до подтверждения.',
      check:
        'На самой пёстрой сцене проверь читаемость панели и указателя. При длинной локализации увеличивай панель или разбивай текст на части, сохраняя доступ к действиям.',
    },
    {
      concept:
        'Gentle illustrated game environment. Combine matte paper-like surfaces, curved outlines and diffuse depth. Keep detailed texture at the edges and even tone under text.',
      layout:
        'Keep the significant part of the scene open. Group contextual actions on one broad lower panel and move persistent indicators to the edges. Repeat radius and outline weight across related elements.',
      type: 'Differentiate headings and body through type treatment. Use larger expressive lettering for short names and allow longer phrases to flow over several well-spaced lines.',
      actions:
        'Signal available actions with surface brightness and outlines. Add a small illustrated pointer to the selection. Label icons and keep important text visible until acknowledged.',
      check:
        'Check panel and pointer legibility over the busiest scene. For long translations grow the panel or paginate the text while keeping actions reachable.',
    },
    () => import('./GameMenu'),
  ),
  ...gameStyles,
]

export function resolveStyleId(id: string | undefined) {
  return id === 'apple-glass' ? 'liquid-glass' : id
}

export const palettes = {
  light: styles.map((style) => style.light),
  dark: styles.map((style) => style.dark),
}

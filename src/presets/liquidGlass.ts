import { preset, type Preset } from './model'

export function liquidGlass(
  category: 'web' | 'desktop' | 'mobile',
  description: string,
  load: () => Promise<{ default: Preset['Preview'] }>,
) {
  return preset(
    category === 'desktop' ? 'liquid-glass' : 'liquid-glass-' + category,
    'Liquid Glass',
    category,
    description,
    {
      dark: {
        bg: '#141820',
        secondary: '#29354a',
        surface: '#0c111b',
        text: '#ffffff',
        muted: '#d9e1eb',
        accent: '#83c4ff',
        line: '#728096',
      },
    },
    {
      bg: '#eef3fa',
      secondary: '#cfdef2',
      surface: '#ffffff',
      text: '#0e1219',
      muted: '#364254',
      accent: '#005ac1',
      line: '#bdc8da',
      heading: 'system-ui',
      body: 'system-ui',
      size: category === 'mobile' ? 17 : 15,
      weight: 500,
      tracking: -0.2,
      radius: 28,
      stroke: 1,
      pad: 18,
      gap: 10,
      opacity: 54,
      blur: 5,
      refraction: 16,
      shadow: 18,
      motion: 2,
      duration: 250,
    },
    ['glow', 'nested', 'emoji', 'decor', 'marketing', 'fake', 'badges', 'huge'],
    {
      concept:
        'Liquid Glass от Apple. Отведи стеклу один плавающий слой для навигации и команд. Оставь рабочий материал на непрерывном фоне до краёв окна. Сквозь стекло передай цвет и движение фона, слегка преломляя его вдоль выпуклой кромки. Сохрани надписи и символы резкими.',
      layout: {
        web: 'Растяни визуальный материал до краёв окна. Над ним размести компактную стеклянную навигацию в пределах общей сетки. Сгруппируй переключатели в одну капсулу, выдели основное действие цветом. На узком экране перенеси управление под заголовок и оставь свободным смысловой центр изображения. На внутренних страницах отдели плотный текст от стекла.',
        mobile:
          'Оставь содержимое видимым от края до края. Помести частые переходы в плавающую нижнюю капсулу с запасом под системный жест. Отдельную команду вынеси в соседний круг. Для каждого касания оставь область не меньше 44 на 44 пункта. Дай списку прокручиваться под панелью до последней строки.',
        desktop:
          'Объедини связанные команды в капсулы, отдельные действия помести в круги. Разделяй группы просветами. Согласуй радиусы вложенных контуров с отступом между ними. Для боковой навигации используй более плотное стекло Regular. Прозрачный вариант Clear оставь для небольших групп поверх фото и видео. Списки, таблицы и текст размести на спокойной сплошной поверхности.',
      }[category],
      type: 'Используй системную гарнитуру, полужирные заголовки и контурные символы одинаковой оптической массы. Подбирай контраст для всей группы по яркости участка под ней. Если фон пёстрый, усиливай подложку локально. Оставь акцентный цвет для главного действия и выбранного пункта.',
      actions:
        'Обозначь объём переменным бликом вдоль края и мягкой тенью под группой. На устройствах с указателем смещай блик вслед за ним. При нажатии слегка сжимай элемент с плавным возвратом. Перемещай индикатор выбора между пунктами, сохраняя неподвижными подписи и области нажатия. При раскрытии преобразуй исходную форму в панель, избегая наложения двух слоёв стекла.',
      check:
        'Проверь светлый, тёмный и детализированный фон при прокрутке. Сохрани видимыми фокус и последнюю строку под плавающими командами. При снижении прозрачности или отсутствии размытия используй непрозрачную заливку. При сокращении движения отключи смещение бликов и пружинящие переходы.',
    },
    {
      concept:
        'Apple Liquid Glass. Reserve a single floating layer for navigation and controls. Extend the uninterrupted content plane to the window edges. Let color and motion pass through the material, gently refracting the backdrop along its curved rim. Keep labels and symbols sharp.',
      layout: {
        web: 'Extend visuals to the viewport edges. Float compact glass navigation above them on the same grid. Group switches in a single capsule and tint the main action. On narrow screens move controls below the heading and keep the focal point clear. Keep dense text on inner pages off the glass.',
        mobile:
          'Let content reach every screen edge. Group frequent destinations in a floating bottom capsule clear of the system gesture area. Give a standalone action its own neighboring circle. Allow at least 44 by 44 points per touch target. Let the list scroll under the bar until its last row is fully visible.',
        desktop:
          'Group related commands in capsules and place standalone actions in circles. Leave space between groups. Keep nested contours concentric by subtracting the inset from the outer radius. Use denser Regular glass for sidebar navigation. Reserve Clear glass for small control groups over photos or video. Give lists, tables and reading areas quiet solid surfaces.',
      }[category],
      type: 'Use system type, semibold headings and outline symbols of consistent optical weight. Adapt contrast as a group to the luminance behind the controls. Increase local backing density over busy details. Reserve tint for the primary action and selection.',
      actions:
        'Use a varying edge highlight and a soft shadow beneath each group. On pointer devices let the highlight follow the cursor. Compress a pressed control slightly and let it spring back. Slide the selection indicator between stationary labels with stable hit targets. Expand a trigger into its panel to avoid stacking glass surfaces.',
      check:
        'Scroll over light, dark and detailed backgrounds. Keep focus and the last row visible around floating controls. Use opaque fills when transparency is reduced or backdrop blur is unavailable. Disable moving reflections and spring transitions when motion is reduced.',
    },
    load,
  )
}

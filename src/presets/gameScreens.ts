export const gameScreens = [
  {
    id: '',
    description: 'Главное меню',
    ru: 'В главном меню выдели стартовое действие. Оставь вторичные команды на одной оси, при возврате восстанови фокус на последней команде.',
    en: 'Emphasize the start action in the main menu. Align secondary commands on one axis and restore focus to the last command on return.',
  },
  {
    id: 'settings',
    description: 'Настройки игры',
    ru: 'В настройках сгруппируй параметры по назначению. Выровняй названия, ползунки и значения с единицами по трём осям. Покажи эффект изменения сразу и оставь сброс отдельно от возврата.',
    en: 'Group settings by purpose. Align labels, sliders and values with units on three axes. Preview changes immediately and separate reset from back.',
  },
  {
    id: 'controls',
    description: 'Управление',
    ru: 'Поставь названия действий слева, обозначения клавиш справа. При смене схемы обнови подсказки в игре и сохрани доступ к навигации по меню.',
    en: 'Place action names on the left and keycaps on the right. Update in-game hints when changing the control scheme and keep menu navigation available.',
  },
  {
    id: 'pause',
    description: 'Меню паузы',
    ru: 'В меню паузы оставь сцену видимой, приостанови игровой ввод. Первой выбери команду продолжения. Возвращай из настроек в паузу, сохраняя состояние игры.',
    en: 'Keep the scene visible behind the pause menu and suspend gameplay input. Focus resume first. Return from settings to pause with game state intact.',
  },
  {
    id: 'load',
    description: 'Загрузка игры',
    ru: 'В списке сохранений выровняй название места, время и прогресс. Отличай выбранную запись от фокуса и загружай её только после подтверждения.',
    en: 'Align location, time and progress in the save list. Distinguish the selected slot from focus and load only on confirmation.',
  },
  {
    id: 'hud',
    description: 'Игровой экран (HUD)',
    ru: 'Разнеси здоровье и текущую цель по краям. Покажи прогресс числом и формой. Оставь центр свободным и привяжи подсказки к доступным действиям.',
    en: 'Place health and the current objective at the edges. Show progress with numbers and shapes. Leave the center open and tie hints to available actions.',
  },
  {
    id: 'inventory',
    description: 'Инвентарь',
    ru: 'Сохрани размеры ячеек инвентаря при смене предмета. Выдели выбор рамкой, а используемый предмет отдельной меткой. Держи описание и действие рядом с сеткой.',
    en: 'Keep inventory slots fixed when switching items. Frame the selection and mark the equipped item separately. Place details and the action beside the grid.',
  },
  {
    id: 'dialogue',
    description: 'Диалог',
    ru: 'В диалоге отдели имя собеседника от реплики. Оставь место для ответов под текстом. После выбора покажи результат и дождись подтверждения.',
    en: 'Separate the speaker name from the dialogue line. Reserve space below for replies. Show the outcome of a choice and wait for confirmation.',
  },
] as const
export type GameScreen = (typeof gameScreens)[number]['id']

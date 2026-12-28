import type { Direction, Language } from './presets/model'

type Messages = {
  directions: Record<Direction, string>
  all: string
}

const messages: Record<Language, Messages> = {
  ru: {
    directions: {
      web: 'Сайты',
      desktop: 'Приложения для ПК',
      mobile: 'Мобильные приложения',
      games: 'Игры',
    },
    all: 'Все',
  },
  en: {
    directions: { web: 'Websites', desktop: 'Desktop apps', mobile: 'Mobile apps', games: 'Games' },
    all: 'All',
  },
}
export const labels = messages.ru

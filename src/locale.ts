import type { Direction, Language } from './presets/model'

type Messages = {
  directions: Record<Direction, string>
  catalog: string
  favorites: string
  guide: string
  styles: string
  search: string
  all: string
  filters: string
}

const messages: Record<Language, Messages> = {
  ru: {
    directions: {
      web: 'Сайты',
      desktop: 'Приложения для ПК',
      mobile: 'Мобильные приложения',
      games: 'Игры',
    },
    catalog: 'Каталог',
    favorites: 'Избранное',
    guide: 'Как пользоваться',
    styles: 'Каталог стилей',
    search: 'Поиск по стилям',
    all: 'Все',
    filters: 'Фильтры',
  },
  en: {
    directions: { web: 'Websites', desktop: 'Desktop apps', mobile: 'Mobile apps', games: 'Games' },
    catalog: 'Catalog',
    favorites: 'Favorites',
    guide: 'How to use',
    styles: 'Style catalog',
    search: 'Search styles',
    all: 'All',
    filters: 'Filters',
  },
}
export const labels = messages.ru

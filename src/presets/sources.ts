type Source = {
  name: string
  docs: string
  terms: { label: string; url: string }[]
}

const appleTerms = [
  {
    label: 'Материалы Apple · Условия использования',
    url: 'https://www.apple.com/legal/internet-services/terms/site.html',
  },
]

const liquidGlass = {
  name: 'Apple · Liquid Glass',
  docs: 'https://developer.apple.com/design/human-interface-guidelines/materials',
  terms: appleTerms,
}

const luanti = {
  name: 'Luanti · Интерфейсы Formspec',
  docs: 'https://api.luanti.org/formspec/',
  terms: [
    {
      label: 'Luanti · Параметры игры',
      url: 'https://github.com/luanti-org/luanti/blob/master/builtin/settingtypes.txt',
    },
    {
      label: 'Код Luanti · LGPL 2.1 или новее',
      url: 'https://github.com/luanti-org/luanti/blob/master/LICENSE.txt',
    },
  ],
}

const localSend = {
  name: 'LocalSend · Обмен файлами',
  docs: 'https://localsend.org/',
  terms: [
    {
      label: 'LocalSend · Экран отправки',
      url: 'https://github.com/localsend/localsend/blob/main/app/lib/pages/tabs/send_tab.dart',
    },
    {
      label: 'Код LocalSend · Apache 2.0',
      url: 'https://github.com/localsend/localsend/blob/main/LICENSE',
    },
  ],
}

const dial = {
  name: 'Andy Gock · Аналоговый циферблат',
  docs: 'https://github.com/andygock/analog-clock',
  terms: [{ label: 'Код Analog Clock · MIT', url: 'https://github.com/andygock/analog-clock#license' }],
}

// A license belongs to a specific implementation or document, not a visual direction.
export const sources: Partial<Record<string, Source>> = {
  localsend: localSend,
  'localsend-mobile': localSend,
  skeuomorphism: dial,
  'skeuomorphism-mobile': dial,
  messenger: {
    name: 'Telegram · Папки и список чатов',
    docs: 'https://telegram.org/blog/folders',
    terms: [
      {
        label: 'Код Telegram для Android · GPL 2.0',
        url: 'https://github.com/TelegramMessenger/Telegram-Android/blob/master/LICENSE',
      },
    ],
  },
  timeline: {
    name: 'Immich · Мобильная галерея',
    docs: 'https://docs.immich.app/features/mobile-app/',
    terms: [
      { label: 'Код Immich · AGPL 3.0', url: 'https://github.com/immich-app/immich/blob/main/LICENSE' },
    ],
  },
  transit: {
    name: 'Transportr · Поиск маршрутов',
    docs: 'https://transportr.app/',
    terms: [
      {
        label: 'Код Transportr · GPL 3.0 или новее',
        url: 'https://github.com/grote/Transportr/blob/master/LICENSE',
      },
    ],
  },
  command: {
    name: 'OpenRA · Боковая панель команд',
    docs: 'https://www.openra.net/news/playtest-20140927/',
    terms: [
      { label: 'Код OpenRA · GPL 3.0', url: 'https://github.com/OpenRA/OpenRA/blob/bleed/COPYING' },
    ],
  },
  heraldry: {
    name: 'Battle for Wesnoth · Меню и игровой экран',
    docs: 'https://wiki.wesnoth.org/WesnothManual',
    terms: [
      {
        label: 'Код Battle for Wesnoth · GPL 2.0 или новее',
        url: 'https://github.com/wesnoth/wesnoth/blob/master/COPYING',
      },
    ],
  },
  rally: {
    name: 'SuperTuxKart · Гоночная аркада',
    docs: 'https://supertuxkart.net/',
    terms: [
      {
        label: 'Код SuperTuxKart · GPL 3.0 или новее',
        url: 'https://github.com/supertuxkart/stk-code/blob/master/COPYING',
      },
    ],
  },
  pixel: luanti,
  cozy: luanti,
  primer: {
    name: 'GitHub Primer · Списки действий',
    docs: 'https://primer.style/product/components/action-list/',
    terms: [{ label: 'Код Primer CSS · MIT', url: 'https://github.com/primer/css/blob/main/LICENSE' }],
  },
  docusaurus: {
    name: 'Docusaurus · Навигация по главам',
    docs: 'https://docusaurus.io/docs/sidebar',
    terms: [
      { label: 'Код Docusaurus · MIT', url: 'https://github.com/meta/docusaurus/blob/main/LICENSE' },
    ],
  },
  govuk: {
    name: 'GOV.UK Design System · Страницы с вопросами',
    docs: 'https://design-system.service.gov.uk/patterns/question-pages/',
    terms: [
      {
        label: 'Код GOV.UK Frontend · MIT',
        url: 'https://github.com/alphagov/govuk-frontend/blob/main/LICENSE.txt',
      },
      {
        label: 'Документация GOV.UK · Open Government Licence 3.0',
        url: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/',
      },
    ],
  },
  papermod: {
    name: 'Hugo PaperMod · Демо и руководство',
    docs: 'https://adityatelange.github.io/hugo-PaperMod/',
    terms: [
      {
        label: 'Код PaperMod · MIT',
        url: 'https://github.com/adityatelange/hugo-PaperMod/blob/master/LICENSE',
      },
    ],
  },
  bootstrap: {
    name: 'Bootstrap 5.3',
    docs: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/',
    terms: [
      { label: 'Код Bootstrap · MIT', url: 'https://getbootstrap.com/docs/5.3/about/license/' },
      {
        label: 'Документация Bootstrap · CC BY 3.0',
        url: 'https://creativecommons.org/licenses/by/3.0/',
      },
    ],
  },
  material: {
    name: 'Material UI от MUI',
    docs: 'https://mui.com/material-ui/getting-started/',
    terms: [
      { label: 'Код Material UI · MIT', url: 'https://github.com/mui/material-ui/blob/master/LICENSE' },
    ],
  },
  winui: {
    name: 'WinUI 3 от Microsoft',
    docs: 'https://learn.microsoft.com/en-us/windows/apps/winui/winui3/',
    terms: [
      {
        label: 'Код WinUI · MIT',
        url: 'https://github.com/microsoft/microsoft-ui-xaml/blob/main/LICENSE',
      },
    ],
  },
  'liquid-glass': liquidGlass,
  'liquid-glass-web': liquidGlass,
  'liquid-glass-mobile': liquidGlass,
  notes: {
    name: 'Apple · Дизайн для iOS',
    docs: 'https://developer.apple.com/design/human-interface-guidelines/designing-for-ios',
    terms: appleTerms,
  },
  tasks: {
    name: 'Material Design 3 от Google',
    docs: 'https://m3.material.io/',
    terms: [
      {
        label: 'Material Components для Android · Apache 2.0',
        url: 'https://github.com/material-components/material-components-android/blob/master/LICENSE',
      },
    ],
  },
}

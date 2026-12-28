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

// A license belongs to a specific implementation or document, not a visual direction.
export const sources: Partial<Record<string, Source>> = {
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

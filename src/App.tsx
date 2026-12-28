import { useEffect, useState } from 'react'
import { BookOpen, Heart, LayoutGrid, Moon, Sun } from 'lucide-react'
import { presets } from './presets'
import { labels } from './locale'
import { useStorage } from './hooks/storage'
import { Gallery } from './components/Gallery'
import { Dialog } from './components/Dialog'
import { Editor } from './components/Editor'
import logo from './assets/logo.svg'
import s from './styles/app.module.css'
declare const __REPOSITORY__: string
function route() {
  return location.hash.slice(1)
}
export default function App() {
  const [page, setPage] = useState(route)
  const [dark, setDark, themeError] = useStorage('dark', (v) => v === true)
  const [favorites, setFavorites, error] = useStorage('favorites', (v) =>
    Array.isArray(v) ? presets.filter((p) => v.includes(p.id)).map((p) => p.id) : [],
  )
  const [help, show] = useState(false)
  useEffect(() => {
    const change = () => setPage(route())
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  const preset = presets.find((p) => p.id === page)
  const saved = page === 'favorites' || (!!preset && history.state?.from === 'favorites')
  function toggle(id: string) {
    setFavorites(favorites.includes(id) ? favorites.filter((v) => v !== id) : [...favorites, id])
  }
  return (
    <>
      <header className={s.bar}>
        <div className={s.wrap}>
          <a className={s.brand} href="#">
            <img src={logo} alt="" />
            АнтиСлоп UX/UI
          </a>
          <nav>
            <a href="#" aria-current={!saved ? 'page' : undefined}>
              <LayoutGrid />
              {labels.catalog}
            </a>
            <a href="#favorites" aria-current={saved ? 'page' : undefined}>
              <Heart />
              {labels.favorites}
            </a>
            <button onClick={() => show(true)}>
              <BookOpen />
              {labels.guide}
            </button>
          </nav>
          <div className={s.tools}>
            <button
              className={s.icon}
              aria-label={dark ? 'Светлая тема' : 'Тёмная тема'}
              title={dark ? 'Светлая тема' : 'Тёмная тема'}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            {__REPOSITORY__ && (
              <a
                href={__REPOSITORY__}
                target="_blank"
                rel="noreferrer"
                className={s.icon}
                aria-label="GitHub"
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1C5.92 1 1 5.94 1 12.02c0 4.86 3.15 8.98 7.52 10.44.55.1.75-.24.75-.53v-2.06c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14.98 1.68 2.58 1.2 3.21.91.1-.71.39-1.2.7-1.48-2.44-.28-5.01-1.23-5.01-5.44 0-1.2.43-2.18 1.14-2.95-.12-.28-.5-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.03-1.13 3.03-1.13.61 1.52.23 2.64.11 2.92.71.77 1.14 1.75 1.14 2.95 0 4.23-2.58 5.15-5.03 5.43.4.35.75 1.02.75 2.06v3.03c0 .29.2.64.76.53A11.02 11.02 0 0 0 23 12.02C23 5.94 18.08 1 12 1Z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </header>
      {(error || themeError) && <p role="alert">Браузер ограничил локальное сохранение настроек.</p>}
      <div hidden={!!preset}>
        <Gallery key={saved ? 'saved' : 'catalog'} saved={saved} favorites={favorites} toggle={toggle} />
      </div>
      {preset && (
        <Editor
          key={preset.id}
          preset={preset}
          favorite={favorites.includes(preset.id)}
          toggle={() => toggle(preset.id)}
          back={saved ? '#favorites' : '#'}
        />
      )}
      {help && (
        <Dialog title={labels.guide} close={() => show(false)}>
          <ol className={s.guide}>
            <li>
              Выберите направление и откройте стиль. Нажмите на сердце, чтобы сохранить его в избранном.
            </li>
            <li>
              Попробуйте действия в примере. Меняйте параметры справа или откройте «Настройки» на
              телефоне. Изменения сохраняются в этом браузере.
            </li>
            <li>
              В разделе «Антислоп» выберите ограничения для ИИ. Они влияют только на текст инструкций.
            </li>
            <li>
              Нажмите «Экспорт». Выберите формат, добавьте описание проекта и скопируйте текст или
              скачайте файл. Можно сразу экспортировать оригинал.
            </li>
          </ol>
        </Dialog>
      )}
    </>
  )
}

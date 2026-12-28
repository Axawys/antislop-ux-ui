import { ExternalLink } from 'lucide-react'
import license from '../../LICENSE?raw'
import type { Preset } from '../presets/model'
import { sources } from '../presets/sources'
import { useContent } from './Content'
import { Dialog } from './Dialog'
import s from '../styles/editor.module.css'

export function StyleGuide({ preset, close }: { preset: Preset; close: () => void }) {
  const { gameScreen } = useContent()
  const source = sources[preset.id]
  const guide = preset.guide.ru
  return (
    <Dialog title={preset.name} close={close}>
      <div className={s.guide}>
        {source ? (
          <section>
            <h3>
              {preset.category === 'games' ? 'Источник игровой навигации' : 'Официальная документация'}
            </h3>
            <a href={source.docs} target="_blank" rel="noopener noreferrer">
              {source.name} <ExternalLink />
            </a>
            {source.terms.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                {label} <ExternalLink />
              </a>
            ))}
          </section>
        ) : (
          <p>
            У этого направления нет единого разработчика и общей лицензии. Ниже приведено руководство
            авторов АнтиСлопа.
          </p>
        )}
        <details>
          <summary>Код примера и руководство АнтиСлопа · MIT</summary>
          <pre lang="en">{license}</pre>
        </details>
        <section>
          <h3>Руководство по стилю</h3>
          <p>{guide.concept}</p>
          <h3>Композиция</h3>
          <p>{guide.layout}</p>
          <h3>Типографика</h3>
          <p>{guide.type}</p>
          <h3>Взаимодействие</h3>
          <p>{guide.actions}</p>
          {preset.category === 'games' && (
            <>
              <h3>{gameScreen.description}</h3>
              <p>{gameScreen.ru}</p>
            </>
          )}
          <h3>Проверка</h3>
          <p>{guide.check}</p>
        </section>
      </div>
    </Dialog>
  )
}

import { useRef, useState } from 'react'
import { useContent } from '../components/Content'
import { Site } from './Site'

const branches = [
  { name: 'Центральная', address: 'ул. Садовая, 12', hours: 'Вт–вс с 10 до 20' },
  { name: 'На набережной', address: 'наб. Реки, 7', hours: 'Пн–сб с 11 до 19' },
  { name: 'В парке', address: 'Липовая аллея, 3', hours: 'Ср–вс с 12 до 18' },
]

export default function GovUk() {
  const { showPage } = useContent()
  const [branch, choose] = useState<(typeof branches)[number]>()
  const [error, warn] = useState(false)
  const first = useRef<HTMLInputElement>(null)
  return (
    <Site
      brand="Городские библиотеки"
      meta={<small>Единый читательский билет</small>}
      detail={{
        title: branch ? 'Ваш пункт выдачи' : 'Пункт выдачи не выбран',
        label: 'Читательский билет',
        back: 'К выбору',
        body: (
          <>
            {branch ? (
              <>
                <dl>
                  <dt>Библиотека</dt>
                  <dd>{branch.name}</dd>
                  <dt>Адрес</dt>
                  <dd>{branch.address}</dd>
                  <dt>Часы работы</dt>
                  <dd>{branch.hours}</dd>
                </dl>
                <p>Покажите паспорт на стойке регистрации. Билет выдадут в день обращения.</p>
              </>
            ) : (
              <p>Укажите, где вам удобно получить читательский билет.</p>
            )}
            <button className="cta" onClick={() => showPage(false)}>
              {branch ? 'Изменить выбор' : 'Выбрать библиотеку'}
            </button>
          </>
        ),
      }}
    >
      <form
        className="pickup"
        onSubmit={(e) => {
          e.preventDefault()
          if (branch) showPage(true)
          else {
            warn(true)
            first.current?.focus()
          }
        }}
      >
        <fieldset aria-describedby={error ? 'hint problem' : 'hint'}>
          <legend>
            <h1 tabIndex={-1}>Где вы хотите получить билет?</h1>
          </legend>
          <p id="hint">С билетом можно брать книги в любом филиале.</p>
          {error && (
            <strong id="problem" role="alert">
              Выберите одну библиотеку
            </strong>
          )}
          {branches.map((option, i) => (
            <label key={option.name}>
              <input
                ref={i === 0 ? first : undefined}
                type="radio"
                name="branch"
                checked={branch === option}
                onChange={() => {
                  choose(option)
                  warn(false)
                }}
              />
              <span>
                {option.name}
                <small>{option.address}</small>
              </span>
            </label>
          ))}
        </fieldset>
        <button type="submit" className="cta">
          Продолжить
        </button>
      </form>
    </Site>
  )
}

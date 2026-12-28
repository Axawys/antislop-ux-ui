import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { specimens } from '../components/FontCatalog'
import { fonts } from '../tokens'

it('предлагает отдельный локальный архив для каждого несистемного шрифта редактора', () => {
  expect(specimens.map(({ family }) => family)).toEqual(
    fonts.filter((name) => !['Georgia', 'system-ui', 'monospace'].includes(name)),
  )
  expect(new Set(specimens.map(({ file }) => file)).size).toBe(specimens.length)
})
it.each(specimens)('$name · содержит TTF и лицензию в ZIP', ({ file }) => {
  expect(file).toMatch(/^fonts\/[a-z0-9]+\.zip$/)
  const archive = readFileSync('public/' + file)
  expect(archive.readUInt32LE(0)).toBe(0x04034b50)
  expect(archive.includes('.ttf')).toBe(true)
  expect(archive.includes('OFL.txt')).toBe(true)
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import manifest from './package.json' with { type: 'json' }
function origin() {
  try {
    return execFileSync('git', ['remote', 'get-url', 'origin'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return ''
  }
}
const github =
  process.env.GITHUB_REPOSITORY ||
  origin().match(
    /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/,
  )?.[1]
const name = github?.split('/')[1] || 'antislop-ui'
export default defineConfig(({ command, isPreview }) => ({
  plugins: [
    react(),
    {
      name: 'font-licenses',
      apply: 'build',
      generateBundle() {
        for (const name of Object.keys(manifest.dependencies).filter((name) =>
          name.startsWith('@fontsource'),
        )) {
          this.emitFile({
            type: 'asset',
            fileName: 'licenses/' + name.split('/')[1] + '.txt',
            source: readFileSync('node_modules/' + name + '/LICENSE'),
          })
        }
      },
    },
  ],
  base: command === 'serve' && !isPreview ? '/' : '/' + name + '/',
  define: { __REPOSITORY__: JSON.stringify(github ? 'https://github.com/' + github : '') },
  build: { assetsInlineLimit: 4096 },
}))

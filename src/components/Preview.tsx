import { memo, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { contrast, variables, type Tokens } from '../tokens'
import type { Preset } from '../presets/model'
import css from '../styles/demo.css?inline'
import glass from '../styles/liquid.css?inline'
import mobile from '../styles/mobile.css?inline'
import desktop from '../styles/desktop.css?inline'
import type { Example } from './Content'
import { LiquidLens, reflectPointer } from './LiquidLens'
import { useGamepad } from '../hooks/gamepad'

export const Preview = memo(function Preview({
  preset,
  example,
  tokens,
  thumbnail = false,
  compact = false,
  zoom = false,
}: {
  preset: Preset
  example: Example
  tokens: Tokens
  thumbnail?: boolean
  compact?: boolean
  zoom?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shadow, setShadow] = useState<ShadowRoot>()
  const phone = preset.category === 'mobile' || compact
  const width = phone ? 390 : 840
  const height = phone ? 844 : 510
  useLayoutEffect(() => {
    const host = ref.current!
    setShadow(host.shadowRoot ?? host.attachShadow({ mode: 'open' }))
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect
      const scale = Math.min(w / width, h / height, thumbnail ? 1 : 1.35)
      host.style.setProperty('--scale', String(zoom ? 1 : scale))
    })
    observer.observe(host)
    return () => observer.disconnect()
  }, [width, height, thumbnail, zoom])
  useGamepad(shadow, !thumbnail && preset.category === 'games')
  const colors = {
    '--mono': 'var(--body)',
    '--success': 'var(--accent)',
    '--danger': 'var(--text)',
    ...variables(tokens, preset.active),
    '--on-success': contrast(String(tokens.success), '#ffffff') >= 4.5 ? '#ffffff' : '#101010',
    '--on-accent': contrast(String(tokens.accent), '#ffffff') >= 4.5 ? '#ffffff' : '#101010',
  }
  const liquid = preset.active.includes('refraction')
  const Demo = example.Preview
  return (
    <div ref={ref} inert={thumbnail} aria-hidden={thumbnail} style={{ width: '100%', height: '100%' }}>
      {shadow &&
        createPortal(
          <>
            <style>{css}</style>
            {preset.category === 'desktop' && <style>{desktop}</style>}
            {preset.category === 'mobile' && <style>{mobile}</style>}
            {liquid && <style>{glass}</style>}
            <div
              key={example.id}
              data-style={preset.id}
              onPointerMove={
                liquid && !thumbnail && Number(tokens.motion) > 0 ? reflectPointer : undefined
              }
              onPointerLeave={
                liquid ? (event) => event.currentTarget.style.removeProperty('--reflection') : undefined
              }
              className={
                'screen' +
                (liquid ? ' liquid' : '') +
                (thumbnail ? ' thumb' : '') +
                (zoom ? ' zoom' : '') +
                (phone ? ' portrait' : '')
              }
              style={{ ...colors, width, height }}
            >
              {liquid && Number(tokens.refraction) > 0 && (
                <LiquidLens strength={Number(tokens.refraction)} />
              )}
              <Suspense fallback={null}>
                <Demo compact={compact} styleId={preset.id} />
              </Suspense>
            </div>
          </>,
          shadow,
        )}
    </div>
  )
})

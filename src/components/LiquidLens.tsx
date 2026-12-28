import { useId, useState, type PointerEvent } from 'react'

export function reflectPointer(event: PointerEvent<HTMLDivElement>) {
  const screen = event.currentTarget
  const bounds = screen.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height
  screen.style.setProperty('--reflection', Math.round(100 + 75 * x + 35 * y) + 'deg')
}

// Red and green encode the horizontal and vertical offsets of the backdrop.
// Keep the center neutral and bend only the strip along the rounded edge.
function displacement(width: number, height: number, radius: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) return
  const map = context.createImageData(width, height)
  function offset(position: number, size: number) {
    return position - Math.max(radius, Math.min(position, size - radius))
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = offset(x + 0.5, width)
      const dy = offset(y + 0.5, height)
      const distance = Math.hypot(dx, dy)
      const depth = Math.max(0, radius - distance)
      const bend = depth < 10 ? (127 * Math.sin((Math.PI * depth) / 10)) / distance : 0
      const i = (y * width + x) * 4
      map.data[i] = 128 - dx * bend
      map.data[i + 1] = 128 - dy * bend
      map.data[i + 3] = 255
    }
  }
  context.putImageData(map, 0, 0)
  return canvas.toDataURL()
}

export function LiquidLens({ strength }: { strength: number }) {
  const id = useId()
  const [maps] = useState(() => ({
    panel: displacement(200, 220, 28),
    capsule: displacement(180, 52, 26),
  }))
  if (!maps.panel || !maps.capsule) return null
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <style>{`
        @supports (backdrop-filter: url(#lens)) {
          .screen.liquid {
            --panel-lens: url(#${id}-panel);
            --capsule-lens: url(#${id}-capsule);
          }
        }
      `}</style>
      {Object.entries(maps).map(([shape, href]) => (
        <filter
          key={shape}
          id={id + '-' + shape}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage href={href} preserveAspectRatio="none" result="lens" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="lens"
            scale={strength * 2}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      ))}
    </svg>
  )
}

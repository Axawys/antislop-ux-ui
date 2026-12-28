import { useRef } from 'react'
import photo from '../assets/photo-0.webp'
import red from '../assets/photo-1.webp'
import vase from '../assets/photo-2.webp'
import lake from '../assets/photo-3.webp'
export { photo, red, vase, lake }
export function useSwipe(change: (d: number) => void) {
  const start = useRef({ x: 0, y: 0 })
  return {
    onTouchStart: (e: React.TouchEvent) => {
      start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - start.current.x
      const dy = e.changedTouches[0].clientY - start.current.y
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        e.preventDefault()
        change(dx < 0 ? 1 : -1)
      }
    },
  }
}
export function download(name: string, data: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([data], { type }))
  const link = document.createElement('a')
  link.download = name
  link.href = url
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

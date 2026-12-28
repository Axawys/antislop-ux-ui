import { useLayoutEffect, useRef } from 'react'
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

// Keep focus inside the preview when a list is replaced by a detail screen.
export function useDetailFocus(item: string | undefined) {
  const root = useRef<HTMLElement>(null)
  const previous = useRef(item)
  useLayoutEffect(() => {
    const node = root.current!
    const from = previous.current
    previous.current = item
    if (item && !from) node.querySelector<HTMLButtonElement>('header button')?.focus()
    if (!item && from) {
      const row = Array.from(node.querySelectorAll<HTMLButtonElement>('[data-entry]')).find(
        (b) => b.dataset.entry === from,
      )
      const target = row ?? node.querySelector('button')
      target?.focus()
    }
  }, [item])
  return root
}

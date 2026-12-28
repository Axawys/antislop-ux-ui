import { useEffect } from 'react'
export function useGamepad(root: ShadowRoot | undefined, enabled: boolean) {
  useEffect(() => {
    if (!enabled || !root) return
    let frame = 0
    let pressed = -1
    function poll() {
      const gamepad = navigator.getGamepads?.().find(Boolean)
      const index = gamepad?.buttons.findIndex((b) => b.pressed) ?? -1
      if (index !== pressed && index >= 0 && !document.querySelector('dialog[open]')) {
        const buttons = Array.from(
          root!.querySelectorAll<HTMLButtonElement | HTMLInputElement>(
            'button:not(:disabled),input[type=range]',
          ),
        )
        const current = buttons.findIndex((b) => b === root!.activeElement)
        const active = buttons[current]
        if (index === 0) buttons[Math.max(current, 0)]?.click()
        if (active instanceof HTMLInputElement && (index === 14 || index === 15)) {
          if (index === 14) active.stepDown(5)
          else active.stepUp(5)
          active.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
        } else if (index >= 12 && index <= 15 && buttons.length) {
          const offset = index === 12 || index === 14 ? -1 : 1
          buttons[current < 0 ? 0 : (current + offset + buttons.length) % buttons.length]?.focus()
        }
      }
      pressed = index
      frame = requestAnimationFrame(poll)
    }
    poll()
    return () => cancelAnimationFrame(frame)
  }, [root, enabled])
}

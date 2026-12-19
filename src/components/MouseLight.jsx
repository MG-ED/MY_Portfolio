import { useEffect, useRef } from 'react'

const GLOW_TARGETS = '.about__card, .service-card, .portfolio-card, .certificate-card'

/**
 * Mouse light effect.
 *  1. A soft spotlight that follows the cursor (transform-only, rAF-eased).
 *  2. Per-card edge glow: sets --gx / --gy on the hovered card so its
 *     ::before radial highlight tracks the pointer.
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
function MouseLight() {
  const lightRef = useRef(null)

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const node = lightRef.current
    if (!canHover || reduced || !node) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let x = targetX
    let y = targetY
    let frame = 0
    let activeCard = null

    function tick() {
      x += (targetX - x) * 0.14
      y += (targetY - y) * 0.14
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      frame =
        Math.abs(targetX - x) > 0.3 || Math.abs(targetY - y) > 0.3
          ? requestAnimationFrame(tick)
          : 0
    }

    function handleMove(event) {
      targetX = event.clientX
      targetY = event.clientY
      node.classList.add('is-active')
      if (!frame) frame = requestAnimationFrame(tick)

      const card = event.target.closest?.(GLOW_TARGETS) ?? null
      if (card !== activeCard) activeCard = card
      if (card) {
        const rect = card.getBoundingClientRect()
        card.style.setProperty('--gx', `${event.clientX - rect.left}px`)
        card.style.setProperty('--gy', `${event.clientY - rect.top}px`)
      }
    }

    function handleLeave() {
      node.classList.remove('is-active')
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={lightRef} className="mouse-light" aria-hidden="true" />
}

export default MouseLight

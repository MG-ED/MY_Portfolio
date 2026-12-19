import { useEffect } from 'react'

/**
 * Writes the element's scroll offset to a --py custom property so CSS can
 * apply subtle parallax with transforms only. Skipped for reduced motion.
 */
export default function useParallax(ref) {
  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    function update() {
      frame = 0
      node.style.setProperty('--py', `${Math.min(window.scrollY, 900)}px`)
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [ref])
}

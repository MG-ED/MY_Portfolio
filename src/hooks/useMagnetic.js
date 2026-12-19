import { useEffect } from 'react'

/**
 * Magnetic pull for buttons: the element eases toward the cursor while
 * hovered. Fine-pointer devices only; skipped for reduced motion.
 */
export default function useMagnetic(ref, strength = 0.25) {
  useEffect(() => {
    const node = ref.current
    if (
      !node ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    function onMove(event) {
      const rect = node.getBoundingClientRect()
      const dx = (event.clientX - (rect.left + rect.width / 2)) * strength
      const dy = (event.clientY - (rect.top + rect.height / 2)) * strength
      node.style.setProperty('--mx', `${dx}px`)
      node.style.setProperty('--my', `${dy}px`)
    }
    function onLeave() {
      node.style.setProperty('--mx', '0px')
      node.style.setProperty('--my', '0px')
    }
    node.addEventListener('pointermove', onMove)
    node.addEventListener('pointerleave', onLeave)
    return () => {
      node.removeEventListener('pointermove', onMove)
      node.removeEventListener('pointerleave', onLeave)
    }
  }, [ref, strength])
}

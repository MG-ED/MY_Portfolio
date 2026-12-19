import { useRef } from 'react'
import useMagnetic from '../hooks/useMagnetic'

/**
 * Reusable CTA / link button.
 *
 * variant="solid" -> filled red CTA (nav CTA, hero CTA) — magnetic on hover
 * variant="link"   -> text link with a trailing icon (e.g. "Discover more")
 *
 * Renders an <a> when `href` is provided, otherwise a <button>.
 */
function Button({
  children,
  href,
  onClick,
  variant = 'solid',
  icon = null,
  className = '',
  ...rest
}) {
  const ref = useRef(null)
  useMagnetic(ref, variant === 'solid' ? 0.25 : 0)
  const classes = ['btn', `btn--${variant}`, className].filter(Boolean).join(' ')

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} onClick={onClick} {...rest}>
        <span>{children}</span>
        {icon}
      </a>
    )
  }

  return (
    <button ref={ref} type="button" className={classes} onClick={onClick} {...rest}>
      <span>{children}</span>
      {icon}
    </button>
  )
}

export default Button
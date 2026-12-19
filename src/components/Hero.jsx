import { useEffect, useRef } from 'react'
import photographerImg from '../assets/photographer.png'

/**
 * Put your own profile URLs here. An empty url shows a dimmed,
 * non-clickable icon until you add it.
 */
const SOCIALS = [
  { label: 'Facebook', url: 'https://www.facebook.com/edison.estrabela.395' },
  { label: 'LinkedIn', url: '' }, // e.g. 'https://www.linkedin.com/in/your-name'
  { label: 'GitHub', url: 'https://github.com/MG-ED' },
]

const ICONS = {
  Facebook: (
    <path d="M14 8.5V6.9c0-.8.2-1.2 1.3-1.2H17V3h-2.4C11.9 3 10.7 4.5 10.7 6.7v1.8H8.5V11.5h2.2V21H14v-9.5h2.6l.4-3H14z" />
  ),
  LinkedIn: (
    <path d="M4.5 9h3.3v10.5H4.5V9zM6.15 3.8a1.9 1.9 0 110 3.8 1.9 1.9 0 010-3.8zM9.9 9h3.15v1.45h.05c.45-.85 1.55-1.75 3.2-1.75 3.4 0 4 2.2 4 5.1v5.7h-3.3v-5c0-1.2 0-2.7-1.65-2.7s-1.9 1.3-1.9 2.6v5.1H9.9V9z" />
  ),
  GitHub: (
    <path d="M12 2.5a9.5 9.5 0 00-3 18.5c.5.1.65-.2.65-.45v-1.7c-2.65.6-3.2-1.1-3.2-1.1-.45-1.1-1.05-1.4-1.05-1.4-.85-.6.1-.6.1-.6.95.05 1.45 1 1.45 1 .85 1.45 2.2 1.05 2.75.8.1-.6.35-1.05.6-1.3-2.1-.25-4.3-1.05-4.3-4.7 0-1.05.35-1.9 1-2.55-.1-.25-.45-1.2.1-2.5 0 0 .8-.25 2.6 1a9 9 0 014.7 0c1.8-1.25 2.6-1 2.6-1 .55 1.3.2 2.25.1 2.5.6.65 1 1.5 1 2.55 0 3.65-2.2 4.45-4.3 4.7.35.3.65.9.65 1.8v2.65c0 .25.15.55.65.45A9.5 9.5 0 0012 2.5z" />
  ),
}

// Styles live here so this component is fully self-contained.
const HERO_SOCIAL_CSS = `
.hero__socials {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
  opacity: 0;
  animation: fade-up 0.7s 0.55s var(--ease-out) forwards;
}
.hero__socials-label {
  margin-right: 6px;
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}
.hero__social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border-subtle);
  border-radius: 50%;
  color: var(--text-primary);
  transition:
    border-color 0.3s var(--ease-out),
    color 0.3s var(--ease-out),
    transform 0.3s var(--ease-out);
}
.hero__social {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.hero__social svg {
  transition: transform 0.45s var(--ease-out);
}
a.hero__social::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: 50%;
  background: var(--accent);
  transform: scale(0);
  transform-origin: 50% 100%;
  transition: transform 0.45s var(--ease-out);
}
a.hero__social:hover,
a.hero__social:focus-visible {
  border-color: var(--accent);
  color: var(--text-primary);
  transform: translateY(-4px);
}
a.hero__social:hover::before,
a.hero__social:focus-visible::before {
  transform: scale(1);
}
a.hero__social:hover svg,
a.hero__social:focus-visible svg {
  transform: scale(1.12) rotate(-6deg);
}
a.hero__social:active {
  transform: translateY(-1px) scale(0.95);
}
.hero__social.is-empty {
  opacity: 0.45;
  cursor: default;
}
`

function Hero() {
  const visualRef = useRef(null)

  // Subtle parallax: writes scroll offset to --py (used by index.css).
  useEffect(() => {
    const node = visualRef.current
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
  }, [])

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <style>{HERO_SOCIAL_CSS}</style>

      <div className="hero__content">
        <h1 className="hero__title">
          Make your
          <br />
          <span className="hero__title--highlight">Real Website</span>
          <br />
          Ideas into
        </h1>

        <div className="hero__text">
          <p className="hero__cta">FrontEnd Developer</p>
          <p className="hero__cta">UI/UX Designer</p>
        </div>

        <div className="hero__socials">
          <span className="hero__socials-label">Find me</span>
          {SOCIALS.map(({ label, url }) => {
            const icon = (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                {ICONS[label]}
              </svg>
            )
            return url ? (
              <a
                key={label}
                href={url}
                className="hero__social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                title={label}
              >
                {icon}
              </a>
            ) : (
              <span
                key={label}
                className="hero__social is-empty"
                aria-disabled="true"
                title={`${label} link coming soon`}
              >
                {icon}
              </span>
            )
          })}
        </div>
      </div>

      <div className="hero__visual" ref={visualRef}>
        <div className="hero__bg-shape" aria-hidden="true" />

        <div className="hero__portrait">
          <img
            src={photographerImg}
            alt="Portrait of Edison Estrabela, photographer, set against a dark studio background"
            className="hero__image"
          />
          <div className="hero__portrait-overlay" aria-hidden="true" />
          <p className="hero__portrait-name">
            Edison
            <br />
            Estrabela
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
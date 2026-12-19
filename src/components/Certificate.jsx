import { useEffect, useState } from 'react'
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react'
import Reveal from './Reveal'

const CATEGORIES = ['Frontend Development', 'AI Automation', 'Game Development']
const FRONTEND_CERTIFICATES = [
  { title: 'Front-end for Beginners', image: '/certificates/frontend-beginners.jpg' },
  { title: 'JavaScript Intermediate', image: '/certificates/javascript-intermediate.jpg' },
  { title: 'Web Development', image: '/certificates/web-development.jpg' },
]

function Certificate() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeCertificate = FRONTEND_CERTIFICATES[activeIndex]
  const showPrevious = () => setActiveIndex((index) => (index - 1 + FRONTEND_CERTIFICATES.length) % FRONTEND_CERTIFICATES.length)
  const showNext = () => setActiveIndex((index) => (index + 1) % FRONTEND_CERTIFICATES.length)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <section id="certificate" className="certificate" aria-labelledby="certificate-heading">
      <Reveal className="section-head">
        <p className="section-eyebrow">Certificate</p>
        <h2 id="certificate-heading" className="section-title">
          Certifications
        </h2>
        <p className="section-text">Certificates earned across development and technology.</p>
      </Reveal>

      <div className="certificate__grid">
        {CATEGORIES.map((title, i) => (
          <Reveal
            as="article"
            className="certificate-card"
            key={title}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="certificate-card__icon">
              <Award size={20} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="certificate-card__title">{title}</h3>
            {i === 0 ? (
              <button
                className="certificate-card__preview"
                type="button"
                onClick={() => { setActiveIndex(0); setIsOpen(true) }}
                aria-label="View Frontend Development certificates, 3 certificates"
              >
                <img src={FRONTEND_CERTIFICATES[0].image} alt="Front-end for Beginners certificate" />
                <span className="certificate-card__count">1 / {FRONTEND_CERTIFICATES.length}</span>
                <span className="certificate-card__open">View certificates</span>
              </button>
            ) : (
              <div className="certificate-card__placeholder">
                <span>Soon to Upload</span>
              </div>
            )}
          </Reveal>
        ))}
      </div>

      {isOpen && (
        <div
          className="certificate-viewer"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false) }}
        >
          <div className="certificate-viewer__dialog" role="dialog" aria-modal="true" aria-label="Frontend Development certificates">
            <button className="certificate-viewer__close" type="button" onClick={() => setIsOpen(false)} aria-label="Close certificate viewer">
              <X size={22} aria-hidden="true" />
            </button>
            <div className="certificate-viewer__image-wrap">
              <img className="certificate-viewer__image" src={activeCertificate.image} alt={`${activeCertificate.title} certificate`} />
              <button className="certificate-viewer__arrow certificate-viewer__arrow--left" type="button" onClick={showPrevious} aria-label="Previous certificate">
                <ChevronLeft size={28} aria-hidden="true" />
              </button>
              <button className="certificate-viewer__arrow certificate-viewer__arrow--right" type="button" onClick={showNext} aria-label="Next certificate">
                <ChevronRight size={28} aria-hidden="true" />
              </button>
            </div>
            <div className="certificate-viewer__caption">
              <h3>{activeCertificate.title}</h3>
              <span>{activeIndex + 1} / {FRONTEND_CERTIFICATES.length}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Certificate

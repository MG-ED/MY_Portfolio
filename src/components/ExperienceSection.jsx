import { useEffect, useState } from 'react'
import { AlertTriangle, Download, X } from 'lucide-react'
import Button from './Button'

function ExperienceSection() {
  const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false)

  useEffect(() => {
    if (!isMaintenanceOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMaintenanceOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isMaintenanceOpen])

  return (
    <section className="experience" aria-labelledby="experience-heading">
      <div className="experience__col">
        <h2 id="experience-heading" className="experience__title">
          Hi, I&rsquo;m
          <br />
          Edison Estrabela
        </h2>
      </div>

      <div className="experience__col experience__col--body">
        <p className="experience__text">
          Frontend developer and UI/UX designer. I turn ideas into clean, responsive
          interfaces — blending thoughtful UI/UX design with solid frontend code, one
          component at a time.
        </p>

        <Button
          onClick={() => setIsMaintenanceOpen(true)}
          variant="solid"
          className="experience__link"
          icon={<Download size={15} strokeWidth={2.25} aria-hidden="true" />}
        >
          Download resume
        </Button>
      </div>

      {isMaintenanceOpen && (
        <div
          className="resume-notice"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setIsMaintenanceOpen(false) }}
        >
          <div
            className="resume-notice__dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="resume-notice-title"
            aria-describedby="resume-notice-message"
          >
            <button
              className="resume-notice__close"
              type="button"
              onClick={() => setIsMaintenanceOpen(false)}
              aria-label="Close warning"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <span className="resume-notice__icon"><AlertTriangle size={22} aria-hidden="true" /></span>
            <p className="section-eyebrow">Notice</p>
            <h2 className="resume-notice__title" id="resume-notice-title">Resume unavailable</h2>
            <p className="resume-notice__message" id="resume-notice-message">
              This is not available due to maintenance.
            </p>
            <button
              className="btn btn--solid resume-notice__okay"
              type="button"
              onClick={() => setIsMaintenanceOpen(false)}
            >
              <span>Okay</span>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default ExperienceSection

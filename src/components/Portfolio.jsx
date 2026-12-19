import { useState } from 'react'
import { ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import Reveal from './Reveal'

const DESIGNS = [
  {
    title: 'MyCafe',
    url: 'https://www.figma.com/design/S2Yx3OPf5j64sP3X9C6bxp/Untitled?t=j1Ttx42wDhiatjtt-1',
  },
  {
    title: 'Trike Tariff Checker',
    url: 'https://www.figma.com/design/pMPjckn1JU7SENw9sl1fav/TrikeTariffChecker?t=j1Ttx42wDhiatjtt-1',
  },
  {
    title: 'ENGRAM',
    url: 'https://www.figma.com/design/JV6i6K0pROuDJ8R0aXzpLe/ENGRAM?t=j1Ttx42wDhiatjtt-1',
    image: '/designs/engram.jpg',
  },
  {
    title: 'Penny Juice',
    url: 'https://www.figma.com/design/PvvBVcybF9POZ3mdJV6OvD/PENNY-JUICE?t=j1Ttx42wDhiatjtt-1',
  },
]

const FRONTEND_PROJECTS = [
  {
    title: 'Trike Tariff Checker',
    url: 'https://triketariffchecker0.vercel.app/',
    type: 'web',
  },
  {
    title: 'Quantix',
    type: 'desktop',
  },
]

const OTHER_CATEGORIES = ['Game Development']

function getFigmaEmbedUrl(url) {
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`
}

function Portfolio() {
  const [activeDesign, setActiveDesign] = useState(0)
  const [activeFrontend, setActiveFrontend] = useState(0)
  const [showQuantixNotice, setShowQuantixNotice] = useState(false)
  const design = DESIGNS[activeDesign]
  const frontendProject = FRONTEND_PROJECTS[activeFrontend]
  const showPrevious = () => setActiveDesign((index) => (index - 1 + DESIGNS.length) % DESIGNS.length)
  const showNext = () => setActiveDesign((index) => (index + 1) % DESIGNS.length)
  const showPreviousFrontend = () => {
    setActiveFrontend((index) => (index - 1 + FRONTEND_PROJECTS.length) % FRONTEND_PROJECTS.length)
    setShowQuantixNotice(false)
  }
  const showNextFrontend = () => {
    setActiveFrontend((index) => (index + 1) % FRONTEND_PROJECTS.length)
    setShowQuantixNotice(false)
  }

  return (
    <section id="portfolio" className="portfolio" aria-labelledby="portfolio-heading">
      <Reveal className="section-head">
        <p className="section-eyebrow">Portfolio</p>
        <h2 id="portfolio-heading" className="section-title">
          Selected work
        </h2>
        <p className="section-text">
          Explore UI/UX concepts and project work.
        </p>
      </Reveal>

      <div className="portfolio__grid">
        <Reveal as="article" className="portfolio-card portfolio-card--design">
          <h3 className="portfolio-card__title">UI/UX Design</h3>
          <div className="portfolio-card__preview">
            {design.image ? (
              <img src={design.image} alt={`${design.title} design overview`} />
            ) : (
              <iframe
                key={design.title}
                src={getFigmaEmbedUrl(design.url)}
                title={`${design.title} Figma design preview`}
                loading="lazy"
                allowFullScreen
              />
            )}
            <span className="portfolio-card__counter" aria-live="polite">
              {activeDesign + 1} / {DESIGNS.length} · {design.title}
            </span>
            <button
              className="portfolio-card__arrow portfolio-card__arrow--previous"
              type="button"
              onClick={showPrevious}
              aria-label="Previous design"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              className="portfolio-card__arrow portfolio-card__arrow--next"
              type="button"
              onClick={showNext}
              aria-label="Next design"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <a
            className="btn btn--solid portfolio-card__view-design"
            href={design.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>View Design</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal as="article" className="portfolio-card portfolio-card--design">
          <h3 className="portfolio-card__title">Frontend Development</h3>
          <div className="portfolio-card__preview">
            {frontendProject.type === 'web' ? (
              <a
                className="portfolio-card__destination portfolio-card__destination--live"
                href={frontendProject.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${frontendProject.title} live website in a new tab`}
              >
                <iframe
                  key={frontendProject.title}
                  src={frontendProject.url}
                  title={`${frontendProject.title} live preview`}
                  loading="lazy"
                  scrolling="no"
                  tabIndex={-1}
                />
              </a>
            ) : (
              <button
                className="portfolio-card__destination portfolio-card__destination--desktop"
                type="button"
                onClick={() => setShowQuantixNotice(true)}
                aria-label="Quantix desktop app is still in development"
              >
                <div className="portfolio-card__quantix" aria-hidden="true">
                  <img className="portfolio-card__quantix-mark" src="/designs/quantix-mark-256.png" alt="" />
                  <strong>QUANTIX</strong>
                  <span>Desktop application</span>
                  <span className="portfolio-card__quantix-platform">WINDOWS · x64</span>
                </div>
              </button>
            )}
            <span className="portfolio-card__counter" aria-live="polite">
              {activeFrontend + 1} / {FRONTEND_PROJECTS.length} · {frontendProject.title}
            </span>
            <button
              className="portfolio-card__arrow portfolio-card__arrow--previous"
              type="button"
              onClick={showPreviousFrontend}
              aria-label="Previous frontend project"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              className="portfolio-card__arrow portfolio-card__arrow--next"
              type="button"
              onClick={showNextFrontend}
              aria-label="Next frontend project"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          {frontendProject.type === 'desktop' && (
            <button
              className="btn btn--solid portfolio-card__view-design"
              type="button"
              onClick={() => setShowQuantixNotice(true)}
            >
              <span>Download Quantix</span>
              <ArrowDownToLine size={16} aria-hidden="true" />
            </button>
          )}
          {showQuantixNotice && frontendProject.type === 'desktop' && (
            <p className="portfolio-card__availability" role="status">
              Sorry, the Quantix desktop app isn&rsquo;t available yet. It&rsquo;s still in development.
            </p>
          )}
        </Reveal>

        {OTHER_CATEGORIES.map((title, i) => (
          <Reveal
            as="article"
            className="portfolio-card"
            key={title}
            style={{ animationDelay: `${(i + 1) * 0.08}s` }}
          >
            <h3 className="portfolio-card__title">{title}</h3>
            <div className="portfolio-card__placeholder">
              <ImageIcon size={26} strokeWidth={1.5} aria-hidden="true" />
              <span>Soon to Upload</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Portfolio

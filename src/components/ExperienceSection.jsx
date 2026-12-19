import { Download } from 'lucide-react'
import Button from './Button'

// Put your resume PDF in the project's `public` folder with exactly this
// file name (or change the name here to match your file).
const RESUME_FILE = 'Edison_Estrabela_Resume.pdf'

function ExperienceSection() {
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
          href={`${import.meta.env.BASE_URL}${RESUME_FILE}`}
          download={RESUME_FILE}
          variant="solid"
          className="experience__link"
          icon={<Download size={15} strokeWidth={2.25} aria-hidden="true" />}
        >
          Download resume
        </Button>
      </div>
    </section>
  )
}

export default ExperienceSection
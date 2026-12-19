const ANSWERS = [
  {
    id: 'bio',
    terms: ['who is edison', 'about edison', 'what do you do', 'what does he do', 'frontend developer', 'front end developer', 'ui/ux designer', 'designer'],
    answer: 'Edison Estrabela is a frontend developer and UI/UX designer. His portfolio focuses on responsive interfaces, frontend implementation, and design work.',
  },
  {
    id: 'skills',
    terms: ['stack', 'tech', 'technology', 'technologies', 'framework', 'frameworks', 'coding', 'code', 'programming', 'language', 'languages', 'html', 'css', 'javascript', 'react', 'next.js', 'react native', 'vs code', 'vscode', 'tools'],
    answer: 'Edison’s portfolio lists HTML, CSS, and JavaScript as programming fundamentals, and React, React Native, and Next.js among the frameworks and technologies he is learning and using. He uses Visual Studio Code as his main development environment.',
  },
  {
    id: 'learning',
    terms: ['learning', 'studying', 'currently learning', 'improve', 'improving', 'learn'],
    answer: 'Edison is currently learning more JavaScript, AI automation, n8n, and game development with Godot.',
  },
  {
    id: 'trike',
    terms: ['trike', 'tariff', 'fare', 'tricycle'],
    answer: 'Trike Tariff Checker is one of Edison’s frontend projects. You can open the live site here: https://triketariffchecker0.vercel.app/',
  },
  {
    id: 'quantix',
    terms: ['quantix', 'desktop app', 'desktop application', 'download app', 'windows app'],
    answer: 'Quantix is Edison’s Windows x64 desktop app project. The app is still in development, so it isn’t available to download yet.',
  },
  {
    id: 'projects',
    terms: ['project', 'projects', 'portfolio', 'work', 'built', 'made', 'created', 'designs'],
    answer: 'Edison’s portfolio features the MyCafe, Trike Tariff Checker, ENGRAM, and Penny Juice projects. The UI/UX designs can be browsed in the Selected Work section; Trike Tariff Checker also has a live website. Quantix is a desktop app still in development.',
  },
  {
    id: 'design',
    terms: ['ui/ux', 'ui ux', 'design', 'figma', 'wireframe', 'interface', 'user experience'],
    answer: 'Edison works on UI/UX design, including website and app interfaces, wireframes, responsive concepts, and user experience improvements. His portfolio includes MyCafe, ENGRAM, and Penny Juice designs, along with Trike Tariff Checker.',
  },
  {
    id: 'services',
    terms: ['service', 'services', 'offer', 'hire', 'available for', 'freelance', 'help with'],
    answer: 'Edison’s listed services include UI/UX design, frontend development, and frontend implementation. Game development and AI automation are marked as areas in progress.',
  },
  {
    id: 'certificates',
    terms: ['certificate', 'certificates', 'certification', 'certifications', 'course', 'courses'],
    answer: 'The portfolio lists three certificates: Front-end for Beginners, JavaScript Intermediate, and Web Development.',
  },
  {
    id: 'experience',
    terms: ['experience', 'job', 'jobs', 'employment', 'company', 'career', 'background'],
    answer: 'Edison describes himself as a frontend developer and UI/UX designer. The portfolio doesn’t list employment history or specific past roles.',
  },
  {
    id: 'contact',
    terms: ['contact', 'reach', 'email', 'message', 'github', 'facebook', 'linkedin'],
    answer: 'You can use the Contact Me button on the portfolio. Edison also links to GitHub and Facebook in the hero section.',
  },
  {
    id: 'resume',
    terms: ['resume', 'résumé', 'cv', 'curriculum vitae'],
    answer: 'There is a Download Resume link in the introduction section of Edison’s portfolio.',
  },
]

const GREETING_TERMS = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening']
const STOP_WORDS = new Set(['what', 'which', 'who', 'where', 'when', 'why', 'how', 'does', 'do', 'did', 'is', 'are', 'the', 'a', 'an', 'i', 'you', 'he', 'she', 'his', 'her', 'your', 'my', 'and', 'or', 'about', 'tell', 'me', 'please', 'can', 'could', 'would', 'of', 'for', 'to', 'in', 'on', 'with', 'use', 'uses'])

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9.+/#\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function answerPortfolioQuestion(question) {
  const query = normalize(question)
  if (!query) return 'Type a question and I’ll look for the answer in Edison’s portfolio.'
  if (GREETING_TERMS.some((greeting) => query === greeting || query.startsWith(`${greeting} `))) {
    return 'Hi! Ask me about Edison’s skills, projects, services, certificates, or what he’s learning.'
  }

  const queryWords = query.split(' ').filter((word) => word.length > 1 && !STOP_WORDS.has(word))
  let bestAnswer = null
  let bestScore = 0

  for (const entry of ANSWERS) {
    let score = 0
    for (const term of entry.terms) {
      const normalizedTerm = normalize(term)
      if (query.includes(normalizedTerm)) score += normalizedTerm.includes(' ') ? 3 : 2
      else if (!normalizedTerm.includes(' ')) {
        score += queryWords.filter((word) => word === normalizedTerm || (word.length > 4 && normalizedTerm.startsWith(word))).length
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestAnswer = entry.answer
    }
  }

  if (bestAnswer && bestScore > 0) return bestAnswer
  return 'I couldn’t find that detail in Edison’s portfolio. I can help with his skills, projects, services, certificates, and current learning.'
}

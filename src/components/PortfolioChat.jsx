import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import photographerImg from '../assets/photographer.png'
import { answerPortfolioQuestion } from '../lib/portfolioChat'

const STARTER_QUESTIONS = [
  'What stack do you use?',
  'What projects have you made?',
  'What are you learning now?',
]

function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I can answer questions about Edison’s skills, projects, services, and certificates.',
    },
  ])
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isOpen])

  useEffect(() => {
    if (!isOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const sendQuestion = (value = question) => {
    const text = value.trim()
    if (!text) return
    setMessages((current) => [
      ...current,
      { role: 'user', text },
      { role: 'assistant', text: answerPortfolioQuestion(text) },
    ])
    setQuestion('')
  }

  return (
    <div className="portfolio-chat">
      {isOpen && (
        <section className="portfolio-chat__panel" role="dialog" aria-label="Ask about Edison">
          <header className="portfolio-chat__header">
            <img src={photographerImg} alt="" className="portfolio-chat__avatar" />
            <div className="portfolio-chat__identity">
              <strong>Ask about Edison</strong>
              <span>Portfolio assistant</span>
            </div>
            <button
              className="portfolio-chat__close"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={19} aria-hidden="true" />
            </button>
          </header>

          <div className="portfolio-chat__messages" aria-live="polite" aria-relevant="additions text">
            {messages.map((message, index) => (
              <p className={`portfolio-chat__message portfolio-chat__message--${message.role}`} key={`${index}-${message.role}`}>
                {message.text}
              </p>
            ))}
            {messages.length === 1 && (
              <div className="portfolio-chat__suggestions" aria-label="Suggested questions">
                {STARTER_QUESTIONS.map((starter) => (
                  <button key={starter} type="button" onClick={() => sendQuestion(starter)}>
                    {starter}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            className="portfolio-chat__form"
            onSubmit={(event) => { event.preventDefault(); sendQuestion() }}
          >
            <label className="sr-only" htmlFor="portfolio-chat-input">Ask a question about Edison</label>
            <input
              id="portfolio-chat-input"
              ref={inputRef}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about Edison’s portfolio…"
              autoComplete="off"
            />
            <button type="submit" disabled={!question.trim()} aria-label="Send question">
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {!isOpen && (
        <button
          className="portfolio-chat__launcher"
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={false}
          aria-label="Chat with Edison"
        >
          <span className="portfolio-chat__launcher-mark">
            <img src={photographerImg} alt="" />
            <MessageCircle size={13} aria-hidden="true" />
          </span>
          <span>Chat</span>
        </button>
      )}
    </div>
  )
}

export default PortfolioChat

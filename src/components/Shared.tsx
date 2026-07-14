import { ReactNode, useEffect, useId, useState } from 'react'
import { sourceById, sources } from '../content/sources'

export function Cite({ ids }: { ids: string[] }) {
  const valid = ids.filter((id) => sourceById[id])
  if (!valid.length) return null
  return (
    <span className="citations" aria-label="Sources">
      {valid.map((id) => {
        const n = sources.findIndex((source) => source.id === id) + 1
        return (
          <a key={id} href={`#/sources?source=${encodeURIComponent(id)}`} title={sourceById[id].short} aria-label={`Source ${n}: ${sourceById[id].short}`}>
            {n}
          </a>
        )
      })}
    </span>
  )
}

export function PageTitle({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: ReactNode; children?: ReactNode }) {
  return (
    <header className="page-title reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="lede">{intro}</div>
      {children}
    </header>
  )
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: ReactNode }) {
  return (
    <header className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {intro && <div className="section-intro">{intro}</div>}
    </header>
  )
}

export function DepthSwitch({ value, onChange }: { value: 'quick' | 'deeper'; onChange: (value: 'quick' | 'deeper') => void }) {
  return (
    <div className="segmented" role="group" aria-label="Choose detail level">
      <button type="button" className={value === 'quick' ? 'active' : ''} aria-pressed={value === 'quick'} onClick={() => onChange('quick')}>
        Quick version
      </button>
      <button type="button" className={value === 'deeper' ? 'active' : ''} aria-pressed={value === 'deeper'} onClick={() => onChange('deeper')}>
        Go deeper
      </button>
    </div>
  )
}

export function Callout({ tone = 'blue', title, children, icon }: { tone?: 'blue' | 'green' | 'orange' | 'purple' | 'red'; title: string; children: ReactNode; icon?: string }) {
  return (
    <aside className={`callout ${tone}`}>
      <div className="callout-icon" aria-hidden="true">{icon ?? 'i'}</div>
      <div>
        <h3>{title}</h3>
        <div>{children}</div>
      </div>
    </aside>
  )
}

export function Accordion({ title, children, open = false, className = '' }: { title: ReactNode; children: ReactNode; open?: boolean; className?: string }) {
  return (
    <details className={`accordion ${className}`} open={open}>
      <summary>{title}<span aria-hidden="true" className="chevron">⌄</span></summary>
      <div className="accordion-body">{children}</div>
    </details>
  )
}

export function Tag({ children, tone = 'neutral' }: { children: ReactNode; tone?: string }) {
  return <span className={`tag ${tone}`}>{children}</span>
}

export function Quiz({ questions }: { questions: Array<{ q: string; options: string[]; correct: number; feedback: string; sourceIds: string[] }> }) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const baseId = useId()
  return (
    <div className="quiz-list">
      {questions.map((item, questionIndex) => {
        const chosen = answers[questionIndex]
        return (
          <fieldset className="quiz-card" key={item.q}>
            <legend>{item.q}</legend>
            <div className="quiz-options">
              {item.options.map((option, optionIndex) => (
                <label key={option} className={chosen === optionIndex ? 'chosen' : ''}>
                  <input
                    type="radio"
                    name={`${baseId}-${questionIndex}`}
                    checked={chosen === optionIndex}
                    onChange={() => setAnswers((old) => ({ ...old, [questionIndex]: optionIndex }))}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {chosen !== undefined && (
              <div className={`quiz-feedback ${chosen === item.correct ? 'correct' : 'try'}`} role="status">
                <strong>{chosen === item.correct ? 'That’s it.' : 'Not quite.'}</strong> {item.feedback} <Cite ids={item.sourceIds} />
              </div>
            )}
          </fieldset>
        )
      })}
    </div>
  )
}

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      document.body.append(area)
      area.select()
      document.execCommand('copy')
      area.remove()
      setCopied(true)
    }
  }
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])
  return <button type="button" className="copy-button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
}

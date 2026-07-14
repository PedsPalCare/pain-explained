import { useEffect, useRef, useState } from 'react'
import { myths, quizQuestions } from '../../content/siteContent'
import { Accordion, Callout, Cite, PageTitle, Quiz, SectionHeading, Tag } from '../Shared'

function HeroVisual() {
  return (
    <figure className="hero-visual">
      <svg viewBox="0 0 520 500" role="img" aria-labelledby="heroVisualTitle heroVisualDesc">
        <title id="heroVisualTitle">A calm map of the body, spinal cord, and brain</title>
        <desc id="heroVisualDesc">An original abstract illustration shows orange input from the hand, red signals traveling toward the spinal cord and brain, and blue signals traveling downward.</desc>
        <defs>
          <linearGradient id="bodyFill" x1="0" x2="1"><stop offset="0" stopColor="var(--surface-strong)"/><stop offset="1" stopColor="var(--surface)"/></linearGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="10"/></filter>
        </defs>
        <circle className="visual-orbit orbit-one" cx="266" cy="228" r="202" />
        <circle className="visual-orbit orbit-two" cx="266" cy="228" r="148" />
        <path className="visual-body" d="M306 115c-8-45-61-66-97-38-30 24-32 73-5 101 9 9 15 23 16 37l3 40c2 23-8 44-25 59l-57 48c-13 11-12 31 2 41 10 8 24 7 34-1l79-62c19-15 31-37 34-61l8-67c2-17 12-31 24-42 15-14 20-36 13-55-5-14-15-25-29-30z" fill="url(#bodyFill)" />
        <path className="visual-spine" d="M264 168c-13 37-9 76 4 113 8 23 6 49-6 70" />
        <path className="visual-arm" d="M236 263c-28 31-66 55-107 63-21 4-39-10-39-31" />
        <path className="signal-path ascending" d="M90 294c46 2 89-11 125-38 22-16 41-37 48-65 6-22 17-40 34-53" />
        <path className="signal-path descending" d="M315 143c-26 20-35 53-41 84-6 29-19 57-42 77" />
        <circle className="pulse-dot orange" cx="92" cy="294" r="11" />
        <circle className="pulse-dot red" cx="263" cy="193" r="9" />
        <circle className="pulse-dot blue" cx="288" cy="201" r="8" />
        <g className="brain-shape">
          <path d="M273 89c10-22 42-25 55-5 22-6 42 13 37 35 18 10 18 38-1 48-3 20-27 31-44 20-14 13-40 4-41-16-23-5-27-36-8-47-8-12-7-25 2-35z" />
          <path d="M294 102c10 5 13 15 10 27m28-37c-8 8-10 18-5 29m-40 30c12-8 23-8 34 0m15-18c8 7 9 17 4 26" />
        </g>
        <g className="visual-label label-input"><rect x="39" y="337" width="115" height="38" rx="19"/><text x="96" y="361" textAnchor="middle">body input</text></g>
        <g className="visual-label label-up"><rect x="161" y="119" width="92" height="38" rx="19"/><text x="207" y="143" textAnchor="middle">signals ↑</text></g>
        <g className="visual-label label-down"><rect x="323" y="220" width="105" height="38" rx="19"/><text x="375" y="244" textAnchor="middle">modulation ↓</text></g>
      </svg>
      <figcaption>One connected system. Many possible influences. No single “pain center.” <Cite ids={['BASBAUM2009', 'KUNER2017']} /></figcaption>
    </figure>
  )
}

export function HomePage() {
  const [summaryOpen, setSummaryOpen] = useState(false)
  const summaryRef = useRef<HTMLElement>(null)
  const summaryButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    if (summaryOpen) summaryRef.current?.querySelector<HTMLElement>('button')?.focus()
    else if (wasOpen.current) summaryButtonRef.current?.focus()
    wasOpen.current = summaryOpen
  }, [summaryOpen])

  useEffect(() => {
    if (!summaryOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setSummaryOpen(false) }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [summaryOpen])

  return (
    <>
      <section className="home-hero full-bleed">
        <div className="hero-copy">
          <div className="hero-kicker"><span aria-hidden="true">✦</span> A teen-first draft · co-design review still ahead</div>
          <h1>Your pain is real.<br/><em>Let’s make it make more sense.</em></h1>
          <p>Pain can affect your body, brain, sleep, mood, school, and relationships—all at once. That does not make it imagined. Understanding what may be happening can give you more useful questions and more ways to respond. <Cite ids={['RAJA2020', 'WHO2020']} /></p>
          <div className="hero-actions">
            <button ref={summaryButtonRef} type="button" className="button primary" aria-expanded={summaryOpen} aria-controls="sixty-second-summary" onClick={() => setSummaryOpen(true)}>Explain it in 60 seconds</button>
            <a className="button secondary" href="#/signal">Follow the science <span aria-hidden="true">→</span></a>
          </div>
          <a className="new-symptoms-link" href="#/safety"><span aria-hidden="true">＋</span> New or suddenly worse symptoms?</a>
        </div>
        <HeroVisual />
      </section>

      {summaryOpen && (
        <section id="sixty-second-summary" ref={summaryRef} className="sixty-second reveal" aria-labelledby="sixty-second-title">
          <div className="sixty-number" aria-hidden="true">60</div>
          <div>
            <div className="summary-heading"><p className="eyebrow">Pain in one minute</p><button className="icon-button" aria-label="Close 60-second summary" onClick={() => setSummaryOpen(false)}>×</button></div>
            <h2 id="sixty-second-title">The short version</h2>
            <ol className="minute-list">
              <li><strong>Pain is an experience.</strong> Nociception is the nervous system’s encoding of possible threat. They are connected—not identical. <Cite ids={['IASP']} /></li>
              <li><strong>Pain is protection, not a damage meter.</strong> Its intensity can be shaped by tissue input, nerve changes, context, sleep, attention, stress, and past learning. <Cite ids={['RAJA2020', 'BASBAUM2009']} /></li>
              <li><strong>Persistent pain can have several routes.</strong> Ongoing disease, nerve injury, sensitization, changed modulation, and whole-life feedback loops can overlap. <Cite ids={['WHO2020', 'WOOLF2011']} /></li>
              <li><strong>Treatment is usually a toolbox.</strong> It may include disease treatment, rehabilitation, pain skills, sleep and school support, medication, or specialist care—matched to you. <Cite ids={['WHO2020']} /></li>
              <li><strong>Function and pain relief can both matter.</strong> Rebuilding life is not giving up on feeling better. Progress is not always fast or straight. <Cite ids={['WHO2020', 'IIPT2022']} /></li>
            </ol>
            <div className="summary-actions"><a className="button primary" href="#/pain-basics">Take the 3-minute tour</a><a className="text-link" href="#/types">Compare pain types →</a></div>
          </div>
        </section>
      )}

      <section className="route-section">
        <SectionHeading eyebrow="Choose your route" title="Start with what you need today" intro="There is no right order. You can skim now and go deeper later." />
        <div className="route-grid">
          <a className="route-card coral" href="#/pain-basics">
            <span className="route-time">about 3 min</span><span className="route-icon" aria-hidden="true">◎</span>
            <h3>Explain pain simply</h3><p>The difference between pain, nociception, and injury—with myths checked.</p><span className="card-arrow" aria-hidden="true">→</span>
          </a>
          <a className="route-card purple" href="#/signal">
            <span className="route-time">interactive</span><span className="route-icon" aria-hidden="true">⌁</span>
            <h3>Take me through the science</h3><p>Tap through the pathway from body input to brain networks and back down.</p><span className="card-arrow" aria-hidden="true">→</span>
          </a>
          <a className="route-card green" href="#/treatment">
            <span className="route-time">filterable</span><span className="route-icon" aria-hidden="true">✣</span>
            <h3>Show me what can help</h3><p>Explore what each treatment targets, what evidence says, and why a team may say “not right now.”</p><span className="card-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="home-truths full-bleed">
        <div className="truths-copy">
          <p className="eyebrow">Keep these with you</p>
          <h2>Three truths about pain</h2>
          <div className="truth-list">
            <div><span>01</span><p><strong>Your report matters.</strong> You are the only person who can describe your experience from the inside.</p></div>
            <div><span>02</span><p><strong>“Biopsychosocial” is not code for fake.</strong> It means biology, thoughts and emotions, and life context affect one another.</p></div>
            <div><span>03</span><p><strong>New symptoms still count.</strong> Having chronic pain does not prevent a new illness or injury.</p></div>
          </div>
          <p className="truth-cite"><Cite ids={['IASP', 'WHO2020']} /></p>
        </div>
        <blockquote>
          <span aria-hidden="true">“</span>
          <p>Working on function does not mean anyone has stopped caring about pain relief.</p>
          <footer>Both can be goals.</footer>
        </blockquote>
      </section>

      <section className="education-note">
        <Callout tone="blue" title="This guide teaches—it cannot diagnose" icon="i">
          <p>Symptoms can overlap across conditions and mechanisms. Use this site to prepare questions, not to decide what diagnosis or treatment you need. Never start, stop, or taper a medicine based on this guide.</p>
        </Callout>
      </section>
    </>
  )
}

export function PainBasicsPage() {
  return (
    <>
      <PageTitle eyebrow="The basics · about 3 minutes" title="Pain is an experience—not a simple damage signal" intro={<p>Pain is personal, sensory, and emotional. Nociception is the nervous system’s encoding of possible tissue threat. You can have nociception without conscious pain, and pain without a clear ongoing nociceptive source. <Cite ids={['IASP', 'RAJA2020']} /></p>}>
        <div className="title-tags"><Tag tone="orange">body signals</Tag><span aria-hidden="true">+</span><Tag tone="purple">meaning & context</Tag><span aria-hidden="true">+</span><Tag tone="blue">modulation</Tag></div>
      </PageTitle>

      <section className="compare-basics">
        <div className="concept-card nociception-card">
          <div className="concept-number">01</div><p className="eyebrow">A neural process</p><h2>Nociception</h2>
          <p>The nervous system detects and encodes mechanical, thermal, or chemical events that could damage tissue.</p>
          <div className="concept-example"><span aria-hidden="true">↯</span><p>A withdrawal reflex can begin before you consciously feel pain.</p></div>
          <Cite ids={['IASP', 'BASBAUM2009']} />
        </div>
        <div className="not-equals" aria-label="is not the same as">≠<span>connected, not identical</span></div>
        <div className="concept-card pain-card">
          <div className="concept-number">02</div><p className="eyebrow">A personal experience</p><h2>Pain</h2>
          <p>The conscious experience includes sensation and emotion, shaped by biology, context, learning, attention, sleep, and more.</p>
          <div className="concept-example"><span aria-hidden="true">◉</span><p>No brain scan or lab value can replace the person’s report.</p></div>
          <Cite ids={['IASP', 'RAJA2020']} />
        </div>
      </section>

      <Callout tone="orange" title="Analogy: a security alarm—not a damage meter" icon="!">
        <p>An alarm is useful because it helps protect something. Its loudness does not tell you exactly how big the threat is, and an adjustable alarm can become extra sensitive. Unlike a literal alarm, pain is a living, personal experience—not a faulty gadget or “just a false alarm.” <Cite ids={['RAJA2020', 'WOOLF2011']} /></p>
      </Callout>

      <section className="myth-section">
        <SectionHeading eyebrow="Tap to check the claim" title="Myth / more accurate" intro="Simple statements about pain are often missing important context." />
        <div className="myth-grid">
          {myths.map((myth, index) => (
            <Accordion key={myth.myth} className="myth-card" title={<><span className="myth-index">{String(index + 1).padStart(2, '0')}</span><span><small>Myth</small>{myth.myth}</span></>}>
              <p className="accurate-label">More accurate</p><h3>{myth.accurate}</h3><p>{myth.nuance} <Cite ids={myth.sourceIds} /></p>
            </Accordion>
          ))}
        </div>
      </section>

      <section className="context-section full-bleed">
        <div className="context-copy"><p className="eyebrow">Context changes biology</p><h2>Different inputs. Same real experience.</h2><p>The brain combines incoming signals with current and past information to guide protection. That is why attention, safety, threat, sleep, emotion, and meaning can change pain without making it less physical or less real. This is not a claim that you can simply think pain away. <Cite ids={['RAJA2020', 'KUNER2017']} /></p></div>
        <div className="mix-board" role="img" aria-label="An analogy showing body input, sleep, attention, emotion, and context mixing into a pain experience. It is not a literal model of the brain.">
          {['Body input', 'Sleep', 'Attention', 'Emotion', 'Context'].map((label, index) => <div className="fader" key={label}><span>{label}</span><div className="fader-track"><i style={{ '--level': `${[67, 48, 73, 39, 58][index]}%` } as React.CSSProperties} /></div></div>)}
          <div className="mix-output"><span>experience</span><strong>PAIN</strong></div>
          <p>Analogy only: the real system is distributed and much more complex.</p>
        </div>
      </section>

      <section className="knowledge-section">
        <SectionHeading eyebrow="No score, no pressure" title="Check your map" intro="Pick an answer to see the explanation. Nothing is saved." />
        <Quiz questions={quizQuestions.slice(0, 1)} />
      </section>

      <nav className="next-step" aria-label="Next topic"><span>Next: see where signals travel</span><a className="button primary" href="#/signal">Follow a normal signal <span aria-hidden="true">→</span></a></nav>
    </>
  )
}

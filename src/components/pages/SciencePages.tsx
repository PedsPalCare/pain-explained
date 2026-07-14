import { useEffect, useRef, useState } from 'react'
import { painTypes, persistenceRoutes, quizQuestions, signalSteps } from '../../content/siteContent'
import { Callout, Cite, DepthSwitch, PageTitle, Quiz, SectionHeading, Tag } from '../Shared'

function PathwayMap({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  return (
    <figure className="pathway-map">
      <svg viewBox="0 0 430 620" role="img" aria-labelledby="pathTitle pathDesc">
        <title id="pathTitle">A simplified normal nociceptive pathway</title>
        <desc id="pathDesc">Eight numbered points move from a potential threat at the foot, along a peripheral nerve to the spinal cord, upward to distributed brain networks, and down through a modulatory pathway.</desc>
        <defs>
          <linearGradient id="mapBody" x1="0" x2="1"><stop offset="0" stopColor="var(--surface-strong)"/><stop offset="1" stopColor="var(--surface)"/></linearGradient>
        </defs>
        <path className="map-body" d="M239 37c-45 0-74 37-65 80 3 15 12 27 23 37l3 56-28 63-12 77 7 95-33 115h45l32-106 3-118 23-58 10 62 10 114 27 106h45l-31-119 5-97-15-86-13-52 4-54c12-10 20-24 22-40 6-41-24-75-66-75z" fill="url(#mapBody)"/>
        <path className="map-spine" d="M222 149c-8 57-3 113 4 170 5 41 6 80 1 120"/>
        <path className="map-peripheral" d="M173 538c0-63 14-124 43-180 12-23 14-51 10-77"/>
        <path className="map-up" d="M227 302c9-46 13-90 4-136-3-17 0-35 10-50"/>
        <path className="map-down" d="M266 120c-13 30-18 61-14 94 4 32-2 63-18 91"/>
        <g className="map-brain"><path d="M209 67c-5-20 15-36 33-27 15-15 41-3 39 18 20 3 27 29 11 41 8 20-14 38-31 27-14 14-40 3-36-18-20-5-22-32-5-41z"/><path d="M233 58c12 8 13 20 7 32m31-38c-8 10-7 21 0 31m-34 13c14-7 26-4 35 8"/></g>
        <circle className="map-injury" cx="170" cy="548" r="18"/><path className="injury-rays" d="M170 519v-14m0 72v14m-29-43h-14m72 0h14m-64-21-10-10m61 61-10-10m0-41 10-10m-61 61 10-10"/>
        {[
          [170,548],[180,515],[200,430],[225,302],[232,202],[251,93],[234,340],[264,174],
        ].map(([cx, cy], index) => (
          <g key={index} className={`map-node node-${index + 1} ${active === index ? 'active' : ''}`} onClick={() => onSelect(index)} role="button" tabIndex={0} aria-label={`Step ${index + 1}: ${signalSteps[index].title}`} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(index) } }}>
            <circle className="map-hit" cx={cx} cy={cy} r="32"/><circle className="map-dot" cx={cx} cy={cy} r="18"/><text x={cx} y={cy + 6} textAnchor="middle">{index + 1}</text>
          </g>
        ))}
      </svg>
      <figcaption>
        <span><i className="legend-dot orange" /> tissue / input</span>
        <span><i className="legend-dot red" /> ascending</span>
        <span><i className="legend-dot blue" /> descending</span>
        <p>Simplified original diagram—not to scale. A text equivalent appears beside it.</p>
      </figcaption>
    </figure>
  )
}

export function SignalPage() {
  const [depth, setDepth] = useState<'quick' | 'deeper'>('quick')
  const [active, setActive] = useState(0)
  const stepRefs = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.index ?? 0))
    }, { rootMargin: '-25% 0px -55%', threshold: [0.2, 0.6] })
    stepRefs.current.forEach((node) => node && observer.observe(node))
    return () => observer.disconnect()
  }, [])

  function select(index: number) {
    setActive(index)
    const reduceMotion = document.documentElement.dataset.reduceMotion === 'true' || (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
    stepRefs.current[index]?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
  }

  return (
    <>
      <PageTitle eyebrow="Normal pathway · interactive" title="Follow a signal—from body input to brain networks and back down" intro={<p>This is a simplified map of normal nociceptive processing. It shows how the nervous system detects a potential threat, sends information, shapes it, and coordinates protection. Pain itself is the conscious experience—not a package traveling in a nerve. <Cite ids={['IASP', 'BASBAUM2009']} /></p>}>
        <DepthSwitch value={depth} onChange={setDepth} />
      </PageTitle>

      <Callout tone="blue" title="No single pain center" icon="◎"><p>Many brain, brainstem, and spinal networks work together. The map is a teaching model, not a scan of what must be happening in one person. <Cite ids={['KUNER2017']} /></p></Callout>

      <section className="journey-layout">
        <div className="journey-sticky"><PathwayMap active={active} onSelect={select} /><div className="journey-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / signalSteps.length) * 100}%` }} /></div></div>
        <ol className="journey-steps">
          {signalSteps.map((step, index) => (
            <li key={step.id} ref={(node) => { stepRefs.current[index] = node }} data-index={index} className={active === index ? 'active' : ''}>
              <article>
                <div className="step-heading"><span>{step.number}</span><div><p className="eyebrow">Step {step.number} of 8</p><h2>{step.title}</h2></div></div>
                <p className="step-quick">{step.quick} <Cite ids={step.sourceIds} /></p>
                {depth === 'deeper' && <div className="deeper-copy"><p>{step.deeper}</p>{step.analogy && <p className="analogy"><strong>{step.analogy.split(':')[0]}:</strong>{step.analogy.split(':').slice(1).join(':')}</p>}</div>}
                {depth === 'quick' && step.analogy && <p className="analogy compact"><strong>{step.analogy.split(':')[0]}:</strong>{step.analogy.split(':').slice(1).join(':')}</p>}
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="fiber-note full-bleed">
        <div><p className="eyebrow">Go-deeper guardrail</p><h2>A-delta and C fibers are not feeling labels</h2><p>A-delta fibers usually conduct more quickly than C fibers, and both groups include diverse sensory neurons. It is too simple to say one always equals “sharp” pain and the other always equals “dull” pain. A feeling word cannot tell you which fiber fired. <Cite ids={['BASBAUM2009']} /></p></div>
        <div className="fiber-visual" role="img" aria-label="Two curved paths show a faster A-delta signal and a slower C-fiber signal; neither is assigned a specific pain quality.">
          <div className="fiber fast"><span>Aδ</span><i /><b>faster conduction</b></div>
          <div className="fiber slow"><span>C</span><i /><b>slower conduction</b></div>
          <p>speed ≠ a diagnosis or fixed feeling</p>
        </div>
      </section>

      <section className="knowledge-section"><SectionHeading eyebrow="Try one" title="Check the distinction" /><Quiz questions={quizQuestions.slice(0, 1)} /></section>
      <nav className="next-step" aria-label="Next topic"><span>Next: pain can be organized in more than one way</span><a className="button primary" href="#/types">Compare pain types <span aria-hidden="true">→</span></a></nav>
    </>
  )
}

export function TypesPage() {
  const [selected, setSelected] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const type = painTypes[selected]

  function handleTabKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % painTypes.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + painTypes.length) % painTypes.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = painTypes.length - 1
    else return
    event.preventDefault()
    setSelected(next)
    window.setTimeout(() => tabRefs.current[next]?.focus(), 0)
  }

  return (
    <>
      <PageTitle eyebrow="Compare · not a self-test" title="Pain can be described by time, mechanism, and clinical classification" intro={<p>These labels answer different questions. More than one mechanism can happen at once, and symptom words alone cannot reliably diagnose a mechanism. <Cite ids={['IASP', 'TREEDE2015']} /></p>} />

      <section className="time-course">
        <SectionHeading eyebrow="One lens" title="By time course" />
        <div className="time-line">
          <article><span className="time-dot" /><p className="eyebrow">Short-term</p><h3>Acute pain</h3><p>Usually linked to a recent event, disease, or injury and often has a protective role. “Acute” says when—not how severe or which mechanism.</p></article>
          <article><span className="time-dot" /><p className="eyebrow">Comes back</p><h3>Recurrent pain</h3><p>Episodes happen again over time. Recurrent pain may be acute, chronic, primary, secondary, or mixed depending on the condition.</p></article>
          <article><span className="time-dot" /><p className="eyebrow">Persistent / recurring</p><h3>Chronic pain</h3><p>Generally lasts or recurs longer than three months. The threshold is practical, not a prediction that pain is forever. Condition-specific definitions may differ. <Cite ids={['TREEDE2015']} /></p></article>
        </div>
      </section>

      <section className="mechanism-section">
        <SectionHeading eyebrow="Another lens" title="By likely mechanism" intro="Tap a card to compare what the label means—and what it does not mean." />
        <div className="type-tabs" role="tablist" aria-label="Pain mechanism comparison">
          {painTypes.map((item, index) => <button ref={(node) => { tabRefs.current[index] = node }} key={item.id} id={`tab-${item.id}`} role="tab" tabIndex={selected === index ? 0 : -1} aria-selected={selected === index} aria-controls={`panel-${item.id}`} className={`${item.color} ${selected === index ? 'active' : ''}`} onClick={() => setSelected(index)} onKeyDown={(event) => handleTabKey(event, index)}><span aria-hidden="true">{['●','⌁','✦','◒'][index]}</span>{item.title}</button>)}
        </div>
        <article className={`type-panel ${type.color}`} id={`panel-${type.id}`} role="tabpanel" aria-labelledby={`tab-${type.id}`}>
          <header><p className="eyebrow">Mechanism descriptor</p><h2>{type.title} pain</h2><p>{type.means} <Cite ids={type.sourceIds} /></p></header>
          <div className="type-detail-grid">
            <div><span aria-hidden="true">◌</span><h3>What it may feel like</h3><p>{type.mayFeel}</p></div>
            <div><span aria-hidden="true">◇</span><h3>Possible examples</h3><p>{type.examples}</p></div>
            <div><span aria-hidden="true">⌁</span><h3>What may be happening</h3><p>{type.nervousSystem}</p></div>
            <div><span aria-hidden="true">✣</span><h3>What might be considered</h3><p>{type.treatments}</p></div>
          </div>
          <div className="not-mean"><strong>What this does not mean</strong><p>{type.notMean}</p></div>
        </article>
      </section>

      <section className="type-matrix-section">
        <SectionHeading eyebrow="Side-by-side" title="A quick comparison" />
        <div className="table-wrap" tabIndex={0} aria-label="Scrollable comparison table">
          <table className="type-matrix">
            <thead><tr><th>Mechanism</th><th>Needs tissue activation?</th><th>Needs nerve lesion/disease?</th><th>Altered nociception?</th><th>Can overlap?</th></tr></thead>
            <tbody>
              <tr><th><span className="matrix-dot orange"/>Nociceptive</th><td>Yes: actual or threatened non-neural tissue damage activates nociceptors</td><td>No</td><td>Not required</td><td>Yes</td></tr>
              <tr><th><span className="matrix-dot red"/>Neuropathic</th><td>Not required</td><td>Yes: somatosensory lesion or disease</td><td>May coexist</td><td>Yes</td></tr>
              <tr><th><span className="matrix-dot purple"/>Nociplastic</th><td>No clear evidence it fully explains pain</td><td>No clear evidence it fully explains pain</td><td>Yes, by definition</td><td>Yes</td></tr>
              <tr><th><span className="matrix-dot green"/>Mixed</th><td colSpan={3}>Two or more mechanisms contribute in different proportions</td><td>By definition</td></tr>
            </tbody>
          </table>
        </div>
        <p className="table-source">Definitions simplified from IASP terminology. A clinician needs the full history, examination, and diagnosis—not this table alone. <Cite ids={['IASP']} /></p>
      </section>

      <section className="classification-cards full-bleed">
        <div><p className="eyebrow">A third lens · clinical classification</p><h2>Primary and secondary are not “real versus unreal”</h2></div>
        <article><Tag tone="purple">Chronic primary pain</Tag><h3>Pain is itself a health condition</h3><p>It includes significant distress or disability and is not better explained by another diagnosis. “Primary” does not mean psychogenic, mild, or imagined.</p></article>
        <article><Tag tone="orange">Chronic secondary pain</Tag><h3>Pain relates to an underlying condition</h3><p>Examples include cancer-related, postsurgical, neuropathic, visceral, or musculoskeletal conditions. Treating pain and the condition can happen together.</p></article>
        <p className="classification-source">A person may have both, and classifications can evolve as information changes. <Cite ids={['TREEDE2015', 'WHO2020']} /></p>
      </section>

      <Callout tone="purple" title="Sensitization is a mechanism—not a bonus pain type" icon="S">
        <p><strong>Peripheral sensitization</strong> means peripheral nociceptive neurons become more responsive. <strong>Central sensitization</strong> means central nociceptive neurons respond more strongly to normal or below-threshold input. Allodynia and hyperalgesia may be clues, but they do not prove which mechanism is present. Central sensitization and nociplastic pain are not synonyms. <Cite ids={['IASP', 'WOOLF2011']} /></p>
      </Callout>

      <section className="knowledge-section"><SectionHeading eyebrow="No score" title="Check the label" /><Quiz questions={quizQuestions.slice(1, 2)} /></section>
      <nav className="next-step" aria-label="Next topic"><span>Next: several routes can keep pain going</span><a className="button primary" href="#/persistent">Why pain can persist <span aria-hidden="true">→</span></a></nav>
    </>
  )
}

function AcutePersistentGraphic({ mode }: { mode: 'acute' | 'persistent' }) {
  return (
    <figure className={`acute-persistent-graphic ${mode}`}>
      <div className="ap-stage"><span className="ap-tissue" aria-hidden="true">✦</span><span>body input</span></div>
      <div className="ap-line red"><i /><i /><i /><span>ascending signal</span></div>
      <div className="ap-stage brain"><span className="brain-mini" aria-hidden="true">⌘</span><span>distributed networks</span></div>
      <div className="ap-line blue"><i /><i /><span>descending modulation</span></div>
      {mode === 'persistent' && <div className="gain-control"><span>gain / sensitivity</span><strong>↑</strong></div>}
      <figcaption>{mode === 'acute' ? 'One simplified protective response. Real pathways branch and interact.' : 'One possible sensitized pattern—not the route for all chronic pain.'}</figcaption>
    </figure>
  )
}

export function PersistentPage() {
  const [mode, setMode] = useState<'acute' | 'persistent'>('acute')
  return (
    <>
      <PageTitle eyebrow="Chronic pain · several routes" title="Pain can persist in more than one way" intro={<p>There is no single chronic-pain pathway. Ongoing disease, nerve injury, sensitization, changed modulation, learning, sleep, stress, activity, and life disruption can contribute in different combinations. Some are causes; others are risks, triggers, effects, or maintaining factors. <Cite ids={['WHO2020', 'BASBAUM2009', 'KUNER2017']} /></p>} />

      <section className="compare-toggle-section">
        <div className="segmented large" role="group" aria-label="Compare protective acute processing with one persistent processing pattern">
          <button className={mode === 'acute' ? 'active' : ''} aria-pressed={mode === 'acute'} onClick={() => setMode('acute')}>Protective acute pain</button>
          <button className={mode === 'persistent' ? 'active' : ''} aria-pressed={mode === 'persistent'} onClick={() => setMode('persistent')}>Persistent / amplified processing</button>
        </div>
        <div className="comparison-card">
          <AcutePersistentGraphic mode={mode} />
          <div className="comparison-copy">
            <p className="eyebrow">{mode === 'acute' ? 'Often short-term and adaptive' : 'One possible pattern'}</p>
            <h2>{mode === 'acute' ? 'Protection matches a current threat' : 'The system can become more responsive'}</h2>
            {mode === 'acute' ? <p>Nociceptive input helps drive reflexes, attention, guarding, and action. As tissue heals or the threat ends, input and protection often settle.</p> : <p>Repeated or intense input, nerve disease, reduced inhibition, enhanced facilitation, or other plastic changes may amplify processing. Pain can remain biologically real even when ongoing tissue injury is not visible.</p>}
            <Callout tone={mode === 'acute' ? 'orange' : 'purple'} title="Analogy: sensitivity / gain" icon="↕"><p>A sound system can amplify an incoming signal. Nervous systems are not literal audio equipment, and a higher “gain” cannot be diagnosed from pain intensity alone. <Cite ids={['WOOLF2011', 'KUNER2017']} /></p></Callout>
          </div>
        </div>
      </section>

      <section className="routes-persist">
        <SectionHeading eyebrow="Eight routes and feedbacks" title="What may contribute" intro="The label on each card matters: a mechanism is not the same as a proven personal cause." />
        <div className="persist-grid">
          {persistenceRoutes.map((route, index) => <article key={route.title}><div className="persist-top"><span>{String(index + 1).padStart(2, '0')}</span><Tag tone={route.label.includes('Mechanism') ? 'purple' : route.label.includes('Bidirectional') ? 'blue' : route.label.includes('Emerging') ? 'neutral' : 'orange'}>{route.label}</Tag></div><h3>{route.title}</h3><p>{route.body} <Cite ids={route.sourceIds} /></p></article>)}
        </div>
      </section>

      <section className="words-matter full-bleed">
        <div className="words-heading"><p className="eyebrow">Precision prevents blame</p><h2>These words do different jobs</h2></div>
        <div className="word-row"><strong>Risk factor</strong><span>linked to a higher chance</span><p>does not prove it caused the pain</p></div>
        <div className="word-row"><strong>Trigger</strong><span>comes before a flare or onset</span><p>may not be the underlying cause</p></div>
        <div className="word-row"><strong>Maintaining factor</strong><span>may help a pattern continue</span><p>can be an adaptation, not a choice</p></div>
        <div className="word-row"><strong>Correlate</strong><span>occurs alongside pain</span><p>direction and cause may be unknown</p></div>
        <div className="word-row"><strong>Proven cause</strong><span>requires stronger evidence</span><p>cannot be inferred from one association</p></div>
      </section>

      <section className="feedback-cycle">
        <div className="cycle-copy"><p className="eyebrow">Can happen—not must happen</p><h2>A feedback loop can be interrupted at more than one point</h2><p>Pain may disrupt sleep, movement, school, mood, and connection. Those changes can feed back into symptoms or disability. This does not mean a teen or family caused the pain. It means several doors into treatment may exist. <Cite ids={['SLEEP2022', 'WHO2020']} /></p></div>
        <div className="cycle-wheel" role="img" aria-label="A circular feedback diagram connects pain, sleep, stress, activity, school, and connection. The text explains that arrows can go both ways and do not prove cause.">
          {['pain', 'sleep', 'stress', 'activity', 'school', 'connection'].map((label, index) => <span key={label} style={{ '--i': index } as React.CSSProperties}>{label}</span>)}
          <i>↔</i>
        </div>
      </section>

      <Callout tone="red" title="Do not auto-label every change as sensitization" icon="!">
        <p>Chronic pain does not prevent a new illness, injury, or change in an underlying condition. Clinicians should reassess new, rapidly changing, or concerning symptoms rather than assuming the established pain mechanism explains everything. <Cite ids={['WHO2020']} /> <a href="#/safety">See the safety page →</a></p>
      </Callout>

      <nav className="next-step" aria-label="Next topic"><span>Next: match tools to contributors and goals</span><a className="button primary" href="#/treatment">Open the treatment toolbox <span aria-hidden="true">→</span></a></nav>
    </>
  )
}

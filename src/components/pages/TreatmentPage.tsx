import { useMemo, useState } from 'react'
import { notRightNow, treatments } from '../../content/siteContent'
import { Callout, Cite, PageTitle, SectionHeading, Tag } from '../Shared'

const categories = ['All', 'Foundations', 'Rehabilitation', 'Mind–body', 'Daily life', 'Medication', 'Specialist'] as const

function ToolboxVisual() {
  return (
    <figure className="toolbox-visual" role="img" aria-label="A whole-person plan places the teen’s goals in the middle and connects medical care, movement, pain skills, sleep, daily life, and selected treatments around them.">
      <div className="tool-center"><span>your goals</span><strong>YOU</strong><small>not just a pain score</small></div>
      {[
        ['medical', 'cause + safety'], ['movement', 'mobility + confidence'], ['pain skills', 'coping + regulation'],
        ['sleep', 'rest + rhythm'], ['daily life', 'school + identity'], ['selected care', 'meds + specialists'],
      ].map(([title, sub], index) => <div className={`tool-orbit orbit-${index + 1}`} key={title}><span>{title}</span><small>{sub}</small></div>)}
      <figcaption>Different tools can target different contributors and goals. You do not need every tool. <Cite ids={['WHO2020']} /></figcaption>
    </figure>
  )
}

function TreatmentCard({ item }: { item: typeof treatments[number] }) {
  return (
    <details className="treatment-card">
      <summary>
        <div className="treatment-summary-main"><Tag tone={item.category === 'Medication' ? 'orange' : item.category === 'Specialist' ? 'purple' : item.category === 'Rehabilitation' ? 'green' : 'blue'}>{item.category}</Tag><h3>{item.title}</h3><p>{item.target}</p></div>
        <div className="treatment-goals"><span>May target</span><div>{item.helps.slice(0, 3).map((goal) => <i key={goal}>{goal}</i>)}{item.helps.length > 3 && <i>+{item.helps.length - 3}</i>}</div></div>
        <span className="expand-treatment" aria-hidden="true">＋</span>
      </summary>
      <div className="treatment-detail">
        <div className="treatment-evidence">
          <p className="eyebrow">What pediatric evidence says</p><p>{item.evidence} <Cite ids={item.sourceIds} /></p>
        </div>
        <dl>
          <div><dt>Why it may be recommended</dt><dd>{item.why}</dd></div>
          <div><dt>Goals it may help</dt><dd><ul className="inline-goals">{item.helps.map((goal) => <li key={goal}>{goal}</li>)}</ul></dd></div>
          <div><dt>Limits, burdens + risks</dt><dd>{item.limits}</dd></div>
          <div><dt>Why “not right now”?</dt><dd>{item.notNow}</dd></div>
          <div><dt>Important exceptions</dt><dd>{item.exceptions}</dd></div>
        </dl>
        <div className="ask-team"><span aria-hidden="true">?</span><p><strong>Ask your team</strong>{item.ask}</p></div>
      </div>
    </details>
  )
}

export function TreatmentPage() {
  const [category, setCategory] = useState<typeof categories[number]>('All')
  const [goal, setGoal] = useState('All goals')
  const [query, setQuery] = useState('')
  const goals = useMemo(() => Array.from(new Set(treatments.flatMap((item) => item.helps))).sort(), [])
  const filtered = useMemo(() => treatments.filter((item) => {
    const categoryMatch = category === 'All' || item.category === category
    const goalMatch = goal === 'All goals' || item.helps.includes(goal)
    const haystack = `${item.title} ${item.target} ${item.why} ${item.evidence} ${item.helps.join(' ')}`.toLowerCase()
    return categoryMatch && goalMatch && haystack.includes(query.trim().toLowerCase())
  }), [category, goal, query])

  return (
    <>
      <PageTitle eyebrow="What can help · filterable" title="Treatment is a toolbox—not a single cure" intro={<p>A plan should start with a whole-person assessment, address identified disease or injury, and be built with you. “Biopsychosocial” means medical care for interacting body, brain, emotional, social, and environmental factors—not “psychological pain.” <Cite ids={['WHO2020']} /></p>} />

      <section className="whole-plan full-bleed">
        <div className="whole-plan-copy"><p className="eyebrow">Start in the center</p><h2>What matters to you?</h2><p>A useful plan names personal goals and tracks more than pain intensity: function, sleep, school, relationships, mood, confidence, participation, and quality of life can matter too. Working on function does not mean giving up on pain relief. <Cite ids={['WHO2020']} /></p><ul className="check-list"><li>Evaluate and treat underlying conditions</li><li>Choose goals together</li><li>Match tools to likely contributors</li><li>Review benefit, burden, and uncertainty</li><li>Reassess when the pattern changes</li></ul></div>
        <ToolboxVisual />
      </section>

      <section className="treatment-explorer">
        <SectionHeading eyebrow="Explore the evidence" title="Find a tool by type or goal" intro="Open any card to see why it may be considered, what we know in children, limits, exceptions, and a question to ask." />
        <div className="explorer-controls">
          <div className="category-scroller" role="group" aria-label="Filter by treatment category">
            {categories.map((item) => <button key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="filter-row">
            <label className="search-field"><span className="sr-only">Search treatments</span><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a treatment or goal" /></label>
            <label className="select-field"><span>Goal</span><select value={goal} onChange={(event) => setGoal(event.target.value)}><option>All goals</option>{goals.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
        </div>
        <p className="results-count" aria-live="polite">Showing {filtered.length} of {treatments.length} tools</p>
        <div className="treatment-list">
          {filtered.map((item) => <TreatmentCard item={item} key={item.id} />)}
          {!filtered.length && <div className="empty-state"><span aria-hidden="true">⌕</span><h3>No exact match</h3><p>Try a broader word, another goal, or “All” categories.</p><button className="button secondary" onClick={() => { setQuery(''); setCategory('All'); setGoal('All goals') }}>Clear filters</button></div>}
        </div>
      </section>

      <Callout tone="orange" title="Medication information—not a recommendation" icon="Rx">
        <p>No medicine is ranked “best” here. Pediatric evidence is limited for many commonly used medicines, and uses may be off-label. Do not start, stop, or taper any medicine from this website; ask the prescribing clinician for an individualized plan. <Cite ids={['MEDS2019', 'WHO2020']} /></p>
      </Callout>

      <section className="opioid-context">
        <SectionHeading eyebrow="Context changes the answer" title="“Opioids” is not one yes-or-no question" />
        <div className="context-columns">
          <article className="not-routine"><Tag tone="purple">Generally not routine</Tag><h3>Chronic primary or nociplastic pain</h3><p>There are no adequate pediatric randomized trials establishing long-term benefit for chronic noncancer pain. Adverse effects, tolerance, physical dependence, overdose, and possible opioid-induced hyperalgesia matter; pediatric frequency of hyperalgesia is unknown. <Cite ids={['OPIOID2017', 'OIH2018', 'WHO2020']} /></p></article>
          <article className="may-fit"><Tag tone="green">May be appropriate</Tag><h3>Specific severe-pain contexts</h3><p>Acute severe or postoperative pain, sickle cell crises, cancer pain, end-of-life care, and selected life-limiting conditions can call for opioids under trained supervision and stewardship. <Cite ids={['AAP2024', 'WHO2020']} /></p></article>
        </div>
        <div className="dependence-note"><strong>Physical dependence ≠ opioid use disorder.</strong><p>Dependence is a body adaptation that can cause withdrawal if medication stops too quickly. It does not equal addiction. Never reduce or stop an opioid abruptly on your own; work with the prescriber. <Cite ids={['AAP2024']} /></p></div>
      </section>

      <section className="not-now-section full-bleed">
        <SectionHeading eyebrow="A thoughtful no has a reason" title="Why might my team say “not right now”?" intro="A treatment may not match the likely mechanism, may lack pediatric evidence, may add more burden than likely benefit, may duplicate care, or may work against a longer-term goal. None of these are universal rules." />
        <div className="not-now-grid">
          {notRightNow.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.text} <Cite ids={item.sourceIds} /></p></article>)}
        </div>
        <p className="not-now-cite">Active disease, acute injury, cancer, palliative care, disability access, and other specific contexts can change the balance. <Cite ids={['WHO2020', 'FISHER2022']} /></p>
      </section>

      <section className="treatment-questions">
        <div><p className="eyebrow">Shared decisions</p><h2>Five questions make almost any treatment conversation clearer</h2></div>
        <ol><li><span>1</span>What is the target?</li><li><span>2</span>Is the evidence pediatric, adult, or mechanistic?</li><li><span>3</span>What benefit should we look for—and by when?</li><li><span>4</span>What are the risks, burdens, and alternatives?</li><li><span>5</span>What would make us continue, change, or stop?</li></ol>
        <a className="button primary" href="#/toolkit">Add questions to my toolkit <span aria-hidden="true">→</span></a>
      </section>

      <section className="knowledge-section"><SectionHeading eyebrow="No score" title="Check the toolbox idea" /><QuizInline /></section>
      <nav className="next-step" aria-label="Next topic"><span>Next: turn what matters to you into a discussion guide</span><a className="button primary" href="#/toolkit">Build my toolkit <span aria-hidden="true">→</span></a></nav>
    </>
  )
}

function QuizInline() {
  const [answer, setAnswer] = useState<number | null>(null)
  const options = ['Because every teen needs every treatment.', 'Because pain can have several contributors and goals.', 'Because function matters and pain relief does not.']
  return (
    <fieldset className="quiz-card"><legend>Why might a plan include several tools?</legend><div className="quiz-options">{options.map((option, index) => <label key={option} className={answer === index ? 'chosen' : ''}><input type="radio" name="toolbox-quiz" checked={answer === index} onChange={() => setAnswer(index)} /><span>{option}</span></label>)}</div>{answer !== null && <div className={`quiz-feedback ${answer === 1 ? 'correct' : 'try'}`} role="status"><strong>{answer === 1 ? 'Exactly.' : 'Try that map again.'}</strong> Multimodal care can match different contributors and goals. It should be individualized, and function-focused care can still pursue pain relief. <Cite ids={['WHO2020']} /></div>}</fieldset>
  )
}

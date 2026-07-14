import { useEffect, useMemo, useState } from 'react'
import { faqs, glossary } from '../../content/siteContent'
import { evidenceSearchDate, sources } from '../../content/sources'
import { Accordion, Callout, Cite, PageTitle, SectionHeading, Tag } from '../Shared'

type Region = {
  name: string
  emergency: string
  emergencyHref?: string
  supports: Array<{ label: string; display: string; href: string; note?: string }>
  source: string
  sourceIds: string[]
}

const regions: Region[] = [
  { name: 'Choose a region', emergency: 'Call your local emergency service or go to the nearest emergency department.', supports: [{ label: 'Find a crisis line', display: 'International directories', href: 'https://www.iasp.info/crisis-centres-helplines/', note: 'For immediate danger, use emergency services—not a directory.' }], source: 'International Association for Suicide Prevention / Child Helpline International', sourceIds: ['HELPLINE-GLOBAL'] },
  { name: 'United States', emergency: 'Call 911', emergencyHref: 'tel:911', supports: [{ label: 'Call or text', display: '988', href: 'tel:988', note: 'Suicide & Crisis Lifeline' }, { label: 'Chat', display: '988lifeline.org', href: 'https://988lifeline.org/' }], source: 'Official 988 Suicide & Crisis Lifeline', sourceIds: ['988-US'] },
  { name: 'Canada', emergency: 'Call 911', emergencyHref: 'tel:911', supports: [{ label: 'Call or text', display: '9-8-8', href: 'tel:988', note: '24/7 suicide crisis support' }, { label: 'Youth call', display: '1-800-668-6868', href: 'tel:18006686868', note: 'Kids Help Phone' }, { label: 'Youth text', display: 'CONNECT to 686868', href: 'sms:686868?body=CONNECT' }], source: 'Government of Canada', sourceIds: ['CANADA-CRISIS'] },
  { name: 'England', emergency: 'Call 999 or go to A&E', emergencyHref: 'tel:999', supports: [{ label: 'Urgent mental health', display: '111', href: 'tel:111', note: 'Choose the mental-health option' }, { label: 'Samaritans', display: '116 123', href: 'tel:116123' }, { label: 'Under 19: Childline', display: '0800 1111', href: 'tel:08001111' }], source: 'NHS', sourceIds: ['NHS-CRISIS'] },
  { name: 'Ireland', emergency: 'Call 112 or 999', emergencyHref: 'tel:112', supports: [{ label: 'Samaritans', display: '116 123', href: 'tel:116123' }, { label: 'Childline', display: '1800 66 66 66', href: 'tel:1800666666' }, { label: 'Text About It', display: 'HELLO to 50808', href: 'sms:50808?body=HELLO' }], source: 'Health Service Executive', sourceIds: ['HSE-CRISIS'] },
  { name: 'Australia', emergency: 'Call 000', emergencyHref: 'tel:000', supports: [{ label: 'Lifeline', display: '13 11 14', href: 'tel:131114' }, { label: 'Text Lifeline', display: '0477 13 11 14', href: 'sms:0477131114' }, { label: 'Kids Helpline', display: '1800 55 1800', href: 'tel:1800551800' }], source: 'Australian Government / Healthdirect', sourceIds: ['AUS-CRISIS'] },
  { name: 'New Zealand', emergency: 'Call 111', emergencyHref: 'tel:111', supports: [{ label: 'Call or text', display: '1737', href: 'tel:1737', note: '24/7 support from a counsellor' }], source: 'Health New Zealand', sourceIds: ['NZ-CRISIS'] },
  { name: 'European Union (other)', emergency: 'Call 112', emergencyHref: 'tel:112', supports: [{ label: 'Find a child helpline', display: 'Child Helpline International', href: 'https://childhelplineinternational.org/helplines/' }], source: 'European Commission / Child Helpline International', sourceIds: ['EU-112', 'HELPLINE-GLOBAL'] },
  { name: 'Elsewhere', emergency: 'Call your local emergency service or go to the nearest emergency department.', supports: [{ label: 'Find a crisis line', display: 'International directory', href: 'https://www.iasp.info/crisis-centres-helplines/' }, { label: 'Find a child helpline', display: 'Child Helpline International', href: 'https://childhelplineinternational.org/helplines/' }], source: 'International directories', sourceIds: ['HELPLINE-GLOBAL'] },
]

export function SafetyPage() {
  const [regionIndex, setRegionIndex] = useState(0)
  const region = regions[regionIndex]
  return (
    <>
      <PageTitle eyebrow="Safety · keep this page easy to reach" title="Chronic pain does not rule out a new illness or injury" intro={<p>Follow your own clinician’s emergency plan when you have one. This page gives general examples, not a complete list and not a personal triage decision.</p>} />

      <section className="emergency-now" aria-labelledby="emergency-title">
        <div className="emergency-icon" aria-hidden="true">!</div>
        <div><p className="eyebrow">Emergency help now</p><h2 id="emergency-title">Call your local emergency number now if someone may be in immediate danger</h2><p>If you cannot call, ask someone nearby to call or go to the nearest emergency department. If you believe a life is in danger, call even if you are unsure. <Cite ids={['AAP-EMERGENCY']} /></p></div>
      </section>

      <section className="emergency-examples">
        <SectionHeading title="Get emergency help for examples like these" intro="These examples are deliberately short. Your situation may still be an emergency even if it is not listed." />
        <div className="emergency-grid">
          <article><span aria-hidden="true">◌</span><h3>Breathing or consciousness</h3><p>Severe trouble breathing; unable to speak because of breathlessness; lips or face looking blue, gray, or purple compared with usual; passing out; loss of consciousness; very hard to wake; or sudden severe confusion. <Cite ids={['AAP-BREATHING', 'AAP-EMERGENCY']} /></p></article>
          <article><span aria-hidden="true">↯</span><h3>Sudden neurologic change</h3><p>Sudden face drooping, one-sided weakness or numbness, new trouble speaking, sudden balance loss, or sudden major vision change. <Cite ids={['STROKE-CHILD']} /></p></article>
          <article><span aria-hidden="true">⌁</span><h3>Seizure</h3><p>A first seizure; one lasting more than 5 minutes or longer than the personal plan; repeated seizures without fully waking; trouble breathing; injury; or not waking as usual afterward. <Cite ids={['AAP-SEIZURE']} /></p></article>
          <article><span aria-hidden="true">＋</span><h3>Serious injury or reaction</h3><p>Severe injury, bleeding that will not stop, choking, serious burn, or serious allergic reaction. <Cite ids={['AAP-EMERGENCY']} /></p></article>
          <article><span aria-hidden="true">◎</span><h3>After a head injury</h3><p>Repeated vomiting, worsening headache, increasing confusion, seizure, slurred speech, weakness or numbness, poor coordination, unequal pupils, double vision, or trouble staying awake. <Cite ids={['CDC-HEAD']} /></p></article>
          <article><span aria-hidden="true">♡</span><h3>Immediate safety or overdose</h3><p>Seriously injuring yourself, taking an overdose, or feeling unable to keep yourself or someone else safe. Use emergency care now; crisis support is also listed below. <Cite ids={['NHS-CRISIS', 'HSE-CRISIS']} /></p></article>
        </div>
      </section>

      <section className="urgent-advice">
        <div><p className="eyebrow">Urgent medical advice</p><h2>Contact your clinician or an urgent medical service promptly</h2><p>Get prompt assessment for new or rapidly changing symptoms that differ from your usual pattern—especially new weakness, a new walking or balance problem, or tingling with weakness or new bladder/bowel difficulty. If symptoms are sudden, severe, worsening, or prompt advice is unavailable, use emergency care. <Cite ids={['NICE-NEURO']} /></p></div>
        <div className="not-threshold"><strong>This page cannot turn one pain number into a triage decision.</strong><p>Use the symptom examples, how new or rapidly changing the situation is, and your personal emergency plan; when in doubt about immediate danger, call local emergency services. <Cite ids={['AAP-EMERGENCY', 'NICE-NEURO']} /></p></div>
      </section>

      <section className="region-help full-bleed">
        <div className="region-heading"><div><p className="eyebrow">Choose—do not share your location</p><h2>Emergency and crisis support by region</h2></div><label><span>Your region</span><select value={regionIndex} onChange={(event) => setRegionIndex(Number(event.target.value))}>{regions.map((item, index) => <option value={index} key={item.name}>{item.name}</option>)}</select></label></div>
        <div className="region-card" aria-live="polite">
          <div className="region-emergency"><span>Immediate danger</span>{region.emergencyHref ? <a href={region.emergencyHref}>{region.emergency}</a> : <strong>{region.emergency}</strong>}</div>
          <div className="region-support"><span>Crisis support</span>{region.supports.map((item) => <a key={`${item.label}-${item.display}`} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}><small>{item.label}</small><strong>{item.display}</strong>{item.note && <em>{item.note}</em>}</a>)}</div>
          <p>Source: {region.source}. <Cite ids={region.sourceIds} /> Last checked for this draft July 13, 2026; human jurisdiction verification is still required before publication. Crisis services may have safety-related limits to confidentiality.</p>
        </div>
        <p className="region-fallback">No country choice can replace local knowledge. If a listed number does not work or your region is not shown, call the local emergency service or go to the nearest emergency department. <Cite ids={['988-US', 'HELPLINE-GLOBAL']} /></p>
      </section>

      <Callout tone="blue" title="Follow your personal plan" icon="i"><p>A clinician who knows your diagnosis may give earlier or more specific instructions—for example, a seizure rescue plan. Use that plan. If a usual flare becomes new, rapidly different, or concerning, seek reassessment instead of assuming it has the same cause. <Cite ids={['AAP-SEIZURE', 'NICE-NEURO']} /></p></Callout>
    </>
  )
}

export function FaqPage() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => faqs.filter((item) => `${item.q} ${item.a}`.toLowerCase().includes(query.toLowerCase())), [query])
  return (
    <>
      <PageTitle eyebrow="Common questions · honest uncertainty" title="Questions many teens ask" intro={<p>The answer may depend on your diagnosis, goals, and health history. These are starting points for a conversation—not personal medical advice.</p>} />
      <section className="faq-search"><label className="search-field large"><span aria-hidden="true">⌕</span><span className="sr-only">Search frequently asked questions</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tests, movement, medicines, second opinions…" /></label><p aria-live="polite">{filtered.length} question{filtered.length === 1 ? '' : 's'}</p></section>
      <section className="faq-list">
        {filtered.map((item, index) => <Accordion key={item.q} title={<><span className="faq-number">{String(index + 1).padStart(2, '0')}</span><span>{item.q}</span></>}><p>{item.a} <Cite ids={item.sourceIds} /></p></Accordion>)}
        {!filtered.length && <div className="empty-state"><span aria-hidden="true">⌕</span><h2>No exact match</h2><p>Try a shorter word or browse all questions.</p><button className="button secondary" onClick={() => setQuery('')}>Clear search</button></div>}
      </section>
      <section className="faq-next full-bleed"><div><p className="eyebrow">Still unsure?</p><h2>Turn the question into something your team can answer</h2><p>Ask what is known, what is uncertain, what outcome the plan targets, and what would make the plan change.</p></div><a className="button primary" href="#/talk">See conversation scripts <span aria-hidden="true">→</span></a></section>
    </>
  )
}

function evidenceTone(directness: string) {
  if (directness === 'Direct pediatric evidence') return 'green'
  if (directness === 'Safety guidance') return 'red'
  if (directness === 'Mixed/indirect evidence') return 'orange'
  return 'purple'
}

export function SourcesPage() {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('All evidence')
  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(window.location.hash.split('?')[1] || '')
      const source = params.get('source')
      if (source) {
        setQuery(source)
        window.setTimeout(() => document.getElementById(`source-${source}`)?.scrollIntoView({ block: 'center' }), 100)
      }
      const section = params.get('section')
      if (section) window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ block: 'start' }), 100)
    }
    sync(); window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const tags = useMemo(() => ['All evidence', ...Array.from(new Set(sources.map((source) => source.tag))).sort()], [])
  const filtered = useMemo(() => sources.filter((source) => {
    const search = `${source.id} ${source.short} ${source.reference} ${source.supports} ${source.population} ${source.tag}`.toLowerCase()
    return search.includes(query.toLowerCase()) && (tag === 'All evidence' || source.tag === tag)
  }), [query, tag])

  return (
    <>
      <PageTitle eyebrow="Evidence · transparent by design" title="How we know—and where we do not" intro={<p>Major medical claims link to records that state what each source supports and where it stops. The claim ledger also flags unresolved areas; clinical and independent claim-level review are not complete. Pediatric evidence is labeled separately from adult or mechanistic extrapolation.</p>}>
        <div className="evidence-dates"><div><span>Last evidence search</span><strong>{evidenceSearchDate}</strong></div><div><span>Last clinical review</span><strong>Not yet completed</strong></div><div><span>Release status</span><strong>Draft</strong></div></div>
      </PageTitle>

      <section className="evidence-key full-bleed">
        <SectionHeading eyebrow="Read the evidence labels" title="Directness is not the same as certainty" intro="A pediatric study can still be small or biased. A strong mechanistic review can explain biology without proving a treatment works." />
        <div className="evidence-key-grid">
          <article><Tag tone="green">Direct pediatric</Tag><h3>Closest population</h3><p>Children or adolescents were directly studied. Check the pain condition, design, size, and certainty.</p></article>
          <article><Tag tone="orange">Mixed / indirect</Tag><h3>Needs careful translation</h3><p>Adult, mixed-age, or preclinical evidence may inform a hypothesis but cannot silently become a teen recommendation.</p></article>
          <article><Tag tone="purple">Definition / mechanism</Tag><h3>Explains terms or biology</h3><p>Consensus definitions and reviews support language and pathways—not individual diagnosis or treatment effect.</p></article>
          <article><Tag tone="red">Safety guidance</Tag><h3>Action-oriented</h3><p>Authoritative triage resources support emergency examples; they cannot assess a visitor or cover every emergency.</p></article>
        </div>
      </section>

      <section className="source-explorer">
        <SectionHeading eyebrow="Searchable reference list" title={`${sources.length} source records`} intro="Open the source itself to inspect the guideline, abstract, or official safety resource." />
        <div className="filter-row"><label className="search-field"><span aria-hidden="true">⌕</span><span className="sr-only">Search sources</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search author, topic, PMID, or source ID" /></label><label className="select-field"><span>Evidence type</span><select value={tag} onChange={(event) => setTag(event.target.value)}>{tags.map((item) => <option key={item}>{item}</option>)}</select></label></div>
        <p className="results-count" aria-live="polite">Showing {filtered.length} source{filtered.length === 1 ? '' : 's'}</p>
        <div className="source-list">
          {filtered.map((source) => <article key={source.id} id={`source-${source.id}`} className="source-card"><div className="source-index">{String(sources.indexOf(source) + 1).padStart(2, '0')}</div><div className="source-main"><div className="source-tags"><Tag tone={evidenceTone(source.directness)}>{source.directness}</Tag><Tag>{source.tag}</Tag><span>{source.year}</span></div><h3>{source.short}</h3><p className="full-reference">{source.reference}</p><dl><div><dt>Population</dt><dd>{source.population}</dd></div><div><dt>Supports</dt><dd>{source.supports}</dd></div><div><dt>Limits</dt><dd>{source.limits}</dd></div></dl><div className="identifiers">{source.doi && <span>DOI: {source.doi}</span>}{source.pmid && <span>PMID: {source.pmid}</span>}</div></div><a className="source-link" href={source.url} target="_blank" rel="noreferrer" aria-label={`Open source: ${source.short}`}>Open source <span aria-hidden="true">↗</span></a></article>)}
          {!filtered.length && <div className="empty-state"><span aria-hidden="true">⌕</span><h3>No source matches</h3><button className="button secondary" onClick={() => { setQuery(''); setTag('All evidence') }}>Clear filters</button></div>}
        </div>
      </section>

      <section className="evidence-table-section">
        <SectionHeading eyebrow="Concise claim-to-source table" title="High-impact claims at a glance" />
        <div className="table-wrap" tabIndex={0} aria-label="Scrollable evidence summary table"><table className="evidence-table"><thead><tr><th>Claim area</th><th>Anchor sources</th><th>Evidence lens</th><th>Main limitation</th></tr></thead><tbody>
          <tr><th>Pain ≠ nociception</th><td>IASP; Raja 2020</td><td>International definition / consensus</td><td>Defines concepts; does not diagnose a person</td></tr>
          <tr><th>Normal signal pathway</th><td>Basbaum 2009; Kuner 2017</td><td>Mechanistic review</td><td>Substantial adult and preclinical evidence</td></tr>
          <tr><th>Pediatric multimodal care</th><td>WHO 2020; Fisher 2022</td><td>Pediatric guideline + systematic review</td><td>Certainty often low/very low; heterogeneous conditions</td></tr>
          <tr><th>Psychological therapies</th><td>Fisher 2018</td><td>Pediatric systematic review</td><td>Effects differ by condition, outcome, and follow-up</td></tr>
          <tr><th>Physical activity</th><td>Leite 2023</td><td>Pediatric systematic review</td><td>Very low certainty; narrow analyzable evidence</td></tr>
          <tr><th>Medicines / opioids</th><td>Eccleston 2019; Cooper 2017</td><td>Pediatric review of reviews</td><td>Sparse trials and incomplete long-term harms</td></tr>
          <tr><th>Urgent symptoms</th><td>AAP; CDC; NICE</td><td>Authoritative safety guidance</td><td>General examples, not personal triage or an exhaustive list</td></tr>
        </tbody></table></div>
      </section>

      <section className="methods-section full-bleed">
        <div className="methods-main"><p className="eyebrow">Methods</p><h2>What this evidence review did</h2><ol><li>Used WHO and IASP as foundational sources.</li><li>Searched through July 13, 2026 for newer pediatric guidelines, systematic reviews, and high-value primary or mechanistic studies.</li><li>Opened and reviewed anchor sources for major claims—not title relevance alone—and recorded unresolved claim-level limits in the review ledger.</li><li>Labeled pediatric evidence, mixed/adult extrapolation, mechanism, consensus, and safety guidance separately.</li><li>Removed numerical claims that were not necessary or could not be contextualized.</li><li>Mapped factual statements to citations and recorded population, finding, and limitations.</li></ol><p>This was a targeted evidence review for an educational prototype, not a registered systematic review. Full database strategies, dual-reviewer screening, and formal certainty grading were not performed.</p></div>
        <aside><p className="eyebrow">Plain-language strength guide</p><h3>What “stronger” can mean</h3><p>Several well-run studies in the right population, consistent results, direct comparison, useful outcomes, adequate follow-up, and transparent harms reporting.</p><h3>What lowers confidence</h3><p>Small samples, high risk of bias, one condition only, short follow-up, inconsistent results, indirect adult/preclinical evidence, or missing harms.</p></aside>
      </section>

      <section className="glossary-section"><SectionHeading eyebrow="Definitions" title="Glossary" /><div className="glossary-grid">{glossary.map(([term, definition]) => <article key={term}><h3>{term}</h3><p>{definition}</p>{['Allodynia','Central sensitization','Hyperalgesia','Nociception','Nociceptor','Peripheral sensitization'].includes(term) && <Cite ids={['IASP']} />}</article>)}</div></section>

      <section id="privacy" className="trust-section full-bleed">
        <div><p className="eyebrow">Privacy</p><h2>No app feature sends toolkit answers</h2><p>The reviewed draft includes no accounts, analytics, ads, trackers, remote fonts, form endpoint, or server-side toolkit. The toolkit uses session storage by default; persistent device storage is opt-in. Exports are created in the browser, and clear controls report storage-removal failures. A deployed host can still receive ordinary page and asset request data, so production configuration needs separate verification.</p></div>
        <div><p className="eyebrow">Funding + conflicts</p><h2>Prototype disclosures</h2><p>No pharmaceutical branding, sponsorship placement, advertising, or lead generation is included. No external funder or commercial sponsor was supplied for this build. The future publisher must add authorship, institutional funding, and individual conflict disclosures before release.</p></div>
        <div><p className="eyebrow">Corrections</p><h2>A process, not a hidden edit</h2><p>Before publication, the owner must add a monitored correction address. Each accepted correction should record the claim, old wording, new wording, source, reviewer, and date in the project changelog. No contact address is invented in this draft.</p></div>
      </section>

      <Callout tone="orange" title="Clinical review is still required" icon="!"><p>A pediatric pain physician, pain psychologist, pediatric PT/OT clinician, pharmacist, health-literacy reviewer, accessibility reviewer, and diverse teen reviewers should review this draft before publication. The full checklist is included with the source project.</p></Callout>
    </>
  )
}

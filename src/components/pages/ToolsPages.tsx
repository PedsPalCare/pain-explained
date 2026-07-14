import { FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { talkScripts } from '../../content/siteContent'
import { Callout, CopyButton, PageTitle, SectionHeading } from '../Shared'

type ToolkitState = {
  matters: string
  challenges: string[]
  supports: string[]
  questions: string
  flarePattern: string
  earlySigns: string
  approvedSupports: string
  avoid: string
  contact: string
  urgent: string
}

const blankToolkit: ToolkitState = { matters: '', challenges: [], supports: [], questions: '', flarePattern: '', earlySigns: '', approvedSupports: '', avoid: '', contact: '', urgent: '' }
const challengeOptions = ['Sleep', 'School', 'Movement', 'Mood or stress', 'Concentration', 'Self-care', 'Friends or family', 'Hobbies']
const supportOptions = ['Medical review', 'Physical therapy', 'Occupational therapy', 'Pain psychology skills', 'Sleep assessment', 'School plan', 'Medication review', 'Specialist opinion']

function readToolkit(): { data: ToolkitState; persistent: boolean } {
  try {
    const persistent = window.localStorage.getItem('pain-toolkit-saved')
    if (persistent) return { data: { ...blankToolkit, ...JSON.parse(persistent) }, persistent: true }
    const session = window.sessionStorage.getItem('pain-toolkit-session')
    if (session) return { data: { ...blankToolkit, ...JSON.parse(session) }, persistent: false }
  } catch { /* use blank */ }
  return { data: blankToolkit, persistent: false }
}

function ToggleList({ legend, options, selected, onChange }: { legend: string; options: string[]; selected: string[]; onChange: (next: string[]) => void }) {
  return (
    <fieldset className="choice-fieldset"><legend>{legend}</legend><div className="choice-chips">{options.map((option) => <label key={option} className={selected.includes(option) ? 'checked' : ''}><input type="checkbox" checked={selected.includes(option)} onChange={(event) => onChange(event.target.checked ? [...selected, option] : selected.filter((item) => item !== option))} /><span>{option}</span></label>)}</div></fieldset>
  )
}

function formatToolkit(data: ToolkitState) {
  return `MY PAIN CONVERSATION GUIDE
Generated on ${new Date().toLocaleDateString()}

This is a discussion guide, not a diagnosis or treatment plan.

WHAT MATTERS TO ME
${data.matters || '—'}

CURRENT CHALLENGES
${data.challenges.length ? data.challenges.map((item) => `• ${item}`).join('\n') : '—'}

SUPPORTS I WANT TO DISCUSS
${data.supports.length ? data.supports.map((item) => `• ${item}`).join('\n') : '—'}

QUESTIONS FOR MY APPOINTMENT
${data.questions || '—'}

FLARE-PLAN DISCUSSION DRAFT — NOT FOR USE UNTIL REVIEWED BY MY CLINICIAN
My usual flare pattern: ${data.flarePattern || '—'}
Early signs I notice: ${data.earlySigns || '—'}
Supports my clinician has approved: ${data.approvedSupports || '—'}
Things my team says to avoid or limit: ${data.avoid || '—'}
Who to contact and when: ${data.contact || '—'}
My clinician's urgent/emergency instructions: ${data.urgent || '—'}

If symptoms are new, rapidly changing, severe, or different from the established pattern, follow your clinician’s safety plan or seek appropriate medical care.`
}

export function ToolkitPage() {
  const initial = useMemo(readToolkit, [])
  const [data, setData] = useState<ToolkitState>(initial.data)
  const [persistent, setPersistent] = useState(initial.persistent)
  const [savedMessage, setSavedMessage] = useState('')

  useEffect(() => {
    try {
      window.sessionStorage.setItem('pain-toolkit-session', JSON.stringify(data))
    } catch {
      setSavedMessage('This browser blocked temporary storage. Export or print before closing this page if you want a copy.')
    }
    if (persistent) {
      try { window.localStorage.setItem('pain-toolkit-saved', JSON.stringify(data)) }
      catch {
        setPersistent(false)
        setSavedMessage('This browser could not save a persistent copy. Your answers remain in this open page; export or print if needed.')
      }
    }
  }, [data, persistent])

  function update<K extends keyof ToolkitState>(key: K, value: ToolkitState[K]) { setData((old) => ({ ...old, [key]: value })) }
  function togglePersistent(next: boolean) {
    if (next) {
      try {
        window.localStorage.setItem('pain-toolkit-saved', JSON.stringify(data))
        setPersistent(true)
        setSavedMessage('Saved on this device.')
      } catch {
        setPersistent(false)
        setSavedMessage('This browser could not save a persistent copy. Export or print if you want a copy.')
      }
      return
    }
    setPersistent(false)
    try {
      window.localStorage.removeItem('pain-toolkit-saved')
      setSavedMessage('Persistent copy removed; this tab keeps a temporary draft.')
    } catch {
      setSavedMessage('The persistent copy could not be removed automatically. Clear site data in your browser settings.')
    }
  }
  function clear() {
    if (!window.confirm('Clear every answer in this toolkit on this device?')) return
    setData(blankToolkit); setPersistent(false)
    let removalFailed = false
    try { window.localStorage.removeItem('pain-toolkit-saved') } catch { removalFailed = true }
    try { window.sessionStorage.removeItem('pain-toolkit-session') } catch { removalFailed = true }
    setSavedMessage(removalFailed
      ? 'Answers were cleared from this page, but this browser did not confirm removal of saved storage. Clear this site’s data in browser settings.'
      : 'Toolkit cleared from this page and browser storage.')
  }
  function exportText() {
    const blob = new Blob([formatToolkit(data)], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'my-pain-conversation-guide.txt'; anchor.click()
    URL.revokeObjectURL(url)
  }
  function preventSubmit(event: FormEvent) { event.preventDefault() }

  return (
    <>
      <PageTitle eyebrow="Private by design · no account" title="Build a guide for your next conversation" intro={<p>Name what matters to you, what is getting in the way, and what you want to ask. This tool does not diagnose or recommend treatment. The reviewed draft stores answers in this browser and includes no feature that sends toolkit answers to us.</p>} />

      <Callout tone="blue" title="Your privacy choices" icon="◉">
        <p>Your draft uses temporary session storage by default; browsers normally remove it when that page session ends, but crash recovery and session restore vary. If you choose “Save on this device,” it will remain in this browser until you clear it. Anyone who uses this browser profile may be able to see a saved draft. Do not enter names, birth dates, addresses, account numbers, or other identifying details.</p>
      </Callout>

      <form className="toolkit-form" onSubmit={preventSubmit}>
        <section className="toolkit-step"><div className="toolkit-step-heading"><span>01</span><div><p className="eyebrow">Start with life, not a score</p><h2>What matters to me</h2></div></div><label className="large-textarea"><span>Activities, people, roles, or goals I want more access to</span><textarea value={data.matters} onChange={(event) => update('matters', event.target.value)} rows={4} maxLength={1000} placeholder="Example: eating lunch with friends, drawing again, getting through a morning class…" /></label></section>

        <section className="toolkit-step"><div className="toolkit-step-heading"><span>02</span><div><p className="eyebrow">Choose any that fit</p><h2>What is challenging right now</h2></div></div><ToggleList legend="Areas affected by pain or related symptoms" options={challengeOptions} selected={data.challenges} onChange={(value) => update('challenges', value)} /></section>

        <section className="toolkit-step"><div className="toolkit-step-heading"><span>03</span><div><p className="eyebrow">Ideas to discuss—not requests you must make</p><h2>Supports I want to ask about</h2></div></div><ToggleList legend="Supports to discuss with my healthcare team" options={supportOptions} selected={data.supports} onChange={(value) => update('supports', value)} /></section>

        <section className="toolkit-step"><div className="toolkit-step-heading"><span>04</span><div><p className="eyebrow">Prepare your appointment</p><h2>My questions</h2></div></div><label className="large-textarea"><span>Questions or decisions I want to discuss</span><textarea value={data.questions} onChange={(event) => update('questions', event.target.value)} rows={5} maxLength={1500} placeholder={'What mechanism seems most likely?\nWhat is this treatment meant to help?\nWhat would make us change the plan?'} /></label><a className="text-link" href="#/talk">See more teen-centered scripts →</a></section>

        <section className="toolkit-step flare-draft"><div className="toolkit-step-heading"><span>05</span><div><p className="eyebrow">Blank discussion draft</p><h2>Flare-plan template</h2></div></div><div className="flare-warning"><strong>Have your clinician review and approve this before using it.</strong><p>These blank fields do not provide treatment instructions. New or different symptoms may need reassessment rather than the usual flare plan.</p></div><div className="field-grid">
          <label><span>My usual flare pattern</span><textarea value={data.flarePattern} onChange={(event) => update('flarePattern', event.target.value)} rows={3} maxLength={700} /></label>
          <label><span>Early signs I notice</span><textarea value={data.earlySigns} onChange={(event) => update('earlySigns', event.target.value)} rows={3} maxLength={700} /></label>
          <label><span>Supports my clinician has approved</span><textarea value={data.approvedSupports} onChange={(event) => update('approvedSupports', event.target.value)} rows={3} maxLength={700} placeholder="Leave blank until discussed with your team" /></label>
          <label><span>Things my team says to avoid or limit</span><textarea value={data.avoid} onChange={(event) => update('avoid', event.target.value)} rows={3} maxLength={700} /></label>
          <label><span>Who to contact—and when</span><textarea value={data.contact} onChange={(event) => update('contact', event.target.value)} rows={3} maxLength={700} /></label>
          <label><span>My clinician’s urgent / emergency instructions</span><textarea value={data.urgent} onChange={(event) => update('urgent', event.target.value)} rows={3} maxLength={700} placeholder="Follow local emergency guidance until your clinician adds personal instructions" /></label>
        </div></section>

        <section className="toolkit-actions" aria-label="Toolkit storage and export actions">
          <label className="save-device"><input type="checkbox" checked={persistent} onChange={(event) => togglePersistent(event.target.checked)} /><span><strong>Save on this device</strong><small>Optional. Anyone using this browser profile may see it.</small></span></label>
          <div className="action-buttons"><button type="button" className="button primary" onClick={exportText}>Export plain-text guide</button><button type="button" className="button secondary" onClick={() => window.print()}>Print</button><button type="button" className="button danger-quiet" onClick={clear}>Clear my toolkit</button></div>
          <p className="storage-status" role="status">{savedMessage || (persistent ? 'Saved on this device.' : 'Temporary draft for this browser session.')}</p>
        </section>
      </form>

      <Callout tone="orange" title="This is not a diagnosis or treatment plan" icon="!">
        <p>Bring the exported guide to a clinician who knows your health. Do not put names or other identifying details in it if you plan to share it electronically. For emergencies or immediate danger, use the <a href="#/safety">safety page</a> instead of this tool.</p>
      </Callout>
    </>
  )
}

export function TalkPage() {
  const [audience, setAudience] = useState<'clinician' | 'family' | 'school'>('clinician')
  const audienceOptions = ['clinician', 'family', 'school'] as const
  const audienceTabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const extra = {
    clinician: [
      ['If you feel dismissed', 'I hear that the testing is reassuring. I still need help with how pain is affecting my life. What is the next step?'],
      ['If you want another view', 'I value what we have tried, and I would like another perspective because ___. Can you help me gather my records?'],
    ],
    family: [
      ['Ask for listening', 'I do not need you to solve this right now. Could you listen for five minutes and then ask what kind of help I want?'],
      ['Explain a plan', 'Supporting my plan may look like helping me pace and participate—not forcing me or doing everything for me.'],
    ],
    school: [
      ['Explain the impact', 'Pain is affecting my concentration and stamina. I want to stay connected to school, and I need support with ___.'],
      ['Review accommodations', 'Can we agree on which accommodations improve access now and when we will review the plan together?'],
    ],
  }

  function handleAudienceKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % audienceOptions.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + audienceOptions.length) % audienceOptions.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = audienceOptions.length - 1
    else return
    event.preventDefault()
    setAudience(audienceOptions[next])
    window.setTimeout(() => audienceTabRefs.current[next]?.focus(), 0)
  }

  return (
    <>
      <PageTitle eyebrow="Your voice · shared decisions" title="You should not have to prove that pain is real" intro={<p>These scripts can help make a conversation more specific. Use your own words. Adults and clinicians still have the responsibility to listen, explain uncertainty, assess safety, and involve you in decisions.</p>} />

      <section className="script-section">
        <SectionHeading eyebrow="Copy, adapt, or say it out loud" title="Questions for a healthcare visit" />
        <div className="script-grid">{talkScripts.map(([label, text], index) => <article key={text}><span className="script-number">{String(index + 1).padStart(2, '0')}</span><p className="eyebrow">{label}</p><blockquote>“{text}”</blockquote><CopyButton text={text} /></article>)}</div>
      </section>

      <section className="audience-scripts full-bleed">
        <div><p className="eyebrow">Different room, same voice</p><h2>Talking with…</h2><div className="segmented" role="tablist" aria-label="Choose who you are talking with">{audienceOptions.map((item, index) => <button ref={(node) => { audienceTabRefs.current[index] = node }} id={`audience-tab-${item}`} role="tab" tabIndex={audience === item ? 0 : -1} aria-selected={audience === item} aria-controls={`audience-panel-${item}`} key={item} className={audience === item ? 'active' : ''} onClick={() => setAudience(item)} onKeyDown={(event) => handleAudienceKey(event, index)}>{item === 'clinician' ? 'A clinician' : item === 'family' ? 'Family / friends' : 'School'}</button>)}</div></div>
        <div id={`audience-panel-${audience}`} className="audience-panel" role="tabpanel" aria-labelledby={`audience-tab-${audience}`}>{extra[audience].map(([label, text]) => <article key={text}><p className="eyebrow">{label}</p><blockquote>“{text}”</blockquote><CopyButton text={text} /></article>)}</div>
      </section>

      <section className="visit-map"><SectionHeading eyebrow="Before · during · after" title="Make the visit easier to track" /><div className="visit-steps"><article><span>Before</span><h3>Pick two priorities</h3><p>Write what matters most, what changed, and one decision you need. Bring an updated medicine list if relevant.</p></article><article><span>During</span><h3>Ask for plain language</h3><p>Repeat back the plan: “So the next step is ___, we are watching ___, and I should contact you if ___?”</p></article><article><span>After</span><h3>Save the plan</h3><p>Write who is doing what and when follow-up happens. Contact the team if the plan is unclear or circumstances change.</p></article></div><a className="button primary" href="#/toolkit">Build my discussion guide</a></section>

      <Callout tone="purple" title="Support for stress or mood can belong beside physical care" icon="↔"><p>You can want help with anxiety, low mood, trauma, sleep, or coping and still expect physical symptoms to be taken seriously. The relationships can go both directions; none of this assigns blame.</p></Callout>
    </>
  )
}

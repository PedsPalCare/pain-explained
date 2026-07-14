export type PageId =
  | 'home'
  | 'pain-basics'
  | 'signal'
  | 'types'
  | 'persistent'
  | 'treatment'
  | 'toolkit'
  | 'talk'
  | 'safety'
  | 'faq'
  | 'sources'

export type NavItem = { id: PageId; label: string; eyebrow: string }

export const navItems: NavItem[] = [
  { id: 'home', label: 'Start here', eyebrow: 'Welcome' },
  { id: 'pain-basics', label: 'What pain is', eyebrow: 'The basics' },
  { id: 'signal', label: 'Follow a signal', eyebrow: 'Normal pathway' },
  { id: 'types', label: 'Types of pain', eyebrow: 'Compare' },
  { id: 'persistent', label: 'Why pain persists', eyebrow: 'Chronic pain' },
  { id: 'treatment', label: 'Treatment toolbox', eyebrow: 'What can help' },
  { id: 'toolkit', label: 'My toolkit', eyebrow: 'Plan a conversation' },
  { id: 'talk', label: 'Talk about pain', eyebrow: 'Useful scripts' },
  { id: 'safety', label: 'When to get help', eyebrow: 'Safety' },
  { id: 'faq', label: 'FAQ', eyebrow: 'Common questions' },
  { id: 'sources', label: 'How we know', eyebrow: 'Evidence' },
]

export type Myth = { myth: string; accurate: string; nuance: string; sourceIds: string[] }

export const myths: Myth[] = [
  {
    myth: 'If a scan is normal, the pain is fake.',
    accurate: 'A scan answers certain questions. It cannot measure the whole experience of pain.',
    nuance: 'Pain is real even when a test does not show its full mechanism. Normal results can be reassuring for the specific problems the test was built to find—but new or changing symptoms still deserve medical attention.',
    sourceIds: ['IASP', 'RAJA2020', 'WHO2020'],
  },
  {
    myth: 'Pain is either physical or psychological.',
    accurate: 'Pain involves body, brain, emotions, attention, relationships, and context at the same time.',
    nuance: '“Biopsychosocial” is whole-person medical care. It does not mean “psychological pain,” and it never means you caused your pain.',
    sourceIds: ['RAJA2020', 'WHO2020'],
  },
  {
    myth: 'More pain always means more damage.',
    accurate: 'Pain and tissue injury are related, but the size of one does not always match the size of the other.',
    nuance: 'Pain can rise because of inflammation, nerve injury, sensitization, sleep loss, stress, or many signals together. A sudden major change should not automatically be blamed on sensitization.',
    sourceIds: ['IASP', 'BASBAUM2009', 'WOOLF2011'],
  },
  {
    myth: 'Seeing a psychologist means my doctor does not believe me.',
    accurate: 'Pain psychologists treat real effects of pain on the nervous system, coping, sleep, mood, fear, and daily life.',
    nuance: 'Psychological treatment can be one useful part of care whether or not a mental-health diagnosis is present. It should not replace evaluation or treatment of active disease.',
    sourceIds: ['PSYCH2018', 'WHO2020'],
  },
  {
    myth: 'If I move while hurting, I am definitely injuring myself.',
    accurate: 'Symptoms during movement do not always mean new injury—but sometimes movement really does need to be limited or modified.',
    nuance: 'The safe plan depends on the diagnosis. Active inflammation, instability, injury, cardiopulmonary limits, dysautonomia, or post-exertional symptom worsening may change what is appropriate.',
    sourceIds: ['ACTIVITY2023', 'WHO2020'],
  },
  {
    myth: 'I should push through every symptom no matter what.',
    accurate: 'Rehabilitation is planned, flexible, and condition-specific—not forced activity.',
    nuance: 'A good plan balances participation and pacing, respects medical restrictions, and tells you what changes should trigger reassessment.',
    sourceIds: ['WHO2020', 'ACTIVITY2023'],
  },
]

export type SignalStep = {
  id: string
  number: number
  title: string
  quick: string
  deeper: string
  analogy?: string
  sourceIds: string[]
}

export const signalSteps: SignalStep[] = [
  {
    id: 'threat', number: 1, title: 'Potential threat',
    quick: 'Heat, pressure, chemicals, injury, or inflammation may activate threat-sensing nerve endings.',
    deeper: 'A noxious stimulus is an event that damages or threatens normal tissue. Local inflammatory chemicals can change how responsive nearby nociceptors are.',
    analogy: 'Analogy: like a smoke detector noticing particles or heat. Unlike a detector, biology is living, adjustable, and influenced by many inputs.',
    sourceIds: ['IASP', 'BASBAUM2009', 'ECCLESTON2021'],
  },
  {
    id: 'transduction', number: 2, title: 'Transduction',
    quick: 'Nociceptors turn mechanical, thermal, or chemical energy into electrical activity.',
    deeper: 'Nociceptors are high-threshold sensory receptors. Different ion channels respond to different kinds of potentially harmful input.',
    sourceIds: ['IASP', 'BASBAUM2009', 'ECCLESTON2021'],
  },
  {
    id: 'peripheral', number: 3, title: 'Peripheral transmission',
    quick: 'The signal travels along a primary sensory nerve toward the spinal cord.',
    deeper: 'Thinly myelinated A-delta fibers usually conduct faster than unmyelinated C fibers. Neither fiber maps perfectly to one pain feeling, so “sharp” or “burning” cannot identify a fiber by itself.',
    analogy: 'Analogy: a notification moving along a network. Nerves are cells, not literal wires or phone cables.',
    sourceIds: ['BASBAUM2009', 'ECCLESTON2021'],
  },
  {
    id: 'dorsal', number: 4, title: 'DRG + dorsal horn',
    quick: 'The sensory cell body sits in a dorsal root ganglion (DRG). Its central branch enters the back of the spinal cord.',
    deeper: 'In the dorsal horn, primary afferents communicate with spinal neurons and local circuits. Excitatory and inhibitory signaling begins shaping what is sent onward.',
    sourceIds: ['BASBAUM2009', 'ECCLESTON2021'],
  },
  {
    id: 'ascending', number: 5, title: 'Ascending pathways',
    quick: 'Spinal neurons send information upward through anterolateral pathways to brainstem, thalamic, and other regions.',
    deeper: 'The spinothalamic system is important, but nociceptive information travels in more than one ascending pathway and connects with networks involved in arousal, emotion, and protective action.',
    sourceIds: ['BASBAUM2009', 'ECCLESTON2021', 'KUNER2017'],
  },
  {
    id: 'meaning', number: 6, title: 'Perception + meaning',
    quick: 'Distributed brain networks combine body signals with attention, memory, emotion, expectations, and context.',
    deeper: 'There is no single “pain center.” Sensory-discriminative, emotional, cognitive, and action-related processes interact to create a personal conscious experience.',
    analogy: 'Analogy: a mixing board blends several channels. The brain is far more complex, and no person can simply slide pain to zero by thinking differently.',
    sourceIds: ['RAJA2020', 'ECCLESTON2021', 'KUNER2017'],
  },
  {
    id: 'protect', number: 7, title: 'Protective responses',
    quick: 'The body may withdraw, guard, change heart rate, learn from the event, and choose an action.',
    deeper: 'Some responses happen before conscious pain, such as a spinal withdrawal reflex. Nociception can also produce autonomic or behavioral responses without necessarily proving a conscious pain experience.',
    sourceIds: ['IASP', 'BASBAUM2009', 'ECCLESTON2021'],
  },
  {
    id: 'descending', number: 8, title: 'Descending modulation',
    quick: 'Brain and brainstem networks can turn incoming spinal signaling down—or up.',
    deeper: 'Descending systems can inhibit or facilitate dorsal-horn processing. Context matters biologically, but this does not mean pain can be switched off through willpower.',
    analogy: 'Analogy: the volume can change before a signal reaches the speakers. It is not a conscious on/off knob.',
    sourceIds: ['BASBAUM2009', 'ECCLESTON2021', 'KUNER2017'],
  },
]

export type PainType = {
  id: 'nociceptive' | 'neuropathic' | 'nociplastic' | 'mixed'
  title: string
  color: string
  means: string
  mayFeel: string
  examples: string
  nervousSystem: string
  treatments: string
  notMean: string
  sourceIds: string[]
}

export const painTypes: PainType[] = [
  {
    id: 'nociceptive', title: 'Nociceptive', color: 'orange',
    means: 'Pain from actual or threatened damage to non-nerve tissue that activates nociceptors.',
    mayFeel: 'Sore, aching, sharp, throbbing, cramping, or tender. Descriptors overlap with other mechanisms.',
    examples: 'Examples—not diagnoses: a sprained joint; inflamed tissue; bone or muscle pain. Visceral pain from organs may be diffuse, cramping, or felt somewhere else.',
    nervousSystem: 'A normally functioning somatosensory system responds to mechanical, thermal, chemical, or inflammatory input.',
    treatments: 'Treat the cause when possible. Depending on the condition: protection while tissue heals, anti-inflammatory treatment, rehabilitation, or other disease-directed care.',
    notMean: 'It does not mean imaging will always show the source or that every ache equals new damage.',
    sourceIds: ['IASP', 'WHO2020'],
  },
  {
    id: 'neuropathic', title: 'Neuropathic', color: 'red',
    means: 'Pain caused by a lesion or disease of the somatosensory nervous system.',
    mayFeel: 'Burning, electric, shooting, tingling, numb, or painful to light touch—but words alone cannot prove neuropathic pain.',
    examples: 'Examples—not self-tests: pain after a documented nerve injury, some neuropathies, or a lesion affecting central sensory pathways.',
    nervousSystem: 'Injured or diseased peripheral or central sensory pathways may fire abnormally or process input differently.',
    treatments: 'Treat the underlying disease when possible; rehabilitation, topical approaches, and selected pain-modulating medicines may be considered for specific diagnoses.',
    notMean: 'It is not a synonym for severe pain. A “frayed cable” is only an analogy—and only fits when a nerve lesion or disease exists.',
    sourceIds: ['IASP', 'MEDS2019'],
  },
  {
    id: 'nociplastic', title: 'Nociplastic', color: 'purple',
    means: 'Pain arising from altered nociception when ongoing tissue damage or a somatosensory lesion does not clearly explain it.',
    mayFeel: 'Localized, regional, multifocal, or widespread; sensitive to pressure, movement, temperature, or other inputs. No one descriptor proves it.',
    examples: 'This is a mechanism label, not a shortcut diagnosis. Some chronic primary pain conditions may have nociplastic features after clinical assessment.',
    nervousSystem: 'Amplification, reduced inhibition, or other altered processing may contribute. The exact mix is not fully known in each person.',
    treatments: 'Often a personalized mix of education, rehabilitation, psychological pain skills, sleep care, school support, and selected medical treatments.',
    notMean: 'It does not mean “nothing is wrong,” “no biology,” “all chronic pain,” or “stop checking new symptoms.”',
    sourceIds: ['IASP', 'WHO2020', 'WOOLF2011'],
  },
  {
    id: 'mixed', title: 'Mixed', color: 'green',
    means: 'More than one pain mechanism is present at the same time or changes over time.',
    mayFeel: 'Any combination. Feeling words overlap, so the full history, exam, condition, and sometimes tests matter.',
    examples: 'Examples—not diagnoses: active inflammation plus nerve injury; healing tissue plus sensitized processing.',
    nervousSystem: 'Nociceptor activation, nerve-system lesions, and altered processing can contribute in different proportions.',
    treatments: 'The toolbox may need more than one target, such as disease treatment plus rehabilitation and nervous-system regulation.',
    notMean: 'It does not mean a clinician is uncertain in a careless way; biology can genuinely be multi-mechanism.',
    sourceIds: ['IASP', 'WHO2020'],
  },
]

export type PersistRoute = { title: string; body: string; label: string; sourceIds: string[] }

export const persistenceRoutes: PersistRoute[] = [
  { title: 'Ongoing input', label: 'Cause or contributor', body: 'Active inflammation, disease, repeated injury, or another tissue process can keep nociceptive input going. Chronic rehabilitation should complement—not replace—disease-directed care.', sourceIds: ['WHO2020', 'BASBAUM2009'] },
  { title: 'Nerve lesion or disease', label: 'Cause or contributor', body: 'A peripheral or central somatosensory lesion can produce neuropathic pain and longer-lasting changes in sensory pathways.', sourceIds: ['IASP', 'BASBAUM2009'] },
  { title: 'Peripheral sensitization', label: 'Mechanism', body: 'Nociceptors in and near injured or inflamed tissue can become more responsive and need less input to fire.', sourceIds: ['IASP', 'BASBAUM2009'] },
  { title: 'Central sensitization', label: 'Mechanism', body: 'Central nociceptive neurons can respond more strongly to normal or below-threshold input. Clinicians infer this indirectly; it is not confirmed by pain alone.', sourceIds: ['IASP', 'WOOLF2011'] },
  { title: 'Changed modulation', label: 'Mechanism', body: 'Descending and local systems that normally inhibit or facilitate incoming signals may shift their balance.', sourceIds: ['BASBAUM2009', 'KUNER2017'] },
  { title: 'Learning + protection', label: 'Possible maintaining factor', body: 'Attention, expectations, fear, avoidance, or protective habits can interact with pain biology. These are adaptations—not blame—and they are not the whole explanation for everyone.', sourceIds: ['RAJA2020', 'WHO2020'] },
  { title: 'Sleep, stress, mood + life', label: 'Bidirectional factor', body: 'Pain can disrupt sleep, school, mood, activity, and connection; each can also feed back into pain and disability. Association is not proof that any one factor caused the pain.', sourceIds: ['SLEEP2022', 'WHO2020'] },
  { title: 'Neuroimmune signaling', label: 'Emerging mechanism', body: 'Immune and glial signaling can shape nociceptive processing. Much detailed evidence is preclinical, so it should not be used as a personal diagnosis or a promise for a specific treatment.', sourceIds: ['BASBAUM2009', 'KUNER2017'] },
]

export type TreatmentItem = {
  id: string
  category: 'Foundations' | 'Rehabilitation' | 'Mind–body' | 'Daily life' | 'Medication' | 'Specialist'
  title: string
  target: string
  why: string
  evidence: string
  helps: string[]
  limits: string
  notNow: string
  exceptions: string
  ask: string
  sourceIds: string[]
}

export const treatments: TreatmentItem[] = [
  {
    id: 'evaluation', category: 'Foundations', title: 'Medical evaluation + disease-directed care',
    target: 'An underlying disease, new injury, or comorbid condition—and the whole impact of pain.',
    why: 'A good plan starts with a history, examination, appropriate testing, and treatment of identified causes. Reassessment matters when the pattern changes.',
    evidence: 'Pediatric guideline best practice: assessment should be biopsychosocial, person-centered, and linked to the underlying condition when present.',
    helps: ['pain', 'safety', 'function', 'quality of life'],
    limits: 'No test can measure every contributor. More testing is not always more informative.',
    notNow: 'A repeat scan or procedure may not be recommended when it will not answer a new clinical question or change care.',
    exceptions: 'New, rapidly changing, or concerning symptoms require reassessment; never assume every change is “just chronic pain.”',
    ask: 'What has been ruled in, what remains uncertain, and what change would lead to more testing?',
    sourceIds: ['WHO2020', 'RAJA2020'],
  },
  {
    id: 'education', category: 'Foundations', title: 'Pain education + shared goals',
    target: 'Understanding, uncertainty, confidence, and goals that matter to you.',
    why: 'A shared map can make the plan less mysterious and connect each treatment to pain, sleep, function, school, or quality of life.',
    evidence: 'WHO supports education and shared decision-making within multimodal care. Pain education alone should not be oversold as a stand-alone cure.',
    helps: ['understanding', 'coping', 'participation'],
    limits: 'Knowing the science does not automatically turn pain off, and evidence for stand-alone pain neuroscience education remains limited.',
    notNow: 'Education should not replace evaluation or imply that understanding pain is enough to fix it.',
    exceptions: 'Information should be adapted for culture, communication style, disability, development, and what you want to know.',
    ask: 'What is each part of the plan meant to change, and how will we know if it helps?',
    sourceIds: ['WHO2020', 'FISHER2022'],
  },
  {
    id: 'pt', category: 'Rehabilitation', title: 'Physical therapy + graded re-engagement',
    target: 'Mobility, strength, balance, endurance, confidence with movement, and condition-specific desensitization.',
    why: 'An individualized plan can help rebuild access to daily life and reduce all-or-nothing “boom-and-bust” patterns.',
    evidence: 'Pediatric trials suggest possible benefits for pain and disability in some musculoskeletal conditions, but certainty is very low and results vary by diagnosis.',
    helps: ['function', 'participation', 'confidence', 'sometimes pain'],
    limits: 'Symptoms may rise at first, but that cannot automatically be assumed safe. Adverse events are incompletely reported in trials.',
    notNow: 'Generic “just exercise” or forced activity is not appropriate when diagnosis, medical restrictions, or post-exertional worsening have not been considered.',
    exceptions: 'Active inflammation, instability, cardiopulmonary disease, dysautonomia, or post-exertional symptom exacerbation may require a modified plan.',
    ask: 'What is my safe starting point, how will we progress, and what symptoms mean stop and reassess?',
    sourceIds: ['ACTIVITY2023', 'WHO2020'],
  },
  {
    id: 'ot', category: 'Rehabilitation', title: 'Occupational therapy + daily-life design',
    target: 'Self-care, school, routines, hobbies, chores, sensory challenges, ergonomics, and energy use.',
    why: 'OT starts with what you need and want to do, then adapts tasks and rebuilds participation.',
    evidence: 'Pediatric OT-related evidence is promising but limited; effects are hard to separate from multi-component pain programs.',
    helps: ['independence', 'school', 'participation', 'quality of life'],
    limits: 'No one pacing or sensory strategy fits every condition. Long-term accommodation plans should be reviewed with the teen.',
    notNow: 'A passive adaptation alone may not be enough when a supported participation plan is possible.',
    exceptions: 'Useful accommodations can be essential access tools and should not be removed simply to “prove” motivation.',
    ask: 'Can we make this task more accessible now while keeping a realistic participation goal?',
    sourceIds: ['OT2022', 'IIPT2022'],
  },
  {
    id: 'psych', category: 'Mind–body', title: 'CBT, ACT, relaxation, biofeedback + family skills',
    target: 'Nervous-system regulation, coping, fear, attention, distress, disability, and responses around pain.',
    why: 'Skills may include testing unhelpful predictions, making room for difficult sensations, relaxation, paced breathing, exposure, or choosing actions linked to values.',
    evidence: 'Pediatric systematic reviews find benefits for selected pain and disability outcomes; effects differ by pain condition, outcome, and time point.',
    helps: ['coping', 'function', 'disability', 'sometimes pain', 'mood'],
    limits: 'Not every therapy helps every teen, and trials have gaps in long-term and adverse-event reporting.',
    notNow: 'It should not be presented as proof that pain is imagined or used instead of needed medical care.',
    exceptions: 'The approach should fit the teen’s goals, culture, neurotype, communication needs, and trauma history.',
    ask: 'What happens in a session, and which outcome are we targeting?',
    sourceIds: ['PSYCH2018', 'WHO2020'],
  },
  {
    id: 'sleep', category: 'Daily life', title: 'Sleep health + daily rhythms',
    target: 'Sleep timing, sleep quality, daytime alertness, and possible sleep disorders.',
    why: 'Pain can disrupt sleep, and poor sleep can heighten pain and make coping and concentration harder.',
    evidence: 'Pediatric studies support a bidirectional relationship; direct evidence for specific sleep treatments within every pain condition is still developing.',
    helps: ['sleep', 'energy', 'coping', 'sometimes pain'],
    limits: '“Just sleep more” ignores insomnia, circadian shifts, medications, breathing disorders, environment, and pain itself.',
    notNow: 'Rigid advice that is impossible in your home, school, or medical situation is unlikely to be useful.',
    exceptions: 'Snoring, pauses in breathing, extreme daytime sleepiness, or other concerning sleep symptoms need clinical assessment.',
    ask: 'Should we assess a sleep disorder, medication effect, or circadian problem—not only sleep habits?',
    sourceIds: ['SLEEP2022', 'WHO2020'],
  },
  {
    id: 'school', category: 'Daily life', title: 'School, friends + participation plan',
    target: 'Access to learning, connection, identity, hobbies, and realistic daily participation.',
    why: 'A coordinated plan can pair accommodations with supported re-entry or participation goals instead of punishment or all-or-nothing withdrawal.',
    evidence: 'WHO emphasizes functioning and participation. Intensive interdisciplinary programs often include school and social goals, but the best plan is individual.',
    helps: ['school', 'connection', 'identity', 'function'],
    limits: 'Attendance alone is not the only outcome, and forced full-time return may be unsafe or inaccessible for some conditions.',
    notNow: 'Long-term withdrawal should be reviewed, but access accommodations should not be removed before a safe plan exists.',
    exceptions: 'Active disease, medical isolation, fatigue syndromes, disability access, and mental-health safety may require different pacing or formats.',
    ask: 'Which accommodations improve access now, and what gradual goal feels meaningful and medically safe?',
    sourceIds: ['WHO2020', 'IIPT2022'],
  },
  {
    id: 'simple-meds', category: 'Medication', title: 'Acetaminophen, NSAIDs + migraine-specific medicines',
    target: 'A specific indication such as acute pain, inflammatory nociceptive pain, a localized target, or migraine.',
    why: 'A medicine is more likely to help when its target matches the suspected mechanism and diagnosis.',
    evidence: 'No eligible chronic-noncancer-pain acetaminophen trials were found; NSAID evidence is mainly from juvenile arthritis; migraine medicines have separate diagnosis-specific guidance. None can be generalized to all chronic pain.',
    helps: ['condition-specific pain', 'inflammation', 'migraine'],
    limits: 'Benefits, organ risks, interactions, medication-overuse headache, and monitoring differ by drug and condition. This guide does not summarize topical-drug evidence.',
    notNow: 'A medicine may be declined when the target is unclear, benefit has not appeared, risks outweigh benefit, or it duplicates another treatment.',
    exceptions: 'Disease-directed protocols for inflammatory conditions, migraine, sickle cell disease, cancer, or acute injury may be very different.',
    ask: 'What exact target does this medicine have, how long is a fair trial, and what side effects should I report?',
    sourceIds: ['ACET2017', 'NSAID2017', 'MIGRAINE2019', 'MEDS2019'],
  },
  {
    id: 'modulators', category: 'Medication', title: 'Gabapentinoids, tricyclics + SNRIs',
    target: 'Selected neuropathic pain or pain-modulation goals; sometimes sleep or another comorbidity.',
    why: 'Medicines first developed for seizures or depression also affect signaling used in some pain pathways. Their origin does not define why you were offered one.',
    evidence: 'Pediatric efficacy and long-term safety data for chronic pain are sparse and condition-specific; many uses are off-label.',
    helps: ['selected neuropathic pain', 'sleep for some', 'pain modulation'],
    limits: 'Sedation, dizziness, cognitive or mood effects, interactions, and other risks vary. Monitoring and a clear stop/continue plan matter.',
    notNow: 'A class name or adult trial is not enough to show it will help a teen. One is not automatically “best.”',
    exceptions: 'Evidence and approvals can differ for a specific diagnosis or coexisting condition.',
    ask: 'Is the evidence pediatric, adult, or mechanistic—and what outcome are we watching?',
    sourceIds: ['GABAP2017', 'ANTIDEP2017', 'MEDS2019'],
  },
  {
    id: 'opioids', category: 'Medication', title: 'Opioids',
    target: 'Selected severe pain contexts—not one broad category of all pain.',
    why: 'Opioids may be appropriate for some acute severe pain, postoperative pain, sickle cell crises, cancer pain, palliative care, or life-limiting illness under trained supervision.',
    evidence: 'No eligible randomized trials established long-term benefit for pediatric chronic noncancer pain. WHO and AAP emphasize context, multimodal care, monitoring, and stewardship.',
    helps: ['selected acute severe pain', 'cancer or palliative contexts'],
    limits: 'Constipation, nausea, sedation, tolerance, physical dependence, overdose, and possible opioid-induced hyperalgesia are concerns. Pediatric frequency of hyperalgesia is unknown; addiction is not inevitable.',
    notNow: 'They are generally not routine treatment for chronic primary or nociplastic pain because long-term benefit is unproven and burdens can be substantial.',
    exceptions: 'Chronic primary pain is not the same as cancer pain, end-of-life care, sickle cell crises, acute injury, or selected life-limiting conditions.',
    ask: 'What is the indication, safety plan, monitoring plan, and supervised plan if it is not helping?',
    sourceIds: ['OPIOID2017', 'OIH2018', 'WHO2020', 'AAP2024'],
  },
  {
    id: 'integrative', category: 'Mind–body', title: 'Heat/cold, massage, yoga, mindfulness, acupuncture + TENS',
    target: 'Comfort, movement, relaxation, attention, and selected symptoms.',
    why: 'Some may be reasonable add-ons when they fit your diagnosis, preferences, access, and safety needs.',
    evidence: 'Pediatric evidence varies widely by approach and condition. Popularity is not the same as proven benefit.',
    helps: ['comfort', 'relaxation', 'movement', 'coping'],
    limits: 'Time, cost, access, skin injury, dizziness, infection, interactions, or other risks can matter. “Natural” does not mean risk-free.',
    notNow: 'Repeated passive treatments alone may crowd out care that builds skills or function, especially if benefit is short-lived.',
    exceptions: 'A passive comfort treatment can still have value in palliative care, active disease, acute flares, or as a chosen adjunct.',
    ask: 'What is the evidence for my condition, what are the risks and cost, and what goal would show it is worthwhile?',
    sourceIds: ['WHO2020', 'FISHER2022'],
  },
  {
    id: 'iipt', category: 'Specialist', title: 'Interdisciplinary pain care + intensive rehabilitation',
    target: 'Substantial disability across movement, self-care, school, sleep, coping, and family life.',
    why: 'A coordinated team shares goals and may provide PT, OT, psychology, medicine, nursing, school support, and other care together.',
    evidence: 'A pediatric individual-patient-data review supports improvements in disability and related outcomes for selected youth; programs and evidence quality vary.',
    helps: ['function', 'school', 'coping', 'quality of life', 'sometimes pain'],
    limits: 'Programs are intensive, costly, not equally accessible, and not a cure. Fit and medical stability matter.',
    notNow: 'It may be unnecessary when outpatient care is working or inappropriate until active medical problems are stabilized.',
    exceptions: 'The model should adapt for disability, neurodivergence, active disease, and medical complexity—not demand one definition of success.',
    ask: 'What outcomes does this program track, how is care individualized, and what follow-up happens afterward?',
    sourceIds: ['IIPT2022', 'WHO2020'],
  },
  {
    id: 'procedures', category: 'Specialist', title: 'Ketamine + other specialist procedures',
    target: 'A defined diagnosis or mechanism in a carefully selected specialist setting.',
    why: 'A specialist may discuss an infusion or procedure only after identifying a condition-specific target and reviewing alternatives.',
    evidence: 'This guide found only uncontrolled pediatric observational evidence for ketamine, which cannot prove durable benefit. It does not summarize efficacy evidence for blocks, injections, neuromodulation, or surgery.',
    helps: ['condition-specific discussion', 'selected specialist target'],
    limits: 'Evidence for one option cannot be transferred to another. Monitoring, short- and long-term risks, burden, cost, access, and uncertain durability matter.',
    notNow: 'An invasive or high-cost option may not be advised without a defined target, reasonable evidence, or a favorable benefit–risk balance.',
    exceptions: 'Procedures can be appropriate for a well-defined lesion, acute indication, cancer pain, or another specialist diagnosis.',
    ask: 'What is the target, evidence in teens, realistic duration of benefit, alternatives, and exit plan if it does not help?',
    sourceIds: ['KETAMINE2015', 'WHO2020'],
  },
  {
    id: 'cannabis', category: 'Medication', title: 'Cannabis and cannabinoid products',
    target: 'Varies by product; claims often exceed evidence for pediatric chronic pain.',
    why: 'Families may ask about cannabinoids when other options have not helped. A nonjudgmental, clinician-guided discussion is safer than guessing.',
    evidence: 'Rigorous pediatric chronic-pain efficacy data are sparse. Evidence for purified CBD in certain epilepsies should not be generalized to pain.',
    helps: ['uncertain for pediatric chronic pain'],
    limits: 'THC-related cognitive, developmental, psychiatric, and driving risks; drug interactions; contamination; dose and label variability; cost; and laws differ.',
    notNow: 'A clinician may advise against it when evidence is absent, products are unregulated, interactions or psychiatric risk are concerning, or legal access is unclear.',
    exceptions: 'Specific regulated cannabinoid medicines have evidence for particular non-pain diagnoses; that is a different question.',
    ask: 'Which exact product and target are we discussing, what pediatric evidence exists, and how would safety and interactions be monitored?',
    sourceIds: ['CANNABIS2024', 'WHO2020'],
  },
]

export const notRightNow = [
  { title: 'Rest or immobilization without a medical reason', text: 'Ask why it is being used and when it will be reviewed. Individualized care may include condition-appropriate activity; injury, instability, surgery, or active disease can require rest or restriction.', sourceIds: ['WHO2020', 'ACTIVITY2023'] },
  { title: 'Repeat tests for an unchanged pattern', text: 'A team may not repeat a test when it will not answer a new clinical question or change care. New findings, a changed pattern, or red flags can change that decision.', sourceIds: ['WHO2020'] },
  { title: 'A single passive approach as the whole plan', text: 'Comfort options can be one part of care. Pediatric guidance supports an individualized multimodal plan rather than assuming one passive method addresses every contributor or goal.', sourceIds: ['WHO2020', 'FISHER2022'] },
  { title: 'An intervention without a defined target', text: 'The pediatric ketamine evidence summarized here is uncontrolled and cannot be transferred to other procedures. Ask for option-specific evidence, alternatives, and a plan for measuring benefit.', sourceIds: ['KETAMINE2015', 'WHO2020'] },
  { title: '“Miracle cures,” detoxes, or unreviewed supplements', text: 'A cure claim or testimonial is not proof. In the United States, supplements are not approved for safety and effectiveness before sale, and some can interact with medicines; regulation differs elsewhere.', sourceIds: ['FDA-SUPPLEMENTS'] },
  { title: 'Forced activity or sudden loss of accommodations', text: 'Function-focused care is not punishment. Activity evidence is condition-specific and very uncertain; plans should be individualized, accessible, and shaped with the teen.', sourceIds: ['ACTIVITY2023', 'WHO2020'] },
]

export const talkScripts = [
  ['When tests are normal', 'I know the scan was normal, but the pain is still affecting ___. What did the scan rule out, and what might it not show?'],
  ['Ask about mechanism', 'What pain mechanism seems most likely right now? Could more than one be involved? What is still uncertain?'],
  ['Name the goal', 'What is this treatment supposed to help most—pain, sleep, function, school, mood, or something else?'],
  ['Plan the trial', 'How long should we try this? What would make us continue, change, or stop it?'],
  ['Plan for change', 'Which symptoms should make me contact you, get checked soon, or seek emergency help?'],
  ['Whole-person care', 'I want support with stress or mood, and I also want my physical symptoms taken seriously. Can we do both?'],
  ['Ask for options', 'What are the reasonable options, including waiting or getting another opinion? What are the benefits and downsides of each?'],
  ['Say the plan is not working', 'We agreed to watch ___. It has not improved / the side effects are ___. Can we review the plan?'],
]

export type Faq = { q: string; a: string; sourceIds: string[] }
export const faqs: Faq[] = [
  { q: 'Why do I hurt when tests are normal?', a: 'Tests answer specific questions; they do not measure pain itself or every nervous-system process. A normal result can make a particular disease or injury less likely without making pain fake. Ask what was tested, what was ruled out, and when a change deserves reassessment.', sourceIds: ['IASP', 'RAJA2020', 'WHO2020'] },
  { q: 'Can chronic pain improve?', a: 'Yes, improvement is possible, but no website can predict one person’s path. Pain, function, sleep, confidence, and participation may change at different speeds. Progress can be uneven, and persistent symptoms are not a failure of effort.', sourceIds: ['WHO2020', 'IIPT2022'] },
  { q: 'Does “chronic” mean forever?', a: 'No. “Chronic” is a time description—generally pain that lasts or recurs longer than three months—not a prediction that it will never change.', sourceIds: ['TREEDE2015'] },
  { q: 'Why is pain worse when I am stressed or exhausted?', a: 'Stress, attention, emotion, arousal, and sleep can change pain processing; pain also changes those same systems. This two-way biology does not mean stress caused the pain or that you can think it away.', sourceIds: ['RAJA2020', 'SLEEP2022'] },
  { q: 'Why focus on function if I still hurt?', a: 'Pain relief still matters. Function goals protect access to school, relationships, independence, and identity while the team also works on symptoms and causes. Sometimes participation improves before pain intensity; sometimes it does not.', sourceIds: ['WHO2020', 'IIPT2022'] },
  { q: 'Can movement make pain worse?', a: 'Movement may temporarily increase symptoms without injury in some conditions, but movement can also be unsafe with active injury, inflammation, instability, or certain medical limits. The right plan is diagnosis-specific and should include stop/reassess rules.', sourceIds: ['ACTIVITY2023', 'WHO2020'] },
  { q: 'Why am I being offered therapy used for anxiety or depression?', a: 'CBT, ACT, relaxation, and biofeedback work with attention, learning, arousal, coping, and behavior—systems involved in real pain. They may help even without anxiety or depression and should not replace needed medical care.', sourceIds: ['PSYCH2018', 'WHO2020'] },
  { q: 'Why an antidepressant or antiseizure medicine for pain?', a: 'Some medicines affect signaling shared by mood, seizures, sleep, and pain. The original label does not mean your pain is caused by depression or that you have seizures. Pediatric pain evidence is limited, so ask about the exact target, risks, and trial plan.', sourceIds: ['ANTIDEP2017', 'GABAP2017', 'MEDS2019'] },
  { q: 'Why not opioids, ketamine, cannabis, surgery, or more scans?', a: 'A team may say “not right now” when the target is unclear, pediatric evidence is weak, benefit is unlikely to last, burdens outweigh likely benefit, or the option distracts from a safer plan. Each has important exceptions for specific diagnoses and contexts.', sourceIds: ['OPIOID2017', 'KETAMINE2015', 'CANNABIS2024', 'WHO2020'] },
  { q: 'What if my plan is not working?', a: 'Ask to review the target, time frame, side effects, barriers, diagnosis, and what has changed. A plan can be adjusted without blaming you. New or substantially changed symptoms may require fresh medical assessment.', sourceIds: ['WHO2020'] },
  { q: 'How can I ask for a second opinion?', a: 'You can say: “I value what we have tried, and I would like another perspective because ___. Can you help me gather my records and identify an appropriate specialist?” A second opinion is a normal part of shared decision-making.', sourceIds: ['WHO2020'] },
]

export const glossary = [
  ['Allodynia', 'Pain from a stimulus that does not normally cause pain. It is a clinical finding, not proof of one mechanism.'],
  ['Biopsychosocial', 'A whole-person model in which biological, psychological, and social factors interact. It does not mean “psychological pain.”'],
  ['Central sensitization', 'Increased responsiveness of nociceptive neurons in the central nervous system to normal or below-threshold input.'],
  ['Chronic pain', 'Pain that persists or recurs longer than three months, unless a condition-specific definition says otherwise.'],
  ['Hyperalgesia', 'More pain than expected from a stimulus that normally is painful.'],
  ['Nociception', 'The nervous system’s process of encoding potentially tissue-damaging stimuli. It is not the same as pain.'],
  ['Nociceptor', 'A high-threshold sensory receptor that can transduce and encode noxious stimuli.'],
  ['Peripheral sensitization', 'Increased responsiveness and reduced threshold of nociceptive neurons in the periphery.'],
  ['Physical dependence', 'A body adaptation in which stopping a drug suddenly can cause withdrawal. It is not the same as addiction or opioid use disorder.'],
  ['Tolerance', 'A reduced response to the same dose over time; more dose may be needed for the same effect.'],
]

export const quizQuestions = [
  {
    q: 'Which statement is most accurate?',
    options: ['Pain and nociception are exactly the same.', 'Pain is real and personal; nociception is neural encoding that may or may not become conscious pain.', 'A scan measures how much pain a person has.'],
    correct: 1,
    feedback: 'Pain is a conscious sensory and emotional experience. Nociception is neural processing of noxious input; it can also drive reflexes without proving pain.',
    sourceIds: ['IASP', 'RAJA2020'],
  },
  {
    q: 'A burning feeling proves neuropathic pain.',
    options: ['True', 'False'],
    correct: 1,
    feedback: 'Descriptors can raise suspicion, but neuropathic pain requires a lesion or disease of the somatosensory nervous system. Symptoms alone do not prove it.',
    sourceIds: ['IASP'],
  },
  {
    q: 'Why might a pain plan include several tools?',
    options: ['Because pain can have several contributors and goals.', 'Because every teen needs every treatment.', 'Because function matters and pain relief does not.'],
    correct: 0,
    feedback: 'Multimodal care can match different contributors and goals. It should still be individualized, and function-focused care is compatible with seeking pain relief.',
    sourceIds: ['WHO2020'],
  },
]

# Pain, Explained

An evidence-linked, privacy-conscious educational website about chronic pain for teenagers. This is a production-buildable clinical-review draft, not a diagnosis tool or a substitute for individualized care.

**Status:** Draft—awaiting clinical review and teen co-design. Do not publish as approved patient education until the review gates in `review-package/clinical-review-checklist.md` are complete.

## What is included

- 11 responsive routes: start, pain basics, normal signal pathway, pain types, persistence, treatment, private toolkit, conversation scripts, safety, FAQ, and evidence/methods.
- Progressive layers: a 60-second explanation, a short learning route, and optional deeper detail.
- Original, code-native pathway and systems illustrations with text equivalents.
- A 14-item treatment explorer with evidence directness, limits, and exceptions.
- A discussion toolkit that defaults to `sessionStorage`; persistent browser storage requires explicit opt-in.
- Region-selected emergency and crisis resources; no country is inferred or silently selected.
- Searchable source cards and adjacent numbered citations.
- Light/dark themes, three text sizes, reduced-motion mode, and a dyslexia-friendly font option.
- No accounts, analytics, advertising, remote fonts, third-party embeds, or server-side health-data collection.

## Run locally

Requirements: a current Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL. Hash-based routes allow deployment on a static host without server rewrite rules.

## Verify and build

```bash
npm test
npm run audit
npm run contrast
npm run build
npm run preview
```

The deployable static build is written to `docs/`, which is the folder GitHub Pages serves from on the `main` branch. The audit checks source-ID integrity, internal routes, core regional safety numbers, CSP, referrer policy, and the no-JavaScript emergency fallback. Automated checks complement—but do not replace—the manual clinical, accessibility, device, and safety review described in `review-package/`.

## Project map

```text
src/
  App.tsx                    Route state, settings, focus, page titles
  components/
    Shared.tsx               Citations, disclosures, quiz, headings
    SiteChrome.tsx           Header, navigation, settings, footer
    pages/                   Page-level experiences
  content/
    siteContent.ts           Structured educational and treatment copy
    sources.ts               Evidence records and source metadata
  styles.css                 Design system, responsive and print styles
  App.test.tsx               Interaction and privacy behavior checks
scripts/audit.mjs            Static integrity checks
public/vr/                   Standalone "Virtual reality & pain" companion page
public/quiet-room/           "The Quiet Room" — serious-conversation training simulator
review-package/              Clinical, evidence, accessibility, and co-design handoff
docs/                        Production build, served by GitHub Pages
```

## Virtual reality companion page

`public/vr/` is a self-contained, framework-free companion page — *"Virtual reality & pain: real tool, honest limits"* — reachable from the main site footer and served at `/#` → `vr/` (for example `https://<host>/vr/`). Vite copies `public/` verbatim into `docs/` on build, so `npm run build` ships it to `docs/vr/` automatically.

It reuses the main design system (same tokens, light/dark, text-size, and reduced-motion controls) and adds original, dependency-free interactive demos in vanilla JavaScript: a pain "volume knob" mixer, a 20-second limited-attention experiment, a toggleable spinal-gate pathway diagram, and a drag-to-look panorama. Every claim links to a numbered, filterable evidence card. All 21 citations are real, published studies (PubMed IDs included) and were checked for this draft; certainty is stated honestly — strong for procedural/acute pain, deliberately early and adjunctive for chronic pain. The page is teen-first with a candid parents-and-caregivers section, keeps the education-not-advice boundary and a no-JavaScript emergency fallback, and stores no health answers. Like the rest of the site, it is a draft awaiting clinical and teen review before public release; reverify evidence links and safety numbers before release.

## The Quiet Room — serious-conversation simulator

`public/quiet-room/` is a **separate, standalone application** (not part of the teen guide): *The Quiet Room*, a training simulator where pediatric clinicians practice hard serious-illness family conversations — breaking bad news, goals of care, code status, death notification, withdrawal of life-sustaining therapy, and conflict/trust repair — against an AI that role-plays the family, then receive a palliative-care coach's line-by-line debrief. It ships seventeen scenarios across Residents, PICU, NICU, Peds ED, Neurology, and Oncology, each grounded in a communication framework (SPIKES, NURSE, REMAP, Ask-Tell-Ask, wish/worry, the Serious Illness Conversation Guide), with three difficulty settings, an in-room pocket-card reference, a live "coach whisper," and a structured six-domain debrief. Every family is simulated — no real patients — and it is training, not medical advice.

It is a single self-contained HTML file — `public/quiet-room/index.html` — with React bundled in and Tailwind precompiled; `npm run build` copies it to `docs/quiet-room/`, so it deploys at `/quiet-room/` on GitHub Pages. It is generated from a React source artifact (`thequietroom.jsx`) by bundling with esbuild and compiling Tailwind, then inlining both into the HTML shell; the seventeen scenarios, frameworks, and coaching/debrief prompts are carried over from that artifact verbatim.

Because the simulated family and coach need a live language model, the page uses the viewer's own Anthropic API key: entered once, stored only in that browser's `localStorage`, and sent directly to Anthropic (with the `anthropic-dangerous-direct-browser-access` header) and to no one else. It calls Claude Sonnet. No transcripts or keys are sent anywhere but Anthropic; only display-level session summaries (scenario, rating, next step) are kept in local storage. The model ID and key handling live in the bundled `callClaude` function; regenerate the self-contained file after any change.

## Editing evidence and content

1. Add or update a complete record in `src/content/sources.ts` with population, directness, supported claim, and limitation.
2. Cite the record's stable `id` at the exact claim in page content.
3. Update `review-package/claim-to-source-ledger.md` and the evidence date if the claim changes.
4. Run `npm run audit`, tests, and the production build.
5. Obtain the relevant clinical and lived-experience review before release.

Do not make indirect adult or preclinical evidence sound pediatric and direct. Do not turn a mechanism into an individual diagnosis. Medication content should remain non-prescriptive: no dosing, no individualized recommendations, and no abrupt-taper instructions.

## Privacy model

Toolkit answers are rendered as text and never placed in URLs. They are held in session storage by default; browser crash recovery and session restore can vary. “Save on this device” copies them into local browser storage with a warning that other users of that browser profile may see them. Export creates a plain-text file locally; print uses the browser print dialog. Clear attempts to remove both session and persistent copies and reports when the browser does not confirm removal. Display preferences are stored locally and contain no health answers.

The static site contains no code that transmits toolkit content. Any future analytics, crash reporting, accounts, cloud synchronization, form endpoint, or third-party embed changes this privacy model and requires new privacy, security, pediatric, and legal review.

## Safety maintenance

Emergency guidance is intentionally conservative, general, and visible without JavaScript. Crisis and emergency links were source-checked for this draft July 13, 2026; human jurisdiction verification remains a publication gate. Reverify the jurisdiction, number, URL, service availability, and wording at least quarterly and before every public release. Preserve the generic local-emergency fallback.

## Hosting notes

- Serve the files in `docs/` over HTTPS. GitHub Pages does this from the `main` branch `/docs` folder.
- Preserve the CSP and referrer policy from `index.html`; use equivalent or stricter response headers where the host supports them.
- Do not add third-party scripts or remote assets without a documented review.
- Hash routing means direct links such as `/#/safety` work on ordinary static hosting.
- Confirm cache behavior so urgent resource updates can be deployed promptly.

## Review documentation

The review package contains the claim ledger, content map, information architecture and design system, clinical checklist, evidence limitations/update plan, accessibility/privacy audit, teen co-design plan, and QA report. These documents record what is implemented and what still needs human validation.

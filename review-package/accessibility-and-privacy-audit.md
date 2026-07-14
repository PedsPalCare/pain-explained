# Accessibility and privacy audit

Audit date: July 13, 2026  
Artifact reviewed: the local `teen-pain-explained` source and production build  
Target: WCAG 2.2 Level AA plus the project's stronger 44 × 44 CSS-pixel target for interactive controls

## Executive decision

**Do not claim WCAG 2.2 AA conformance or accessibility sign-off yet.** The automated component tests and production build pass, and the source contains several good accessibility and privacy foundations. The initial code inspection found contrast, composite-widget keyboard, focus-management, motion, and target-size defects. Those specific code defects were remediated in the draft after the audit (details below), but rendered-browser measurement and the required screen-reader, zoom, reflow, touch, and deployed-network checks have not been run.

**Privacy posture from source inspection:** toolkit answers are browser-local, temporary `sessionStorage` is the default, persistent `localStorage` is opt-in, and export is generated locally. No analytics or answer-transmission code was found. This is not a legal-compliance determination, a penetration test, or proof about a future hosting environment.

The visible “Draft—awaiting clinical review” banner should remain. Accessibility, privacy/security, clinical, crisis-localization, and teen-review sign-offs are separate release gates.

## How to read this audit

| Status | Meaning |
|---|---|
| Automated pass | A command or component test was run and passed in this workspace. It is limited to the stated coverage. |
| Code-inspection finding | The implementation was read directly. This can identify present code and some defects, but does not substitute for rendered-browser or assistive-technology testing. |
| Manual validation required | The check was not run in a suitable browser/device/assistive-technology environment. No pass is claimed. |
| Known failure | The current implementation does not meet the stated requirement based on direct inspection or calculation. |

## Evidence actually collected

| Check | Method | Result | What it does and does not establish |
|---|---|---|---|
| Component tests | `npm test` | **Automated pass: 11/11 tests** | Covers selected routing/focus, disclosure, drawer and tab keyboard behavior, filtering, storage plus blocked-save/removal feedback, safety-region, and reading-setting behaviors in jsdom. It is not a browser accessibility audit. |
| TypeScript and production bundle | `npm run build` | **Automated pass** | Establishes successful type-checking and bundling. It says nothing about WCAG conformance. |
| Automated accessibility rules | axe, Lighthouse, Accessibility Insights, or equivalent | **Not run / not installed** | No automated WCAG scan is claimed. Automated rules would still require manual follow-up. |
| Fixed color-token calculations | WCAG relative-luminance calculation for selected foreground/background pairs | **Initial failures remediated in tokens; selected replacement pairs calculate above 4.5:1** | Covers only the exact token pairs listed below, not composited, hover, focus, disabled, image, or rendered states. |
| Accessibility source review | React, HTML, SVG, and CSS inspection | **Mixed; findings below** | Identifies semantic foundations and code-level gaps. Browser and screen-reader behavior remains to be tested. |
| Privacy/network source scan | Search for network, analytics, storage, and export APIs plus direct code review | **No analytics or toolkit transmission code found** | Does not prove the deployed page makes no requests, that dependencies are uncompromised, or that hosting logs collect nothing. |

## Accessibility findings requiring action

### A11Y-01 — Dark-mode primary-button contrast

**Status:** Code remediation completed; rendered validation remains a release blocker  
**Relevant criteria:** WCAG 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast where applicable

The initial implementation used white on dark-mode `--brand` (`#65bbb5`), approximately **2.25:1**, and white on the hover token (`#96d8d2`), approximately **1.61:1**. The draft now overrides dark-mode primary and selected-category button backgrounds to `#26706f` (white contrast approximately **5.79:1**) and hover to `#0f5d62` (approximately **7.60:1**).

Remeasure every default, hover, focus, active, and disabled state in the rendered UI before sign-off.

### A11Y-02 — Light-mode accent-on-pale small-text contrast

**Status:** Code remediation completed; full rendered inventory remains a release blocker  
**Relevant criterion:** WCAG 1.4.3 Contrast (Minimum)

The `.tag` component renders very small, bold uppercase text using accent foregrounds on pale backgrounds. Selected fixed pairs calculate as follows:

| Light-mode pair | Approximate ratio | 4.5:1 normal-text result |
|---|---:|---|
| Red `#9b2f36` on red-pale `#f8dfe0` | 5.83:1 | Pass by calculation |
| Blue `#1e6685` on blue-pale `#dcebf2` | 5.22:1 | Pass by calculation |
| Purple `#604080` on purple-pale `#ebe3f4` | 6.62:1 | Pass by calculation |
| Green `#2e6c49` on green-pale `#dfeee3` | 5.21:1 | Pass by calculation |
| Orange `#9b4a16` on orange-pale `#fae7da` | 5.17:1 | Pass by calculation |

The initial accent tokens failed at 2.51–4.26:1 and were replaced with the darker foregrounds above. The same tokens are used in other small labels, including the persistent Safety link and some eyebrow/status text, so those rendered combinations still need a full inventory. The selected dark-mode accent/pale pairs calculated above 4.5:1, but that does not clear every use of those colors.

For reference, selected body-text pairs passed calculation: light `--ink`/`--bg` 13.49:1, light `--ink`/`--surface` 14.47:1, light `--ink-soft`/`--surface` 6.03:1, light `--brand`/`--bg` 6.97:1, dark `--ink`/`--bg` 15.00:1, and dark `--ink-soft`/`--surface` 8.41:1.

### A11Y-03 — Drawer and settings focus management

**Status:** Code remediation completed; keyboard and assistive-technology validation required  
**Relevant criteria:** WCAG 2.1.1 Keyboard, 2.4.3 Focus Order, 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured (Minimum), 3.2.1 On Focus

The navigation now identifies its trigger and dialog relationship, moves focus to the drawer close control, traps Tab/Shift+Tab within the modal drawer, closes on Escape, and restores focus to its trigger. The closed drawer is hidden and non-interactive. The close button, route links, scrim, focus trap, and route-change handoff still need browser and screen-reader testing.

The reading-settings panel moves focus to its first button, closes on Escape, and restores focus to its trigger. It remains intentionally nonmodal (`aria-modal="false"`); focus order, outside interaction, and screen-reader announcement need manual validation.

### A11Y-04 — Tab keyboard pattern

**Status:** Code remediation completed; browser and screen-reader validation required  
**Relevant criteria:** WCAG 1.3.1 Info and Relationships, 2.1.1 Keyboard, 2.4.3 Focus Order, 4.1.2 Name, Role, Value

Both tab interfaces now provide `tablist`, `tab`, selected state, IDs, `aria-controls`, labelled panels, roving `tabIndex`, and automatic activation with Left/Right arrow and Home/End keys.

Test the automatic-activation choice, focus order, names, selected-state announcement, and dynamically replaced panel content with keyboard and screen readers.

### A11Y-05 — Project 44 px target and documented inline exception

**Status:** Code remediation completed for identified controls; rendered measurement and exception approval required  
**Relevant criteria:** Project 44 × 44 target; WCAG 2.5.8 Target Size (Minimum)

WCAG 2.2 AA criterion 2.5.8 sets a 24 × 24 CSS-pixel minimum with defined spacing and inline/essential/equivalent exceptions. This project chose a stronger 44 × 44 target. Code inspection found:

- `.segmented button` and `.copy-button` now have a 44 px minimum height.
- the logo and footer navigation links now have a 44 px minimum height.
- interactive SVG pathway nodes now include a transparent 64-unit-diameter hit circle; actual rendered CSS pixels must be measured at each breakpoint.
- numbered citation links were increased to 24 × 24 px. They are embedded inline and use WCAG 2.5.8's inline-target exception; this is a proposed documented exception to the project's stronger 44 px preference and needs explicit design/accessibility approval.
- ordinary inline text links likewise rely on the inline-target exception; standalone action links use button or card sizing.

Many other controls do meet or exceed 44 px in source, including icon buttons, primary/secondary buttons, the persistent Safety control, quiz choices, treatment filters, and region links. Measure the actual clickable boxes and spacing in browsers; do not infer target size from a visible icon alone.

### A11Y-06 — Operating-system reduced-motion preference

**Status:** Code remediation completed; rendered motion inventory still required  
**Relevant criteria:** WCAG 2.2.2 Pause, Stop, Hide where applicable; user preference support

CSS includes `prefers-reduced-motion: reduce`, and both route-change `scrollTo` and pathway `scrollIntoView` now consult the OS preference as well as the in-app setting before selecting smooth behavior. Verify all remaining motion, including sticky/active transitions, SVG animation, and disclosure behavior.

### A11Y-07 — Dynamic updates and overlays need assistive-technology validation

**Status:** Manual validation required  
**Relevant criteria:** WCAG 3.2.2 On Input, 4.1.2 Name, Role, Value, 4.1.3 Status Messages

Positive code patterns include `role="status"` for quiz/toolkit feedback, `aria-live="polite"` for changing results, native form labels and fieldsets, and native `<details>/<summary>` disclosures. Still validate:

- whether “Copied” is announced after a Copy action;
- whether filter result counts and empty states are announced once, at the right time;
- whether toolkit storage/clear feedback is announced without stealing focus;
- whether the 60-second summary's implemented inline-disclosure model, entry focus, Escape behavior, and focus restoration are announced and ordered correctly;
- whether confirmation dialogs and browser download/print transitions are understandable;
- whether route-title and focused-main changes are announced reliably across screen readers.

## Accessibility foundations found in source

These are code-inspection observations, not a conformance claim:

- The document declares `lang="en"`, includes a viewport meta tag, and has a skip link to a focusable main region.
- Route changes update `document.title` and schedule focus on the main region.
- Persistent header/footer links lead to the Safety page; a generic safety fallback exists inside `<noscript>`.
- Header, navigation, main, footer, sections, headings, lists, tables, labels, fieldsets, and legends use native elements extensively.
- A global 3 px `:focus-visible` outline is defined. Its rendered contrast and visibility on every background remain untested.
- Native `<details>/<summary>` elements provide a sound baseline for accordions.
- Informational SVGs include a title/description or accessible label; decorative marks are generally hidden from assistive technology.
- Interactive pathway nodes have `role="button"`, `tabIndex="0"`, and Enter/Space handlers, but their grouping, instructions, target size, and announcements still require testing.
- Data tables use header cells and sit in labelled, horizontally scrollable containers. Reading order and keyboard/screen-reader usability remain to be tested.
- CSS contains responsive breakpoints, print rules, reduced-motion rules, and a limited forced-colors rule.
- Reading settings offer larger type, an alternate font stack/spacing, dark mode, and reduced motion. These are optional aids, not substitutes for baseline accessibility.

## WCAG 2.2 AA review map

This map records only what was checked. “Pending” means no pass is claimed.

| WCAG area | Current evidence | Status / next validation |
|---|---|---|
| 1.1.1 Non-text Content | SVG title/description/labels and decorative hiding observed in source | Code-inspection partial; manually inspect every icon, visual, and generated state |
| 1.2 Time-based Media | No audio/video content found | Code-inspection not applicable to current draft; recheck if media is added |
| 1.3 Adaptable | Native landmarks, headings, lists, tables, labels, fieldsets, and complete tab relationships found in source | Partial; screen-reader structure and sequence pending |
| 1.4 Distinguishable | Initial fixed-token failures remediated by calculation; responsive and text-size CSS present | **Pending**; complete rendered contrast, text spacing, zoom, reflow, non-text contrast, and hover/focus review |
| 2.1 Keyboard Accessible | Native controls, SVG key handlers, drawer focus trap, Escape behavior, and tab keyboard patterns found | **Partial**; complete keyboard-only pass required |
| 2.2 Enough Time | No application timeout found; animated effects have reduction controls | Partial; verify all animation/pause behavior |
| 2.3 Seizures and Physical Reactions | No obvious flashing sequence found in source | Manual visual inspection required |
| 2.4 Navigable | Skip link, titles, main focus, headings, link names, and overlay/disclosure focus restoration found | Partial; rendered focus order, purpose, headings, focus obscuring/appearance pending |
| 2.5 Input Modalities | Pointer events use native controls; identified standalone targets enlarged; inline-citation exception documented | **Pending**; measure targets, approve exception, and test spacing/touch gestures |
| 3.1 Readable | Page language set to English; plain-language intent visible | Partial; unusual terms, abbreviations, reading level, and teen comprehension need human review |
| 3.2 Predictable | Consistent chrome; route/filter state changes visible in source | Partial; browser behavior and unexpected changes pending |
| 3.3 Input Assistance | Labels, instructions, character limits, and confirmation present | Partial; identify/describe/correct errors and accessible authentication not fully applicable/pending |
| 4.1 Compatible | React/native semantics plus complete ARIA tab relationships observed | **Partial**; accessibility-tree and status-message testing required |

## Required keyboard and assistive-technology matrix

None of the rows below has been run for this audit. Record browser/OS/AT versions, route, result, defect ID, and evidence when testing.

| Platform | Browser / assistive technology | Minimum scenarios | Current status |
|---|---|---|---|
| Windows desktop | Chrome and Edge, keyboard only | Every route; skip link; menu/settings/summary; tabs; accordions; filters; toolkit; export/clear; external links | **Manual validation required** |
| Windows desktop | Firefox, keyboard only | Same scenarios, including horizontal tables and SVG pathway | **Manual validation required** |
| Windows | NVDA with Firefox and Chrome | Landmarks/headings; route changes; tabs; accordions; forms/errors/status; tables; SVG; safety flow | **Manual validation required** |
| Windows | JAWS with Chrome or Edge | Same high-risk journeys; speech and Braille output where available | **Manual validation required** |
| macOS | Safari with VoiceOver | Rotor structure; focus order; drawer/settings/summary; tabs; forms; live regions; export | **Manual validation required** |
| iOS | Safari with VoiceOver | Touch exploration and swipe order; target size; zoom/dynamic text; Safety and toolkit journeys | **Manual validation required** |
| Android | Chrome with TalkBack | Touch exploration and swipe order; forms; tabs; disclosures; Safety and toolkit journeys | **Manual validation required** |
| Windows | Forced Colors / High Contrast | Meaning, borders, focus, selected states, charts/pathways, safety emphasis | **Manual validation required** |
| macOS/iOS/Android | Platform increased-text and reduced-motion settings | Clipping, reflow, focus, animation, scripted scrolling | **Manual validation required** |

Keyboard acceptance checks must include Tab/Shift+Tab order, Enter/Space activation, arrow-key composite widgets, Escape for overlays, visible focus, focus restoration, no keyboard trap, focus not obscured by sticky chrome, and no content reachable behind an intentionally modal surface.

## Required zoom, reflow, and device matrix

| View / condition | Required check | Current status |
|---|---|---|
| Desktop at 200% browser zoom | No lost content/function; no clipping; overlays usable | **Manual validation required** |
| 320 CSS px viewport / equivalent 400% zoom | WCAG reflow; one-dimensional reading except content with a legitimate two-dimensional need | **Manual validation required** |
| Text spacing override | WCAG 1.4.12 values without loss or overlap | **Manual validation required** |
| Small iPhone-class viewport | Portrait and landscape; header actions; Safety; forms; tabs; export/clear | **Manual validation required** |
| Small Android-class viewport | Portrait and landscape; same critical journeys | **Manual validation required** |
| Tablet | Portrait/landscape; drawer/panel placement; tables; touch targets | **Manual validation required** |
| Desktop wide and short-height window | Sticky header, dialogs/panels, focus visibility, scroll access | **Manual validation required** |
| In-app A++ text size | All routes, overlays, tables, SVG labels, buttons, and form instructions | Component state change tested; **visual/reflow validation required** |
| Dark mode | Every foreground/background/control state | Identified button tokens remediated; **full manual validation required** |
| Reduced motion | OS preference and in-app setting separately and together | Scripted scrolling remediated; **manual validation required** |
| Print | Safety warnings, toolkit content, hidden controls, URLs, page breaks | **Manual validation required** |
| JavaScript disabled | Safety fallback understandable; no implication that full site works | Source fallback found; **browser validation required** |

Horizontally scrolling evidence/type tables may retain two-dimensional scrolling as data tables, but the scroll region must remain perceivable, keyboard-operable where necessary, labelled, and usable with screen readers.

## Privacy implementation observed

### Toolkit storage and lifecycle

- The toolkit first checks opt-in `localStorage` key `pain-toolkit-saved`; if absent, it reads `sessionStorage` key `pain-toolkit-session`.
- Every toolkit change is written to `sessionStorage`. `localStorage` is written only while “Save on this device” is selected.
- Selecting persistent save immediately writes the current draft to `localStorage`. Deselecting it removes the persistent copy and leaves the temporary tab/session draft.
- “Clear my toolkit” asks for confirmation, resets the in-memory fields, disables persistent saving, and separately attempts to remove both storage keys. Any removal exception is reported instead of claiming success. After successful removal, the state effect can create an empty session draft; the entered answers are removed.
- Storage operations inside the toolkit are wrapped in `try/catch`, so a blocked storage API falls back to in-memory state. The UI now reports temporary- or persistent-storage failure and does not leave the persistent checkbox selected after a failed save; quota/blocked-storage behavior still needs browser testing.
- Reading/display settings are stored separately in `localStorage` under `pain-explained-settings`. The write effect is guarded, so preferences continue in memory when storage is unavailable. These settings are preferences, not toolkit answers.
- Session storage is scoped to a page session/tab and normally survives reload until that session ends. Browser crash recovery/session restore behavior varies; “temporary” must not be described as guaranteed secure deletion.

### Export, print, URLs, and network behavior

- Export constructs a plain-text `Blob`, creates a local object URL, triggers a download named `my-pain-conversation-guide.txt`, and revokes the object URL.
- Print invokes the browser's print flow. Both exports create copies outside the site's storage controls; clearing the toolkit cannot delete a downloaded file, printed page, cloud-synced download, or recipient copy.
- Toolkit content is not placed in the hash route or query string in the reviewed code.
- Static source scanning found no `fetch`, `XMLHttpRequest`, `sendBeacon`, analytics SDK, advertising SDK, error-reporting SDK, WebSocket constructor, iframe, or account/authentication flow. No remote font import was found.
- External links open source/crisis destinations; a page-wide `no-referrer` meta policy is present, and new-tab source links use `rel="noreferrer"`.
- Normal hosting still receives page/asset requests and can log IP address, timestamp, user agent, and requested path. “No health data sent” should be limited to app-entered toolkit content and verified against the deployed host/CDN configuration.

### Content Security Policy and browser policy

`index.html` contains a meta CSP with `default-src 'self'`, same-origin scripts, no objects, no base URL, and no form submissions. This is a useful baseline, with important limitations:

- `frame-ancestors 'none'` is not enforced when delivered through a meta CSP. It must be sent as an HTTP response header by the production host.
- `connect-src 'self' ws: wss:` allows broad WebSocket destinations even though the reviewed app source does not create one. A production policy should remove unnecessary schemes and be checked against the built/deployed app.
- `style-src 'self' 'unsafe-inline'` weakens style restrictions. Determine whether inline styles are required and tighten if feasible.
- A meta policy protects only content parsed after the tag and cannot set every security control available in response headers.

Validate the effective production headers, including CSP, `Referrer-Policy`, clickjacking protection, MIME sniffing protection, permissions policy, transport security, cache behavior for HTML, and any host/CDN injection. Do not claim these from the source file alone.

## Privacy and security threat cases

| Threat case | Potential exposure | Current control observed | Residual risk / required action |
|---|---|---|---|
| Shared device or browser profile | Another person sees a persistently saved toolkit | Persistence is opt-in; warning and Clear action are present | Test teen comprehension; provide clear shared-device guidance; localStorage remains until cleared |
| Open/shared tab | Another person sees the temporary draft | Session storage instead of default persistence | Session data remains available in the open/restored tab; shoulder-surfing and device access remain |
| Identifying details entered despite warning | Sensitive data appears in browser storage/export | Copy instructs users not to enter names, birth dates, addresses, or account numbers; field lengths are bounded | Free text cannot prevent disclosure; co-design the warning and consider just-in-time reminders |
| Same-origin XSS or compromised first-party bundle | Script reads session/local storage and toolkit fields | CSP limits scripts to self; no HTML injection sink was identified in this focused review | CSP is not an XSS proof; perform dependency/security review and deployed CSP testing |
| Malicious or highly privileged browser extension | Extension reads page/storage content | No app-level defense | Explain device trust limits; minimize retention and entered identifiers |
| Downloaded text file | File persists, is backed up, synced, shared, or indexed | Export warning says to avoid identifying details; generated locally | Add/test a clear pre-export privacy reminder; clearing browser data cannot revoke the file |
| Printed guide | Physical copy is seen or discarded insecurely | Browser print only; no server transfer | Print-preview copy and physical handling remain user-controlled; include concise handling guidance if appropriate |
| Browser/profile backup or device forensics | Deleted/persistent values may remain in backups or storage remnants | Clear attempts current web-storage removal and reports exceptions | Do not promise forensic deletion; document realistic retention language |
| Storage blocked, full, or corrupted | Draft fails to persist or malformed data is loaded | Toolkit storage calls catch failures, report save failures, and fall back to blank/in-memory state | Test every browser failure mode; parsed shape is not schema-validated beyond merging known defaults |
| Hosting/CDN/server logs | IP, user agent, paths, and asset requests are retained | App has no account or answer-submission endpoint | Review host/CDN logs, retention, access, geography, and incident response; toolkit text must never enter URLs/logs |
| Third-party or supply-chain compromise | Built code changes behavior or transmits content | No runtime tracker found; static bundle; lockfile present | Pin/review dependencies, run vulnerability and integrity checks, control deployment, and inspect runtime requests |
| External source/crisis link | Destination receives a visit and applies its own privacy policy | No-referrer policy and `noreferrer` on new-tab source links | Verify all external-link behavior and tell users they are leaving the site where useful |
| CSP/header mismatch in production | Clickjacking or unexpected connections become possible | Meta CSP exists | Deliver security headers from host; remove broad WebSocket allowance; verify with browser developer tools/header scanner |
| Stale crisis location or contact information | User reaches wrong/unavailable resource during urgent need | Explicit region choice and multiple emergency/crisis references exist | Human verification by jurisdiction immediately before release and on a scheduled cadence; never rely on the site as the only emergency route |
| Clipboard/manual copy | Selected personal text can leave the page clipboard | App Copy buttons copy prepared scripts, not toolkit fields | Users can manually copy any field; clipboard history/sync is outside app control |

This review does **not** establish HIPAA, COPPA, GDPR, state privacy-law, medical-device, research-ethics, or other legal compliance. Obtain appropriate legal/privacy review for the intended operator, audience, jurisdictions, data flows, and hosting configuration.

## Release validation checklist

Do not remove the accessibility/privacy release block until all applicable items have evidence and an owner:

- [x] Replace the identified failing light/dark color tokens and dark primary-button states; [ ] remeasure every rendered state.
- [x] Enlarge the identified standalone targets and document the proposed inline-citation exception; [ ] measure in browsers and obtain exception approval while separately verifying WCAG 2.5.8.
- [x] Implement drawer, settings, summary, and tab focus/keyboard patterns; [ ] complete keyboard and assistive-technology testing.
- [ ] Run an automated rules scan on every route and every important expanded/error/filtered/theme state; triage manually.
- [ ] Complete the keyboard and screen-reader matrix above.
- [ ] Complete 200% zoom, 320 CSS-pixel/400% reflow, text-spacing, orientation, device, A++, dark, reduced-motion, forced-colors, print, and no-script tests.
- [ ] Inspect the production accessibility tree and announcements for status messages, SVGs, tables, and route changes.
- [ ] Inspect deployed network traffic while entering distinctive dummy toolkit text; confirm it never appears in requests, URLs, telemetry, logs, or errors.
- [ ] Verify storage behavior after refresh, tab close, browser restore, opt-in/out, Clear, quota denial, disabled storage, corrupt JSON, export, and print.
- [ ] Deliver CSP and related protections as production HTTP headers; validate the effective policy and remove unnecessary connection allowances.
- [ ] Review hosting/CDN logging, retention, access controls, backups, incident response, and privacy copy.
- [ ] Reverify crisis links/numbers and external destinations by jurisdiction.
- [ ] Have disabled teens and teens using assistive technology participate in safeguarded co-design/usability testing; see `teen-codesign-plan.md`.
- [ ] Re-run this audit after every material UI, content, dependency, analytics, storage, hosting, or crisis-resource change.

## Sign-off record

| Gate | Reviewer / evidence | Status |
|---|---|---|
| Accessibility engineering | — | Not signed |
| Disabled-user and assistive-technology testing | — | Not run |
| Privacy/security | — | Not signed |
| Hosting/deployment headers and network | — | Not tested |
| Clinical and crisis localization | — | Not signed |
| Teen co-design | — | No teen review yet |

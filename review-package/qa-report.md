# QA report

Run date: July 13, 2026  
Build: clinical-review draft 1.0.0

## Completed automated checks

| Check | Result | Coverage |
|---|---|---|
| TypeScript + production build | Pass | `tsc -b` and Vite production bundling |
| Component/interaction tests | Pass: 11/11 | Home/draft, summary focus/Escape, route focus, treatment filtering, toolkit storage plus blocked-save/removal feedback, explicit safety-region choice, reading settings, drawer focus/Escape, tab arrow keys |
| Static integrity audit | Pass | 11 routes, 40 unique source IDs, internal links, regional safety numbers, CSP, referrer policy, no-script fallback |
| Selected fixed-color contrast check | Pass | Five light accent/pale pairs and two dark primary-button states calculate at or above 4.5:1; rendered-state review still required |
| Dependency vulnerability audit | Pass: 0 reported vulnerabilities | `npm audit --audit-level=high` against the packaged lockfile |
| Responsive CSS review | Code-inspection pass | Breakpoints at 980, 720, and 430px; print/reduced-motion/forced-colors rules present |
| Production artifacts | Pass | Static files generated in `dist/`; no server runtime required |

Production build at this run:

- `dist/index.html`: about 1.9 kB
- CSS: about 62.0 kB (12.8 kB gzip)
- JavaScript: about 358.7 kB (109.0 kB gzip)

Exact hashed asset filenames may change after any rebuild.

## Code-inspection findings addressed

- Closed slide-out navigation is hidden from the accessibility tree and cannot receive pointer input.
- Route changes close navigation, reset scroll, update the document title, and focus the main region.
- Generic emergency guidance is present in a `<noscript>` fallback.
- Toolkit answers default to session storage; persistent storage is opt-in, warned, and clearable.
- Toolkit content is exported locally as plain text and never placed in a URL.
- External source links use HTTPS; external links opening a new tab use `rel="noreferrer"`.
- A restrictive page CSP and no-referrer policy are included.
- There are no analytics, accounts, third-party fonts, advertising, or embedded trackers.

## Manual release tests still required

These are not claimed as passed:

- Clinical sign-off of every claim, medication caveat, and safety threshold.
- Crisis-number calls/links verified in each jurisdiction by a human before publication.
- Teen comprehension, emotional safety, tone, and usability co-design.
- WCAG contrast measurement for every light/dark/hover/focus/disabled state.
- Keyboard-only traversal of every route in a production browser.
- VoiceOver/Safari, NVDA/Firefox or Chrome, and TalkBack/Chrome.
- 200% zoom, 320 CSS-pixel reflow, landscape mobile, large dynamic text, and touch targets.
- Reduced-motion, forced-colors, high-contrast, print, and no-JavaScript review in target browsers.
- Network inspection confirming typed toolkit content never appears in requests, logs, or URLs in the deployed environment.
- CSP/header validation on the chosen host.
- Compatibility review for the supported browser matrix.

## Browser-control limitation during this build

A remote browser environment could not reach the local loopback preview, so screenshot-based visual QA was not completed in that environment. Production compilation, DOM interaction tests, and source/CSS inspection were completed. A human visual/device pass remains a release gate and is documented rather than inferred.

## Suggested release command sequence

```bash
npm ci
npm test
npm run audit
npm run contrast
npm run build
npm run preview
```

After the commands pass, complete and sign the clinical, accessibility, safety-localization, privacy/security, and teen-review checklists. Keep the visible draft banner until that evidence exists.

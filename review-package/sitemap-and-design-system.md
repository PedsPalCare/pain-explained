# Sitemap, journeys, and design system

Version reviewed: July 13, 2026  
Product status: **Draft—awaiting clinical review**

## Information architecture

| Route | User question | Primary interaction | Safety/evidence function |
|---|---|---|---|
| `#/home` | “Where do I start?” | Open 60-second summary; choose science/help route | Validation, education-only boundary, visible safety route |
| `#/pain-basics` | “What is pain?” | Three concept cards; myth disclosures; knowledge check | Separates pain from nociception and damage; adjacent citations |
| `#/signal` | “How does a normal signal travel?” | Scroll or select eight pathway stages | Text-equivalent pathway; avoids one-fiber/one-feeling claims |
| `#/types` | “What do pain labels mean?” | Tabs and comparison matrix | Distinguishes time, classification, and mechanisms; warns against self-diagnosis |
| `#/persistent` | “Why can pain continue?” | Protective/persistent comparison and factor cards | Multiple possible contributors; new symptoms still need review |
| `#/treatment` | “What might help?” | Filter and expand 14 treatment cards | Goals, evidence, limitations, exceptions, medication stewardship |
| `#/toolkit` | “How can I prepare for care?” | Local discussion guide, print/export/clear | No diagnosis or recommendation; clinician approval required for flare draft |
| `#/talk` | “What can I say?” | Copy scripts; select clinician/family/school | Shared decisions, uncertainty, second opinion, validation |
| `#/safety` | “When should I get help?” | Select region for emergency/crisis resources | Emergency/urgent examples, generic fallback, dated sources |
| `#/faq` | “What about tests, movement, medicines…?” | Search and disclose answers | Nuanced answers with claim-level citations |
| `#/sources` | “How do I know this is trustworthy?” | Searchable evidence catalog | Population/directness/limits, method, privacy, glossary, disclosures |

Safety is a persistent header utility and footer link, not a terminal lesson. Evidence and privacy are available from every route.

## Core journeys

1. **Overwhelmed / quick reassurance:** Home → 60-second summary → treatment or talk → safety if symptoms changed.
2. **Science-curious:** Home → pain basics → normal signal → types → persistence → sources.
3. **Preparing for care:** Treatment → toolkit → talk → print/export for a clinician.
4. **Immediate concern:** Any route → Safety → generic emergency guidance → explicit region choice.
5. **Skeptical or reviewing:** Any citation → source catalog → population/directness/limitations → methods.

## Progressive disclosure

- Lead with a validating one-sentence frame and a short action.
- Put mechanism detail behind “Go deeper,” disclosure controls, cards, or source links.
- Preserve a complete linear text explanation when a visual or scroll state changes.
- Keep safety qualifications in the visible copy; never hide the most important exception in a tooltip.
- Treatment cards open to the same four questions: what it may target, what pediatric evidence says, limits/risks, and useful questions.

## Design principles

- **Calm, not childish:** warm neutral background, restrained teal/navy foundation, and limited accent colors.
- **Validation before correction:** state that pain is real before introducing uncertainty or mechanisms.
- **Evidence has texture:** direct pediatric, indirect, mechanistic, and safety guidance are visibly distinguished in words and tags—not color alone.
- **Action without prescribing:** tools help teens name goals and questions; they do not select a diagnosis, drug, dose, or treatment sequence.
- **Safety remains frictionless:** the interface does not infer location, require data entry, or depend on JavaScript for generic emergency instructions.

## Visual tokens

Tokens live as CSS custom properties at the top of `src/styles.css`.

| Role | Intended use |
|---|---|
| Ink / soft ink | Primary and supporting text |
| Background / surface / strong surface | Page, card, and emphasized neutral layers |
| Brand teal | Primary actions, current state, helpful emphasis |
| Navy | High-trust methods and safety-resource panels |
| Orange | Caution, tissue/nociceptive pathway, limitations |
| Purple | cognition/context, deeper mechanisms, mixed evidence |
| Red | emergency and high-priority safety only |
| Blue | neutral information and privacy |

Colors are paired with text, symbols, borders, patterns, or position. They must not be the only signal.

Typography uses system font stacks only. Display headings use a compact serif stack; body and controls use a legible sans-serif stack. The dyslexia-friendly setting shifts to a widely available sans-serif stack and increases spacing without loading a remote font.

## Component inventory

- Site header, slide-out navigation, review banner, footer, skip link.
- Page title, section heading, callout, tags, citation markers.
- Native `details` accordions and treatment disclosures.
- Segmented button groups and accessible tab states.
- Normal-signal SVG map plus ordered narrative steps.
- Comparison matrix/table with responsive overflow.
- Search and category/goal filters.
- Toolkit text areas, check chips, storage controls, export and print.
- Region selector and emergency/crisis cards.
- Display panel: light/dark, text scale, dyslexia-friendly type, reduced motion.

## Responsive behavior

- Desktop: two-column hero and selected explanatory layouts; sticky pathway visual.
- Tablet: reduced grids and narrower pathway split.
- Mobile (≤720px): one-column content, non-sticky pathway, full-width actions, linear cards and forms.
- Narrow mobile (≤430px): single-column navigation and treatment-type controls.
- Print: toolkit-only discussion guide; navigation and unrelated content removed.
- Reduced motion and forced colors have dedicated rules.

## Content-state rules

- The banner remains “Draft—awaiting clinical review” until approval is documented.
- Empty filters show a clear recovery action.
- The toolkit defaults to a temporary session draft and states its storage state.
- Country defaults to “Choose a region.”
- Route changes update the title, reset scroll, close navigation, and focus the main region.
- Unknown hashes fall back to the home route.

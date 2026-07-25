# Medically Complex Kids California

A complete, self-contained, plain-language website that helps California families of children with medical complexity actually *get* services — Medi-Cal, the HCBA Waiver, home nursing, getting paid to care for your child, CCS, regional centers, IHSS, school supports, appeals — plus a searchable resource directory and an age-based roadmap.

It is an **independent educational project**. It is **not** a nonprofit and is **not affiliated** with any government agency or with organizations in other states. No donations, board, shop, or newsletter.

---

## What's here

- **`index.html`** — the entire site. One self-contained file: no build step, no frameworks, no dependencies. Vanilla JS with a hash-based router (one page object per route). All copy lives in structured JS strings so a Spanish version can be added later without touching the logic.
- **`.nojekyll`** — tells GitHub Pages to serve the folder as-is.

## Deploy to GitHub Pages

Because it's a single static file, deployment is trivial. Pick one:

**Option A — project subfolder (as delivered)**
1. Commit this `medically-complex-kids-ca/` folder to your repo.
2. In **Settings → Pages**, set the source branch and folder (root or `/docs`).
3. If serving from the repo root, the site will live at
   `https://<user>.github.io/<repo>/medically-complex-kids-ca/`.

**Option B — its own repository / root site (recommended for a clean URL)**
1. Create a new repo (e.g. `medically-complex-kids-ca`).
2. Copy `index.html` and `.nojekyll` to the repo root.
3. **Settings → Pages → Deploy from branch → `main` / root**.
4. The site lives at `https://<user>.github.io/medically-complex-kids-ca/`
   (or your custom domain — add a `CNAME` file if you have one).

No server, rewrites, or configuration are required — hash routing (`#/medi-cal`) works on any static host, including deep links.

## Technical notes

- **Accessibility:** passes an automated **axe** scan clean (WCAG 2.1 A/AA) across all 18 routes — 0 violations. Semantic landmarks, skip link, visible focus, honest heading order, ≥44px touch targets, contrast ≥ 4.5:1.
- **Mobile-first & fast:** system font stack, inline SVG icons, no web fonts, no images to download.
- **Private:** no analytics, no trackers, no cookies. Nothing is collected.
- **Print:** program pages print as clean handouts (a print stylesheet strips nav/controls and appends link URLs).
- **Directory data** is a JS array of `{name, category, region, url, phone, languages, description}` objects, rendered with a category filter + live text search. Only real, verified entries; phone numbers appear only where confirmed.

To add a Spanish version later: duplicate the content strings into a parallel object and add a language toggle — no structural changes needed. **Do not machine-translate benefits content.**

---

## ⚠️ Needs human verification before publishing

This site's program facts were verified against official sources **via the search index**. In this build environment, direct page fetches to `.ca.gov`, `.gov`, and organization sites were blocked by an egress gateway, so **deep links could not be click-tested live.** All URLs are real, official addresses (homepages were used where a deep link was uncertain), but please confirm the following before you publish:

### Click-verify every deep link
Open each **Official links** URL on every program page and each directory URL once, to confirm it resolves (agencies occasionally reorganize URLs). If any `.aspx`/deep link 404s, fall back to the agency homepage (`dhcs.ca.gov`, `dds.ca.gov`, `cdss.ca.gov`, `disabilityrightsca.org`).

### Facts to confirm on the live agency page
1. **Whole Child Model (CCS) county list — most important.** The current list of Whole Child Model counties has expanded over time and could not be verified live. The site deliberately **does not publish a county list** — it explains the concept and routes families to the DHCS Whole Child Model page to check their own county. Confirm that page is current, and decide whether you want to add a specific county list.
2. **Medi-Cal income limits.** The site says kids qualify at higher income than adults and tells families to check the current chart, rather than printing a dollar figure or percentage. Confirm this framing still holds; add current numbers only from the live DHCS chart if you want them.
3. **IHSS parent-provider rules (Feb 2024 change).** The site states California removed the special parent-of-minor restrictions in February 2024, with a "confirm with your county" caveat. Reconfirm current CDSS rules.
4. **WPCS parent-provider rules (HCBA PL 24-003, Mar 2024).** The site states a parent of a minor can be a paid WPCS provider under "extraordinary care," with a "confirm with your waiver agency" caveat. Reconfirm current DHCS policy and the exact criteria.
5. **HCBA waitlist.** The site states a waiting list began July 12, 2023 and gives **no** wait-time number (correct — don't add one). Confirm the waitlist status is still accurate.
6. **IHSS hour maximums** (283 severely impaired / 195 non-severely impaired) — confirm against current CDSS/W&I Code.
7. **CalABLE age-of-onset** now "before age 46" (2026 ABLE Age Adjustment Act) — confirm on the CalABLE FAQ.
8. **School page** links to the California Department of Education Special Education page and the DRC SERR manual — confirm these resolve; special-education timelines are summarized approximately ("about 60 days") — confirm against current CDE guidance.
9. **Palliative / concurrent care** links to CMS guidance (ACA §2302). Confirm the CMS PDF link resolves; consider adding the current DHCS pediatric palliative care benefit page if you have a stable URL.

### Content decisions left for you
- **Advocacy toolkit link** — the Advocacy page has a clearly-marked "link coming soon" placeholder. Drop in the real URL when ready.
- **Contact method** — About and Stories pages reference "the contact method that will be posted here." Add your preferred contact (email/form) before publishing.
- **Phone numbers** — included only where confirmed (DRC, Family Voices, FRCNCA, Support for Families, TASK, EFRC, CalABLE, SSA, Compassionate Friends). Hospitals and several orgs are intentionally listed **without** phone numbers rather than guessing. Add verified numbers if you have them.
- **"Last reviewed" date** — currently **July 2026** everywhere. Update the `SITE.reviewed` value (one place near the top of the script) each time you review.

---

*Educational information only — not medical or legal advice. Programs change; always verify with the agency.*

# Sandigan ng Kabataan — Civic-Tech Architecture & Build Plan

A youth-friendly, interactive companion to *Sandigan ng Kabataan: A Primer on the Accountability of SK Officials* (GoodGovPH, © 2026). This document lays out the full website architecture, content strategy, component model, and rollout plan. The MVP itself ships as a single self-contained HTML file (`sandigan-ng-kabataan.html`) so it can be opened, demoed, and iterated on immediately, with a clean migration path to Next.js + Supabase for scale.

---

## 1. Product principles

**Empowering, not preachy.** The reader is a current stakeholder, not a future leader.
**Action over information.** Every section ends with a "What can I do now?" CTA.
**Cite the primer.** Every claim is traceable to a section, law, or case from the GoodGovPH primer.
**Mobile-first.** Built for the phones youth actually use.
**Minimum literacy load.** Plain English with Filipino terms preserved (*pananagutan, mananagot, KK, Pederasyon*).
**Trust by transparency.** The primer's authors and editors are credited prominently in the footer.

---

## 2. Information architecture

### 2.1 Sitemap

```
/  (landing)
├── #learn         — I. Foundations (accountability, pananagutan, public trust, SK funds)
├── #laws          — II. Legal framework (Constitution, RA 10742, RA 3019, RA 6713,
│                       RA 12009, RA 6770, JMC 01-17)
├── #stakeholders  — III. Who may be liable / who files / who decides (tabbed map)
├── #pathfinder    — IV. Where do I file? (decision tree)
├── #process       — V. How to file an administrative complaint (8-step guide + DILG flow)
├── #grounds       — VI. Grounds for suspension or removal (filterable cards + modals)
├── #timeline      — VII. Procedural timeline
├── #penalties     — VIII. Penalties
├── #champions     — IX. Youth as accountability champions (KK, SK, LYDC, LYDO, Sanggunian)
├── #quiz          — Pananagutan quiz
├── #mythfact      — Myth vs Fact
├── #checklist     — Barangay accountability checklist
├── #templates     — Annex A & B downloadable templates
└── #faq           — Quick answers
```

### 2.2 Future routes (post-MVP, when migrated to Next.js)

```
/                              — landing
/learn/[topic]                 — long-form deep dives (Markdown / MDX)
/laws/[id]                     — law explainer pages with case-law sidebar
/file-a-complaint              — full guided wizard (5-step flow)
/file-a-complaint/templates    — generated, prefilled templates (PDF + DOCX)
/grounds/[id]                  — single ground page with checklists & evidence prompts
/champions/[role]              — role-specific microsite
/dashboard                     — user account, saved templates, drafts (Supabase)
/barangay/[psgc]               — barangay transparency dashboard (national rollout)
/report                        — anonymous crowdsourced reporting
/api/complaints                — submit complaint draft / receive DILG ack
/admin                         — moderation, primer CMS, content updates
```

---

## 3. User journey

A typical KK member's path:

1. **Land** on the hero. Sees the "Public office is a public trust" headline + 3 CTAs.
2. **Tap "Start the journey"** → Foundations. Reads pananagutan card. Marks done. Progress bar fills 25%.
3. **Skim Laws** accordion. Opens RA 10742 + JMC 01-17.
4. **Try the path finder.** Selects "SK Chairperson or Member" → sees "Sangguniang Bayan / Panlungsod" with the legal basis.
5. **Read the 8 steps.** Notes that "verified complaint" is required.
6. **Open Grounds.** Filters by "Any SK Official." Taps "Failure to convene KK assembly" → modal shows the meaning, evidence to gather, and citation.
7. **Download templates.** Letter Request + Verified Complaint as `.txt` (later: `.docx` and prefilled PDF).
8. **Take the quiz.** Scores 8/10 → earns "Pananagutan pro" badge.
9. **Hits the share CTA.** Sends link to her KK GroupMe.

Key UX bets:
- **Progress bar in the header** keeps users moving.
- **Modals over new pages** to avoid losing scroll context.
- **Decision trees beat tables** for routing questions like "Where do I file?"
- **Cards with reveal modals** beat long copy for legal grounds.

---

## 4. Content map (interactive elements ↔ primer source)

| Section | Interaction | Primer source |
|---|---|---|
| Foundations | 4 clickable cards → modal w/ verbatim points | §1 (Accountability), §2 (Pananagutan), §3 (Importance), §4 (Constitution) |
| Laws | 7-card accordion (What it is / Why it matters / For the youth) | §5 (Legal framework) |
| Stakeholders | 3-tab map (Liable / Files / Authority) | §8, §9, §10 |
| Path finder | Decision tree (3-question) | §11.3 table; JMC 01-17 §31 |
| Process | 8 collapsible steps with completion state + DILG sub-flow | §11, §12 |
| Grounds | 14 filterable cards w/ modals (meaning, evidence, citation) | §13 |
| Timeline | Horizontal step rail w/ legal basis under each | §15 |
| Penalties | 4 highlight cards (suspension, removal, Pederasyon, candidacy bar) | §16 |
| Champions | 5-tab role explorer | §17 |
| Quiz | 10-question quiz with explanations | derived from §1–§17 |
| Myths | 6 myth/fact pairs | derived |
| Checklist | 10-point accountability self-audit | derived from §13 + §17 |
| Templates | Annex A + Annex B (preview + download) | Annex A, Annex B |
| FAQ | Accordion | derived |

---

## 5. Component structure

### 5.1 MVP (single-file HTML)

The MVP keeps everything in one HTML file with vanilla JS for portability. Logical "components" within that file:

- `Header` (sticky, with progress bar + mobile nav)
- `Hero` (headline + quick-start card + marquee)
- `LearnGrid` (CardGrid + Modal)
- `LawsAccordion` (LegalCard array)
- `StakeholderTabs` (Tabs + Pane)
- `Pathfinder` (DecisionTree + ResultCard)
- `StepList` (Step + DoneToggle + DILGSubflow)
- `GroundsGrid` (Filterable + GroundCard + Modal)
- `Timeline` (TimelineRail + TimelineNode)
- `PenaltiesGrid`
- `ChampionsTabs`
- `QuizModule` (Question / Options / Explanation / Result)
- `MythGrid`
- `Checklist`
- `Templates` (TemplateCard + DownloadButton)
- `FAQ` (Accordion)
- `Footer` (Credits + Share)

### 5.2 Production (Next.js)

```
app/
  layout.tsx
  page.tsx                       // landing
  (learn)/
    foundations/page.tsx
    laws/[id]/page.tsx
  file-a-complaint/
    page.tsx                     // pathfinder
    process/page.tsx             // 8 steps
    templates/page.tsx           // generator
  grounds/page.tsx
  grounds/[id]/page.tsx
  champions/[role]/page.tsx
  api/
    complaints/route.ts
    templates/[type]/route.ts    // server-rendered docx/pdf
components/
  ui/
    Card.tsx
    Modal.tsx
    Accordion.tsx
    Tabs.tsx
    Toast.tsx
    ProgressBar.tsx
    Pill.tsx
  domain/
    StakeholderMap.tsx
    Pathfinder.tsx
    Timeline.tsx
    GroundCard.tsx
    QuizModule.tsx
    MythFact.tsx
    DownloadTemplate.tsx
content/
  primer/
    foundations.json
    laws.json
    stakeholders.json
    pathfinder.json
    steps.json
    grounds.json
    timeline.json
    champions.json
    quiz.json
    myths.json
    checklist.json
    faq.json
    templates/letter.md
    templates/verified-complaint.md
lib/
  progress.ts                    // localStorage + Supabase sync
  analytics.ts
  pdfgen.ts                      // pdf-lib / docx generation
hooks/
  useProgress.ts
  useStakeholder.ts
public/
  illustrations/
  icons/
```

---

## 6. JSON data model

The MVP embeds data inline; the production site will load from `content/primer/*.json`. Schema (illustrative):

```jsonc
// foundations.json
[
  {
    "id": "pananagutan",
    "chip": "Filipino value",
    "title": "Pananagutan",
    "teaser": "Accountability — but with a Filipino soul.",
    "points": [
      "Pananagutan comes from sagot — \"answer\". The obligation to respond to questions about one's conduct.",
      "Power belongs to the people; officials hold borrowed authority.",
      "Public officials are mananagot to the people."
    ],
    "cite": "Primer §2; Isaac (2021)"
  }
]
```

```jsonc
// laws.json
[
  {
    "id": "ra10742",
    "chip": "Primary law",
    "title": "RA 10742 — SK Reform Act (as amended by RA 11698)",
    "what": "...",
    "why": "...",
    "youth": "...",
    "links": [{"label":"Full text","href":"https://lawphil.net/..."}]
  }
]
```

```jsonc
// pathfinder.json
{
  "questions": [
    {
      "id":"q1",
      "q":"Who is the SK official you want to complain against?",
      "answers":[
        {"label":"SK Chairperson or Member","next":"r_chair"},
        {"label":"SK Secretary or Treasurer","next":"r_sectres"},
        {"label":"SK Pederasyon President","next":"q2"},
        {"label":"Other SK Pederasyon Officer","next":"r_other"}
      ]
    }
  ],
  "results": {
    "r_chair": {
      "title":"Sangguniang Bayan or Sangguniang Panlungsod",
      "body":"...",
      "cite":"SK Reform Act, §18.",
      "tip":"You may also opt to file with the Office of the Ombudsman."
    }
  }
}
```

```jsonc
// grounds.json
[
  {
    "id":"absences-sk",
    "tag":["any"],
    "title":"Repeated absences from SK meetings",
    "brief":"2 consecutive without valid cause, OR 4 in 12 months.",
    "detail":"...",
    "evidence":"Minutes of meetings, attendance sheets, notices.",
    "cite":"SK Reform Act, §18."
  }
]
```

```jsonc
// timeline.json
[
  {"tag":"Day 0","title":"Complaint filed","body":"...","cite":"Primer §15."},
  {"tag":"Within 7 days","title":"Respondent required to answer","body":"...","cite":"LGC §62(a); JMC 01-17, §33(a)."}
]
```

```jsonc
// champions.json
{
  "KK": {
    "label":"Katipunan ng Kabataan",
    "sub":"Citizens 15–30 yrs old residing in barangay ≥6 months, registered.",
    "actions":["..."]
  }
}
```

All other content files (`quiz.json`, `myths.json`, `checklist.json`, `faq.json`) follow similar minimal shapes — enabling a future CMS (Sanity, Payload, Strapi, or even GitHub-backed Decap CMS) to feed them.

---

## 7. UI / UX recommendations

1. **Visual identity.** Bold, slightly retro civic-zine feel: thick black borders, "pop" shadows, Plus Jakarta Sans + Space Grotesk, a tight palette (ink, sun-yellow, sea-blue, coral, mint, violet).
2. **Affordance.** Every interactive element gets a 4px black border and an offset shadow that animates on hover/press. This signals "click me" without needing icons.
3. **Hierarchy.** Display font for headlines, 5xl–7xl on hero. Body 16–18px.
4. **Micro-progress.** Each module shows `n / total` chips so users see momentum.
5. **Decision trees over tables.** Tables are precise but cold; trees feel like a conversation.
6. **Mobile.** Pop shadows reduce on small screens, marquee scrolls, decision tree stacks vertically.
7. **A11y.** Color contrast ≥ AA, focus rings on all buttons, ESC closes modals, keyboard navigable accordions, prefers-reduced-motion respected (TODO for v0.2).
8. **Empty/error states.** Empty checklist shows "Tick what's already true." Quiz handles re-answering gracefully.
9. **Copywriting voice.** Direct, second-person, slangy-but-respectful. No legalese except in the citations.

---

## 8. Content strategy — how to simplify legal concepts

A repeatable pattern used throughout:

- **Hook line** (1 sentence Gen Z headline)
- **Plain definition** (the law in 1–2 sentences of human English)
- **Why this matters to *you*** (anchor in concrete youth scenarios)
- **One example** (named, concrete, plausible)
- **Evidence to gather** (turns abstraction into action)
- **Verbatim citation** (so trust is auditable)

Glossary discipline: define once on first appearance (CBYDP, ABYIP, KK, LYDC, LYDO, Pederasyon) and reuse the abbreviation.

For Filipino concepts (`pananagutan`, `mananagot`, `Katipunan ng Kabataan`), preserve the term, do not translate it away.

---

## 9. Tech stack

**MVP (this build):**
- Single `.html` with Tailwind via CDN, vanilla JS, `localStorage` for progress.
- Zero build step. Open in any browser. Easy to demo.

**Production:**
- **Next.js 14+** (App Router) — RSC for fast first paint, SEO-friendly.
- **Tailwind CSS** + **shadcn/ui** (Card, Tabs, Accordion, Dialog).
- **Framer Motion** for hero, marquee, modal, timeline transitions.
- **Supabase** for auth, complaint drafts, saved progress, anon reports.
- **Resend / Postmark** for email + DILG ack flow.
- **pdf-lib** + **docx** for downloadable, prefilled templates.
- **Vercel** for hosting; **Plausible** for privacy-respecting analytics.
- **Decap CMS** (or Payload) so GoodGovPH can edit content without redeploys.
- **i18n via next-intl** (English + Filipino, then regional languages).

---

## 10. MVP build plan (6 weeks)

| Week | Milestone |
|---|---|
| 1 | Stakeholder review of primer; finalize tone, palette, content map. |
| 2 | Static HTML MVP (this build) — internal review with GoodGovPH legal & comms. |
| 3 | Migrate to Next.js skeleton; move data to JSON; ship homepage + Foundations + Laws. |
| 4 | Pathfinder + Process + Grounds + Timeline; light analytics; mobile QA on 3 devices. |
| 5 | Quiz + Champions + Myths + Templates downloads (DOCX/PDF). User testing w/ 8 KK members. |
| 6 | Accessibility pass, Lighthouse ≥ 95, copy edit by GoodGovPH, soft launch. |

Definition of MVP done:
- All 10 modules functional.
- Progress persists across sessions.
- Templates download as `.txt`/`.docx`.
- Pathfinder routes all 5 official categories correctly.
- Lighthouse: Performance 90+, Accessibility 95+, SEO 95+.
- Tested on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari.

---

## 11. National-scale expansion plan (post-MVP)

**Phase 2 — Engagement (3 months).**
- User accounts (Supabase auth via email/Google).
- Save your draft complaint; resume later; share with collaborators.
- Push notifications for KK assembly reminders (PWA).
- Tagalog version (then Cebuano, Hiligaynon, Ilocano).
- "My SK" personalization: select your barangay (PSGC) → see your officials and applicable Sanggunian.
- Embed-anywhere widgets (path finder + quiz) for partner sites.

**Phase 3 — Transparency (6 months).**
- **Barangay Transparency Dashboard.** Per-barangay page showing CBYDP/ABYIP submission status, KK assembly history, SK budget disclosure timeliness. Sourced from open data, FOI requests, and crowdsourcing.
- **Crowdsourced reporting.** Anonymous, structured reports (date, ground, evidence link). Moderation queue staffed by volunteer LYDOs.
- **DILG integration.** Direct submission of letter requests via DILG email gateway, with confirmation tracking.
- **Civic API.** Read-only API of grounds, laws, timelines, and pathfinder logic for partners (Movement Against Disinformation, MovePH, Rappler IQ, etc.).

**Phase 4 — Civic infrastructure (12 months).**
- **Accountability Dashboard for the country.** Real-time aggregate view: complaints filed by region, decisions issued, average processing time, repeat offenders.
- **Election cycle readiness.** Voter-side guides during SK election season.
- **Partnerships.** NYC, DILG, COMELEC, PCOO, plus universities (UP NCPAG, ADMU School of Government).
- **Open governance commitment.** All data publishable under CC-BY-SA 4.0; codebase MIT.

---

## 12. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Legal misinformation | Every claim cites the primer or a law. Annual review w/ contributing author. |
| Misuse for harassment | Verified complaint requires sworn affirmation of good faith. Templates surface that warning prominently. |
| Discoverability | SEO-first Next.js build; partnerships with NGOs, schools, LYDOs. |
| Maintenance debt | CMS-backed content; data files versioned; deploy on Vercel preview branches. |
| Privacy of crowdsourced reports | No PII required; reports stored encrypted; moderation transparent. |

---

## 13. Sample youth-friendly UI copy

- Hero: *"Public office is a public trust. And the youth? We hold the line."*
- Foundations CTA: *"What can I do now?"*
- Pathfinder intro: *"Answer one question at a time. We'll point you to the right authority."*
- Quiz badge: *"Pananagutan pro."*
- Templates: *"Plug-and-play templates. Edit the highlighted fields with your own facts before filing."*
- Footer call-out: *"Now go be the receipts. Walk the talk. The youth aren't future leaders — we're current stakeholders."*

---

## 14. Credits

This build is an interactive companion to:

**Sandigan ng Kabataan: A Primer on the Accountability of SK Officials**
GoodGovPH, Inc. © 2026
Contributing Author: Atty. Dexter Arvin E. Yang
Edited by Bryan Ezra C. Gonzales, MPA
Layout by Trisha Moran and Samantha Faith Danao

For corrections and suggestions: connect@goodgov.ph · goodgov.ph

> *Educational use only. Not legal advice — for specific concerns, consult a lawyer or the DILG.*

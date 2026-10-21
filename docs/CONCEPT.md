# mazmaz studio: concept

Draft from the concept session of 14 October 2026. Vocabulary lives in CONTEXT.md. Decisions that are hard to reverse live in docs/adr. The phases, gates and tests live in PLAN.md; the full decision log in DECISIONS.md.

## 1. In one sentence

mazmaz is a Berlin studio that designs and builds sites and systems for boutique hotels, food and fashion brands, and sells knowledge transfer and advisory to other studios. The site runs on a Craft pool of data with an Angular face. An unnamed Assistant recomposes the site for whoever is looking, turns a conversation into a Brief, writes Pitches, and later serves every Client their own Products through a Portal. Contracts are assembled from lawyer-reviewed Modules. ynm.studio stays as an archive that links here and to Timm's studio.

## 2. Principles

1. The work in front, the studio behind. No team page, no portraits, no manifesto. The studio is named once; Collaborators are credited per Project. The size of the studio is left open.
2. Index, not hero. The first screen is the list of work. Nothing scrolls past a full-screen image to reach content.
3. One line, no chat. The Visitor types a sentence and the page changes. No bubbles, no avatar, no greeting, no typing indicator. Answers are content, not messages.
4. Everything the Assistant says comes from the pool. It holds no opinion about the studio that is not written down in Craft.
5. Dry copy. The features are the fun. Short sentences, no adjectives about ourselves, no exclamation marks.
6. Works without the Assistant. Every Recomposition has a URL, every page is server-rendered, every list is a list. If the model is down or the monthly cap is reached, the site is still a complete site.
7. Readable by agents on purpose. Whatever a Visitor can see, an Agent can fetch as structure.
8. Same design on screen and on paper. A Pitch, an Offer and a Contract are pages of the site printed to PDF.
9. Nothing is stored until a Brief is sent. No cookie banner, no consent dialog, no session logs.
10. Nothing moves unless the Visitor caused it.

## 3. Who it is for

- Fields: Hotels first, Food (bakeries, restaurants) second, Fashion and beauty (make-up agencies, fashion) third, Studios (design studios and teams buying Advisory) as the fourth. Culture exists as a Field for the Projects that prove scale and accessibility, and is not advertised.
- Markets: Berlin, Paris, Vienna, Zurich, Milan first. London, New York, Canada second.
- Buyer: the owner-founder or creative director of a brand; the founder or lead of a studio.
- The one action: send a Brief. The fallback: a plain form with four fields. No calendar, no phone number on the front page.
- Languages: all authored content in English. The Assistant answers in the Visitor's language. German or French appear only as Landing pages if ad data asks for them.

## 4. What the studio sells

- Sites and systems: design and engineering as one offer. Websites, shops, booking, B2B portals, back-office tools, content systems.
- Identity, when it comes with the site.
- Advisory and knowledge transfer for studios and teams: UX/UI, accessibility, project planning, AI integration, coaching. This site is the reference piece.
- Care: a Product stays under a Package after launch (Maintenance, Care, Growth, by size). Deliverables arrive in the Portal. Prices live in the offer catalogue in the denisyilmaz.de repo and never on the site. The Assistant gives a budget band per Field and nothing finer.

## 5. The pool

Craft 5.11 on Servd holds everything, headless, read through GraphQL with persisted queries. Assets on the Servd asset platform, video on Mux, search in Typesense from day one (one collection for the public pool, one per Client for the Portal). The ynm database is the seed (ADR 0003).

Studio context:

| Object | Holds | Origin |
|---|---|---|
| Client (structure) | name, parent Client, Market, accounting contact id, Portal access later | ynm clients category becomes entries; Costes Group holds its four hotels |
| Project (channel) | title, Client, Fields, Market, Services, Collaborators, period, ongoing, cover, gallery, Mux video, body, links, one-line facts for the index | ynm projects, pruned to 18 |
| Deep dive (channel) | Project, situation, constraint, solution, outcome, what we would do differently, cover, reading time | new; first seed is the disabled ynm page "Elevating hotel chains with a single code base" |
| Note (channel) | date, title, short body, optional Project | ynm notes section, empty, reused |
| Field, Market, Service (categories) | names and short definitions | ynm services stays; areas, medium, tools, technologies, roles merge into Service or go |
| Collaborator (category) | name, link, role | ynm team and credits |
| Landing page (channel) | Field, Market, intro, selected Projects, one Deep dive, line context, SEO | new |
| Brief (channel, private) | the structured Brief plus the Conversation summary, sender, verification | new |
| Pitch (channel, private) | prospect, intro, selected Projects, approach, timeline, token, password, expiry, opens log | new |
| Offer (channel, private) | Client, Packages, line items, sevDesk id, PDF | new |
| Contract (channel, private) | Client, family, Module versions, fill-ins, status, PDF | new |
| Module (channel, read-only import) | family, version (git tag), language, text | new, imported from the denisyilmaz.de repo (ADR 0001) |
| Package (channel) | name, tier, size, deliverables; prices are copied onto the Offer at Offer time | new |
| Studio singles | index intro, studio paragraph, imprint, privacy | ynm pages, pruned |

Portal context (after launch, ADR 0004):

| Object | Holds |
|---|---|
| Product | Client, name, repo, host, Package, state (live, in care, incident, paused) |
| Changelog report | Product, month, body generated from the repo's changesets, approved |
| Quarterly review | Product, quarter, body |
| Client docs | not entries; ingested from the Client's repos into their Typesense collection |

## 6. The face

Angular 22 SSR on a small droplet behind Cloudflare, Tailwind 4, ngx-rive for states. The Angular app renders what the pool and the Assistant return; it decides nothing (ADR 0002).

### 6.1 The index

The front page is the list of all Projects, one row each, facts first: Client, Field, Market, year, one-line fact. Image on hover or in a second column. No cards. Default order is curated. Fields and Markets are typed into the line or clicked as plain text filters. The index is the navigation; the menu has four words: Work, Writing, Studio, Brief.

### 6.2 The line (mode a, phase 3)

One input at the top of every page. The Visitor types; on enter the page recomposes:

- selection: which Projects, Deep dives and Notes are shown
- order: what comes first
- depth: facts only, facts plus a paragraph, or the full Deep dive inline
- language: the Assistant's own sentences follow the Visitor; content stays English

The reply is a Recomposition plus at most two sentences of the Assistant's text, set like any other paragraph. Every Recomposition has a URL. Where a Landing page exists the URL canonicalises to it (for example /for/hotels/paris), so it is shareable, server-renderable and crawlable. Without JavaScript the line is a GET form and the server renders the same Recomposition.

### 6.3 The growing Brief (mode b, phase 3)

When Jev reads the intent as "brief", or the Visitor clicks Brief, the form appears in place with one field. Each answer writes the next question. The sequence is bounded: who, what, Field, Market, scope, timing, budget band, how to reply; six to nine questions. It ends with a summary the Visitor reads and sends. The studio gets the Brief by email and in Craft; the Visitor gets a copy. Nothing is stored before send. A plain four-field form sits one link away for anyone who refuses the Assistant.

### 6.4 Project pages (phase 3)

Facts block first (Client, Field, Market, Services, period, Collaborators, link), then media, then one to three short paragraphs, then the attached Deep dives and Notes. The line stays at the top, pre-filled with the Project's context, so "how did you do the booking" answers from this Project's Deep dives.

### 6.5 Writing (mode f, phase 4)

Deep dives are the long pieces, structured the same way every time: situation, constraint, solution, outcome, what we would do differently. Notes are short and dated. Both are drafted by Co-Pilot from your recorded interviews and cut by you. Three Deep dives at launch, one a month after.

### 6.6 Landing pages (mode f, phase 4)

One page per Field and Market, composed by a Co-Pilot tool from the pool and approved by you: an intro in the studio's voice, the Projects of that Field, one Deep dive, the line pre-filled. They are the ad destinations and the agent-facing answer to "studio for a boutique hotel in Paris". Four at launch: Hotels × Paris, Hotels × Berlin, Food × Berlin, Studios × anywhere. Ads start only once three Deep dives exist.

### 6.7 Marginalia (mode c, phase 6)

Select any sentence or image on a page and ask. The answer appears in the margin next to the selection, grounded in the Project and its Deep dives.

### 6.8 States (phase 1B defines, phase 3 wires)

Rive carries state and nothing else: idle, listening, composing, done, declined, sent, empty, error; in the Portal: live, in care, incident, paused. One file, one state machine, driven from the Assistant. No illustration, no mascot, no content.

### 6.9 Identity (phase 1A and 1B)

#### Identity

Decided at the 1A-C gate, 21 October 2026 (DECISIONS 79 to 100). The test bench is /type.

| | Value |
|---|---|
| Text | ABC Areal. Scheme B: text and one large size, one large thing per view. Web text 17 px; A4 text 11 of 794 px (8.25 pt), large 22. |
| Facts | Areal at MONO 42 with ss01, ss02 and ss04; tabular figures in tables only. Same size and colour as the text. |
| Headings | Areal. Schengen sets only the mark and the grid. |
| Mark | ABC Schengen Ultra, upright then italic (slnt −12). Two lines "maz maz" at width A (100) in square formats; one line "mazmaz." at width C (125) in headers, running heads and slides. |
| Name in text | maz*maz* in the text face, the second maz italic. Never the mark inside text. |
| Colour | Ink #141414, paper #f3f1ec, signal #e8461e. Dark inverts ink and paper. Signal marks state and never sets text. Nothing is lighter than ink. |
| Lines | 1 px, geometric. Straight rules for the grid, Hobby curves for relations; no hand-drawn lines, no loop. docs/research/line-system.md. |
| Layers | Text, Facts, Asides, Fold, Receipt, Action, State, one channel each; no boxes, no grey. docs/research/layers.md. |

- The "maz" grid from the coming-soon stays as a device, used sparingly: first visit, empty states, the back page of a PDF. It stays CSS and variable-font driven, in Schengen: its peak pair is Ultra at width C, the one-line mark. It stays; the public font file holds only m, a and z (DECISIONS 99).
- Motion: variable-font axes and layout change only. Duration is tied to the action, never ambient.

## 7. The Assistant

### 7.1 Voice

The studio's own register. Short sentences. No "I", no "happy to help". It answers in the Visitor's language and never says what it is. Disclosure next to the line: "Runs on Claude. Don't paste secrets."

### 7.2 Two layers (ADR 0002)

- Decisions by Jev (typesafe.ai): intent (browse, ask, brief, off-topic), Field, Market, language, Recomposition layout, lead quality score, Brief completeness, needs a human. Typed answers with confidence. Below a threshold the Assistant asks one clarifying question instead of guessing. If the phase 2 spike shows Jev is not accurate enough, a Haiku-class model takes the same questions with the same contract.
- Text by Claude: Haiku-class for the two sentences of Recomposition text, Sonnet-class for Brief questions, summaries and Pitch drafts, Opus or Fable inside the control panel for Deep dives and Landing pages.

### 7.3 Grounding

The catalogue (every Project's facts block and summary) sits in a prompt-cached system block. Typesense adds Deep dive and Note passages per query. Tools are the action registry, defined once and exposed to the Angular UI, to the Assistant, to the public MCP and to the Portal MCP: list_projects, get_project, search_writing, recompose, start_brief, answer_brief, submit_brief.

### 7.4 Guardrails

No prices; a budget band per Field only. No NDA work (Zenderoudi is not published). No other studios. No timelines. It may decline and say the studio is not the right fit. Everything it states about the studio traces to an entry.

### 7.5 Cost

Jev first on every input. Claude only when text is needed. Results cached per normalised input. Per-Visitor rate limit, around twenty inputs an hour. A monthly cap in euros. Above the cap the line degrades to a plain Typesense search and says so in one sentence. Recompositions are non-streamed JSON; only Brief and answer text streams, which keeps Servd's PHP workers free.

### 7.6 Privacy

No cookies, no banner. A Conversation lives in the tab's memory and is stored only as part of a sent Brief. PostHog EU, cookieless, no session replay.

## 8. Readable by agents (mode d, phase 3; submission in phase 5)

- llms.txt and llms-full.txt generated from the pool.
- JSON-LD: Organization, CreativeWork per Project, Article per Deep dive, Service per Service, Place per Market.
- A text twin for every page: the same route served as Markdown when asked for it.
- Public MCP endpoint, read-only plus start_brief: list_projects, get_project, search_writing, list_services, list_fields, start_brief. A Brief started by an Agent emails a verification link to the human before it is accepted.
- Sitemap and canonical URLs for every Recomposition that maps to a Landing page.
- Content rule for GEO: Deep dives are the citable units, every Landing page has a Deep dive behind it, facts blocks are plain text so they can be quoted.

## 9. Documents

### 9.1 Pitch (mode e, phase 6)

A private page for one prospect: two sentences of intro written by the Assistant from the Brief, the matching Projects, one Deep dive, the approach in five lines, the timeline in three, Collaborators, and the line. Token URL plus password plus expiry, noindex, open log, download allowed, no watermark. PDF via print.

### 9.2 Offer (phase 6)

Packages and line items for one Client, created in sevDesk through its API with the PDF attached by reference; the invoice is created from the Offer later. Qonto is revisited when it exposes quotes.

### 9.3 Contract (phase 0.5, because contracts must be signed by 31 December 2026)

The configurator, in the vocabulary of this repo and the steps of the existing process:

1. Pick the Client and signatory; ex-GbR Client yes or no.
2. Pick the Contract family: Betreuung, Discovery Sprint, Advisory Retainer, Studio Dev Partner.
3. Per Product: fill the product table, prune platform rows, pick size, Package and Modules.
4. Conditions from the catalogue, prepayment, start date, negotiated overrides, invoicing notes.
5. Contacts and defaults.
6. Render: Modules at their tagged version plus fill-ins, as a page, printed to PDF. German master, English marked non-binding.
7. Send. Yousign after launch.

## 10. The Portal (phase 7)

Per Client, on its own subdomain, magic-link login (ADR 0004): Products with state, the Changelog report per month generated from the repo's changesets and approved by you, the Quarterly review, Contracts, Offers and invoice links, a search over the Client's docs, and an MCP token so the Client's own tools can ask "what changed on our site in September" from their local LLM. First Clients: Hotel Costes, Tony Shamas, Deignis.

## 11. The control panel (mode f)

Co-Pilot with Anthropic, brand voice set to the studio's register, supervised drafts. Tools registered by the module: draft_deep_dive(transcript, project), compose_landing_page(field, market), write_project_facts(project), alt_texts(asset), draft_pitch(brief).

## 12. What it is not

No chat window, no avatar, no "Hi!", no hero video, no testimonials, no logo wall, no team page, no pricing page, no cookie banner, no newsletter popup, no "we are passionate about", no custom cursor, no marquee.

## 13. Copy register, drafts to cut

- Index title: Work.
- Line placeholder: Say what you are building.
- Recomposition text, example: Three hotels and one bakery. Paris first.
- Brief opener: Who are you, and what is it?
- Brief close: This goes to Denis. Reply within two working days.
- Decline: Not ours. You want a studio that does X.
- Empty state: Nothing for that yet.
- Disclosure: Runs on Claude. Don't paste secrets.
- Cap reached: The line is resting. Search still works.
- Care claim, the three Packages after launch (Care, Growth, Maintenance): We care, we grow, we maintain.

## 14. The experiments, in one list

| Experiment | Mode | Phase | What makes it fun |
|---|---|---|---|
| The line | a | 3 | the page is the answer |
| URL as Recomposition | a, d | 3 | every answer is a link |
| The growing Brief | b | 3 | a form that listens |
| Jev routing | a | 2 | decisions in milliseconds, text only when needed |
| Text twin per page | d | 3 | view-source for agents |
| Public MCP | d | 3 | the studio as a tool |
| Landing page composer | f | 4 | pages written from the pool, approved by you |
| Deep dives from interviews | f | 4 | you talk, it writes, you cut |
| Pitch generator | e | 6 | a private site per prospect |
| Portal MCP | new | 7 | a Client's project inside their own LLM |
| Marginalia | c | 6 | ask the margin |
| Rive states | g, dry | 1B, 3 | a pulse, not a face |
| Type-driven grid | g, dry | 1A | the identity device from the coming-soon |

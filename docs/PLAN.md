# mazmaz studio: plan

Phases, gates, check-ins and tests for building what CONCEPT.md describes. Written 14 October 2026. Week 1 starts Monday 19 October 2026. Every phase opens with a check-in where the listed decisions are made, has one test in the middle, and closes with a gate you decide. Nothing in a later phase starts before its gate unless marked "parallel".

## Constraints

| Constraint | Value |
|---|---|
| Your time | 24 h a week on the build, 8 h on business development, the rest buffer |
| Hard date | current Clients sign new Contracts by 31 December 2026 |
| Soft launch target | week of 18 January 2027 |
| Running cost ceiling | about 100 € a month for hosting, Mux, Typesense and inference combined |
| Hosting | Servd Starter for Craft, a small droplet via Ploi for Angular SSR, Mux for video |
| Stack | Craft 5.11 headless, Angular 22 SSR, Tailwind 4, Typesense, Co-Pilot, Anthropic, typesafe.ai Jev |
| Repo | this repo becomes the monorepo: craftcms/, angular/, docs/. The coming-soon keeps shipping to GitHub Pages until cutover |
| Working mode | frugal: Haiku scans and inventories, Sonnet bounded patches with passing tests, Opus or Fable for architecture, integration and review |

## Facts still owed (placeholders until you drop them)

- Timm's studio name and URL; who keeps ynm.studio.
- The new legal entity's name and form, for imprint and Contracts.
- Schengen licence: you handle it yourself; Areal is free (DECISIONS 93). Dinamo's answer on PDFs rendered on a server is still owed, before 0.5C prints the first Contract.
- Monthly ad budget (needed in phase 6).
- Which Client repos keep changelogs or changesets (phase 7).
- Lawyer's slot for the Betreuung templates (phase 0.5 depends on it). Not booked as of 14 October; you book week 4.

## Calendar

| Week | Dates | Phase |
|---|---|---|
| 1 | 19 to 25 Oct | 0 Foundations |
| 2 | 26 Oct to 1 Nov | 0 Foundations, 1A Identity |
| 3 | 2 to 8 Nov | 1A Identity gate, 0.5 Configurator |
| 4 | 9 to 15 Nov | 0.5 Configurator |
| 5 | 16 to 22 Nov | 0.5 Configurator, 2 R&D (parallel) |
| 6 | 23 to 29 Nov | 0.5 Configurator gate, 2 R&D, 4 Content (interviews start) |
| 7 | 30 Nov to 6 Dec | 0.6 Contracts out, 2 R&D gate, 3 Core site |
| 8 | 7 to 13 Dec | 3 Core site, 1B Identity, 4 Content |
| 9 | 14 to 20 Dec | 3 Core site, 4 Content |
| 10 | 21 to 27 Dec | holiday, half speed |
| 11 | 28 Dec to 3 Jan | holiday, half speed, Contracts signed by 31 Dec |
| 12 | 4 to 10 Jan | 3 Core site gate, 4 Content gate |
| 13 | 11 to 17 Jan | 5 Launch prep |
| 14 | 18 to 24 Jan | 5 Soft launch |
| Feb to Mar 2027 | | 6 After launch: Pitch, Offer, Yousign, Marginalia, ads |
| Mar to Apr 2027 | | 7 Portal |

Hours: roughly 300 h of your build time between week 1 and week 14. Phase budgets below add up to about 290 h, so the buffer is thin. If a phase overruns, the cut order is: Marginalia, Pitch generator, fourth Landing page, third Deep dive, R&D prototype two. Never the Contracts.

## Phase 0: Foundations (weeks 1 to 2, about 30 h)

Goal: a staging site that renders the 18 Projects raw, with the deploy pipeline and the print pipeline working, so every later phase has a place to land.

Tasks:
- [ ] Restructure the repo: craftcms/, angular/, docs/; move the coming-soon into angular/ as the first route; keep the GitHub Pages workflow building it until cutover.
- [ ] Clone the ynm database, project config and asset bucket (ADR 0003). Announce the content freeze date to Timm.
- [ ] Upgrade Craft to 5.11, disable the German site, prune: portfolio, team, newsletter sections; areas, medium, tools, technologies, roles category groups; keep projects, notes, pages, services.
- [ ] Add sections: Client (structure), Deep dive, Landing page, Brief, Module, Package, Contract, Offer, Pitch; Field and Market categories; Collaborator category.
- [ ] Install Co-Pilot, craft-typesense, muxmate; configure Servd assets.
- [ ] Angular 22 SSR scaffold copied from the Tony Shamas repo: GraphQL codegen, persisted queries, Tailwind 4, ngx-rive.
- [ ] Print pipeline: a route renders any entry as a print page; headless Chrome on the droplet turns it into PDF; smoke test with one Project.
- [ ] Servd project, droplet via Ploi, Cloudflare in front, Typesense (self-hosted on the droplet or Typesense Cloud, decide at kick-off), GitHub Actions deploying both.
- [ ] Staging: the Angular frontend at next.mazmaz.studio with basic auth and noindex; Craft on its fixed servd.host staging domain.
- [ ] Set the monthly cost cap and per-Visitor rate limit as config, even before the Assistant exists.

Kick-off decisions:
1. Typesense self-hosted on the droplet (recommended, zero extra cost) or Typesense Cloud.
2. Content freeze date for the ynm clone (recommended: end of week 1).
3. Co-Pilot licence: buy now or during phase 4 (recommended: now, the brand voice needs time).

Mid-phase test: deploy pipeline round trip (push to main, both targets update) and the PDF smoke test.

Gate (end of week 2): staging renders all 18 Projects with images and video, the PDF route works, Co-Pilot answers in the control panel. You decide: go to phase 1A and 0.5.

Routing: Haiku inventories the ynm project config to produce the prune list; Sonnet does the scaffold copy and the pipeline with a passing deploy; Opus or Fable does the content-model changes and reviews project config diffs.

Risks: asset bucket copy takes longer than a day; ynm project config carries surprises after the upgrade. Mitigation: do the clone first, on day one.

## Phase 1A: Identity, type and wordmark (weeks 2 to 3, about 24 h, parallel to phase 0)

Goal: a licensed typeface and a chosen wordmark, because the Contracts in phase 0.5 need both.

Tasks:
- [ ] Type test route in the Angular app: ABC Schengen versus ABC Areal on four surfaces (index, Project page, the line and Brief, Contract page), three hierarchy schemes (single size and weight, two sizes, display plus text), light and dark.
- [ ] Wordmark lanes on the same route: "maz maz" two lines Schengen ultra-bold extended; "mazmaz" set like a word; the grid as the mark; "maz maz" in Areal. Each at 16 px, header, PDF cover, avatar, in a paragraph.
- [ ] Export the route to PDF so the decision can be made on paper too.
- [ ] Ask Dinamo for the licence price of both families at the sizes you need (web, desktop, PDF embedding). Areal is free; Schengen is yours (DECISIONS 93).
- [ ] Figma library, atomic, from the decided values (1A-D, parallel, counted against business development; DECISIONS 92).

Kick-off decisions:
1. Licence ceiling (yours).
2. Whether a third candidate enters if Areal has no usable mono cut (recommended: no third candidate; fall back to Schengen plus a system mono for facts).

Mid-phase test: look at the route on a phone and in print, then sleep on it one night.

Gate (end of week 3): typeface chosen and licensed, wordmark chosen, three colours fixed (ink, paper, signal). You decide. Record the wordmark decision in DECISIONS.md. Passed 21 October 2026 (DECISIONS 95); Schengen's licence is yours, Areal is free.

Routing: Fable builds the route (judgment work); Haiku collects licence terms.

## Phase 0.5: Contract configurator (weeks 3 to 6, about 60 h)

Goal: real Contracts for the current Clients, printed in the mazmaz identity, from Modules at a tagged version (ADR 0001).

Tasks:
- [ ] Tag the Betreuung set in the denisyilmaz.de repo (framework DE/EN, Anlagen 1 to 4, AVV, handover) once the lawyer has reviewed it.
- [ ] Importer: a console command reads a tag and creates read-only Module entries (family, version, language, text).
- [ ] Contract entry type with fill-ins: Client and signatory, ex-GbR flag, family, per-Product table, size, Package, Modules, conditions, prepayment, start date, overrides, contacts.
- [ ] Package entries for Maintenance, Care, Growth by size with deliverables, no prices.
- [ ] Contract page in Angular: Modules in order, fill-ins merged, German master with English non-binding column where the Module has one, page breaks, signature block.
- [ ] PDF via the print pipeline; file stored on the Contract entry.
- [ ] Rebuild the three existing examples (Deignis, Hotel Costes, Tony Shamas) and diff the rendered text against the Markdown examples.
- [ ] One Contract per current Client of the new entity: list taken from the 15 GbR annexes in the denisyilmaz.de repo, filtered to the Clients that move to mazmaz (Hotel Costes, Tony Shamas, Deignis, Museumsdienst, Basics Berlin, La Maison, others you name).

Kick-off decisions:
1. Which Clients get a Contract before year end (yours, the list above is the proposal).
2. Whether the Offer object is needed for these Contracts or the Contract alone suffices (recommended: Contract alone; Offers start in phase 6).
3. The new entity's name and form for the signature block (yours).

Mid-phase test (week 5): the three rebuilt examples match their Markdown sources except for the fill-ins; the lawyer looks at one rendered PDF.

Gate (end of week 6): three real Contracts printed and checked by you. You decide: send.

Routing: Sonnet writes the importer and the Contract page from a tight spec with tests on the three examples; Fable specifies the fill-in model and reviews every rendered diff; Haiku extracts the per-Client values from the GbR annexes into a table you correct.

Risks: lawyer review not done in time (the templates were still pending review in the other repo's notes). Mitigation: book the lawyer in week 1 for week 4. Second risk: the Care wording changed on 14 October (flat package, no hours) and the templates are not yet rewritten; the importer must take the rewritten tag, not the old text.

## Phase 0.6: Contracts out (week 7, about 8 h)

- [ ] Send every Contract with a two-line email; log send date on the entry.
- [ ] Follow-ups in weeks 9 and 11; signatures by 31 December.
- [ ] Signed PDFs attached to the Contract entry; status set to signed.

Gate: all Contracts sent by 6 December. Signing is tracked, not gated.

## Phase 2: Agentic R&D (weeks 5 to 7, about 30 h, parallel to the configurator tail)

Goal: decide, by evidence, how the line behaves and whether Jev carries the decisions.

Tasks:
- [ ] Prototype one, the line: one input over the raw index, Recompositions returned as JSON by the module, rendered by Angular, URL updated. No Brief yet.
- [ ] Prototype two, the growing Brief: one field at a time, next question written from the last answer, ends in a summary. Only if hours allow; otherwise built directly in phase 3.
- [ ] Jev spike: 100 labelled inputs (I draft, you correct) covering intent, Field, Market, language, lead score, off-topic. Run Jev and a Haiku-class model on the same set; compare accuracy, latency and cost per 1000 inputs.
- [ ] Tester session: five people, as far apart as you can find them (a hotelier, a baker or restaurateur, a make-up or fashion person, a studio founder, one outsider). Each gets the staging URL and no instructions. Pass criterion: a sent Brief in under three minutes, or if prototype two is not ready, a Recomposition they call "right" in under one minute.

Kick-off decisions:
1. Confidence threshold below which the Assistant asks instead of acting (recommended: start at 0.7, tune by the spike).
2. Whether prototype two is in scope for the spike (yours, depends on hours by week 5).

Mid-phase test: the Jev spike numbers.

Gate (end of week 7): Jev stays or Haiku takes the decisions; the line's behaviour is fixed in a one-page spec; tester results recorded. You decide the modes for v1.

Routing: Fable designs the action registry and the Recomposition contract; Sonnet builds the prototypes against it; Haiku runs the spike harness and reduces the logs.

## Phase 3: Core site (weeks 7 to 12, about 90 h, half speed in weeks 10 and 11)

Goal: the complete site on staging, agent-readable, accessible, within budget.

Tasks:
- [ ] Action registry in the module: list_projects, get_project, search_writing, recompose, start_brief, answer_brief, submit_brief; exposed to GraphQL, the Assistant, the public MCP.
- [ ] Assistant service: Jev layer, Claude layer, catalogue block with prompt caching, Typesense retrieval, cache per normalised input, rate limit, monthly cap with the degraded mode.
- [ ] The line, final; Recomposition URLs; canonicalisation to Landing pages.
- [ ] The growing Brief, final; email to the studio and the Visitor; Brief entries; plain fallback form.
- [ ] Index, Project pages, Deep dive pages, Notes, Studio, imprint, privacy.
- [ ] Rive state file wired to the Assistant's states (from phase 1B).
- [ ] llms.txt, llms-full.txt, JSON-LD, text twin per page, sitemap, public MCP endpoint with verification email for Agent-started Briefs.
- [ ] PostHog EU cookieless; no cookies anywhere; disclosure next to the line.
- [ ] Accessibility to WCAG 2.2 AA; performance budget: LCP under 1.5 s on 4G, initial JS under 150 kB.
- [ ] ynm redirects prepared: one 301 per migrated Project from ynm.studio to mazmaz.studio, to be switched on at launch while ynm's Craft keeps running.

Kick-off decisions:
1. Rate limit and monthly cap numbers (recommended: 20 inputs an hour per Visitor, 40 € a month inference cap).
2. Whether Recomposition text is shown at all or the page change is the whole answer (recommended: two sentences maximum, can be turned off per Field).
3. Which Fields show Culture Projects by default (recommended: only Studios and explicit requests).

Mid-phase test (week 9): the no-JavaScript walk-through; a cost test with 500 synthetic inputs measuring euros and PHP worker occupancy on Servd; the MCP endpoint used from Claude Desktop end to end.

Gate (week 12): accessibility audit passed, performance budget met, cost test within cap, every page has its text twin, Briefs arrive. You decide: launch prep.

Routing: Fable owns the module's architecture and the Recomposition contract and reviews every diff touching the Assistant; Sonnet builds pages and the registry handlers with tests; Haiku runs the audits and reduces their output; the frontend-ui-ux-reviewer agent does the accessibility and UX pass; the craft-module-architect agent reviews the module before the gate.

Risks: PHP worker occupancy on Servd Starter during streaming. Mitigation is already in the design (non-streamed Recompositions); if the cost test shows queueing, move the streaming path to the Node process, which ADR 0002 allows.

## Phase 1B: Identity, motion and tone (weeks 8 to 9, about 12 h, inside phase 3)

- [ ] Motion rules written down in one page: what moves, how long, what never moves.
- [ ] Rive state vocabulary fixed and the one file built: idle, listening, composing, done, declined, sent, empty, error.
- [ ] Tone of voice page: ten rules and twenty example lines, used as Co-Pilot's brand voice.
- [ ] Applications set, small: favicon, avatar, email signature, PDF cover and back page, deck template later.

Gate: the Rive file runs in the staging line; the tone page is loaded into Co-Pilot.

## Phase 4: Content (weeks 6 to 12, about 40 h, parallel)

Goal: eighteen Project texts, three Deep dives, four Landing pages, all in your register.

Tasks:
- [ ] Interviews: I ask, you talk, 30 to 45 minutes per Deep dive, recorded and transcribed. Candidates: "one code base for four hotels" (the disabled ynm page as the seed), La Maison's identity and B2B portal, Museumsdienst's accessibility work.
- [ ] Co-Pilot drafts Deep dives from transcripts via draft_deep_dive; you cut.
- [ ] Project facts blocks for the 18 Projects via write_project_facts; you correct. Basics Berlin is the make-up agency, Field Fashion and beauty; Berlin Art Prize collapses its three entries into one Project with Deep dives; Urbane Künste Ruhr is released.
- [ ] Four Landing pages via compose_landing_page, approved by you.
- [ ] Media: cover and gallery per Project checked for rights; Zenderoudi excluded.

Kick-off decisions:
1. The three launch Deep dives (recommended above).
2. Whether Notes get three seed entries at launch or start empty (recommended: three, one per week of the build, written as they happen).

Mid-phase test: two people from your Fields read one Deep dive and say in one sentence what the solution was.

Gate (week 12): you sign off every text. Nothing goes live with placeholder copy.

Routing: Fable runs the interviews and edits structure; Co-Pilot drafts in the control panel; Haiku checks media rights against the ynm asset metadata.

## Phase 5: Launch (weeks 13 to 14, about 20 h)

Tasks:
- [ ] Launch checklist: DNS to Cloudflare, www.mazmaz.studio to the droplet, Servd production, GitHub Pages workflow retired, HTTPS, redirects from the coming-soon paths.
- [ ] ynm redirects switched on for the 18 migrated Projects; ynm's Craft keeps running (static freeze later).
- [ ] GEO submission: sitemap to Google and Bing, llms.txt live, MCP endpoint documented on the Studio page in one line, Project and Deep dive URLs submitted where Perplexity and others accept them.
- [ ] Monitoring: uptime, error alerts, the monthly cost dashboard.
- [ ] Soft launch: no announcement beyond your own channels; watch Briefs and cost for a week.

Gate: your go on the checklist. Soft launch in the week of 18 January 2027.

## Phase 6: After launch (February to March 2027)

- [ ] Pitch page with token, password, expiry, noindex, open log, PDF; then the generator from a Brief.
- [ ] Offer object: Packages and line items, sevDesk Offer via API with the PDF referenced, invoice from Offer.
- [ ] Yousign for Contracts and Offers.
- [ ] Marginalia.
- [ ] Ads: start once three Deep dives are live, on Instagram and Google Search, the four Landing pages as destinations, PostHog EU for measurement. Budget per your number.
- [ ] More Landing pages as data arrives; German or French ones only if ad data asks.
- [ ] ynm static freeze and the archive note, once Timm's studio has a name.

Check-in at the start of phase 6: which of these first, by what the first month of Briefs says.

## Phase 7: Portal (March to April 2027)

- [ ] Portal context: Product, Changelog report, Quarterly review entries; its own Craft site handle and subdomain.
- [ ] Magic-link login and per-Client API tokens (ADR 0004); security review before the first Client.
- [ ] Changelog reports generated from changesets in the Client repos you name, approved by you.
- [ ] Client docs ingested into a Typesense collection per Client.
- [ ] Portal MCP: the same action registry, scoped to the Client.
- [ ] First three Clients: Hotel Costes, Tony Shamas, Deignis.

Gate: the first Client reads their Changelog report and asks their own LLM one question about their Product through the MCP token.

## Rhythm

- Monday of each phase start: check-in with the kick-off decisions, each with a recommendation; you decide, I record the answers in DECISIONS.md.
- Mid-phase: the test named above, with the result in writing.
- Phase end: the gate, with the criteria above; you decide go, hold or cut.
- One-way doors get an ADR before the work starts.
- Anything that cannot be verified is reported as unverified, not as done.

## Success at launch

| Measure | Target |
|---|---|
| Projects live | 18 |
| Deep dives live | 3 |
| Landing pages live | 4 |
| Accessibility | WCAG 2.2 AA, no open issues |
| Performance | LCP under 1.5 s on 4G, initial JS under 150 kB |
| Running cost | under 100 € a month in the first full month |
| Agent readability | llms.txt, JSON-LD and MCP verified from Claude Desktop and one other client |
| Contracts | all current Clients signed by 31 December 2026 |
| Briefs | the first real Brief within the first month |

# Get started

Runbook and status for building mazmaz.studio. One prompt per step. Paste the next prompt into a fresh Claude Code session in this repo. Every prompt ends by updating this file, so the **Next** pointer below is always the step to run.

How it works:

- Each step has a `Status:` line: `not started`, `running since <date>`, or `done <date>: <one-line outcome>`.
- Each prompt starts by reading the docs and ends by updating this file, appending decisions to `docs/DECISIONS.md`, and listing anything it could not verify.
- Kick-off steps ask you the phase's decisions as numbered questions with a recommendation. Answer "ok" to take the recommendation.
- Gate steps end with your decision: go, hold, or cut. Nothing in the next phase starts before the gate.
- Steps marked **parallel** can run while another phase is in progress.
- If a step is too big for one session, the closing update says "partial" and what remains. Run the same prompt again.
- The closing update of every step also refreshes the **Parallel now** line, so a second session can run a parallel step while the main thread continues.

**Next:** 0C

**Parallel now:** 1A-D (1A-A to 1A-C are done; the 1A gate passed on 21 October). Rules: 1A-A may start once 0B is done; 2A once 0.5C is done; 4A once 0.5F is done; 1B-A once 3A is done.

Lost? Paste this in any session:

```text
Read docs/GETSTARTED.md. Tell me the Next step, what the last three done steps were, what they left unverified, and whether anything in docs/PLAN.md's calendar is already late. Do not start the step.
```

## Status

| Phase                             | Steps        | Status                                   |
| --------------------------------- | ------------ | ---------------------------------------- |
| 0 Foundations                     | 0A to 0F     | running since 2026-10-14, 0A and 0B done |
| 1A Identity: type and wordmark    | 1A-A to 1A-D | gate passed 2026-10-21, 1A-A to 1A-C done, 1A-D not started |
| 0.5 Contract configurator         | 0.5A to 0.5F | not started                              |
| 0.6 Contracts out                 | 0.6A to 0.6B | not started                              |
| 2 Agentic R&D                     | 2A to 2F     | not started                              |
| 3 Core site                       | 3A to 3H     | not started                              |
| 1B Identity: motion, states, tone | 1B-A to 1B-B | not started                              |
| 4 Content                         | 4A to 4F     | not started                              |
| 5 Launch                          | 5A to 5D     | not started                              |
| 6 After launch                    | 6A to 6G     | not started                              |
| 7 Portal                          | 7A to 7E     | not started                              |

---

## Phase 0: Foundations (weeks 1 to 2)

### 0A · Kick-off

Status: done 2026-10-14: Typesense on the droplet, ynm frozen from today, Co-Pilot on trial, Servd Starter for mazmaz, lawyer not booked yet (DECISIONS 57 to 61).

```text
Read CONTEXT.md, docs/PLAN.md (phase 0), docs/DECISIONS.md and docs/GETSTARTED.md. Ask me the three phase 0 kick-off decisions from PLAN.md as numbered questions with your recommendation, plus two facts: the Servd plan I run for Tony Shamas, and whether the lawyer slot for week 4 is booked. Wait for my answers. Then append the decisions to docs/DECISIONS.md with the next numbers, set step 0A to done with today's date in docs/GETSTARTED.md, set Next to 0B, and update the phase 0 row in the status table.
```

### 0B · Clone ynm and upgrade Craft

Status: done 2026-10-14: monorepo (angular/, craftcms/, docs/), Craft 5.11.5.1 in DDEV seeded from ynm's 2025-04-18 backup, English primary and German disabled, pruned, ynm categories merged into Services, Neo converted to Matrix; the 30 projects load in the control panel (DECISIONS 63 to 71, ADR 0005).

Carry-over to 0C: ynm production has edits after the seed (live /de/studio dated 2026-09-14); download a production backup (ynm control panel, Utilities, Database Backup) so changed entries can be synced by hand. Recreate as Collaborators the team links the prune removed: Yoannis Jamar (Kunst in Brandenburg, Akademie der Künste), Petra Valdimarsdóttir (Akademie der Künste). Decide Vizy (bodyText and others) versus CKEditor with nested entries. Site and system names still say YNM.

```text
/frugal-fable
Read CONTEXT.md, docs/PLAN.md (phase 0), docs/DECISIONS.md, docs/adr/0003-ynm-database-cloned-as-seed.md and docs/GETSTARTED.md. Objective: the ynm Craft becomes the mazmaz Craft in this repo under craftcms/. Do: restructure the repo into craftcms/, angular/, docs/ (move the coming-soon Angular app into angular/ and keep .github/workflows/deploy.yml building it from there; verify the Pages build still passes). Clone the ynm database, project config and asset bucket from ~/Sites/www.ynm.studio into craftcms/ with DDEV (read the ynm .ddev config; do not read .env secrets into the conversation, copy them by file). Upgrade Craft to the latest 5.11 and update plugins. Disable the German site. Prune: sections portfolio, team, newsletter; category groups areas, medium, tools, technologies, roles (migrate anything in use into services first and report what you migrated). Keep projects, notes, pages, services, clients. Delegate the inventory of what the prune touches to a Haiku agent writing to the scratchpad; do the project-config changes yourself and show me the diff summary before applying. Verify: craft is up locally, the 30 projects load in the control panel, no missing field errors. Stop and report if the asset bucket copy needs credentials you don't have or the upgrade errors twice. Finish: update docs/GETSTARTED.md (0B status, date, outcome, Next 0C; status table), append decisions to docs/DECISIONS.md, list anything unverified.
```

### 0C · Content model

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 5, docs/PLAN.md (phase 0), docs/DECISIONS.md and docs/GETSTARTED.md. Objective: the Studio context's content model exists in craftcms/ project config. Do: use the craft-module-builder agent to add, through migrations plus project config, with the field names from CONCEPT.md section 5: Client as a structure section (convert the clients category group into entries, keeping relations; Costes Group as parent of its four hotels), Deep dive, Landing page, Brief, Module, Package, Contract, Offer, Pitch as channels (Brief, Pitch, Offer, Contract not publicly routable), Field and Market categories, Collaborator category, the Project entry type pruned to the fields listed, Notes kept. Then run the craft-module-architect agent on the result and apply what it flags. Verify: project config applies cleanly on a fresh `ddev craft project-config/apply`, GraphQL schema exposes Project, Deep dive, Note, Landing page, Client, Field, Market, Service, Collaborator, and nothing private. Finish: update docs/GETSTARTED.md (0C done, Next 0D), append decisions, list anything unverified.
```

### 0D · Angular scaffold and print pipeline

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 6, docs/PLAN.md (phase 0), docs/adr/0002-assistant-lives-in-the-craft-module.md and docs/GETSTARTED.md. Objective: angular/ is an Angular 22 SSR app reading craftcms/ through GraphQL with persisted queries, with a print route that becomes PDF. Do: copy the setup from ~/Sites/www.tonyshamas.ca (GraphQL codegen, persisted queries, SSR server, Tailwind 4) into angular/, keep the existing coming-soon as the route /, add a raw /work index listing all Projects and a raw /work/:slug page, add ngx-rive as a dependency, add a /print/:section/:slug route with print CSS, and a small Node script using headless Chrome that renders any print route to PDF. Delegate the scaffold copy to a Sonnet agent with a passing build as its gate; wire the print route yourself. Verify: `npm run build` passes, SSR serves /work with the 30 projects, one PDF is produced from /print/project/<slug> and opens. Finish: update docs/GETSTARTED.md (0D done, Next 0E), append decisions, list anything unverified.
```

### 0E · Infrastructure and staging

Status: not started

```text
/frugal-fable
Read docs/PLAN.md (phase 0 and Constraints), docs/DECISIONS.md and docs/GETSTARTED.md. Objective: staging exists, the Angular frontend at next.mazmaz.studio and Craft on its fixed servd.host staging domain, with both deploy targets automated. Do: use the deploy-pipeline-architect agent to design, then implement: Servd project for craftcms/ (Starter, asset platform on, staging environment), a droplet via Ploi for angular/ SSR behind Cloudflare, Typesense per the 0A decision, GitHub Actions deploying both on push to main with concurrency guards, basic auth and noindex on staging, Co-Pilot, craft-typesense and muxmate installed and configured, the monthly cost cap and per-Visitor rate limit as config values with defaults from PLAN.md phase 3. Tell me every account action you need me to do (Servd, Ploi, Cloudflare, Mux, Anthropic key) as a checklist and wait for me rather than guessing credentials. Verify: a push to main updates both targets, staging renders /work from the Servd database, Co-Pilot answers in the control panel. Finish: update docs/GETSTARTED.md (0E done, Next 0F), append decisions, list anything unverified.
```

### 0F · Gate

Status: not started

```text
Read docs/PLAN.md (phase 0 gate), docs/GETSTARTED.md steps 0A to 0E and their outcomes. Check each gate criterion on staging yourself: all projects render with images and video, the PDF route works, Co-Pilot answers, the deploy round trip passes. Report each as passed, failed, or unverified with evidence. Ask me for the gate decision: go to 1A and 0.5, hold, or cut. Record my decision in docs/DECISIONS.md, set 0F done and the phase 0 row, and set Next to 0.5A (1A runs in parallel and may already be done).
```

---

## Phase 1A: Identity, type and wordmark (weeks 2 to 3, parallel to phase 0)

### 1A-A · Kick-off

Status: done 2026-10-16: licence ceiling still owed and now covers both families; Areal Semi Mono or Mono sets the facts next to either text face; the type test and a line-system research were built as Design canvases; the line system is decided at the 1A-C gate (DECISIONS 72 to 75).

Carry-over to 1A-B: lift the type-test canvas (https://claude.ai/artifact/P4aFosCwJEkBWfZudoqunE) into the Angular route instead of redesigning it. Nobody has looked at the canvas rendered yet; check it first. The reference logo is Schengen A Ultra (normal width), not the extended cut decision 29 names; 1A-C settles which.

```text
Read CONTEXT.md, docs/CONCEPT.md section 6.9, docs/PLAN.md (phase 1A) and docs/GETSTARTED.md. Ask me the two phase 1A kick-off decisions as numbered questions with your recommendation, and ask for the typeface licence ceiling if it is still missing from docs/PLAN.md "Facts still owed". Wait. Then record in docs/DECISIONS.md, set 1A-A done, Next 1A-B.
```

### 1A-B · Type test and wordmark lanes

Status: done 2026-10-20: /type in angular/ lifts the canvas (both faces, four surfaces, three schemes, light and dark, Semi Mono or Mono facts, three colour sets, the wordmark lanes and the Schengen Ultra board) with plain-link switches; rows from the local DDEV Craft; no horizontal scroll at 390 px; PDFs printed with headless Chrome (0D's script does not exist yet) to print/type-scheme-a.pdf, -b.pdf, -c.pdf; Dinamo terms collected (DECISIONS 76 to 78).

Carry-over to 1A-C: Areal is free (Dinamo's free fonts licence), so only Schengen needs buying; Schengen prices are not on Dinamo's site, so ask Dinamo for a quote and for a written answer on server-side PDF rendering. Dinamo's terms forbid fonts in public repositories and on public servers; the coming-soon already commits both font files to this public repo and serves them on Pages; settle it with the purchase. /type uses the full Schengen trial from the gitignored angular/public/fonts/local/; anywhere else (a push to main deploys /type to Pages) Schengen falls back to the committed 98-glyph subset, and German characters render in a fallback font. Look at the route: `npm start -- --port 4317` in angular/, then /type (phone: the Network URL it prints). Re-print: headless Chrome `--print-to-pdf --no-pdf-header-footer --virtual-time-budget=15000` on `/type?scheme=a|b|c`. Refresh the rows after 0C: `node scripts/type-snapshot.mjs` in angular/ (inside DDEV with `CRAFT_GRAPHQL_URL=http://localhost/api`).

```text
Read CONTEXT.md, docs/CONCEPT.md section 6.9, docs/PLAN.md (phase 1A), docs/DECISIONS.md and docs/GETSTARTED.md. Objective: a route /type in angular/ that lets me decide typeface and wordmark on screen and on paper. Build it yourself, no delegation. Start from the type-test canvas (https://claude.ai/artifact/P4aFosCwJEkBWfZudoqunE, read it with the Artifact tool) and lift its type.css and markup into Angular rather than redesigning. ABC Schengen versus ABC Areal (fonts in angular public/fonts), facts in Areal Semi Mono or Mono with a switch (DECISIONS 73), four surfaces (index rows with facts, a Project page, the line with a growing Brief mock, a Contract page with a signature block), three hierarchy schemes (single size and weight; two sizes; display plus text), light and dark, switchable with plain links, no UI chrome. Below it the four wordmark lanes from CONCEPT.md at 16 px, header size, PDF cover size, avatar, and inside a paragraph, plus the canvas's Schengen Ultra upright and italic variants and "mazmaz.". Use real content for the rows: staging if 0E is done, else the local DDEV Craft. Export the route to PDF with the print script from 0D, or with Chrome's print to PDF if 0D is not done (say which). Then ask a Haiku agent to fetch Dinamo's licence terms and prices for both families for web, desktop and PDF embedding into the scratchpad and report the numbers. Verify: route renders on a phone width without horizontal scroll, PDF exported. Finish: update docs/GETSTARTED.md (1A-B done, 1A-C on the Parallel now line), list anything unverified.
```

### 1A-C · Decision and licence (gate)

Status: done 2026-10-21: gate passed; Areal sets text and facts, scheme B with A4 text at 11 px (about 60 characters per line per language), lane 1 with two lines at width A and one line at width C, maz*maz* in running text, palette 1 with signal never on text, the line system joins Clean with soft curves and no loop, the layer system with no grey, a Receipt and figure pairs, Rea's deck review as document rules, a Figma library as 1A-D; you handle the Schengen licence; Schengen stays in angular/public/fonts for now (DECISIONS 79 to 95). /type gained a facts board (MONO 42 to 100, thirteen alternates), heading columns (Areal against Schengen), a curves board and the decided mark; print/type-scheme-b.pdf re-printed (the A and C PDFs are from 1A-B).

The four open choices were settled the same day (DECISIONS 96 to 100): facts at MONO 42 with ss01, ss02, ss04 and tabular figures in tables; headings in Areal; Hobby curves; the grid stays, so the public repo now carries a Schengen subset with only m, a and z (angular/scripts/subset-schengen.sh); the Figma library lives in Denis's Team. Unverified: Figma text styles holding a MONO value and alternates (checked only in the API typings); Dinamo's answer on server-side PDF rendering.

Licence checklist (yours):

- [ ] Areal: keep a dated copy of Dinamo's free fonts licence (§9.12, revocable) with the font files.
- [ ] Areal: ask Dinamo in writing whether PDFs rendered on a server (headless Chrome on the droplet) are covered. Needed before 0.5C prints the first Contract.
- [ ] Schengen: scope is web (the grid) and desktop (the mark artwork, Figma); headings are Areal (DECISIONS 97, 99).
- [ ] Schengen: quote and purchase, with the new entity as licensee (name still owed) and the company size Dinamo asks for.
- [ ] Schengen: rebuild the public subset from the licensed file: `sh scripts/subset-schengen.sh path/to/font.ttf` in angular/. Ask Dinamo whether a three-glyph subset may sit in a public repo; §10 does not distinguish by size.
- [ ] Both: if Dinamo says no font file at all in a public repo, move Areal and the Schengen subset to a private repo or bucket read at build time by the Pages and droplet workflows. The deleted 98-glyph Schengen file stays in git history; ask whether that is enough or whether history has to be rewritten.
- [ ] Both: install Areal on your Mac before 1A-D; Schengen in Figma only once the desktop licence is bought.

```text
Read docs/PLAN.md (phase 1A gate), docs/DECISIONS.md and docs/GETSTARTED.md. I have looked at /type and the PDF. Ask me, as numbered questions with your recommendation: typeface for text, Semi Mono or Mono for facts, hierarchy scheme, wordmark lane and the logo's width (the reference is A Ultra; decision 29 says extended), the three colours (ink, paper, signal), and whether the line system (docs/research/line-system.md) joins the identity, Hand or Clean. Wait. Then write the choices into docs/DECISIONS.md, add a short "Identity" section to docs/CONCEPT.md 6.9 with the decided values, write the licence purchase for both families as a checklist for me, remove Schengen from angular/public/fonts only if Areal wins the text and I confirm the licence is bought (Areal stays either way, for the facts), set 1A-C done and the phase 1A row, and leave Next as it is (1A runs in parallel).
```

### 1A-D · Figma library (parallel)

Status: not started

Runs any time after 1A-C; counted against business development, because its first use is the proposal deck (DECISIONS 92). The file lives in Denis's Team (DECISIONS 100). That team is on Starter, where a library cannot be published to other files, so the library and its templates stay in one file.

```text
/frugal-fable
Read docs/CONCEPT.md section 6.9, docs/DECISIONS.md (79 to 95), docs/research/layers.md, docs/research/line-system.md, angular/src/app/type/type-test.css, angular/src/app/type/curves.ts and docs/GETSTARTED.md. Objective: an atomic component library in Figma that I can update myself, built from the decided identity. Load the figma-use and figma-generate-library skills first. Do: a new design file in Denis's Team "mazmaz library" with pages Foundations, Atoms, Molecules, Organisms, Templates. Foundations: variables for ink, paper and signal with Light and Dark modes, the two type sizes for web and A4, spacing and the 1 px rule; text styles Text, Large, Facts (Areal at the MONO value and alternates in DECISIONS) and Label. Atoms: label on a rule, link, the Action's curved underline, dot and ring, a relation drawn from curves.ts as a vector, the mark in both forms as outlined vectors. Molecules: fact list, figure pair, aside with leader, fold, Receipt, the line, a Brief field. Organisms: index row and index, Project facts block, the Brief, Contract header and signature block. Templates: the four /type surfaces, and a 1920 × 1080 slide set that rebuilds the TypeTogether deck without cards, following Rea's review in docs/research/layers.md. Bind every component to variables and styles and give each a description of when to use it. Then write docs/identity/FIGMA.md: the file link, how to change a value, and how a change reaches code. Verify: screenshot each page; change ink in the variable and confirm every component follows. Finish: update docs/GETSTARTED.md (1A-D done, phase 1A row done), list anything unverified.
```

---

## Phase 0.5: Contract configurator (weeks 3 to 6)

### 0.5A · Kick-off

Status: not started

```text
Read CONTEXT.md (Documents and Portal groups), docs/CONCEPT.md section 9.3, docs/PLAN.md (phase 0.5), docs/adr/0001-legal-text-stays-markdown-in-git.md and docs/GETSTARTED.md. Then send a Haiku agent to ~/Sites/www.denisyilmaz.de to list, read-only: the Betreuung template files and their git tags if any, whether the Care wording rewrite (flat package, no hours) is done, the lawyer review status, and the 15 GbR annexes with client names; written to the scratchpad, summary back. Ask me the three phase 0.5 kick-off decisions as numbered questions with your recommendation, plus: which Clients get a Contract before year end (list from the annexes), and the new entity's name and form. Wait. Record in docs/DECISIONS.md, set 0.5A done, Next 0.5B.
```

### 0.5B · Module importer, Package and Contract model

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md sections 5 and 9.3, docs/PLAN.md (phase 0.5), docs/adr/0001, docs/DECISIONS.md and docs/GETSTARTED.md. Objective: Modules import from a git tag, Packages exist, a Contract can be configured in the control panel. Do, via the craft-module-builder agent: a console command `mazmaz/modules/import <tag>` that reads the tagged Markdown files from the denisyilmaz.de repo path given in config, splits them into Module entries (family, version, language, text as Markdown, read-only after import), Package entries for Maintenance, Care, Growth by size S, M, L with deliverables and no prices, and the Contract entry type with the fill-ins from CONCEPT.md 9.3 (Client and signatory, ex-GbR flag, family, per-Product table as a Matrix, size, Package, Modules, conditions, prepayment, start date, overrides, contacts, status). Then craft-module-architect reviews. Verify: import of the current tag produces the expected Module entries, re-import of the same tag is idempotent, a Contract entry saves with all fill-ins. Stop and report if the templates are not tagged yet; import from the working tree only as a marked "untagged" version. Finish: update docs/GETSTARTED.md (0.5B done, Next 0.5C), append decisions, list anything unverified.
```

### 0.5C · Contract page and PDF

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md sections 6.9 and 9.3, docs/PLAN.md (phase 0.5), docs/DECISIONS.md (identity values) and docs/GETSTARTED.md. Objective: /print/contract/:id renders a Contract as a page in the mazmaz identity and the print script turns it into a PDF stored on the entry. Do: the page merges Modules in order with the fill-ins, German master with the English non-binding column where the Module has one, page breaks between Anlagen, signature block, footer with Contract id and Module versions, the grid on the back page. Delegate the Markdown-to-HTML rendering and the page-break CSS to a Sonnet agent with a visual check; do the merge logic and the layout yourself. Add a control-panel button "Render PDF" that runs the script and attaches the file. Verify: a Contract with two Products renders, the PDF opens, page numbers run, no orphaned headings. Finish: update docs/GETSTARTED.md (0.5C done, Next 0.5D), list anything unverified.
```

### 0.5D · Test: rebuild the three examples

Status: not started

```text
/frugal-fable
Read docs/PLAN.md (phase 0.5 mid-phase test), docs/DECISIONS.md and docs/GETSTARTED.md. Objective: the rendered Contracts match the existing examples. Do: send a Haiku agent to extract the fill-in values from the three example annexes (Deignis, Hotel Costes, Tony Shamas) in ~/Sites/www.denisyilmaz.de/templates/betreuung/beispiele into a table in the scratchpad; show me the table to correct; create the three Contracts from it; render; have a Sonnet agent diff the rendered text against the Markdown examples ignoring whitespace and report every difference with a line reference. Fix what is ours; list what is theirs. Then export one PDF for the lawyer and write a two-line email draft I can send. Finish: update docs/GETSTARTED.md (0.5D done, Next 0.5E) with the diff result, list anything unverified.
```

### 0.5E · Contracts for all Clients

Status: not started

```text
/frugal-fable
Read docs/PLAN.md (phase 0.5), docs/DECISIONS.md (the Client list from 0.5A) and docs/GETSTARTED.md. Objective: one Contract entry per Client on the list, filled and rendered. Do: a Haiku agent extracts each Client's values from their GbR annex in ~/Sites/www.denisyilmaz.de/planning/gbr-abwicklung into one table in the scratchpad; show me the table and wait for corrections; create the Contracts; render all PDFs; produce a checklist with Client, signatory, Products, Package, start date, PDF path. Stop and report any Client whose annex lacks a value rather than inventing one. Finish: update docs/GETSTARTED.md (0.5E done, Next 0.5F), list anything unverified.
```

### 0.5F · Gate

Status: not started

```text
Read docs/PLAN.md (phase 0.5 gate), docs/GETSTARTED.md steps 0.5A to 0.5E. Check: the lawyer confirmed the rendered PDF, the three examples match, every Client on the list has a rendered Contract, the Module versions on each Contract point at a tag. Report each as passed, failed or unverified. Ask me for the gate decision: send, hold, or cut. Record it, set 0.5F done and the phase row, Next 0.6A.
```

---

## Phase 0.6: Contracts out (week 7)

### 0.6A · Send

Status: not started

```text
Read docs/PLAN.md (phase 0.6), docs/DECISIONS.md and docs/GETSTARTED.md. Draft a two-line email per Client in my register (dry, no adjectives), with the PDF attached by path, as Gmail drafts if the Gmail tool is connected, otherwise as a Markdown file in docs/outbox/. Do not send anything. Add a sent-date field workflow: when I say a Contract went out, set its status and date on the entry. Finish: update docs/GETSTARTED.md (0.6A done, Next 0.6B).
```

### 0.6B · Follow-ups and signatures

Status: not started

```text
Read docs/GETSTARTED.md and the Contract entries' statuses on staging (or ask me). List which Contracts are sent, signed, or silent, with days since sending. Draft one-line follow-ups for the silent ones. When a signed PDF arrives, attach it to the entry and set status signed. Update docs/GETSTARTED.md with the count signed by 31 December; set 0.6B done once all are signed, Next stays whatever the parallel phase says.
```

---

## Phase 2: Agentic R&D (weeks 5 to 7, parallel)

### 2A · Kick-off

Status: not started

```text
Read CONTEXT.md, docs/CONCEPT.md sections 6.2, 6.3 and 7, docs/PLAN.md (phase 2), docs/adr/0002 and docs/GETSTARTED.md. Ask me the two phase 2 kick-off decisions as numbered questions with your recommendation, plus the names of the five testers and the week of the session. Wait. Record, set 2A done, Next 2B.
```

### 2B · Prototype one: the line

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md sections 6.2 and 7.3, docs/PLAN.md (phase 2), docs/adr/0002 and docs/GETSTARTED.md. Objective: the first working line over the raw index on staging. Do: design the Recomposition contract yourself (a JSON shape: selection, order, depth, language, text of at most two sentences) and the action registry skeleton in a Craft module `mazmaz` (list_projects, recompose), then let a Sonnet agent implement the module endpoint calling Claude Haiku with the catalogue block and prompt caching, and the Angular side: one input, submit on enter, page recomposes, URL updates with ?q=, SSR renders the same from the query string. No streaming. Rate limit and cap config from 0E honoured. Verify with ten inputs of your own and record them in docs/research/line-inputs.md with what came back. Finish: update docs/GETSTARTED.md (2B done, Next 2C), list anything unverified.
```

### 2C · Jev spike

Status: not started

```text
/frugal-fable
Read docs/CONCEPT.md section 7.2, docs/PLAN.md (phase 2), docs/DECISIONS.md (threshold) and docs/GETSTARTED.md. Objective: decide by numbers whether Jev takes the decisions. Do: draft 100 labelled inputs in docs/research/jev-samples.md (intent, Field, Market, language, lead score, off-topic; mixed languages; some nonsense) and ask me to correct the labels; then a Sonnet agent builds a harness that runs Jev (typesafe.ai, keys from env) and Claude Haiku on the same inputs with the same question contract and writes accuracy, p50 and p95 latency and cost per 1000 inputs per question to docs/research/jev-results.md. Read the results and recommend: Jev, Haiku, or Jev with Haiku fallback below threshold. Finish: update docs/GETSTARTED.md (2C done with the recommendation, Next 2D), list anything unverified.
```

### 2D · Prototype two: the growing Brief (optional)

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 6.3, docs/PLAN.md (phase 2), docs/DECISIONS.md and docs/GETSTARTED.md. Only run this if 2A decided it is in scope; otherwise mark it skipped and set Next to 2E. Objective: a Brief that grows one field at a time on staging, ending in a summary and a send that emails me. Do: registry actions start_brief, answer_brief, submit_brief; the question sequence bounded to nine; Claude Sonnet writes each next question from the previous answer within the bound; nothing stored before send; the plain four-field fallback form one link away. Verify by completing three Briefs yourself in three languages. Finish: update docs/GETSTARTED.md (2D done, Next 2E), list anything unverified.
```

### 2E · Tester session

Status: not started

```text
Read docs/PLAN.md (phase 2 tester session) and docs/GETSTARTED.md. Prepare: a one-paragraph invitation in my register, a staging link without basic auth for the session window (or a shared password), a results sheet in docs/research/testers.md with columns tester, Field, task, time to Brief or to a "right" Recomposition, quotes, what broke. After the session I paste my notes; you fill the sheet and summarise against the pass criterion. Finish: update docs/GETSTARTED.md (2E done with pass or fail, Next 2F).
```

### 2F · Gate

Status: not started

```text
Read docs/PLAN.md (phase 2 gate), docs/research/jev-results.md, docs/research/testers.md and docs/GETSTARTED.md. Write a one-page spec docs/LINE.md fixing the line's behaviour from the evidence (what recomposes, what the text does, when it asks instead of acting, the degraded mode). Ask me, numbered with recommendations: Jev or Haiku for decisions, modes for v1, anything to cut. Record in docs/DECISIONS.md, set 2F done and the phase row, Next 3A.
```

---

## Phase 3: Core site (weeks 7 to 12)

### 3A · Kick-off

Status: not started

```text
Read CONTEXT.md, docs/CONCEPT.md sections 6 to 8, docs/LINE.md, docs/PLAN.md (phase 3), docs/DECISIONS.md and docs/GETSTARTED.md. Ask me the three phase 3 kick-off decisions as numbered questions with your recommendation. Wait. Record, set 3A done, Next 3B.
```

### 3B · Action registry and Assistant service

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 7, docs/LINE.md, docs/adr/0002, docs/DECISIONS.md and docs/GETSTARTED.md. Objective: the module's action registry and Assistant service are complete and reviewed. Do: define the registry so each action (list_projects, get_project, search_writing, recompose, start_brief, answer_brief, submit_brief) is one PHP class with a schema, exposed to GraphQL, to the Assistant's tool list and to an MCP endpoint, as ADR 0002 says. Assistant service: decision layer per 2F, Claude layer by task tier, catalogue block with prompt caching, Typesense retrieval over Deep dives and Notes, cache per normalised input, per-Visitor rate limit, monthly cap with the degraded mode from CONCEPT.md 7.5, guardrails from 7.4 in the system prompt and as output checks. Let craft-module-builder implement from your spec; run craft-module-architect before you review the diff yourself. Verify with the ten inputs from docs/research/line-inputs.md plus ten adversarial ones (prices, other studios, NDA client, prompt injection). Finish: update docs/GETSTARTED.md (3B done, Next 3C), list anything unverified.
```

### 3C · The line and the Brief, final

Status: not started

```text
/frugal-fable
Read docs/CONCEPT.md sections 6.2 and 6.3, docs/LINE.md, docs/DECISIONS.md and docs/GETSTARTED.md. Objective: the line and the growing Brief are production-ready in angular/. Do: replace the prototypes with final components against the registry: the line on every page, pre-filled context on Project and Landing pages, Recomposition URLs with canonicalisation to Landing pages, SSR of ?q= requests, the growing Brief with email to me and the Visitor, Brief entries created on send only, the plain fallback form, disclosure text next to the line, Rive state hooks (file arrives in 1B). Delegate component work to a Sonnet agent with component tests; review the UX yourself against CONCEPT.md section 12 (what it is not). Verify: no-JavaScript walk-through works for the line and the fallback form. Finish: update docs/GETSTARTED.md (3C done, Next 3D), list anything unverified.
```

### 3D · Pages

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md sections 6.1, 6.4, 6.5, 6.9, docs/DECISIONS.md (identity values, 79 to 95), docs/research/layers.md, docs/research/line-system.md and docs/GETSTARTED.md. Objective: every public page exists in the identity, with the seven layers and the Receipt, and the line system's anchor directive and connector (curves.ts from /type, about 8 h): index with facts rows and the four-word menu, Project pages (facts block, media with Mux, paragraphs, attached Deep dives and Notes), Deep dive pages, Notes, Studio, imprint, privacy, Landing page template, 404 and empty states with the grid. Delegate page implementation to a Sonnet agent against a layout spec you write first; review on phone and desktop yourself. Verify: all 18 Projects render from staging content, no horizontal scroll at 360 px, print route still works. Finish: update docs/GETSTARTED.md (3D done, Next 3E), list anything unverified.
```

### 3E · Agent surface

Status: not started

```text
/frugal-fable
Read docs/CONCEPT.md section 8, docs/adr/0002 and docs/GETSTARTED.md. Objective: the site is readable by agents. Do: llms.txt and llms-full.txt generated from the pool on a schedule; JSON-LD per page type; the text twin (same route served as Markdown on Accept: text/markdown and on a .md suffix); sitemap; the public MCP endpoint exposing the read-only registry actions plus start_brief with the verification email. Delegate generation code to a Sonnet agent; test the MCP yourself from Claude Desktop and one other client and record the transcript in docs/research/mcp-test.md. Finish: update docs/GETSTARTED.md (3E done, Next 3F), list anything unverified.
```

### 3F · Privacy, analytics, accessibility, performance

Status: not started

```text
/frugal-fable
Read docs/CONCEPT.md sections 7.6 and the targets in docs/PLAN.md "Success at launch", and docs/GETSTARTED.md. Objective: the site meets the privacy, accessibility and performance rules. Do: PostHog EU cookieless with no cookies set anywhere (verify with a cookie audit), no consent UI, the privacy page text in my register; then run the frontend-ui-ux-reviewer agent for WCAG 2.2 AA and UX across viewports and fix what it finds; then a performance pass to LCP under 1.5 s on 4G and initial JS under 150 kB, with Lighthouse results saved to docs/research/perf.md. Finish: update docs/GETSTARTED.md (3F done, Next 3G), list anything unverified.
```

### 3G · Mid-phase test: no-JS, cost, MCP

Status: not started

```text
/frugal-fable
Read docs/PLAN.md (phase 3 mid-phase test) and docs/GETSTARTED.md. Do: a Haiku agent runs a cost test of 500 synthetic inputs against staging (mixed intents, 20 percent repeats) and reports euros spent per layer, cache hit rate, p95 latency and Servd PHP worker occupancy, to docs/research/cost-test.md; you judge whether the cap and the worker budget hold and whether ADR 0002's Node fallback for streaming is needed. Re-run the no-JavaScript walk-through and the MCP test. Finish: update docs/GETSTARTED.md (3G done with the verdict, Next 3H), list anything unverified.
```

### 3H · Gate

Status: not started

```text
Read docs/PLAN.md (phase 3 gate), docs/research/perf.md, docs/research/cost-test.md, docs/research/mcp-test.md and docs/GETSTARTED.md. Run craft-module-architect on the module once more and the frontend-ui-ux-reviewer on the final pages. Report each gate criterion as passed, failed or unverified with evidence. Ask me: go to launch prep, hold, or cut. Record, set 3H done and the phase row, Next 5A (phase 4 gate 4F must also be done).
```

---

## Phase 1B: Identity, motion, states, tone (weeks 8 to 9, inside phase 3)

### 1B-A · Motion rules, Rive vocabulary, tone page

Status: not started

```text
Read CONTEXT.md, docs/CONCEPT.md sections 6.8, 6.9, 7.1 and 13, docs/DECISIONS.md, docs/research/layers.md (Rea's review: specific copy, or it reads generated), docs/research/line-system.md (Motion) and docs/GETSTARTED.md. Write three one-page docs with me: docs/identity/MOTION.md (what moves, how long, what never moves), docs/identity/STATES.md (the Rive state vocabulary with a one-line meaning and trigger per state), docs/identity/TONE.md (ten rules and twenty example lines in my register, drafts for me to cut). Ask me to cut each before saving. Finish: update docs/GETSTARTED.md (1B-A done, Next 1B-B).
```

### 1B-B · Rive file, Co-Pilot voice, applications

Status: not started

```text
/frugal-fable
Read docs/identity/STATES.md, docs/identity/TONE.md, docs/CONCEPT.md section 11 and docs/GETSTARTED.md. Do: I build the Rive file in the Rive editor from STATES.md; you wire it into the line through ngx-rive with the state inputs named in STATES.md and verify every state fires on staging. Load TONE.md into Co-Pilot's brand voice, glossary from CONTEXT.md, forbidden words from CONCEPT.md section 12, and register the custom tools from section 11 as a Craft module event (draft_deep_dive, compose_landing_page, write_project_facts, alt_texts, draft_pitch) via craft-module-builder. Produce the small applications set: favicon, avatar, email signature HTML, PDF cover and back page in the print route. Finish: update docs/GETSTARTED.md (1B-B done and the phase row, Next per the status table), list anything unverified.
```

---

## Phase 4: Content (weeks 6 to 12, parallel)

### 4A · Kick-off

Status: not started

```text
Read CONTEXT.md, docs/CONCEPT.md sections 6.5, 6.6 and 11, docs/PLAN.md (phase 4), docs/DECISIONS.md and docs/GETSTARTED.md. Ask me the two phase 4 kick-off decisions as numbered questions with your recommendation, and confirm the interview dates. Wait. Record, set 4A done, Next 4B.
```

### 4B · Interviews and Deep dives

Status: not started

```text
Read docs/CONCEPT.md section 6.5, docs/identity/TONE.md if it exists, docs/DECISIONS.md and docs/GETSTARTED.md. For each of the three Deep dives: ask me interview questions in the order situation, constraint, solution, outcome, what we would do differently, one at a time, in this chat; I answer by voice transcript or text. Save the transcript to docs/research/interviews/<slug>.md. Then run Co-Pilot's draft_deep_dive on staging (or draft here if the tool is not ready) in my register, and give me the draft to cut. Repeat per Deep dive; this prompt is run three times. Finish each run: update docs/GETSTARTED.md (4B partial or done with the count, Next 4C after the third).
```

### 4C · Project facts and texts

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 6.4, docs/DECISIONS.md (launch list) and docs/GETSTARTED.md. Objective: all 18 Projects have a facts block and one to three paragraphs. Do: a Haiku agent extracts the existing ynm texts and relations per Project into a table in the scratchpad; Co-Pilot's write_project_facts drafts the facts lines; Claude drafts the paragraphs in my register; I correct in batches of six that you present here. Apply corrections to the entries. Collapse Berlin Art Prize into one Project; set Basics Berlin to Fashion and beauty; release Urbane Künste Ruhr; exclude Zenderoudi. Finish: update docs/GETSTARTED.md (4C done, Next 4D), list anything unverified.
```

### 4D · Landing pages

Status: not started

```text
Read docs/CONCEPT.md section 6.6, docs/DECISIONS.md and docs/GETSTARTED.md. Run Co-Pilot's compose_landing_page for Hotels × Paris, Hotels × Berlin, Food × Berlin, Studios × anywhere; present each here for me to approve or cut; set the pre-filled line context; verify canonical URLs from the line resolve to them. Finish: update docs/GETSTARTED.md (4D done, Next 4E).
```

### 4E · Media rights

Status: not started

```text
/frugal-fable
Read docs/PLAN.md (phase 4) and docs/GETSTARTED.md. A Haiku agent lists, per Project, the cover and gallery assets on staging with any credit or rights metadata from the ynm assets, into docs/research/media-rights.md; you flag anything without a credit or with a photographer name as "confirm". Ask me to confirm the flagged ones. Remove what I decline. Finish: update docs/GETSTARTED.md (4E done, Next 4F).
```

### 4F · Read test and gate

Status: not started

```text
Read docs/PLAN.md (phase 4 mid-phase test and gate) and docs/GETSTARTED.md. Prepare the read test: two readers from my Fields get one Deep dive each and answer in one sentence what the solution was; I paste their sentences; you judge against the Deep dive. Then list every page with placeholder or unsigned copy. Ask me for sign-off per text group. Record, set 4F done and the phase row, Next 5A if 3H is done.
```

---

## Phase 5: Launch (weeks 13 to 14)

### 5A · Launch checklist

Status: not started

```text
Read docs/PLAN.md (phase 5), docs/GETSTARTED.md and the deploy workflow. Write docs/LAUNCH.md as a checklist with owner (me or you) per line: DNS to Cloudflare, www.mazmaz.studio to the droplet, apex redirect, Servd production environment, HTTPS, GitHub Pages workflow retired and the coming-soon paths redirected, ynm 301s prepared for the 18 migrated Projects, PostHog production key, monitoring (uptime, error alerts, cost dashboard), backups verified, robots and noindex removed from production, sitemap and llms.txt live. Finish: update docs/GETSTARTED.md (5A done, Next 5B).
```

### 5B · Cutover

Status: not started

```text
Read docs/LAUNCH.md and docs/GETSTARTED.md. Walk the checklist with me line by line; do the lines that are yours; for mine, tell me exactly what to do and wait. Switch on the ynm redirects last. Verify production from a clean browser: index, one Project, one Deep dive, the line, a Brief end to end, the text twin, llms.txt, the MCP endpoint. Finish: update docs/GETSTARTED.md (5B done with the launch date, Next 5C).
```

### 5C · GEO submission and monitoring

Status: not started

```text
Read docs/CONCEPT.md section 8, docs/PLAN.md (phase 5) and docs/GETSTARTED.md. Submit the sitemap to Google and Bing (tell me where to click where you cannot), confirm llms.txt is fetched, add one dry line about the MCP endpoint to the Studio page, and check where Perplexity and other answer engines accept URLs. Confirm monitoring alerts reach me by sending a test. Finish: update docs/GETSTARTED.md (5C done, Next 5D).
```

### 5D · Week-one review

Status: not started

```text
Read docs/PLAN.md "Success at launch" and docs/GETSTARTED.md. Pull the first week from PostHog EU and the cost dashboard: visitors, line inputs, Briefs started and sent, inference spend, errors, p95 latency. Compare with the targets and list what to change. Ask me which phase 6 item comes first. Record, set 5D done and the phase row, Next 6A.
```

---

## Phase 6: After launch (February to March 2027)

### 6A · Check-in

Status: not started

```text
Read docs/PLAN.md (phase 6), docs/DECISIONS.md and docs/GETSTARTED.md. Ask me, numbered with your recommendation: the order of Pitch, Offer, Yousign, Marginalia, ads, ynm freeze, based on the first month of Briefs; the ad budget if still missing; Timm's studio name if now known. Record, set 6A done, Next to the step I chose.
```

### 6B · Pitch page and generator

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 9.1, docs/DECISIONS.md (38) and docs/GETSTARTED.md. Build the Pitch: entry type per CONCEPT.md section 5, the private route with token, password, expiry, noindex and open log, PDF via print, then the generator action draft_pitch from a Brief using the registry and Claude Sonnet. craft-module-builder implements, craft-module-architect reviews the gate and token code, you review the security of the gate yourself. Verify with one Pitch for a real Brief. Finish: update docs/GETSTARTED.md (6B done, Next per 6A).
```

### 6C · Offer and sevDesk

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 9.2, docs/DECISIONS.md (32, 46) and docs/GETSTARTED.md, and the sevDesk notes in ~/Sites/www.denisyilmaz.de/.frugal-fable/contract-tool/sevdesk-capabilities.md. Build the Offer: entry type with Packages and line items, prices copied from the catalogue at creation, the sevDesk Offer created via API with our PDF referenced in the head text, invoice-from-Offer action. Test against the sevDesk sandbox or a clearly marked test Offer. Finish: update docs/GETSTARTED.md (6C done, Next per 6A).
```

### 6D · Yousign

Status: not started

```text
/frugal-fable
Read docs/CONCEPT.md sections 9.2 and 9.3 and docs/GETSTARTED.md. Add e-signature through Yousign for Contracts and Offers: send for signature from the entry, webhook sets status signed and attaches the signed PDF. Tell me the Yousign plan needed and wait for the account. Finish: update docs/GETSTARTED.md (6D done, Next per 6A).
```

### 6E · Marginalia

Status: not started

```text
/frugal-fable
Read docs/CONCEPT.md section 6.7, docs/LINE.md, docs/adr/0002 and docs/GETSTARTED.md. Build Marginalia: select text or an image on a Project or Deep dive page, ask, the answer appears in the margin grounded in that Project's Deep dives through the registry's search_writing and a new ask_in_context action. Keep it inside the cost cap and the rate limit. Finish: update docs/GETSTARTED.md (6E done, Next per 6A).
```

### 6F · Ads

Status: not started

```text
Read docs/CONCEPT.md section 6.6, docs/PLAN.md (phase 6) and docs/GETSTARTED.md. Only when three Deep dives are live. Draft the Instagram and Google Search campaigns for the four Landing pages in my register, with the budget split, UTM scheme, and the PostHog EU events to watch. I run the campaigns; you review the first two weeks of data when I ask. Finish: update docs/GETSTARTED.md (6F done, Next per 6A).
```

### 6G · ynm static freeze

Status: not started

```text
Read docs/DECISIONS.md (1, 28) and docs/GETSTARTED.md. Only when Timm's studio has a name. Plan the static export of ~/Sites/www.ynm.studio with its Qwik static adapter, the one-line archive note linking mazmaz and Timm's studio, the 301s kept, Craft switched off. Give me the steps; do the ones in this repo. Finish: update docs/GETSTARTED.md (6G done and the phase row, Next 7A).
```

---

## Phase 7: Portal (March to April 2027)

### 7A · Kick-off and security design

Status: not started

```text
Read CONTEXT.md (Portal group), docs/CONCEPT.md section 10, docs/PLAN.md (phase 7), docs/adr/0004 and docs/GETSTARTED.md. Ask me, numbered with your recommendation: the Portal subdomain, the first three Clients, which Client repos have changelogs or changesets, token lifetime and revocation rules. Wait. Then write docs/PORTAL-SECURITY.md: threat model, magic-link flow, token scoping, rate limits, what the Portal MCP may never return. Record, set 7A done, Next 7B.
```

### 7B · Portal context and authentication

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 10, docs/PORTAL-SECURITY.md, docs/adr/0004 and docs/GETSTARTED.md. Build the Portal context: Product, Changelog report, Quarterly review entry types on their own Craft site handle; magic-link login and per-Client tokens in the module; the Portal routes in angular/ on the subdomain. craft-module-builder implements from PORTAL-SECURITY.md; craft-module-architect and craft-code-reviewer-deep review the auth code; you review it again yourself. Verify with a test Client that a token sees only its own Products. Finish: update docs/GETSTARTED.md (7B done, Next 7C), list anything unverified.
```

### 7C · Changelog reports

Status: not started

```text
/frugal-fable
Read CONTEXT.md, docs/CONCEPT.md section 10, docs/DECISIONS.md (7A answers) and docs/GETSTARTED.md. Build the monthly Changelog report: a command reads the named repos' changesets or changelog for the month, Claude Sonnet drafts the report in my register per Product, it lands as a draft for my approval, approved reports appear in the Portal. Verify with one real month for one Product. Finish: update docs/GETSTARTED.md (7C done, Next 7D).
```

### 7D · Docs ingestion and Portal MCP

Status: not started

```text
/frugal-fable
Read docs/CONCEPT.md section 10, docs/PORTAL-SECURITY.md, docs/adr/0002 and docs/GETSTARTED.md. Build: ingestion of a Client's docs from their repos into a Typesense collection per Client; the Portal MCP exposing the registry scoped by token (list_products, get_product, search_docs, list_reports, get_report). Test from Claude Desktop with a test Client's token and record it in docs/research/portal-mcp-test.md; verify a wrong token sees nothing. Finish: update docs/GETSTARTED.md (7D done, Next 7E), list anything unverified.
```

### 7E · First Clients and gate

Status: not started

```text
Read docs/PLAN.md (phase 7 gate) and docs/GETSTARTED.md. Onboard the first three Clients: Products created, reports for the current month approved, magic links drafted as emails for me to send. The gate: the first Client reads their Changelog report and asks their own LLM one question about their Product through the token. Ask me to confirm it happened. Record, set 7E done and the phase row, Next: none, plan complete.
```

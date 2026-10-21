# Decision log

Decisions from the concept session of 14 October 2026, in the order they were made. Later sessions append below. One-way doors also get an ADR in docs/adr.

| # | Topic | Decision |
|---|---|---|
| 1 | ynm.studio | Becomes an archive linking to mazmaz and to Timm's new studio. Craft keeps running for now; static freeze later. |
| 2 | Offer | Sites and systems for boutique and luxury brands, design and engineering as one; identity when it comes with the site; advisory and knowledge transfer for other studios (UX/UI, accessibility, project planning, AI integration, coaching). |
| 3 | Studio size | Ambiguous on purpose: one person, presented as a studio, Collaborators named per Project. Berlin named. No team page. |
| 4 | Fields and Markets | Hotels, Food, Fashion and beauty, Studios; Culture as proof only. Berlin, Paris, Vienna, Zurich, Milan first; London, New York, Canada second. |
| 5 | Languages | English content only; the Assistant answers in the Visitor's language. |
| 6 | The one action | A Brief built from a Conversation, with a plain form as fallback. No chat window; an agentic interface, not a chat. |
| 7 | Identity scope | Website-first identity, small applications set after. |
| 8 | Typeface | Test ABC Schengen against ABC Areal in the real layout; one family; mono or semi-mono cut for facts. |
| 9 | Agentic modes | v1: recomposition (a), growing Brief (b), agent-facing (d), control-panel drafting (f). After launch: Pitch generator (e), Marginalia (c). Visual play (g) only as dry state. |
| 10 | Posture | One input line, no bubbles, no avatar; the page is the answer; classic navigation and lists remain. |
| 11 | Guardrails | No prices, budget bands per Field; no NDA work; no other studios; no timelines; may decline; everything traces to an entry. |
| 12 | Time and money | 24 h a week; soft launch week of 18 January 2027; under 100 € a month running cost. |
| 13 | Design process | Hybrid: type and a few stills in Figma or in the type-test route, everything else in code. |
| 14 | Content | 18 Projects, 3 Deep dives at launch, one a month after; drafted from recorded interviews, cut by you. |
| 15 | Privacy | No cookies, no banner, inline disclosure, nothing stored until a Brief is sent, PostHog EU cookieless. |
| 16 | Vocabulary | CONTEXT.md as written; the Assistant is never named in public copy. |
| 17 | Frontend | Angular 22 SSR on Craft headless GraphQL. Agent-Native's action pattern adopted, the framework not. |
| 18 | Assistant location | A PHP module inside Craft returning Recompositions; the frontend only renders. ADR 0002. |
| 19 | Hosting | Servd Starter for Craft with the asset platform; a small droplet via Ploi for Angular SSR behind Cloudflare; Mux for video. Craft Cloud rejected on price. |
| 20 | Models | Claude writes; Jev takes typed decisions; a Haiku-class model replaces Jev if the spike says so. |
| 21 | Control-panel AI | Co-Pilot (Anthropic), brand voice, supervised drafts, custom tools via events. |
| 22 | Agent-facing | Own read-only public MCP plus llms.txt and JSON-LD; Agents may start a Brief with email verification. |
| 23 | Retrieval | Typesense from day one via craft-typesense. |
| 24 | Repo | This repo becomes the monorepo; coming-soon stays until cutover; staging at next.mazmaz.studio. |
| 25 | Client and Project | Client is a hierarchy (Costes Group holds four hotels); a Project is one brand or product over one period; phases merge into one Project with Deep dives. |
| 26 | Launch list | Hotel Costes, At Sloane, Bourg Tibourg, Plage Palace, La Maison, Rimini Berlin, Basics Berlin, Tony Shamas, TypeTogether, KITE Design, Museumsdienst Berlin, Akademie der Künste, Julia Volkmar, Anschlag Berlin, Berlin Art Prize (one Project), Museumssonntag, United We Vote, Urbane Künste Ruhr. Zenderoudi never published. |
| 27 | Advisory | A Field called Studios with its own Landing page; includes AI integration. |
| 28 | ynm archive | Keep Craft running now (b); static freeze later (a). |
| 29 | Wordmark | Preference for "maz maz" on two lines in Schengen ultra-bold extended; decided by the wordmark lanes in the type test. |
| 30 | Type test | Two faces, four surfaces, three hierarchy schemes, light and dark, as a route and a PDF. |
| 31 | Documents | Pitch, Offer and Contract are three linked objects in Craft, rendered by the Angular app, printed to PDF. |
| 32 | Accounting and signing | sevDesk stays the record for v1 (Offers via API); Qonto revisited when it exposes quotes; Yousign after launch; Acrobat rejected (no practical API). |
| 33 | Contract language | German master, English non-binding, unless the lawyer says otherwise. |
| 34 | R&D | Prototypes "the line" and "the growing Brief"; Jev spike; five testers far apart; pass criterion a sent Brief under three minutes. |
| 35 | Ads | Instagram and Google Search; Hotels × Paris, Hotels × Berlin, Food × Berlin, Studios × anywhere; start once three Deep dives exist. |
| 36 | Legal text | Markdown in the denisyilmaz.de repo is the source of truth; Craft imports tagged versions as Modules. ADR 0001. |
| 37 | PDF | Printed from the same Angular pages via headless Chrome. |
| 38 | Private pages | Token plus password plus expiry plus open log plus noindex; download allowed; no watermark. |
| 39 | Coordination | This repo owns concept, domain model and plan; the denisyilmaz.de repo owns the legal text and the lawyer workflow. |
| 40 | Seed | The ynm database, project config and assets are cloned, upgraded and pruned. ADR 0003. |
| 41 | Portal | Built after launch as its own context on its own subdomain; Clients are entries with magic-link login; docs ingested into Typesense per Client. ADR 0004. |
| 42 | Jev questions | Intent, Field, Market, language, layout, lead score, Brief completeness, needs a human. |
| 43 | Action registry | Every capability defined once, exposed to UI, Assistant, public MCP and Portal MCP. |
| 44 | Culture Projects | Carry the Field Culture; shown on request, hidden by default. |
| 45 | Wordmark lanes | Four lanes at five sizes, inside the type-test route. |
| 46 | sevDesk | Stays; the other repo's sevDesk work remains valid. |
| 47 | Ads timing | After the third Deep dive. |
| 48 | Hard date | Current Clients sign new Contracts by 31 December 2026; the configurator moves ahead of the site. |
| 49 | Phases | As in PLAN.md; Rive only for states, never decoration. |
| 50 | ADRs | 0001 to 0004 recorded. |
| 51 | Hosting detail | Servd Starter unless worker occupancy says Enhanced; Recompositions non-streamed to protect workers. |
| 52 | Rive | State vocabulary of six to eight states, one file, driven from the Assistant; the grid stays CSS. |
| 53 | Order | Contracts first; soft launch mid to late January 2027. |
| 54 | Facts | Basics Berlin is a make-up agency in Berlin, migrating. No NDAs except Zenderoudi. Urbane Künste Ruhr releasable. Timm's studio name undecided. 24 h a week on the build, 8 h business development. |
| 55 | Deliverable | docs/CONCEPT.md, docs/PLAN.md, docs/DECISIONS.md, docs/adr, CONTEXT.md; uncommitted until read. |
| 56 | Shared understanding | Confirmed, with Advisory including knowledge transfer. |
| 57 | Typesense | Self-hosted on the droplet next to Angular SSR; Typesense Cloud not used. Phase 0 kick-off, 14 October 2026. |
| 58 | ynm content freeze | From 14 October 2026; ynm is not actively edited. The 0B clone is the final one, no re-pull. Timm still to be told. |
| 59 | Co-Pilot licence | Trial for now, no purchase in phase 0. Purchase open; due before the production cutover (5B) at the latest. |
| 60 | Servd plan | mazmaz runs Starter, the low tier, confirming 19 and 51. Tony Shamas is on a Servd trial and moves to the mid tier, so it gives no Starter reference; the 3G cost test is the only evidence for worker occupancy. |
| 61 | Lawyer slot | Not booked as of 14 October 2026; you book week 4 (9 to 15 November) for the Betreuung templates. 0.5D and 0.5F are at risk until it is booked. |
| 62 | Staging domains | Craft staging stays on its fixed servd.host domain; only the Angular frontend uses next.mazmaz.studio. Refines 24. |
| 63 | Repo layout | angular/ and craftcms/ are self-contained apps; DDEV config sits at the repo root (composer_root craftcms, docroot craftcms/web, PHP 8.4, MySQL 8.0 as on Servd, Redis), mirroring the Tony Shamas repo. The Pages workflow builds angular/ and runs only when angular/ or the workflow changes. Step 0B, 14 October 2026. |
| 64 | Seed source | The ynm DDEV database was empty, so the seed is ynm's own Craft backup of 18 April 2025 (Craft 5.6.17, 30 projects, 342 assets, last edit 5 January 2025). Live ynm has later edits (/de/studio dated 14 September 2026). Per ADR 0003 they are synced by hand from a production backup you download before 0C. Refines 58. |
| 65 | Media | The bucket's production/media (3.0 GB, 341 of 342 files; the missing one is a temporary user upload) is copied to craftcms/web/media, outside git, and the Media filesystem is local until the Servd asset platform in 0E. mazmaz holds no write credentials for ynm's bucket or imgix; Imager uses Craft transforms when no imgix source is set. |
| 66 | Craft version | Craft 5.11.5.1 with every plugin at its latest compatible release; composer prefers stable releases. Blitz, MuxMate and Transcoder stay required but not installed (MuxMate gets installed in 0E). |
| 67 | Sites | English is the primary site, German is disabled and its content stays in the database. Base URLs still carry /en; 0C and 0D settle URI formats. |
| 68 | Prune | Removed: sections team, portfolio, newsletter; category groups areas, medium, tools, technologies, roles; nine fields only they used; the newsletter code of the ynm module; their GraphQL scopes and Editor permissions. Removed items are soft-deleted (30 days to restore). |
| 69 | Merge into Services | A content migration moved every category in use onto Services: 24 new Services under five "(ynm)" parents (Areas, Medium, Tools, Technologies, Roles), three merged into existing ones (Development, Creative Direction, UI/UX Design into UX/UI Design), 136 relations added to the 30 Projects; credit Role(s) now picks from Services. Unused ones went: Magazine, Data Management, Graphic Design, WebGL, Internship. The three team-member credit links (Yoannis Jamar on Kunst in Brandenburg and Akademie der Künste, Petra Valdimarsdóttir on Akademie der Künste) went with the team section and become Collaborators in 0C. |
| 70 | No Neo | All block fields are Matrix (nested entries): With (creditPerson, creditGuest), Highlight(s) (highlightProject), Footer (footerText, footerServices); Neo is uninstalled and removed. Block history on revisions and one draft was not converted. ADR 0005. |
| 71 | Public repo hygiene | The repo is public: plugin license keys live in env vars ($PLUGIN_*_LICENSE_KEY), .env, auth.json and license.key stay out of git, craftcms/.env.example lists the keys. Craft and plugin licences are ynm's; mazmaz licensing and a fresh security key are due in 0E. |
| 72 | Typeface licence | Ceiling still owed (PLAN.md, Facts still owed), due by the 1A-C gate. It must cover both families: Areal is needed for the facts whichever face wins the text. Phase 1A kick-off, 16 October 2026. |
| 73 | Facts face | Areal Semi Mono (MONO 50) or Mono (MONO 100) sets the facts next to either text face. No third candidate, no system mono. Refines 8: one text face plus Areal for facts. Areal's x-height (519) sits within 2 % of Schengen's (511), so both share one size. |
| 74 | Type test canvas | The type test is first built as a Design canvas (https://claude.ai/artifact/P4aFosCwJEkBWfZudoqunE): both faces on four surfaces, three schemes, light and dark, three placeholder colour sets, the wordmark lanes, and a Schengen Ultra upright and italic board with "mazmaz.". Its type.css is lifted into the Angular /type route in 1A-B. The reference logo (mazmaz-logo.png) measures as Schengen A Ultra (wdth 100, wght 1000, tracking +0.03 em, line height 0.64 em, second line at slnt −12), not the extended cut decision 29 names; settled at 1A-C. |
| 75 | Line system | Research opened: docs/research/line-system.md and its canvas. Every line is 1 px in every medium, drawn by hand (smooth, a slight drift, a short overshoot); a pixelated stroke was tried and rejected. Whether it joins the identity is decided at the 1A-C gate; if yes, its rules go into the 1B motion page, and the anchor directive and connector component are built in 3D, about 8 h from the buffer. |
| 76 | Type test route | /type in angular/ lifts the canvas markup and type.css; the switches are query parameters set by plain links; the root component became a router outlet, with the coming-soon at / and on every unknown path; noindex. Rows are the 16 launch Projects in the local Craft (Basics Berlin, Tony Shamas, TypeTogether are missing; Berlin Art Prize is still two entries), snapshotted by angular/scripts/type-snapshot.mjs, with Client in place of Field and Market until 0C. Fixed from the canvas once rendered: lane 1 ran past its cover and avatars; scheme C's display size ran past the phone column (the canvas phone sizes now apply below 640 px) and the A4 measure (52 px on the Contract). The phone board is dropped; the route itself is the phone test. Step 1A-B, 20 October 2026. |
| 77 | Trial fonts | The committed Schengen file is a 98-glyph subset (no umlauts, ß, §, curly quotes, middle dot). /type loads the full trial (522 glyphs) from the gitignored angular/public/fonts/local/ and falls back to the subset elsewhere. Printed PDFs go to print/ (gitignored, they embed trial fonts). |
| 78 | Licence facts | Dinamo, checked 20 October 2026: Areal is free under the free fonts licence (§9.12, revocable, all media including web), so only Schengen is bought. Desktop/print and web are priced by the Client's company size; web has no traffic tier; no clause covers PDFs rendered on a server. Schengen prices are not shown on the site. §10 forbids fonts in public repositories and on public servers, which the coming-soon already does. To ask Dinamo before 1A-C: a quote for Schengen (desktop and web) and whether server-side PDF rendering is covered. |
| 79 | Text face | Areal sets the text, the facts and the Contracts (free licence, all media). Schengen sets the mark; Schengen for headings is open and tested on /type (right-hand column, Regular, Bold or Ultra). Refines 8 and 73. 1A-C gate, 21 October 2026. |
| 80 | Facts setting | Areal on its MONO axis between Semi Mono and Mono, with stylistic alternates, tuned by you on the /type facts board (?facts=42 to 100, ?alts=ss01,…); value and set recorded here when picked. Areal has eleven stylistic sets plus slashed zero and tabular figures; the coming-soon's line uses MONO 42 with ss01, ss02, ss04. In Figma the setting lives in one Facts text style: variables cannot drive a font axis or OpenType features. Refines 73. |
| 81 | Hierarchy | Scheme B: text and one large size, one large thing per view. On A4 the text is 11 of 794 px (8.25 pt), measured at about 60 characters per line in each language column (16 gave 40); the large size is 22. |
| 82 | Wordmark | Lane 1: "maz maz" in Schengen Ultra, upright then italic (slnt −12). Lanes 2 to 4 are out. Settles 29 and 45. |
| 83 | Mark width | The width follows the format: two lines at A (wdth 100) where the format is square (avatar, PDF cover, favicon), as in the reference; one line "mazmaz." at C (wdth 125) where it runs (header, running heads, slides), as in the TypeTogether deck and the grid's peak state. Settles 74, refines 29. |
| 84 | Name in text | Running text never uses the mark. The name is set in the text face with the second maz in italic, maz*maz*, as the recognition; plain "mazmaz" where italic is unavailable (titles, alt text, URLs, plain-text twins). |
| 85 | Colours | Ink #141414, paper #f3f1ec, signal #e8461e; dark is the same three inverted. Ink on paper 16.3:1. Signal never sets text: no colour reaches 4.5:1 on both grounds; signal holds 3.5:1 on paper and 4.7:1 on ink, enough for marks and lines (WCAG 1.4.11). |
| 86 | Line system | Joins the identity, Clean: 1 px, geometric, soft curves for relations, straight rules for the grid; no hand-drawn drift; data drawn the same way. The loop (Mark) is dropped until it has a reason. Signal while new, ink once read. Curve geometry picked on /type#curves (Bézier, Hobby, Euler spiral; recommendation Euler spiral). Rules go into the 1B motion page; connector built in 3D, about 8 h. Settles 75. |
| 87 | Layers | Seven communication layers, one channel each: Text, Facts, Asides, Fold, Receipt, Action, State; the label on a rule for wayfinding, italic for emphasis. docs/research/layers.md. |
| 88 | No grey | Nothing is lighter than ink: no muted text, rules in ink, placeholders in the facts face. The TypeTogether deck's #9a9a9a footnotes measured 2.5:1. |
| 89 | Receipt | Every page and Recomposition ends with one facts line: entries used, last update, page weight, cookies 0; a Recomposition adds time and cost. No Visitor data, no counts. |
| 90 | Figures | No number alone: before and after joined by a relation, in facts at text size; one figure pair per Deep dive may take the large size. Series drawn Clean, labelled at the end, and a table in the text twin. Prices, in decks and Offers only, as ruled rows, right-aligned, one total per section. No tier cards, no "recommended" badge. |
| 91 | Documents | Rea's review of the TypeTogether deck applies to every Pitch, Offer and deck: where the Client goes and today's goal first; benefit before process; recommendation plus why; one total; admin at the end; no cheap tier next to premium ones; explain a price jump before showing it; specific copy, or it reads generated; no ynm name. docs/research/layers.md. Feeds the 1B-A tone page. |
| 92 | Figma library | Step 1A-D, parallel: an atomic library (foundations, atoms, molecules, organisms, templates) built from these values, with variables for colours and sizes and a text style per layer, so you can change values yourself. Code stays the source of truth; value changes made in Figma are pulled into code. Counted against business development: its first use is the proposal deck. |
| 93 | Licences | Areal: Dinamo's free fonts licence, nothing to buy. Schengen: you handle the licence yourself (desktop for the mark; web if the grid or headings stay in Schengen); the ceiling is no longer tracked in the plan. Checklist in GETSTARTED 1A-C. Replaces 72. |
| 94 | Font files | Schengen stays in angular/public/fonts for now: the coming-soon's grid and text run on it. Both families move out of the public repo to a private source read at build time; on the licence checklist. |
| 95 | Gate 1A | Passed 21 October 2026: Areal, scheme B, lane 1 with the width per format, palette 1, Clean lines, the layer system. Tuned on /type without another gate: the facts MONO and alternates, Schengen for headings, the curve geometry, whether the grid stays. |
| 96 | Facts setting | Areal MONO 42 with ss01 (a), ss02 (t) and ss04 (y), the coming-soon's setting; tabular figures in tables only; no slashed zero. Settles 80. 21 October 2026. |
| 97 | Headings | Areal. Schengen sets only the mark and the grid. Settles the open part of 79. |
| 98 | Curve geometry | Hobby: one cubic per relation, handle lengths from both end angles, and it solves paths through several nodes. The Euler spiral needs about 128 points per relation for almost no visible gain. Settles the open part of 86. |
| 99 | Grid and Schengen file | The grid stays; you buy the Schengen licence for web and desktop. The public repo carries only a variable subset with m, a and z (6.9 KB, all three axes), built by angular/scripts/subset-schengen.sh and declared with a unicode-range, so every other character falls through to the next font. The 98-glyph file is deleted from the working tree; it remains in git history. The subset is still cut from the trial until the licence is bought. Refines 94. |
| 100 | Figma team | The library lives in Denis's Team (Starter). Starter cannot publish a library to other files, so the library and its templates stay in one file; upgrade when a second file needs the components. |
| 101 | Coming-soon dark mode | The coming-soon follows the system's light or dark setting through Tailwind's dark variant. Dark is soft: #c7c7c7 on #1b1b1b (10.3:1, not black and white's 21:1), the "coming soon" label in the same pair, theme-color per scheme for Safari's bars, the click ripple fading into the text colour (--grid-ink) with less chroma (0.19 instead of 0.25). Light stays pure black on white; palette 1 (85) arrives with the site. /type keeps its own mode switch. 21 October 2026. |

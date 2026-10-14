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

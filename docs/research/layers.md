# Research: communication layers

Started 21 October 2026, alongside the 1A-C gate. Status: adopted (DECISIONS 87 to 91). The values live in CONCEPT.md 6.9; the test bench is /type.

## Question

Keep the Swiss, brutal surface (grid, type, three colours) and still tell apart main information, side information, the action, explanations, additional information and tertiary data such as analytics. Show figures without the tokens every site uses: number tiles, delta arrows, green and red, tier cards, grey footnotes.

## Principle

One channel per layer. Most systems mark everything secondary three ways at once: smaller, grey and boxed. Here each layer owns exactly one channel, so it reads from that channel alone, and size and colour stay free for the one large thing per view (scheme B) and for state.

## Layers

| Layer | Holds | Its one channel | Example | Never |
|---|---|---|---|---|
| Text | main information | the text face, ink, the text column | paragraphs, titles, the lede | |
| Facts | side information, figures | Areal on its MONO axis, same size and colour as the text | Client, Field, years; 4 → 1 code bases | smaller, grey, boxed |
| Asides | explanations | the margin column, joined to the text by a leader; under the paragraph on a phone | why the booking moved to one engine | tooltip, info icon, hover-only |
| Fold | additional information | closed in place; the fold says in facts what it holds | "+ 3 paragraphs, 2 min" | chevrons, "Read more", animation |
| Receipt | tertiary data, analytics, admin | one facts line at the end of a page or answer | "6 entries · updated 12 Oct · 84 kB · 0 cookies" | at the top, view counts, Visitor data |
| Action | the call to action | the only curved underline in the view; one per view | "Send a Brief", the line | filled button, accent colour, arrows |
| State | new, now | signal; never text | the Brief field being asked; a relation while new | more than one per view |

Two devices sit outside the table. Wayfinding is the label on a rule: facts in paper on ink at the start of a 1 px rule, as in the TypeTogether deck; it is the only filled shape. Emphasis inside a sentence is italic (slnt −12).

Links keep the straight 1 px underline. The Action's underline is a soft curve (line system, Clean), so the one thing to act on is the one curved stroke on a ruled page.

The Receipt of a Recomposition adds time and cost: "Composed from 6 entries · 0.8 s · 0.002 €". It states what the page is made of, never who is reading it (CONCEPT 7.6).

## Figures

- No number alone. A figure is a pair, before and after, joined by a relation: "4 code bases → 1". No delta arrows, no green or red, no tiles.
- Set in facts at text size, inside the sentence that explains it. One figure pair per Deep dive may take the large size: its outcome.
- Series are drawn Clean: 1 px, values labelled at the end of the line, no axes, legend or grid lines. The same data is a table in the text twin.
- Prices appear in decks and Offers only, never on the site (guardrail 11): ruled rows, figures right-aligned and tabular, one total per section, breakdowns in an Aside.
- A recommendation is a sentence with its reason, not a badge, a colour or a lifted card.

## Rules broken on purpose

| Convention | Here |
|---|---|
| Secondary is smaller and lighter | one size, one colour; layers differ by face and position, so every word passes contrast |
| Isolation by colour (the filled CTA, the blue "recommended" card) | isolation by form: the one curved stroke is the action |
| Grouping by enclosure (Gestalt common region: cards, boxes, panels) | grouping by alignment, relating by connection; no boxes |
| Disclosure that hides its cost | the fold says what is behind it |
| Machinery hidden | the Receipt shows it |
| Familiar page furniture (Jakob's law: hero, nav search, cookie banner) | the index and the line are the first screen (decided in October) |

Kept: one action per view (Hick), a large target for it (Fitts: the line spans the column), honest speed (the Receipt prints the time), WCAG 2.2 AA. Conventions are broken, access is not.

## Documents (Rea's review of the TypeTogether deck, 15 October 2026)

Rea commented on the TypeTogether Care deck in Figma (19 threads). The comments are about content, and they apply to every Pitch, Offer and deck:

- Open with where the Client goes and today's goal (choose how to work together, set the roadmap session). Skip what they already know.
- Benefit before process. "Care is about (benefit)", not "how things will go". Delete what reads as justification.
- Recommendation plus why. A "recommended" tag reads generated.
- Price: when the jump from the number the Client knows (360 € a month) is large, say why the new approach is needed before showing packages, and walk them through it in a call.
- Don't set a cheap tier next to the premium ones; compare the two that fit, show the small one on its own.
- One total per section ("just a total here"; "what we cover for the next 3 months").
- Admin (invoice timing, payment terms) stays out of the value conversation. In the layer system it goes to the Receipt at the end.
- Scope has to be clear to the other side (the fair-use slide was not).
- Dry copy has to stay specific. Numbered generic lines "read AI"; concrete names, numbers and the Client's own words do not. This goes into the 1B-A tone page.
- Leave the ynm name out from now on.

## Reference: the TypeTogether deck (read from Figma, 21 October)

- Works: the label on a rule; mono numbering; ruled rows; right-aligned amounts (page 07); italic for the one word that matters; 61 of 62 rules at 1 px.
- Generic: rounded cards (2 px stroke, 22.5 px radius) on pages 03, 04, 06; the #bde3ff "recommended" card; footnotes in #9a9a9a on #f0f4f3 (2.5:1, fails AA); the ↔ glyph.
- Faces: body in Inter, labels and numbers in JetBrains Mono, the cover title already in Areal Regular and Italic, the date in Areal Semi Mono, the mark "maz" + "maz." in Schengen C Ultra and C Ultra Italic at +5 % tracking. The last slide is still Yil & Mann (Suisse Int'l, the ellipse).

## Not yet tested

- Asides on a phone: the inline fallback under the paragraph.
- The Receipt's cost line: transparency or noise? Ask the phase 2 testers.
- Fold labels when the Assistant answers in German or French.
- The Action's curved underline at 16 px, on a projected slide, and in print.
- Facts at the chosen MONO value inside a long index on a phone.

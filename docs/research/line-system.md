# Research: line system

Started 16 October 2026. Canvas: https://claude.ai/artifact/JPm5M5BKKsJ3SEnLqgpJ8h (private until shared). Status: joins the identity, Clean, Hobby curves (1A-C gate, 21 October 2026, DECISIONS 86 and 98). Compared on /type#curves.

## Question

The identity is Swiss and minimal: grid, type, three colours. It needs something organic, and a way to explain and connect things that is not only text. Can one line system do both, on the web, in PDFs and on slides?

## Settled so far (Denis, 16 October)

- Every line is 1 px, in every medium. No stem-weight marks, no per-medium weights.
- No pixelated lines. A rasterised, aliased 1 px stroke was tried and rejected.

## Settled at the 1A-C gate (Denis, 21 October)

- No hand-drawn look. Lines are clean geometry; the Hand variant below is kept as a record only.
- Relations are soft curves, never straight or angled connectors. The grid's rules stay straight.
- No loop (the Mark) until there is a reason for it; it also sat too close to the Yil & Mann ellipse.
- Data is drawn the same way: geometric, 1 px, labelled at the end (docs/research/layers.md, Figures).

## Hypothesis

- Straight lines are the grid. Curved lines are relations.
- ~~Lines are drawn by hand, like a mouse stroke in Paint~~ (rejected 21 October). Lines are clean geometry; relations are soft curves.
- Nodes (dots and rings) are geometric too.
- Ink by default. The signal colour only for state (new, now).
- A line never carries information alone; the text says it too.

## Vocabulary

| Primitive | Ends | Use |
|---|---|---|
| Relation | a dot at each end | two things that belong together |
| ~~Mark~~ | ~~open loop of 390°~~ | dropped 21 October until it has a reason |
| Underline | a soft curve under the words | the one Action in a view (layers.md); links keep the straight underline |
| Leader | a dot on the text, none at the note | text to a note in the margin |
| Brace | pointed tip | rows that share one thing |
| Node | dot for done, ring for open, signal for now | states on a path |
| Path | through nodes | time or process |
| Orbit | circles, not quite closed | sets and their overlap |

## Measured

- Schengen stem: 0.099 em at 400, 0.212 em at 700, 0.298 em at 1000. At 17 px text the stem is 1.7 px, so a 1 px line sits close to the letters; next to display type and the logo (stem 22 px) it becomes the contrast: heavy letters, a light hand.
- Areal x-height 519, Schengen 511: Areal Semi Mono or Mono sits beside Schengen at the same size without adjustment.

## Geometry

- Relation: a cubic Bézier that leaves and enters at right angles to the text, handles half the distance long. One tension for every curve, so all relations share one character.
- Hand (rejected 21 October, kept as a record): sample the curve every 5 px; offset each sample across the line by a slow sine (1.1 px, 70 to 120 px wavelength) plus a small one (0.35 px, 16 to 26 px); no offset over the first 30 px, so the line leaves its anchor cleanly; scaled down on short lines; a 3 px overshoot past the end; rebuilt as a smooth Catmull-Rom path. Seeded by the line's position, so it is identical on every render and in print.
- Mark (dropped 21 October): a Catmull-Rom loop of 390°, the radius growing 6 % so the end passes the start, rotated −3°.

## Curve geometry (21 October)

No curve primitive newer than the cubic Bézier is accepted everywhere: SVG, PDF, Figma, Rive and slide tools all store cubics. What has moved on is how the control points are chosen. Three candidates, drawn on /type#curves for four anchor pairs (Step, Turn, Return, Reach), each with its curvature plotted along the length:

| Method | How | Character |
|---|---|---|
| Cubic Bézier, half-distance handles | the spec above | the bend tightens and lets go: bumps in the curvature |
| Hobby (MetaFont 1986; TikZ's hobby library) | handle lengths from both end angles; still one cubic | rounder, fewer bumps; also solves paths through several points |
| Euler spiral, or clothoid (roads, railways; Raph Levien's Spiro) | curvature changes linearly along the length | the calmest: no point where the bend visibly changes |

Newer research: κ-curves (Yan et al., SIGGRAPH 2017) put the curvature maxima at the points you place; Levien's later work on hyperbéziers. Neither is needed for two-anchor relations.

Syntax: CSS `shape()` (Chrome and Safari since 2025) writes curves in CSS units for `clip-path` and `offset-path`, so a shape can follow its container without an SVG viewBox. Nothing in CSS strokes a path yet, so the 1 px line stays an SVG path with `vector-effect: non-scaling-stroke`. Motion along a relation could use `offset-path`.

Decided (Denis, 21 October): Hobby, for relations and for paths through several nodes. One cubic per relation; the Euler spiral needs about 128 points for almost no visible gain (DECISIONS 98). The functions live in angular/src/app/type/curves.ts and move into the connector in 3D; the multi-node Hobby solve is written there.

## Two techniques for the build

1. Marks are CSS only: an SVG inside the marked element, stretched with `preserveAspectRatio="none"` and a 1 px non-scaling stroke. They need no layout pass, so they render on the server, in print and without JavaScript.
2. Relations need anchors. An Angular directive marks anchor elements; a connector component measures them after layout (offset chain, ResizeObserver, `document.fonts.ready`) and draws one overlay SVG per section. The print pipeline waits for the overlay before it prints. Without JavaScript the relations are absent and the text carries the meaning.

The canvas uses both: the line artboard measures its words after render; the other artboards use known positions.

## Where it would be used

- Project pages and Deep dives: diagrams of the solution, numbered rings on screenshots, leaders to margin notes.
- The index: a brace per Client, relations from Projects to their Deep dives.
- The line: every Recomposition traces to the entries it came from, drawn in signal while new. Guardrail 11 ("everything traces to an entry") made visible.
- Pitch slides and Offer PDFs: paths for process, braces for what a Package covers.
- Marginalia (mode c, phase 6) would use the leader.
- Not in Contracts. Legal text stays plain.

## Motion

Relations draw once, when the thing they explain appears, by stroke offset along the line. Never ambient. Off under `prefers-reduced-motion`. Rive stays for states only (decisions 49 and 52).

## Accessibility

- Every line is `aria-hidden`; the relation is also stated in text or structure.
- Meaningful lines keep 3:1 against the ground (WCAG 1.4.11). Ink always does; signal does on palette 1 (3.5:1 on paper).
- Every artboard has a lines switch, to check that each page still reads without them.

## Open questions

1. ~~Hand or Clean?~~ Clean (21 October).
2. Signal while new, ink once read? Yes (21 October). It is the only state the line system has.
3. ~~Where it enters the plan~~: part of the identity; its rules go into the phase 1B motion page, and the anchor directive and connector component are built in 3D (Pages), about 8 h, taken from the buffer.
4. ~~Which curve geometry~~: Hobby (21 October).

## Not yet tested

- A 1 px line on a projected 1920 slide; it may be too thin at the back of a room.
- Phone width. Relations that cross columns need a fallback (marks and leaders inside the column); no artboard shows it yet.
- A real PDF from the print pipeline (0D does not exist yet); the Print artboard is a canvas page, not a printed file.
- Readers. Show three people from the Fields a Project page with and without lines; ask what the solution was.

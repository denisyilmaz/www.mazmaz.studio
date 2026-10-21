import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, ViewEncapsulation } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SNAPSHOT } from './craft-snapshot';
import { type Anchor, type Method, curvatureStrip, relation } from './curves';

type Key = 'scheme' | 'facts' | 'heads' | 'mode' | 'palette' | 'width';

/** Every switch is a query parameter. */
const SWITCHES: { key: Key; label: string; options: [value: string, label: string][] }[] = [
  { key: 'scheme', label: 'Scheme', options: [['a', 'A one size'], ['b', 'B two sizes'], ['c', 'C display and text']] },
  // MONO axis of Areal for the facts; 42 is the coming-soon's line.
  { key: 'facts', label: 'Facts MONO', options: [['42', '42'], ['50', '50 Semi Mono'], ['60', '60'], ['70', '70'], ['80', '80'], ['90', '90'], ['100', '100 Mono']] },
  { key: 'heads', label: 'Schengen heads', options: [['400', 'Regular 400'], ['700', 'Bold 700'], ['1000', 'Ultra 1000']] },
  { key: 'mode', label: 'Mode', options: [['light', 'Light'], ['dark', 'Dark']] },
  { key: 'palette', label: 'Colours', options: [['1', '1'], ['2', '2'], ['3', '3']] },
  { key: 'width', label: 'Ultra width', options: [['a', 'A 100'], ['b', 'B 112.5'], ['c', 'C 125']] },
];
// The 1A gate's decisions: scheme B, facts at MONO 42, palette 1, light.
const DEFAULTS: Record<Key, string> = { scheme: 'b', facts: '42', heads: '400', mode: 'light', palette: '1', width: 'a' };
/** The facts' decided alternates (DECISIONS 96); tabular figures are added in tables only. */
const DEFAULT_ALTS = ['ss01', 'ss02', 'ss04'];

/** Areal's OpenType features that can change the facts, toggled one by one through ?alts=ss01,ss02. */
const FEATURES = [
  { tag: 'ss01', name: 'Alt a', sample: 'a' },
  { tag: 'ss02', name: 'Alt t', sample: 't' },
  { tag: 'ss03', name: 'Alt u', sample: 'u' },
  { tag: 'ss04', name: 'Alt y', sample: 'y' },
  { tag: 'ss05', name: 'Alt G', sample: 'G' },
  { tag: 'ss06', name: 'Alt R', sample: 'R' },
  { tag: 'ss07', name: 'Alt M W w', sample: 'M W w' },
  { tag: 'ss08', name: 'Alt i j I l 1', sample: 'i j I l 1' },
  { tag: 'ss09', name: 'Alt ampersand', sample: '&' },
  { tag: 'ss10', name: 'Schoolbook set', sample: 'a g y t 1 4 7' },
  { tag: 'ss11', name: 'Round punctuation', sample: '. , : ; ! ? ’' },
  { tag: 'zero', name: 'Slashed zero', sample: '0 O' },
  { tag: 'tnum', name: 'Tabular figures', sample: '1 11 111' },
];
const FEATURE_TAGS = FEATURES.map((f) => f.tag);
const MONO_LADDER = [0, 42, 50, 60, 70, 80, 90, 100];
const FACTS_SAMPLE = 'Hotel Costes · Hotels · Paris · 2019–2024 · 4 → 1 code bases · 0.8 s · 12 Oct 2026';

/** Both columns set the text in Areal (1A-C); they differ only in the face of the headings. */
const FACES = [
  { key: 'areal', cls: 'f-areal', label: 'Areal, heads in Areal' },
  { key: 'schengen', cls: 'f-areal h-schengen', label: 'Areal, heads in Schengen' },
];

/** Relations of the line system: four anchor pairs, each joined three ways (docs/research/line-system.md). */
const CURVE_W = 340;
const CURVE_H = 190;
const STRIP_H = 36;
const METHODS: { key: Method; label: string; spec: string }[] = [
  { key: 'bezier', label: 'Cubic Bézier', spec: 'Handles along each direction, half the distance long. The research spec.' },
  { key: 'hobby', label: 'Hobby · decided', spec: 'Handle lengths from both end angles (MetaFont, 1986). Still one cubic.' },
  { key: 'euler', label: 'Euler spiral', spec: 'Curvature changes linearly along the length (Spiro, roads, railways).' },
];
const CASES: { name: string; use: string; a: Anchor; b: Anchor }[] = [
  { name: 'Step', use: 'A word to its note one line lower, both ends level.', a: { x: 16, y: 40, dir: 0 }, b: { x: 324, y: 130, dir: 0 } },
  { name: 'Turn', use: 'Down from a row, into a note at the right.', a: { x: 16, y: 20, dir: 90 }, b: { x: 324, y: 150, dir: 0 } },
  { name: 'Return', use: 'Out of a line to the right, back into a later line.', a: { x: 40, y: 24, dir: 0 }, b: { x: 110, y: 166, dir: 180 } },
  { name: 'Reach', use: 'Down from one column, down into another.', a: { x: 16, y: 16, dir: 90 }, b: { x: 324, y: 174, dir: 90 } },
];
const curveRows = CASES.map((c) => {
  const drawn = METHODS.map((m) => ({ ...m, ...relation(c.a, c.b, m.key) }));
  const scale = Math.max(...drawn.flatMap((r) => r.curvature.map(Math.abs)));
  return {
    ...c,
    methods: drawn.map((r) => ({ ...r, strip: curvatureStrip(r.curvature, scale, CURVE_W, STRIP_H) })),
  };
});

/** The grid as the mark: rows of "maz", the peak pair ultra and upright. */
const grid = (rows: number, cols: number, peakRows: number[], peakCol: number) =>
  Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => (peakRows.includes(r) && c === peakCol ? 'pk' : '')),
  );

const LANES = [
  { n: '1', title: 'maz maz, two lines', spec: 'Schengen C Ultra · wdth 125 · wght 1000', face: 'wm-s', cls: 'wm-s wm-2l v-s-ultra', inlineCls: 'wm-s v-s-ultra', a: 'maz', b: 'maz', word: 'maz maz' },
  { n: '2a', title: 'mazmaz, one line', spec: 'Schengen A Regular · wdth 100 · wght 400', face: 'wm-s', cls: 'wm-s wm-1l v-s-regular', inlineCls: 'wm-s v-s-regular', a: 'mazmaz', b: '', word: 'mazmaz' },
  { n: '2b', title: 'mazmaz, one line', spec: 'Areal Regular · wght 400', face: 'wm-a', cls: 'wm-a wm-1l v-a-regular', inlineCls: 'wm-a v-a-regular', a: 'mazmaz', b: '', word: 'mazmaz' },
  { n: '3', title: 'The grid as the mark', spec: 'Schengen · rest wght 200, wdth 100, slnt −12 · peak pair wght 1000, wdth 125, slnt 0', face: 'wm-s', cls: '', inlineCls: '', a: '', b: '', word: '' },
  { n: '4a', title: 'maz maz in Areal, two lines', spec: 'Areal Bold · wght 700', face: 'wm-a', cls: 'wm-a wm-2l v-a-bold', inlineCls: 'wm-a v-a-bold', a: 'maz', b: 'maz', word: 'maz maz' },
  { n: '4b', title: 'maz maz in Areal Mono, two lines', spec: 'Areal Mono Bold · MONO 100 · wght 700', face: 'wm-a', cls: 'wm-a wm-2l v-a-monobold', inlineCls: 'wm-a v-a-monobold', a: 'maz', b: 'maz', word: 'maz maz' },
];

type Part = { t: string; cls: 'up' | 'it' };
const U = (t: string): Part => ({ t, cls: 'up' });
const I = (t: string): Part => ({ t, cls: 'it' });
const SP = U(' ');
const variant = (n: string, title: string, spec: string, kind: 'k1' | 'k2', lines: Part[][], inline: Part[]) => ({
  n, title, spec, kind, lines, inline,
  label: inline.map((p) => p.t).join(''),
});
const VARIANTS = [
  variant('1', 'Two lines, upright over italic', 'The reference.', 'k2', [[U('maz')], [I('maz')]], [U('maz'), SP, I('maz')]),
  variant('2', 'Two lines, italic over upright', 'The reference flipped.', 'k2', [[I('maz')], [U('maz')]], [I('maz'), SP, U('maz')]),
  variant('3', 'Two lines, both upright', 'No italic.', 'k2', [[U('maz')], [U('maz')]], [U('maz maz')]),
  variant('4', 'Two lines, both italic', 'All italic.', 'k2', [[I('maz')], [I('maz')]], [I('maz maz')]),
  variant('5', 'Two lines, maz over maz.', 'Upright over italic, with the full stop.', 'k2', [[U('maz')], [I('maz.')]], [U('maz'), SP, I('maz.')]),
  variant('6', 'One line, maz maz', 'Upright, then italic, with a word space.', 'k1', [[U('maz'), SP, I('maz')]], [U('maz'), SP, I('maz')]),
  variant('7', 'One line, mazmaz', 'Upright, then italic, as one word.', 'k1', [[U('maz'), I('maz')]], [U('maz'), I('maz')]),
  variant('8', 'One line, mazmaz', 'All upright.', 'k1', [[U('mazmaz')]], [U('mazmaz')]),
  variant('9', 'One line, mazmaz', 'All italic.', 'k1', [[I('mazmaz')]], [I('mazmaz')]),
  variant('10', 'One line, mazmaz.', 'Upright, then italic, with the full stop.', 'k1', [[U('maz'), I('maz.')]], [U('maz'), I('maz.')]),
  variant('11', 'One line, mazmaz.', 'All upright, with the full stop.', 'k1', [[U('mazmaz.')]], [U('mazmaz.')]),
  variant('12', 'One line, mazmaz.', 'All italic, with the full stop.', 'k1', [[I('mazmaz.')]], [I('mazmaz.')]),
];
const REFERENCE = variant('R', '', '', 'k2', [[U('maz')], [I('maz')]], [U('maz'), SP, I('maz')]);

/**
 * Step 1A-B: ABC Schengen against ABC Areal on four surfaces, three hierarchy schemes, light and dark,
 * then the wordmark lanes. Lifted from the type-test canvas; switched by plain links (query parameters).
 * Step 1A-C: Areal sets the text, so the two columns compare the headings' face; the facts board tunes
 * MONO and the alternates; the curves board compares three relation geometries.
 */
@Component({
  selector: 'app-type-test',
  imports: [RouterLink, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped: the stylesheet also frees the page from the coming-soon's locked body.
  encapsulation: ViewEncapsulation.None,
  templateUrl: './type-test.html',
  styleUrl: './type-test.css',
  host: {
    class: 'board',
    '[attr.data-scheme]': 'params().scheme',
    '[style.--facts-mono]': 'params().facts',
    '[style.--facts-features]': 'featureSettings()',
    '[style.--facts-features-table]': 'tableFeatureSettings()',
    '[style.--head-wght]': 'params().heads',
    '[attr.data-mode]': 'params().mode',
    '[attr.data-palette]': 'params().palette',
    '(click)': 'holdMockLinks($event)',
  },
})
export class TypeTest {
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, { requireSync: true });

  /** The switches as read from the URL; anything unknown falls back to the default. */
  protected readonly params = computed(() => {
    const q = this.query();
    const value = (s: (typeof SWITCHES)[number]) => {
      const v = q.get(s.key);
      return s.options.some(([o]) => o === v) ? v! : DEFAULTS[s.key];
    };
    return Object.fromEntries(SWITCHES.map((s) => [s.key, value(s)])) as Record<Key, string>;
  });
  protected readonly switches = SWITCHES.map((s) => ({
    ...s,
    options: s.options.map(([value, label]) => ({ value, label, query: { [s.key]: value } })),
  }));
  protected readonly schemeLabel = computed(() => this.params().scheme.toUpperCase());

  /** The facts' alternates from ?alts=, in the font's order; unknown tags are dropped. No parameter means the decided set. */
  protected readonly alts = computed(() => {
    const asked = this.query().get('alts')?.split(',') ?? DEFAULT_ALTS;
    return FEATURE_TAGS.filter((t) => asked.includes(t));
  });
  protected readonly featureSettings = computed(() => this.alts().map((t) => `"${t}" 1`).join(', ') || 'normal');
  /** Tables (the index rows) add tabular figures to the facts' alternates. */
  protected readonly tableFeatureSettings = computed(() =>
    [...new Set([...this.alts(), 'tnum'])].map((t) => `"${t}" 1`).join(', '),
  );
  protected readonly features = computed(() =>
    FEATURES.map((f) => {
      const on = this.alts().includes(f.tag);
      const next = on ? this.alts().filter((t) => t !== f.tag) : FEATURE_TAGS.filter((t) => t === f.tag || this.alts().includes(t));
      // An empty ?alts= switches every alternate off; no parameter would bring back the decided set.
      return { ...f, on, query: { alts: next.join(',') } };
    }),
  );
  protected readonly factsLabel = computed(() => `MONO ${this.params().facts}` + (this.alts().length ? ` + ${this.alts().join(' ')}` : ''));
  protected readonly monoLadder = MONO_LADDER;
  protected readonly factsSample = FACTS_SAMPLE;
  protected readonly comingSoonFacts = { facts: '42', alts: DEFAULT_ALTS.join(',') };
  protected readonly widthLabel = computed(
    () => SWITCHES.find((s) => s.key === 'width')!.options.find(([v]) => v === this.params().width)![1],
  );

  protected readonly faces = FACES;
  protected readonly rows = SNAPSHOT.rows;
  protected readonly hotels = SNAPSHOT.rows.filter((r) =>
    ['hotel-costes-website', 'hotel-bourg-tibourg', 'hotel-plage-palace'].includes(r.slug),
  );
  protected readonly project = SNAPSHOT.project;
  protected readonly projectHost = new URL(SNAPSHOT.project.link).hostname.replace(/^www\./, '');
  protected readonly takenAt = SNAPSHOT.takenAt;

  protected readonly lanes = LANES;
  protected readonly gridSmall = grid(3, 3, [0, 1], 1);
  protected readonly gridBig = grid(10, 6, [4, 5], 2);
  protected readonly variants = VARIANTS;
  protected readonly reference = REFERENCE;
  /** The decided marks: two lines at A width, one line at C width, both upright then italic. */
  protected readonly markTwoLines = variant('A', '', '', 'k2', [[U('maz')], [I('maz')]], [U('maz'), SP, I('maz')]);
  protected readonly markOneLine = variant('C', '', '', 'k1', [[U('maz'), I('maz.')]], [U('maz'), I('maz.')]);

  protected readonly curveRows = curveRows;
  protected readonly curveBox = `0 0 ${CURVE_W} ${CURVE_H}`;
  protected readonly stripBox = `0 0 ${CURVE_W} ${STRIP_H}`;
  protected readonly stripMid = STRIP_H / 2;

  constructor() {
    const meta = inject(Meta);
    meta.updateTag({ name: 'robots', content: 'noindex' });
    inject(DestroyRef).onDestroy(() => meta.removeTag('name="robots"'));
  }

  /** The surfaces are mock pages: their links go nowhere. */
  protected holdMockLinks(event: MouseEvent) {
    if ((event.target as Element).closest('a[href="#"]')) event.preventDefault();
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MotionValue, animate, cancelFrame, frame, motionValue } from 'motion';

interface Cell {
  key: string;
  col: number;
  /** The two cells that stay in the accessibility tree and read "mazmaz". */
  semantic: boolean;
}

interface Row {
  key: string;
  row: number;
  cells: Cell[];
}

interface Layout {
  cols: number;
  rows: number;
  fontSize: number;
  rowH: number;
  gap: number;
  offsetY: number;
  horizontal: boolean;
}

/**
 * The peak: a pair of words pushed to full weight and width, with a spring-smoothed centre in grid units.
 * The visitor's mouse or finger drives it; after IDLE seconds without input it wanders on its own.
 */
interface Peak {
  /** Share of the full effect the peak reaches (1, or less in a frozen still). */
  strength: number;
  pc: MotionValue<number>;
  pr: MotionValue<number>;
  pairKey: string;
  pairA: number;
  pairB: number;
  /** Current Bézier segment of the wander, or null while the pointer drives the peak. */
  wander: Wander | null;
}

interface Pt {
  c: number;
  r: number;
}

/** A colour wave started by a click, in grid coordinates. */
interface Ripple {
  c: number;
  r: number;
  start: number;
  /** Hue at the leading edge, and the signed distance the hue travels to the trailing edge, in degrees. */
  hue: number;
  span: number;
}

/** One cubic Bézier hop of the idle peak, then a short pause at the end point. */
interface Wander {
  p0: Pt;
  p1: Pt;
  p2: Pt;
  p3: Pt;
  start: number;
  duration: number;
  pauseUntil: number;
}

/**
 * The word, one span per letter: the peak shapes whole words, the colour wave paints letters.
 * Spelled out because the template has to be static.
 */
const LETTERS = '<span>m</span><span>a</span><span>z</span>';
/** Rest: light, narrow, italic. Peak: ultra, extended, upright. */
const REST = { wght: 200, wdth: 100, slnt: -12 };
const PEAK = { wght: 1000, wdth: 125, slnt: 0 };
/** Approximate width of one word at rest, in px; sets the type size per viewport. */
const targetWordWidth = (vw: number) => clamp(vw * 0.105, 88, 150);
const MIN_WORDS = 4;
/** Extra words per row so the line still overflows the viewport when the peak pushes it. */
const OVERFLOW_WORDS = 4;
/** Row height relative to font size. "maz" is all x-height, so rows can sit tight. */
const ROW_RATIO = 0.6;
/** Word gap relative to font size. */
const GAP_RATIO = 0.03;
/** Falloff reach of the gradient, in cells horizontally and rows vertically. */
const FALLOFF_X = 1.5;
const FALLOFF_Y = 2.6;
/** Width of the Gaussian falloff beyond the plateau, in normalised units (0 = plateau edge, 1 = reach). */
const FALLOFF_SIGMA = 0.36;
/** Pair orientation: false = two stacked rows (like the reference gif), true = two words side by side. */
const PAIR_HORIZONTAL = false;
const SPRING = { type: 'spring', stiffness: 150, damping: 24, mass: 1 } as const;
/** Extra reach, in cells, a point must travel past a pair edge before the pair switches. Kills flicker at boundaries. */
const HYSTERESIS = 0.25;
/**
 * Output quantisation: the font instance snaps to this many steps, all axes together. Every step a
 * word crosses reshapes and repaints its row, so the count sets the cost: 24 steps held 120 fps,
 * 64 dropped to about 85, unquantised axes to about 20 on a 4x throttled CPU (Chrome, M4, October 2026).
 * Layout does not step: each word's width follows the unrounded blend (see the loop), so rows slide
 * instead of jumping by a step's width (about 6 px per word on a 1280 px screen).
 */
const LEVELS = 24;
const VARIATIONS = Array.from({ length: LEVELS + 1 }, (_, i) => {
  const axis = (k: keyof typeof REST) => +(REST[k] + ((PEAK[k] - REST[k]) * i) / LEVELS).toFixed(2);
  return `"wght" ${axis('wght')}, "wdth" ${axis('wdth')}, "slnt" ${axis('slnt')}`;
});
/** Seconds without mouse or touch input before the peak starts to wander on its own. */
const IDLE = 5;
/** Where the peak starts on a touch screen, as a share of the visible height from the top. */
const START_Y = 0.25;
/** Wander timing: seconds per hop = base + perCell * distance (rows count less, they are shorter). */
const WANDER = { base: 1.6, perCell: 0.38, rowScale: 0.45, pauseMin: 0.5, pauseMax: 2.2 };
/**
 * Click ripple: a ring expanding from the click, coloured with a slice of the rainbow. Every click
 * picks a new slice: a start hue well away from the previous click's, and a span of `span` degrees
 * in either direction. Speed in rows per second, half band width in rows, so the band keeps its
 * proportions on any screen. Colour peaks in the middle of the band and blends back to the text colour
 * (--grid-ink) from `fade` (share of the half width) outwards. Hues are OKLCH so every colour sits at
 * one lightness; lightness and chroma come from --ripple-l and --ripple-c, which dark mode softens.
 */
const RIPPLE = { speed: 16, width: 3.5, fade: 0.3, span: [90, 140], hop: [90, 270] };
/** Hue resolution in degrees, and intensity steps from the text colour to full colour (paint only, so fine). */
const HUE_STEP = 3;
const HUES = 360 / HUE_STEP;
const COLOR_STEPS = 32;
/** Every colour a cell can take, indexed [hue step][intensity step]. */
const PALETTE = Array.from({ length: HUES }, (_, h) =>
  Array.from({ length: COLOR_STEPS + 1 }, (_, k) =>
    k === 0
      ? ''
      : `color-mix(in oklch, oklch(var(--ripple-l) var(--ripple-c) ${h * HUE_STEP}) ${+((100 * k) / COLOR_STEPS).toFixed(2)}%, var(--grid-ink))`,
  ),
);
const DEG = Math.PI / 180;

const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const smoothstep = (lo: number, hi: number, v: number) => {
  const x = clamp((v - lo) / (hi - lo), 0, 1);
  return x * x * (3 - 2 * x);
};

/** Sine ease in and out: the idle peak leaves and arrives at rest. */
const easeInOut = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * u);

@Component({
  selector: 'maz-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Absolute, not fixed: iOS Safari cuts a fixed grid off at the edge of the page. build() stretches the
  // host past both edges and scrolls the page into it, so the grid runs on behind the browser's bars.
  host: { class: 'absolute inset-x-0 top-0 block h-lvh touch-none overflow-hidden select-none' },
  template: `
    <h1
      class="flex flex-col font-schengen leading-none transition-opacity duration-700 ease-out"
      [class.opacity-0]="!ready()"
      [style.font-size.px]="layout()?.fontSize ?? null"
      [style.transform]="layout() ? 'translateY(' + layout()!.offsetY + 'px)' : null"
    >
      @for (row of rows(); track row.key) {
        <span
          class="flex shrink-0 items-center justify-center whitespace-nowrap [contain:layout_style]"
          [style.height.px]="layout()?.rowH ?? null"
          [style.gap.px]="layout()?.gap ?? null"
        >
          @for (cell of row.cells; track cell.key) {
            <span data-cell class="block" [attr.aria-hidden]="cell.semantic ? null : true">${LETTERS}</span>
          }
        </span>
      }
    </h1>
    <span
      #probeRest
      aria-hidden="true"
      class="invisible absolute top-0 left-0 whitespace-nowrap font-schengen"
      style="font-size: 100px; font-variation-settings: 'wght' ${REST.wght}, 'wdth' ${REST.wdth}, 'slnt' ${REST.slnt}"
      >${LETTERS}</span
    >
    <span #safeArea aria-hidden="true" class="invisible absolute pt-safe pb-safe"></span>
  `,
})
export class MazGrid {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly probeRest = viewChild.required<ElementRef<HTMLElement>>('probeRest');
  /** Carries the safe-area insets as padding, so the grid can centre on what no notch or toolbar covers. */
  private readonly safeArea = viewChild.required<ElementRef<HTMLElement>>('safeArea');

  /** Server / first client render: only the semantic pair, so hydration matches. */
  protected readonly rows = signal<Row[]>([
    {
      key: 'seed',
      row: 0,
      cells: [
        { key: 's0', col: 0, semantic: true },
        { key: 's1', col: 1, semantic: true },
      ],
    },
  ]);
  protected readonly layout = signal<Layout | null>(null);
  protected readonly ready = signal(false);

  private restEm = 2.4; // width of "maz" at rest in em; measured on the client
  /** Width of "maz" in em at every level, so a word's layout width can follow the unrounded blend. */
  private levelEm = Array.from({ length: LEVELS + 1 }, () => 2.4);
  private cellEls: { el: HTMLElement; col: number; row: number; level: number; blend: number }[] = [];
  /** Every letter, with its centre in fractional grid columns, for the colour wave. */
  private glyphEls: { el: HTMLElement; c: number; row: number; color: string }[] = [];
  /** Letter centres relative to the word centre, as a share of the word width at rest; measured on the client. */
  private letterOffsets = [-1 / 3, 0, 1 / 3];
  /** Whether any letter still carries a colour, so the wave loop can sleep between clicks. */
  private tinted = false;
  private ripples: Ripple[] = [];
  private lastHue = rand(0, 360);
  /** Latest click, resolved in the frame loop like pointer moves. */
  private pendingClick: { x: number; y: number } | null = null;
  /** A touch or pen went down: the peak lands on it at once instead of springing over. */
  private pendingJump = false;
  private rowEls: HTMLElement[][] = [];
  private readonly peak: Peak = {
    strength: 1,
    pc: motionValue(0),
    pr: motionValue(0),
    pairKey: '',
    pairA: 0,
    pairB: 0,
    wander: null,
  };
  /** Time of the last mouse or touch input (performance.now, ms); the page load counts as input. */
  private lastInput = 0;
  /** Latest pointer position, resolved once per frame so DOM reads never interleave with writes. */
  private pending: { x: number; y: number } | null = null;
  private reducedMotion = false;
  /** How far the host reaches above the visible page, and so how far the page is scrolled down. */
  private reach = 0;
  /** Frozen peak position from the URL hash (#peaks=col,row,strength), used to render still images. */
  private frozen: { c: number; r: number; s: number } | null = null;
  private loop: ((data: { timestamp: number }) => void) | null = null;

  constructor() {
    afterNextRender(async () => {
      this.reducedMotion =
        typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const peaks = new URLSearchParams(location.hash.slice(1)).get('peaks');
      if (peaks) {
        const [c, r, s] = peaks.split(';')[0].split(',').map(Number);
        this.frozen = { c, r, s: s || 1 };
      }
      await document.fonts?.load?.(`${PEAK.wght} 100px Schengen`).catch(() => undefined);
      const probe = this.probeRest().nativeElement;
      const box = probe.getBoundingClientRect();
      if (box.width > 0) {
        this.restEm = box.width / 100;
        this.letterOffsets = Array.from(probe.children, (ch) => {
          const r = ch.getBoundingClientRect();
          return (r.left + r.width / 2 - (box.left + box.width / 2)) / box.width;
        });
        this.levelEm = this.measureLevels(probe);
      }
      this.build();
      this.bindPointer();
      this.lastInput = performance.now();
      this.startLoop();
      this.ready.set(true);
    });

    // Re-collect cell elements whenever the grid re-renders.
    afterRenderEffect(() => {
      this.rows();
      const l = this.layout();
      if (!l) return;
      const rowNodes = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('h1 > span'));
      this.rowEls = rowNodes.map((r) => Array.from(r.querySelectorAll<HTMLElement>('[data-cell]')));
      this.cellEls = this.rowEls.flatMap((cells, row) => cells.map((el, col) => ({ el, col, row, level: -1, blend: -1 })));
      // A word covers its rest width of the column; the gap makes up the rest.
      const share = (l.fontSize * this.restEm) / (l.fontSize * this.restEm + l.gap);
      this.glyphEls = this.cellEls.flatMap(({ el, col, row }) =>
        Array.from(el.children as HTMLCollectionOf<HTMLElement>, (g, i) => ({
          el: g,
          c: col + (this.letterOffsets[i] ?? 0) * share,
          row,
          color: '',
        })),
      );
    });
  }

  /** Width of the word at every level, in em, read in one layout pass from clones of the rest probe. */
  private measureLevels(probe: HTMLElement): number[] {
    const clones = VARIATIONS.map((v) => {
      const c = probe.cloneNode(true) as HTMLElement;
      c.style.fontVariationSettings = v;
      probe.parentElement!.append(c);
      return c;
    });
    const widths = clones.map((c) => c.getBoundingClientRect().width / 100);
    clones.forEach((c) => c.remove());
    return widths;
  }

  private build() {
    const el = this.host.nativeElement;
    // iOS Safari lays the page out between its status bar and toolbar. It shows content behind the toolbar
    // when it runs on past the page, and behind the status bar only once the page has scrolled under it.
    // So on touch screens the host starts `reach` above the page and runs to the bottom of the screen, and
    // the page is scrolled down by `reach`. The bars cover screen.height - innerHeight between them.
    const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    this.reach = touch ? Math.max(0, screen.height - innerHeight) : 0;
    el.style.minHeight = this.reach ? `${this.reach + screen.height}px` : '';
    document.documentElement.style.setProperty('--grid-reach', `${this.reach}px`);
    if (this.reach) scrollTo(0, this.reach);
    const vw = el.clientWidth;
    const vh = el.clientHeight;
    const horizontal = PAIR_HORIZONTAL;

    const visibleWords = Math.max(MIN_WORDS, Math.round(vw / targetWordWidth(vw)));
    const fontSize = vw / visibleWords / (this.restEm + GAP_RATIO);
    const rowH = fontSize * ROW_RATIO;
    const gap = fontSize * GAP_RATIO;
    const cols = visibleWords + OVERFLOW_WORDS;
    // Centre on what stays visible rather than on the host, which reaches behind the toolbars.
    const inset = getComputedStyle(this.safeArea().nativeElement);
    const safeTop = parseFloat(inset.paddingTop) || 0;
    const safeBottom = document.documentElement.clientHeight - (parseFloat(inset.paddingBottom) || 0);
    const midY = this.reach + (safeTop + safeBottom) / 2;
    const rows = Math.ceil((2 * Math.max(midY, vh - midY)) / rowH) + 1;
    const offsetY = midY - (rows * rowH) / 2;

    const midC = Math.floor(cols / 2);
    const midR = Math.floor(rows / 2);
    const semantic = new Set(
      horizontal ? [`${midC - 1}-${midR}`, `${midC}-${midR}`] : [`${midC}-${midR - 1}`, `${midC}-${midR}`],
    );

    const rowList: Row[] = [];
    for (let row = 0; row < rows; row++) {
      const cells: Cell[] = [];
      for (let col = 0; col < cols; col++) {
        cells.push({ key: `${col}`, col, semantic: semantic.has(`${col}-${row}`) });
      }
      rowList.push({ key: `${row}`, row, cells });
    }

    this.layout.set({ cols, rows, fontSize, rowH, gap, offsetY, horizontal });
    this.rows.set(rowList);
    // Place the peak somewhere visible; it wanders from there once the page has been idle.
    const pk = this.peak;
    const fz = this.frozen;
    pk.pairKey = '';
    pk.wander = null;
    if (fz) {
      // A frozen position is relative to the visible grid (0..1 across, 0..1 down).
      pk.pc.jump(OVERFLOW_WORDS / 2 + fz.c * (cols - 1 - OVERFLOW_WORDS));
      pk.pr.jump(fz.r * (rows - 1));
      pk.strength = fz.s;
    } else if (touch) {
      // A phone has no pointer until the first touch: start a quarter down, above the "coming soon". Not
      // snapped to a pair like a touch: a phone row has an even word count, so the centre falls between two
      // columns and the peak spans both.
      const rowF = (this.reach + safeTop + (safeBottom - safeTop) * START_Y - offsetY) / rowH - 0.5;
      pk.pc.jump((cols - 1) / 2);
      pk.pr.jump(Math.round(rowF - 0.5) + 0.5);
    } else {
      pk.pc.jump(rand(OVERFLOW_WORDS / 2, cols - 1 - OVERFLOW_WORDS / 2));
      pk.pr.jump(rand(1, rows - 2));
    }
  }

  /** A random target inside the visible part of the grid. */
  private randomTarget(): Pt {
    const l = this.layout()!;
    return { c: rand(OVERFLOW_WORDS / 2, l.cols - 1 - OVERFLOW_WORDS / 2), r: rand(1, l.rows - 2) };
  }

  /** Plan the next Bézier hop from a point, keeping the tangent of the previous hop for a smooth curve. */
  private planWander(from: Pt, tangent: Pt | null, now: number): Wander {
    const p3 = this.randomTarget();
    const dc = p3.c - from.c;
    const dr = p3.r - from.r;
    const dist = Math.hypot(dc, dr * WANDER.rowScale);
    // First control point continues the incoming direction; second approaches the target from a random side.
    const pull = dist * rand(0.25, 0.5);
    const tan = tangent && Math.hypot(tangent.c, tangent.r) > 1e-3 ? tangent : { c: dc, r: dr };
    const tl = Math.hypot(tan.c, tan.r) || 1;
    const p1 = { c: from.c + (tan.c / tl) * pull, r: from.r + (tan.r / tl) * pull };
    const ang = Math.atan2(-dr, -dc) + rand(-0.9, 0.9);
    const p2 = { c: p3.c + Math.cos(ang) * pull, r: p3.r + Math.sin(ang) * pull * WANDER.rowScale };
    const duration = (WANDER.base + WANDER.perCell * dist) * rand(0.85, 1.15);
    return { p0: from, p1, p2, p3, start: now, duration, pauseUntil: 0 };
  }

  /** Advance the peak along its wander and return its position; plans new hops as needed. */
  private wanderPoint(pk: Peak, now: number): Pt {
    if (!pk.wander) pk.wander = this.planWander({ c: pk.pc.get(), r: pk.pr.get() }, null, now);
    let w = pk.wander;
    if (w.pauseUntil) {
      if (now < w.pauseUntil) return w.p3;
      pk.wander = w = this.planWander(w.p3, { c: w.p3.c - w.p2.c, r: w.p3.r - w.p2.r }, now);
    }
    const t = clamp((now - w.start) / w.duration, 0, 1);
    if (t >= 1) {
      w.pauseUntil = now + rand(WANDER.pauseMin, WANDER.pauseMax);
      return w.p3;
    }
    const u = easeInOut(t);
    const v = 1 - u;
    const b0 = v * v * v, b1 = 3 * v * v * u, b2 = 3 * v * u * u, b3 = u * u * u;
    return {
      c: b0 * w.p0.c + b1 * w.p1.c + b2 * w.p2.c + b3 * w.p3.c,
      r: b0 * w.p0.r + b1 * w.p1.r + b2 * w.p2.r + b3 * w.p3.r,
    };
  }

  /** Convert a viewport point to fractional grid coordinates (cell centres sit on integers). */
  private toGrid(x: number, y: number): { colF: number; rowF: number } | null {
    const l = this.layout()!;
    // The host starts at the top of the page, which sits scrollY above the viewport.
    const rowF = (y + scrollY - l.offsetY) / l.rowH - 0.5;
    const row = clamp(Math.round(rowF), 0, l.rows - 1);
    const cells = this.rowEls[row];
    if (!cells?.length) return null;
    // Rendered widths shift as words grow, so read the row's real positions.
    let col = 0;
    let best = Infinity;
    let rect: DOMRect | null = null;
    for (let i = 0; i < cells.length; i++) {
      const r = cells[i].getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - x);
      if (d < best) {
        best = d;
        col = i;
        rect = r;
      }
    }
    const colF = rect ? col + (x - (rect.left + rect.width / 2)) / (rect.width + l.gap) : col;
    return { colF, rowF };
  }

  /**
   * Snap fractional grid coordinates to the nearest adjacent pair, with hysteresis so a point
   * hovering near a boundary does not flip the pair back and forth every frame.
   */
  private moveToGrid(a: Peak, colF: number, rowF: number, jump = false) {
    const l = this.layout()!;
    // Along the pair axis the pair (i, i+1) covers [i, i+1]; across it the index is rounded.
    const along = l.horizontal ? colF : rowF;
    const across = l.horizontal ? rowF : colF;
    const alongMax = (l.horizontal ? l.cols : l.rows) - 2;
    const acrossMax = (l.horizontal ? l.rows : l.cols) - 1;

    let pa = a.pairA;
    let pb = a.pairB;
    const keep = a.pairKey !== '';
    if (!keep || Math.abs(along - (pa + 0.5)) > 0.5 + HYSTERESIS) pa = clamp(Math.floor(along), 0, alongMax);
    if (!keep || Math.abs(across - pb) > 0.5 + HYSTERESIS) pb = clamp(Math.round(across), 0, acrossMax);

    const key = `${l.horizontal ? 'h' : 'v'}${pa}-${pb}`;
    if (key === a.pairKey) return;
    a.pairKey = key;
    a.pairA = pa;
    a.pairB = pb;
    const c = l.horizontal ? pa + 0.5 : pb;
    const r = l.horizontal ? pb : pa + 0.5;
    if (jump || this.reducedMotion) {
      a.pc.jump(c);
      a.pr.jump(r);
      return;
    }
    animate(a.pc, c, SPRING);
    animate(a.pr, r, SPRING);
  }

  private bindPointer() {
    const root = document.documentElement;
    const on = <K extends keyof HTMLElementEventMap>(
      type: K,
      fn: (e: HTMLElementEventMap[K]) => void,
    ) => {
      root.addEventListener(type, fn, { passive: true });
      this.destroyRef.onDestroy(() => root.removeEventListener(type, fn));
    };

    // Every move or touch resets the idle clock; the peak stays where the pointer left it until IDLE has passed.
    on('pointermove', (e) => {
      this.lastInput = performance.now();
      this.pending = { x: e.clientX, y: e.clientY };
    });
    on('pointerdown', (e) => {
      this.lastInput = performance.now();
      this.pending = { x: e.clientX, y: e.clientY };
      this.pendingClick = { x: e.clientX, y: e.clientY };
      // A mouse is already hovering where it clicks; a finger arrives from nowhere.
      if (e.pointerType !== 'mouse') this.pendingJump = true;
    });

    // touch-action: none keeps drags from panning, but iOS Safari doesn't reliably honour it for zoom.
    // Pinch zoom runs through its own gesture events, and double-tap zoom is a default action of touchend;
    // cancelling both makes sure it never zooms. Cancelling touchend also drops the synthetic click,
    // which nothing needs: ripples start on pointerdown.
    const noZoom = (e: Event) => e.preventDefault();
    for (const type of ['gesturestart', 'gesturechange', 'touchend']) {
      document.addEventListener(type, noZoom, { passive: false });
      this.destroyRef.onDestroy(() => document.removeEventListener(type, noZoom));
    }

    // Tapping the status bar scrolls iOS back to the top; tuck the grid back under it.
    const onScroll = () => {
      if (Math.round(scrollY) !== this.reach) scrollTo(0, this.reach);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));

    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => this.build());
    };
    window.addEventListener('resize', onResize);
    this.destroyRef.onDestroy(() => window.removeEventListener('resize', onResize));
  }

  private startLoop() {
    // Plateau edge sits exactly on the two pair cells, in normalised falloff units.
    const n0 = PAIR_HORIZONTAL ? 0.5 / FALLOFF_X : 0.5 / FALLOFF_Y;

    this.loop = ({ timestamp }) => {
      const l = this.layout();
      if (!l) return;
      const secs = timestamp / 1000;

      // 1. Move the peak (DOM reads happen here, before any writes).
      const pk = this.peak;
      if (this.frozen) {
        this.pending = null;
      } else if (this.pending) {
        const g = this.toGrid(this.pending.x, this.pending.y);
        this.pending = null;
        pk.wander = null;
        if (g) this.moveToGrid(pk, g.colF, g.rowF, this.pendingJump);
        this.pendingJump = false;
      } else if (!this.reducedMotion && performance.now() - this.lastInput > IDLE * 1000) {
        // Idle: glide continuously along a Bézier wander instead of snapping between pairs.
        const p = this.wanderPoint(pk, secs);
        pk.pairKey = '';
        pk.pc.jump(p.c);
        pk.pr.jump(p.r);
      }
      const pc = pk.pc.get();
      const pr = pk.pr.get();
      if (this.pendingClick) {
        const g = this.toGrid(this.pendingClick.x, this.pendingClick.y);
        this.pendingClick = null;
        if (g) {
          this.lastHue = (this.lastHue + rand(RIPPLE.hop[0], RIPPLE.hop[1])) % 360;
          const span = rand(RIPPLE.span[0], RIPPLE.span[1]) * (Math.random() < 0.5 ? -1 : 1);
          this.ripples.push({ c: g.colF, r: g.rowF, start: secs, hue: this.lastHue, span });
        }
      }
      // Ripples live until the band's trailing edge has left the far corner of the grid.
      const unitW = l.fontSize * this.restEm + l.gap;
      const unitH = l.rowH;
      const speed = RIPPLE.speed * unitH;
      const width = RIPPLE.width * unitH;
      const reach = Math.hypot(l.cols * unitW, l.rows * unitH) + width;
      this.ripples = this.ripples.filter((rp) => (secs - rp.start) * speed < reach);

      // 2. Write styles: a plateau on the pair, a Gaussian falloff around it.
      // The font instance takes the nearest of the LEVELS steps; the word's layout width takes the
      // unrounded blend through its margins, and a slight horizontal scale makes the glyphs fill it.
      for (const c of this.cellEls) {
        const n = Math.hypot((c.col - pc) / FALLOFF_X, (c.row - pr) / FALLOFF_Y);
        const x = clamp((n - n0) / (1 - n0), 0, 1);
        const blend = pk.strength * Math.exp(-(x * x) / (2 * FALLOFF_SIGMA * FALLOFF_SIGMA)) * LEVELS;
        const level = Math.round(blend);
        if (level !== c.level) {
          c.level = level;
          c.el.style.fontVariationSettings = VARIATIONS[level];
        }
        if (Math.abs(blend - c.blend) > 0.01) {
          c.blend = blend;
          const lo = Math.floor(blend);
          const em = this.levelEm[lo] + (this.levelEm[Math.min(lo + 1, LEVELS)] - this.levelEm[lo]) * (blend - lo);
          const drawn = this.levelEm[level];
          const margin = ((em - drawn) / 2) * l.fontSize;
          c.el.style.margin = margin ? `0 ${margin.toFixed(3)}px` : '';
          c.el.style.transform = margin ? `scaleX(${(em / drawn).toFixed(5)})` : '';
        }
      }

      // 3. Colour wave, letter by letter: across each band the hue runs through the ripple's slice from
      // leading to trailing edge. Overlapping bands mix their hues as vectors, weighted towards the
      // stronger one, so crossings blend instead of cutting over. Idle once the last ripple has passed.
      if (!this.ripples.length && !this.tinted) return;
      this.tinted = false;
      for (const g of this.glyphEls) {
        let k = 0;
        let hx = 0;
        let hy = 0;
        for (const rp of this.ripples) {
          const d = Math.hypot((g.c - rp.c) * unitW, (g.row - rp.r) * unitH);
          const off = (d - (secs - rp.start) * speed) / width;
          const s = 1 - smoothstep(RIPPLE.fade, 1, Math.abs(off));
          if (s === 0) continue;
          const h = (rp.hue + (rp.span * (1 - off)) / 2) * DEG;
          hx += s * s * Math.cos(h);
          hy += s * s * Math.sin(h);
          k = Math.max(k, s);
        }
        const hue = Math.round(Math.atan2(hy, hx) / DEG / HUE_STEP);
        const color = PALETTE[((hue % HUES) + HUES) % HUES][Math.round(k * COLOR_STEPS)];
        if (color) this.tinted = true;
        if (color !== g.color) {
          g.color = color;
          g.el.style.color = color;
        }
      }
    };
    frame.update(this.loop, true);
    this.destroyRef.onDestroy(() => this.loop && cancelFrame(this.loop));
  }
}

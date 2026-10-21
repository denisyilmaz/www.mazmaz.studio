import { TestBed } from '@angular/core/testing';
import { ComingSoon } from './coming-soon';

describe('ComingSoon', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ComingSoon] }).compileComponents();
  });

  it('renders a single accessible heading reading mazmaz', () => {
    const fixture = TestBed.createComponent(ComingSoon);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const visible = Array.from(el.querySelectorAll('h1 > span:not([aria-hidden="true"])'));
    expect(visible.map((s) => s.textContent?.trim()).join('')).toBe('mazmaz');
    expect(el.textContent).toContain('coming soon');
  });
});

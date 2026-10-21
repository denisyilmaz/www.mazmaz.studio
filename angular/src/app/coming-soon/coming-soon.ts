import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MazGrid } from '../maz-grid/maz-grid';

@Component({
  selector: 'app-coming-soon',
  imports: [MazGrid],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './coming-soon.html',
})
export class ComingSoon {}

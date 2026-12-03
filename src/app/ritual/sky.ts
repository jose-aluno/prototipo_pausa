import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'div[pausaSky]',
  templateUrl: './sky.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'sky', 'aria-hidden': 'true' },
})
export class Sky {}

import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon } from './icon';

@Component({
  selector: 'div[pausaSuccess]',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'success' },
  template: `
    <div class="success-mark"><span pausaIcon="check"></span></div>
    <h1 class="title center" [id]="headingId()">{{ title() }}</h1>
    <p class="lead center">{{ text() }}</p>
  `,
})
export class Success {
  readonly title = input.required<string>({ alias: 'pausaSuccess' });
  readonly text = input.required<string>();
  readonly headingId = input('');
}

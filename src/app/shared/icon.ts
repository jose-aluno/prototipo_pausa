import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from './icon-name';

@Component({
  selector: 'span[pausaIcon]',
  templateUrl: './icon.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ic' },
})
export class Icon {
  readonly name = input.required<IconName>({ alias: 'pausaIcon' });
}

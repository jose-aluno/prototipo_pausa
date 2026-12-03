import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Icon } from './icon';

@Component({
  selector: 'header[pausaTopbar]',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'topbar' },
  template: `
    <button type="button" class="icon-btn" [attr.aria-label]="backLabel()" (click)="back.emit()">
      <span pausaIcon="arrowLeft"></span>
    </button>
    <span class="topbar-title">{{ title() }}</span><span></span>
  `,
})
export class Topbar {
  readonly title = input.required<string>({ alias: 'pausaTopbar' });
  readonly backLabel = input('Voltar ao início');
  readonly back = output<void>();
}

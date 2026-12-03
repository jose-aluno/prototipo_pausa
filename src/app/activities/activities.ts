import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { pausaData } from '../core/pausa-data';
import { PausaState } from '../core/pausa-state';
import { Icon } from '../shared/icon';

@Component({
  selector: 'pausa-activities',
  imports: [Icon],
  templateUrl: './activities.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'view view-pausas' },
})
export class Activities {
  protected readonly state = inject(PausaState);
  protected readonly activities = pausaData.activities;
}

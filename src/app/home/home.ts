import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PausaState } from '../core/pausa-state';
import { Icon } from '../shared/icon';

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

@Component({
  selector: 'pausa-home',
  imports: [Icon, RouterLink],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'view view-inicio' },
})
export class Home {
  protected readonly state = inject(PausaState);
  protected readonly greeting = this.getGreeting(new Date().getHours());
  protected readonly total = this.formatMinutes(
    this.state.minutes.reduce((sum: number, value) => sum + value, 0),
  );
  protected readonly bars = this.state.minutes.map((minutes, index) => ({
    minutes,
    height: Math.round((minutes / Math.max(...this.state.minutes)) * 100),
    label: index === 6 ? 'Hoje' : DAYS[(new Date().getDay() + index + 1) % 7],
  }));

  private getGreeting(hour: number): string {
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  private formatMinutes(total: number): string {
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    return hours ? `${hours}h ${String(minutes).padStart(2, '0')}min` : `${minutes} min`;
  }
}

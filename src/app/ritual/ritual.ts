import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { pausaData } from '../core/pausa-data';
import { PausaState } from '../core/pausa-state';
import { Breathing } from '../shared/breathing';
import { Icon } from '../shared/icon';
import { Topbar } from '../shared/topbar';
import { Sky } from './sky';

type Phase = 'choose' | 'active' | 'end';
type RitualOption = (typeof pausaData.ritual)[number];

@Component({
  selector: 'pausa-ritual',
  imports: [RouterLink, Breathing, Icon, Sky, Topbar],
  templateUrl: './ritual.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'view view-ritual' },
})
export class Ritual {
  protected readonly state = inject(PausaState);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly options = pausaData.ritual;
  protected readonly choice = signal<RitualOption>(this.options[0]);
  protected readonly phase = signal<Phase>('choose');

  protected goHome(): void {
    void this.router.navigate(['/inicio']);
  }

  protected goTo(phase: Phase): void {
    this.phase.set(phase);
    this.host.nativeElement.closest('main')?.scrollTo(0, 0);
  }

  protected complete(): void {
    this.state.completePause();
    this.goTo('end');
  }
}

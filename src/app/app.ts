import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, timer } from 'rxjs';
import { ActivityDialog } from './activities/activity-dialog';
import { PausaState } from './core/pausa-state';
import { Icon } from './shared/icon';
import { IconName } from './shared/icon-name';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, Icon, ActivityDialog],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly screen = viewChild.required<ElementRef<HTMLElement>>('screen');
  protected readonly state = inject(PausaState);
  protected readonly route = signal('inicio');
  protected readonly toast = signal('');
  protected readonly clock = signal('');
  protected readonly tabs: ReadonlyArray<{ route: string; label: string; icon: IconName }> = [
    { route: 'inicio', label: 'Início', icon: 'home' },
    { route: 'pausas', label: 'Pausas', icon: 'leaf' },
    { route: 'ritual', label: 'Ritual', icon: 'moon' },
  ];
  protected readonly guide = [
    { route: 'inicio', label: 'Início' },
    { route: 'sessao', label: 'Sessão com propósito' },
    { route: 'pausas', label: 'Microatividades' },
    { route: 'ritual', label: 'Ritual pré-sono' },
  ];
  private toastTimeout: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.toastTimeout));
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.state.activeActivity.set(null);
        this.route.set(
          this.router.routerState.snapshot.root.firstChild?.routeConfig?.path ?? 'inicio',
        );
        afterNextRender(
          () => {
            const screen = this.screen().nativeElement;
            screen.scrollTop = 0;
            screen.focus({ preventScroll: true });
          },
          { injector: this.injector },
        );
      });

    this.updateClock();
    timer(20_000, 20_000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.updateClock());
  }

  protected resetDemo(): void {
    this.state.reset();
    void this.router.navigate(['/inicio']);
    this.toast.set('Demonstração reiniciada');
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.toast.set(''), 2700);
  }

  protected closeActivity(): void {
    const trigger = this.state.activeActivity()?.trigger;
    this.state.activeActivity.set(null);
    afterNextRender(() => trigger?.focus({ preventScroll: true }), { injector: this.injector });
  }

  private updateClock(): void {
    const now = new Date();
    this.clock.set(`${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`);
  }
}

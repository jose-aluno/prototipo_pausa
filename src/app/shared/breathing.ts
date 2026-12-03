import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, timer } from 'rxjs';
import { countdown } from './countdown';

@Component({
  selector: 'pausa-breathing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="breath">
      <div class="breath-stage">
        <div
          class="breath-orb"
          [style.transition-duration.s]="animationDuration()"
          [style.transform]="'scale(' + orbScale() + ')'"
        >
          <div class="breath-core"></div>
        </div>
      </div>
      <p class="breath-label" aria-live="polite">{{ label() }}</p>
      <p class="breath-count">{{ description() }}</p>
    </div>
  `,
})
export class Breathing implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  readonly inhale = input(4);
  readonly exhale = input(4);
  readonly rounds = input(4);
  readonly autoStart = input(false);
  readonly started = signal(false);
  private readonly remaining = signal<number | null>(null);
  private readonly cycleDuration = computed(() => this.inhale() + this.exhale());
  private readonly total = computed(() => this.cycleDuration() * this.rounds());
  private readonly elapsed = computed(() => this.total() - (this.remaining() ?? this.total()));
  private readonly progress = computed(() => this.elapsed() % this.cycleDuration());
  private readonly isInhaling = computed(() => this.progress() < this.inhale());
  private readonly finished = computed(() => this.remaining() === 0);
  protected readonly label = computed(() => {
    if (this.finished()) return 'Muito bem.';
    if (this.remaining() === null) return 'Pronto para começar?';
    return this.isInhaling() ? 'Inspire' : 'Solte o ar';
  });
  protected readonly description = computed(() => {
    if (this.finished()) return 'Respiração concluída';
    if (this.remaining() === null) {
      const duration =
        this.total() < 60
          ? `${this.total()} segundos`
          : `cerca de ${Math.round(this.total() / 60)} min`;
      return `${this.rounds()} ciclos · ${duration}`;
    }
    const time = (this.isInhaling() ? this.inhale() : this.cycleDuration()) - this.progress();
    const round = Math.floor(this.elapsed() / this.cycleDuration()) + 1;
    return `${time} · ciclo ${round} de ${this.rounds()}`;
  });
  protected readonly orbScale = computed(() => {
    if (this.finished()) return 0.7;
    return this.remaining() !== null && this.isInhaling() ? 1 : 0.6;
  });
  protected readonly animationDuration = computed(() => {
    if (this.finished()) return 1.2;
    return this.isInhaling() ? this.inhale() : this.exhale();
  });

  ngOnInit(): void {
    if (this.autoStart()) this.start(900);
  }

  start(delay = 0): void {
    if (this.started()) return;
    this.started.set(true);
    timer(delay)
      .pipe(
        switchMap(() => countdown(this.total())),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((remaining) => this.remaining.set(remaining));
  }
}

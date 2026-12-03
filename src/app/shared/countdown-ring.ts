import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  OnInit,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { countdown, formatCountdown } from './countdown';

@Component({
  selector: 'pausa-countdown-ring',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ring" role="timer" aria-label="Tempo da pausa">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="ring-track" cx="60" cy="60" r="52" />
        <circle
          class="ring-bar"
          cx="60"
          cy="60"
          r="52"
          transform="rotate(-90 60 60)"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="circumference * (1 - remaining() / seconds())"
        />
      </svg>
      <div class="ring-text">
        <strong>{{ remaining() ? formatCountdown(remaining()) : 'Pronto' }}</strong>
        <span>{{ remaining() ? 'restante' : 'pode concluir' }}</span>
      </div>
    </div>
  `,
})
export class CountdownRing implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  readonly seconds = input.required<number>();
  readonly done = output<void>();
  protected readonly remaining = signal(0);
  protected readonly circumference = 2 * Math.PI * 52;
  protected readonly formatCountdown = formatCountdown;

  ngOnInit(): void {
    this.remaining.set(this.seconds());
    countdown(this.seconds())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((remaining) => {
        this.remaining.set(remaining);
        if (!remaining) this.done.emit();
      });
  }
}

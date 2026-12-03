import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { pausaData } from '../core/pausa-data';
import { PausaState } from '../core/pausa-state';
import { countdown, formatCountdown } from '../shared/countdown';
import { CountdownRing } from '../shared/countdown-ring';
import { Icon } from '../shared/icon';
import { Success } from '../shared/success';
import { Topbar } from '../shared/topbar';

type Step = 'intent' | 'setup' | 'toll' | 'done' | 'open' | 'reflect';
type Intent = (typeof pausaData.intents)[number];
type Network = (typeof pausaData.networks)[number];
type Answer = (typeof pausaData.answers)[number];

const STAGE_OF: Record<Step, number> = {
  intent: 0,
  setup: 1,
  toll: 2,
  done: 2,
  open: 3,
  reflect: 3,
};

@Component({
  selector: 'pausa-session',
  imports: [RouterLink, Icon, Topbar, Success, CountdownRing],
  templateUrl: './session.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'view view-sessao' },
})
export class Session {
  private readonly state = inject(PausaState);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly otherInput = viewChild<ElementRef<HTMLInputElement>>('otherInput');
  private sessionTimer?: Subscription;

  protected readonly data = pausaData;
  protected readonly stages = ['Intenção', 'Rede e tempo', 'Pausa', 'Reflexão'];
  protected readonly step = signal<Step>('intent');
  protected readonly stage = computed(() => STAGE_OF[this.step()]);
  protected readonly intent = signal<Intent | null>(null);
  protected readonly other = signal('');
  protected readonly network = signal<Network | null>(null);
  protected readonly duration = signal<number | null>(null);
  protected readonly answer = signal<Answer | null>(null);
  protected readonly tollIndex = signal(0);
  protected readonly tollReady = signal(false);
  protected readonly timeLeft = signal(0);
  protected readonly formatCountdown = formatCountdown;
  protected readonly toll = computed(() => pausaData.toll[this.tollIndex()]);
  protected readonly intentText = computed(() =>
    this.intent()?.id === 'outro'
      ? this.other().trim() || 'Outro motivo'
      : (this.intent()?.label ?? ''),
  );

  protected goHome(): void {
    void this.router.navigate(['/inicio']);
  }

  protected selectIntent(intent: Intent): void {
    this.intent.set(intent);
    if (intent.id === 'outro') {
      afterNextRender(() => this.otherInput()?.nativeElement.focus(), { injector: this.injector });
    }
  }

  protected goTo(step: Step): void {
    this.sessionTimer?.unsubscribe();
    this.step.set(step);
    this.scrollToTop();
  }

  protected swapToll(): void {
    this.tollIndex.update((index) => (index + 1) % pausaData.toll.length);
    this.tollReady.set(false);
    this.scrollToTop();
  }

  protected completeToll(): void {
    this.state.completePause();
    this.goTo('done');
  }

  protected startSession(): void {
    const duration = this.duration();
    if (!duration) return;

    this.goTo('open');
    this.timeLeft.set(duration * 60);
    this.sessionTimer = countdown(this.timeLeft())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((remaining) => {
        this.timeLeft.set(remaining);
        if (!remaining) this.goTo('reflect');
      });
  }

  private scrollToTop(): void {
    this.host.nativeElement.closest('main')?.scrollTo(0, 0);
  }
}

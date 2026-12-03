import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Activity } from '../core/pausa-data';
import { PausaState } from '../core/pausa-state';
import { Breathing } from '../shared/breathing';
import { Icon } from '../shared/icon';
import { Success } from '../shared/success';

@Component({
  selector: 'pausa-activity-dialog',
  imports: [Breathing, Icon, Success],
  templateUrl: './activity-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityDialog {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly state = inject(PausaState);
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  readonly activity = input.required<Activity>();
  readonly dismissed = output<void>();
  protected readonly completed = signal(false);
  protected readonly quizAnswer = signal<number | null>(null);
  protected readonly message = signal('');

  constructor() {
    afterNextRender(() => this.panel().nativeElement.focus({ preventScroll: true }));
  }

  protected complete(): void {
    if (this.completed()) return;
    this.state.completePause(this.activity().id);
    this.completed.set(true);
    afterNextRender(
      () => {
        const panel = this.panel().nativeElement;
        panel.scrollTop = 0;
        panel.focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }

  protected handleKey(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.dismissed.emit();
      return;
    }
    if (event.key !== 'Tab') return;

    const panel = this.panel().nativeElement;
    const buttons = panel.querySelectorAll<HTMLButtonElement>(
      'button:not([disabled]):not([hidden])',
    );
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    const focused = this.document.activeElement;

    if (!panel.contains(focused)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    } else if (event.shiftKey && (focused === panel || focused === first)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && focused === last) {
      event.preventDefault();
      first?.focus();
    }
  }
}

import { Injectable, signal } from '@angular/core';
import { Activity } from './pausa-data';

const INITIAL_PAUSES = 12;

@Injectable({ providedIn: 'root' })
export class PausaState {
  readonly userName = 'Lucas';
  readonly minutes = [12, 18, 9, 20, 15, 16, 12] as const;
  private readonly pauseCount = signal(INITIAL_PAUSES);
  private readonly completed = signal<ReadonlySet<Activity['id']>>(new Set());
  readonly pauses = this.pauseCount.asReadonly();
  readonly completedActivities = this.completed.asReadonly();
  readonly activeActivity = signal<{ activity: Activity; trigger: HTMLButtonElement } | null>(null);

  completePause(activityId?: Activity['id']): void {
    this.pauseCount.update((count) => count + 1);
    if (activityId) {
      this.completed.update((ids) => new Set([...ids, activityId]));
    }
  }

  reset(): void {
    this.pauseCount.set(INITIAL_PAUSES);
    this.completed.set(new Set());
  }
}

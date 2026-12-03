import { defer, distinctUntilChanged, map, takeWhile, timer } from 'rxjs';

export function countdown(seconds: number) {
  return defer(() => {
    const endsAt = Date.now() + seconds * 1000;
    return timer(0, 1000).pipe(
      map(() => Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))),
      distinctUntilChanged(),
      takeWhile((remaining) => remaining > 0, true),
    );
  });
}

export function formatCountdown(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

import { afterRenderEffect, Component, DestroyRef, ElementRef, inject, input } from '@angular/core';
import { mountDiceSimulation } from './dice.js';
import { diceFace } from './dice-face.js';

@Component({
  selector: 'dice-simulation',
  templateUrl: './dice.component.html',
})
export class DiceSimulation {
  readonly active = input(false);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let chart: ReturnType<typeof mountDiceSimulation> | undefined;
    afterRenderEffect(() => {
      if (!this.active()) return;
      chart ??= mountDiceSimulation(host, diceFace);
      chart.show();
    });
    inject(DestroyRef).onDestroy(() => chart?.destroy());
  }
}

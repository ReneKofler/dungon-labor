import {
  afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { mountBoard } from './board.js';
import { ExpeditionSetup, type Slot } from './setup';
import { BalancingSimulation } from './simulation';
import { DiceSimulation } from './dice.component';
import { Installation } from './installation';

@Component({
  selector: 'expedition-view',
  imports: [RouterLink, RouterLinkActive, ExpeditionSetup, BalancingSimulation, DiceSimulation],
  templateUrl: './expedition.html',
})
export class Expedition {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly play = viewChild.required<ElementRef<HTMLElement>>('play');
  private readonly segments = toSignal(this.route.url, { requireSync: true });
  protected readonly page = computed(() => {
    const path = this.segments()[0]?.path;
    return path === 'simulation' ? 'sim' : path === 'wuerfel' ? 'dice' : 'play';
  });
  protected readonly inProgress = signal(false);
  protected readonly installation = inject(Installation);
  private board?: ReturnType<typeof mountBoard>;

  constructor() {
    this.destroyRef.onDestroy(() => this.board?.destroy());

    afterNextRender(() => {
      this.board = mountBoard(this.play().nativeElement, (running: boolean) => this.inProgress.set(running));
      this.route.url.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
        requestAnimationFrame(() => { if (!this.destroyRef.destroyed && this.page() === 'play') this.board?.show(); });
      });
    });
  }

  protected startGame(slots: Slot[]) {
    this.board?.start(slots);
  }
}

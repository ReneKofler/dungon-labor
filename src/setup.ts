import { Component, computed, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BOT_STRATEGIES, HEROES, PLAYER_COUNTS, RANDOM_HERO, lootCounts, roomCounts, skill } from './engine.js';

export interface Slot {
  hero: string;
  bot: boolean;
  strategy: string;
}

@Component({
  selector: 'expedition-setup',
  imports: [RouterLink],
  host: { id: 'setup' },
  templateUrl: './setup.html',
})
export class ExpeditionSetup {
  readonly start = output<Slot[]>();
  protected readonly counts = PLAYER_COUNTS;
  protected readonly heroes = HEROES;
  protected readonly strategies = Object.entries(BOT_STRATEGIES);
  protected readonly randomHero = RANDOM_HERO;
  protected readonly slots = signal<Slot[]>(Array.from({ length: 4 }, (_, index) => ({
    hero: RANDOM_HERO, bot: index !== 0, strategy: 'random',
  })));
  protected readonly roster = computed(() => this.slots().map(slot => ({
    ...slot,
    character: HEROES.find(hero => hero.id === slot.hero),
  })));
  protected readonly loot = computed(() => lootCounts(this.slots().length));
  protected readonly rooms = computed(() => roomCounts(this.slots().length));
  protected readonly skill = (id: string) => skill(id)!;
  protected readonly activeSlot = signal(0);
  protected readonly selectedHero = computed(() => this.slots()[this.activeSlot()]?.hero);
  protected readonly reservedHeroes = computed(() => new Set(
    this.slots().filter((_, index) => index !== this.activeSlot()).map(slot => slot.hero),
  ));

  protected openHeroPicker(index: number, dialog: HTMLDialogElement) {
    this.activeSlot.set(index);
    dialog.showModal();
  }

  protected chooseHero(hero: string, dialog: HTMLDialogElement) {
    if (hero !== RANDOM_HERO && this.reservedHeroes().has(hero)) return;
    this.updateSlot(this.activeSlot(), { hero });
    dialog.close();
  }


  protected setCount(count: number) {
    const current = this.slots().slice(0, count);
    const added = Array.from({ length: count - current.length }, () => ({ hero: RANDOM_HERO, bot: true, strategy: 'random' }));
    this.slots.set([...current, ...added]);
  }

  protected updateSlot(index: number, patch: Partial<Slot>) {
    this.slots.update(slots => slots.map((slot, position) => position === index ? { ...slot, ...patch } : slot));
  }
}

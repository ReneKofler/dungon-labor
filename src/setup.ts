import { Component, computed, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HEROES, PLAYER_COUNTS, lootCounts, roomCounts, skill } from './engine.js';

export interface Slot {
  hero: string;
  bot: boolean;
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
  protected readonly slots = signal<Slot[]>(HEROES.slice(0, 4).map((hero, index) => ({
    hero: hero.id, bot: index !== 0,
  })));
  protected readonly roster = computed(() => this.slots().map(slot => ({
    ...slot,
    character: HEROES.find(hero => hero.id === slot.hero)!,
    choices: HEROES.filter(hero => hero.id === slot.hero || !this.slots().some(other => other.hero === hero.id)),
  })));
  protected readonly loot = computed(() => lootCounts(this.slots().length));
  protected readonly rooms = computed(() => roomCounts(this.slots().length));
  protected readonly skill = (id: string) => skill(id)!;

  protected setCount(count: number) {
    const current = this.slots().slice(0, count);
    const available = HEROES.filter(hero => !current.some(slot => slot.hero === hero.id));
    const added = available.slice(0, count - current.length).map(hero => ({ hero: hero.id, bot: true }));
    this.slots.set([...current, ...added]);
  }

  protected updateSlot(index: number, patch: Partial<Slot>) {
    this.slots.update(slots => slots.map((slot, position) => position === index ? { ...slot, ...patch } : slot));
  }
}

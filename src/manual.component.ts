import { Component, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DRAGON, HEROES, MONSTERS, MONSTER_COPIES, PLAYER_COUNTS, lootCounts, monsterCards,
  monsterLoot, roomCounts, roomDeck, dragonChance, skill, tileCounts } from './engine.js';
import { Installation } from './installation';
import { mountSkillDialog } from './skill-dialog.js';

@Component({
  imports: [RouterLink],
  host: { class: 'manual' },
  templateUrl: './manual.component.html',
})
export class Manual {
  protected readonly installation = inject(Installation);
  protected readonly counts = PLAYER_COUNTS;
  protected readonly heroes = HEROES;
  protected readonly enemies = [DRAGON, ...MONSTERS];
  protected readonly count = signal(4);
  protected readonly copies = (enemy: typeof DRAGON) => enemy.id === DRAGON.id ? 1 : MONSTER_COPIES(enemy);
  protected readonly skill = (id: string) => skill(id)!;
  protected readonly lootTable = PLAYER_COUNTS.map(count => ({ count, ...lootCounts(count) }));
  private readonly cards = computed(() => monsterCards(this.count()));

  protected readonly pools = computed(() => {
    const rooms = roomCounts(this.count());
    const tiles = tileCounts(this.count());
    const strong = this.cards().filter(card => card.difficulty >= 11).length;
    const weak = this.cards().filter(card => card.difficulty <= 5).length;
    return {
      total: Object.values(tiles).reduce((sum, n) => sum + n, 0),
      roomCount: tiles.room,
      dragonOdds: dragonChance({ roomPool: roomDeck(() => 0, this.count()), rooms: 0, roomTotal: tiles.room, bossPlaced: false })
        .toLocaleString('de-DE', { style: 'percent', maximumFractionDigits: 2 }),
      tiles: [['Räume', tiles.room], ['Heilquellen', tiles.fountain], ['Portale', tiles.portal],
        ['Gerade Gänge', tiles.straight], ['Kurven', tiles.corner], ['Dreifachkreuzungen', tiles.tee],
        ['Vierfachkreuzungen', tiles.cross], ['Fünffachkreuzungen', tiles.star], ['Sechsfachkreuzungen', tiles.hex]],
      rooms: [['Drache (15)', rooms.boss], ['Monster (11–14)', strong], ['Monster (7–10)', this.cards().length - strong - weak],
        ['Schwache Gegner (3–5)', weak],
        ['Schatztruhen', rooms.chest], ['Heiltränke', rooms.potion], ['Runen', rooms.rune], ['Teleportationsschriftrollen', rooms.scroll]],
    };
  });

  protected readonly lootByEnemy = computed(() => MONSTERS.map(enemy => {
    const groups = new Map<string, number>();
    for (const card of this.cards().filter(card => card.monsterId === enemy.id)) {
      const item = monsterLoot(card, this.count());
      const label = item.icon + ' ' + item.name + ('bonus' in item ? ' +' + item.bonus : '');
      groups.set(label, (groups.get(label) ?? 0) + 1);
    }
    return {
      name: `${enemy.name} (${enemy.difficulty})`,
      loot: [...groups].map(([label, amount]) => `${amount}× ${label}`).join(' · '),
    };
  }));

  constructor() {
    const root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => mountSkillDialog(root));
  }
}

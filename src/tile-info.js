import {DRAGON, ITEMS, TYPES, WEAPONS, maxHealth, inventoryLimit, monster, monsterLoot,
  combatTarget, runePower, canOpenChest, bestGroundWeapon, isInventoryItem, objectCount, has, moves} from './engine.js';

export const directionLabels = ['Nordost', 'Ost', 'Südost', 'Südwest', 'West', 'Nordwest'];

// Use the same content for the map button, its accessible name and its dialog.
export function tileSymbol(tile) {
  if (!tile) return {name:'Unerforschtes Feld', icon:'?'};
  if (tile.item === 'monster') return monster(tile);
  if (tile.item === 'boss') return DRAGON;
  if (tile.item !== 'empty') return ITEMS[tile.item];
  if (tile.groundWeapons?.length) {
    const weapon = WEAPONS[Math.max(...tile.groundWeapons)];
    return {name:tile.groundWeapons.length > 1 ? 'Abgelegte Waffen' : weapon.name, icon:weapon.icon};
  }
  if (tile.type === 'portal') return {name:'Portal ' + tile.portalNumber, icon:'🌀'};
  if (tile.type === 'room') return tile.drawn ? {name:'Leerer Raum', icon:TYPES.room.icon} : {name:'Raum mit verdeckter Begegnung', icon:'?'};
  return TYPES[tile.type];
}

export function tileDetails(game, pos) {
  const tile = game.map[pos];
  const player = game.players[game.turn];
  const symbol = tileSymbol(tile);
  const facts = [];
  let description, art = symbol.art;
  if (!tile) {
    // Never inspect the shuffled decks to preview unexplored spaces.
    description = 'Erst beim Betreten wird ein neues Plättchen aufgedeckt.';
  } else if (tile.item === 'monster' || tile.item === 'boss') {
    const boss = tile.item === 'boss';
    description = boss
      ? 'Ein Sieg beendet die Expedition. Der höchste Truhenwert entscheidet, wer gewinnt.'
      : 'Beim Betreten beginnt ein Kampf mit Würfeln. Danach endet der Zug.';
    facts.push(['Kampfwert', tile.difficulty]);
    if (!game.over) facts.push(['Sieg für ' + player.name, 'ab ' + combatTarget(player, tile.difficulty) + ' inkl. Boni']);
    if (boss) facts.push(['Belohnung', 'Rubintruhe (+1,5)']);
    else {
      const loot = monsterLoot(tile, game.players.length);
      facts.push(['Beute', loot.name + (loot.bonus ? ' (+' + loot.bonus + ')' : '')]);
    }
  } else if (tile.item === 'chest') {
    art = 'chest';
    description = 'Mit einem Schlüssel öffnet sich die Truhe beim Betreten automatisch. Das beendet den Zug. Ohne Schlüssel bleibt sie verschlossen.';
    if (has(player,'lockpick')) {
      facts.push(['Dietrich', player.lockpickUsed ? 'Verbraucht' : 'Verfügbar']);
      if (player.keys === 0 && canOpenChest(player)) {
        description = 'Kael öffnet die Truhe beim Betreten automatisch mit dem Dietrich. Das beendet den Zug.';
      }
    }
    facts.push(['Truhenwert', has(player,'treasure') ? '2 mit Schatzgespür' : '1'], ['Schlüssel von ' + player.name, player.keys]);
  } else if (isInventoryItem(tile.item)) {
    const descriptions = {
      potion: 'Ein Heiltrank stellt im eigenen Zug einen Lebenspunkt wieder her.',
      rune: 'Eine Rune erhöht das Kampfergebnis nach dem Wurf um ' + runePower(player) + '.',
      scroll: 'Die Schriftrolle teleportiert dich einmalig ohne Ausdauerkosten zum Feld eines anderen Helden.',
    };
    description = descriptions[tile.item] + ' Die Aufnahme beendet den Zug.';
    facts.push(['Freie Plätze bei ' + player.name, inventoryLimit(player) - objectCount(player)]);
  } else if (tile.groundWeapons?.length) {
    description = 'Jede Waffe erhöht den Kampfwurf. Du kannst zwei tragen. Nimmst du eine bessere Waffe auf, endet dein Zug.';
    const best = bestGroundWeapon(player, tile);
    facts.push(['Am Boden', tile.groundWeapons.map(n => WEAPONS[n].name + ' (+' + n + ')').join(', ')],
      ['Für ' + player.name, best ? WEAPONS[best].name + ' verfügbar' : 'Keine Verbesserung']);
  } else if (tile.type === 'portal') {
    const targets = game.portals.filter(p => p !== pos).map(p => 'Portal ' + game.map[p].portalNumber);
    description = 'Von hier kannst du für 1 Ausdauer zu einem anderen entdeckten Portal reisen.';
    facts.push(['Reiseziele', targets.join(', ') || 'Noch kein weiteres Portal entdeckt']);
  } else if (tile.type === 'fountain') {
    art = 'fountain';
    description = 'Heile dich freiwillig auf ' + maxHealth(player) + ' Lebenspunkte und beende deinen Zug oder ziehe weiter.';
  } else if (tile.type === 'camp') {
    description = 'Hier beginnt die Expedition. Wer ohnmächtig wird, kehrt ins Lager zurück.';
  } else if (tile.type === 'room') {
    description = tile.drawn ? 'Hier gibt es keine Begegnung und keine Beute mehr.' : 'Die Begegnung wird beim ersten Betreten bestimmt.';
  } else {
    description = 'Die hellen Wege verbinden dieses Feld mit seinen Nachbarn.';
  }
  if (tile) {
    const occupants = game.players.filter(p => p.pos === pos).map(p => p.name);
    if (occupants.length) facts.push(['Auf dem Feld', occupants.join(', ')]);
    const exits = moves(game, pos, null).filter(m => !m.portal).map(m => directionLabels[m.d]);
    facts.push(['Offene Wege', exits.join(', ') || 'Keine']);
  }
  return {...symbol, art, description, facts};
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame} from './engine.js';
import {tileDetails} from './tile-info.js';

const start = () => createGame([{hero:'garron'}, {hero:'lyra'}], 42);
const room = {type:'room', doors:[1,4], drawn:true, item:'empty'};

test('Feldinfo zeigt feste Beute und berücksichtigt Kampfeswille ohne den Spielstand zu ändern', () => {
  const game = start();
  game.map['1,0'] = {...room, item:'monster', monsterId:'minotaur', difficulty:13, lootBonus:2};
  const before = structuredClone(game);
  const info = tileDetails(game, '1,0');
  assert.equal(info.name, 'Aschenminotaurus');
  const facts = Object.fromEntries(info.facts);
  assert.equal(facts.Beute, 'Schwert (+2)');
  assert.match(facts['Sieg für Garron'], /ab 14/);
  assert.deepEqual(game, before);
  game.turn = 1;
  assert.match(Object.fromEntries(tileDetails(game, '1,0').facts)['Sieg für Lyra'], /ab 13/);
});

test('Unbekannte Felder geben nichts über die nächsten Karten preis', () => {
  const game = start();
  const info = tileDetails(game, '1,0');
  game.tilePool.reverse();
  game.roomPool.reverse();
  assert.equal(info.icon, '?');
  assert.deepEqual(info.facts, []);
  assert.deepEqual(tileDetails(game, '1,0'), info);
});

test('Nach dem Kampf zeigt die Feldinfo nur die zurückgelassenen Waffen', () => {
  const game = start();
  game.map['1,0'] = {...room, difficulty:13, monsterId:'minotaur', groundWeapons:[1,2]};
  const facts = Object.fromEntries(tileDetails(game, '1,0').facts);
  assert.equal(facts['Am Boden'], 'Dolch (+1), Schwert (+2)');
  assert.equal(facts.Kampfwert, undefined);
  assert.equal(facts['Für Garron'], 'Schwert verfügbar');
});

test('Portalziele, Bewohner und direkt begehbare Wege sind getrennt aufgeführt', () => {
  const game = start();
  game.portals = ['1,0', '3,0'];
  game.map['1,0'] = {...room, type:'portal', portalNumber:1};
  game.map['2,0'] = {...room, doors:[1]};
  game.map['3,0'] = {...room, type:'portal', portalNumber:2};
  game.players[1].pos = '1,0';
  const facts = Object.fromEntries(tileDetails(game, '1,0').facts);
  assert.equal(facts.Reiseziele, 'Portal 2');
  assert.equal(facts['Auf dem Feld'], 'Lyra');
  assert.equal(facts['Offene Wege'], 'West');
});

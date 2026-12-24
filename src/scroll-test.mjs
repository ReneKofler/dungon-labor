import test from 'node:test';
import assert from 'node:assert/strict';
import { botAction, createGame, objectCount, scrollAction, scrollDestinations, step } from './engine.js';

const random = () => 0.99;
const tile = (type, doors = [], properties = {}) => ({ type, doors, item: 'empty', ...properties });

function setup(bot = false) {
  const game = createGame([{ hero: 'garron', bot }, { hero: 'doran', bot: true }], 42);
  game.visual = true;
  return { game, player: game.players[0] };
}

test('Schriftrollen werden in Räumen aufgedeckt und belegen einen Inventarplatz', () => {
  const { game, player } = setup();
  game.tilePool = ['room'];
  game.roomPool = [{ item: 'scroll', difficulty: 0 }];
  player.potions = 2;
  player.runes = 2;
  assert.equal(step(game, '1,0', random), true);
  assert.equal(step(game, 'place', random), true);
  assert.equal(game.map['1,0'].item, 'scroll');
  assert.equal(game.roomPool.length, 0);
  assert.equal(game.turn, 0);
  assert.equal(step(game, 'takeObject', random), false);
  player.hp = 4;
  assert.equal(step(game, 'drink', random), true);
  assert.equal(step(game, 'takeObject', random), true);
  assert.equal(player.scrolls, 1);
  assert.equal(objectCount(player), 4);
  assert.equal(game.map['1,0'].item, 'empty');
  assert.equal(game.turn, 1);
});

test('Eine Schriftrolle wird nur bei einem erlaubten Sprung verbraucht', () => {
  const { game, player } = setup();
  player.scrolls = 1;
  game.map['5,0'] = tile('straight');
  game.map['6,0'] = tile('room', [], { drawn: false });
  game.map['7,0'] = tile('room', [], { drawn: true, item: 'monster' });
  game.map['8,0'] = tile('room', [], { drawn: true, item: 'boss' });
  game.players[1].pos = '5,0';
  assert.deepEqual(scrollDestinations(game), ['5,0']);
  for (const to of ['0,0', '6,0', '7,0', '8,0', '9,0', 'constructor']) {
    assert.equal(step(game, scrollAction(to), random), false);
    assert.equal(player.scrolls, 1);
  }
  game.pending = { kind: 'heal', to: player.pos };
  assert.equal(step(game, scrollAction('5,0'), random), false);
  game.pending = null;
  const energy = player.energy;
  assert.equal(step(game, scrollAction('5,0'), random), true);
  assert.equal(player.pos, '5,0');
  assert.equal(game.players[1].pos, '5,0');
  assert.equal(player.scrolls, 0);
  assert.equal(player.energy, energy);
  assert.equal(game.turn, 0);
  assert.equal(game.event.to, '5,0');
  assert.equal(game.event.scrollUsed, true);
  assert.equal(step(game, scrollAction('0,0'), random), false);
});

test('Bots können eine Schriftrolle auf dem Weg zum Drachen einsetzen', () => {
  const { game, player } = setup(true);
  player.scrolls = 1;
  player.weapon = 6;
  game.bossPlaced = true;
  game.map['10,0'] = tile('straight', [1]);
  game.players[1].pos = '10,0';
  game.map['11,0'] = tile('room', [4], { drawn: true, item: 'boss', difficulty: 15 });
  assert.equal(botAction(game, random), scrollAction('10,0'));
  assert.equal(step(game, scrollAction('10,0'), random), true);
  assert.equal(botAction(game, random), '11,0');
});

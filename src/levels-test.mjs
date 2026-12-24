import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, dragonChance, inventoryLimit, levelOf, maxHealth, step } from './engine.js';

const makeGame = () => createGame([{hero:'garron',bot:false},{hero:'doran',bot:false}],42);
const high = () => .99;

test('Siege gegen schwache Gegner geben EP ohne Beute, Levelboni und den roten Würfel', () => {
  const game = makeGame();
  game.visual = true;
  const player = game.players[0];
  const opponents = ['rat','bat','bat','bat','spider','spider','spider','spider','spider','rat'];
  const strengths = {rat:3,bat:4,spider:5};
  let total = 0;
  for (const [index, monsterId] of opponents.entries()) {
    const difficulty = strengths[monsterId];
    game.map['0,0'].doors = [1];
    player.pos = '0,0';
    game.map['1,0'] = {type:'room',doors:[4],drawn:true,item:'monster',monsterId,difficulty};
    assert.ok(step(game,'1,0',high));
    assert.ok(step(game,'resolve',high));
    total += difficulty;
    assert.equal(player.kills,index+1);
    assert.equal(player.experience,total);
    assert.equal(player.keys,0);
    assert.equal(player.weapon,0);
    assert.equal(game.event.loot,undefined);
    assert.equal(game.event.experience,difficulty);
    assert.equal(game.event.levelUp,total===15?2:total===40?3:undefined);
    assert.equal(game.event.combat.red,index===9?3:0);
    assert.equal(game.event.combat.sum,index===9?16:13);
    assert.equal(levelOf(player),total>=40?3:total>=15?2:1);
    assert.equal(maxHealth(player),total>=15?6:5);
    assert.equal(player.hp,maxHealth(player));
    assert.equal(inventoryLimit(player),total>=40?8:total>=15?6:4);
    assert.ok(step(game,'end',high));
    assert.equal(player.energy,total>=15?5:4);
  }
});

test('Die rechnerische Drachenchance steigt mit dem Erkundungsfortschritt', () => {
  const game = makeGame();
  const uniformChance=1/game.roomPool.length;
  assert.ok(dragonChance(game)<uniformChance);
  game.rooms=game.roomTotal;
  assert.equal(dragonChance(game),uniformChance);
});

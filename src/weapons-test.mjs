import {createGame,step,botAction,combatBonus,bestGroundWeapon,retreatDragon,createSimulationJob} from './engine.js';
import assert from 'node:assert/strict';
const g=createGame([{hero:'garron',bot:false},{hero:'doran',bot:true}],42), p=g.players[0], q=g.players[1], max=()=>.99;
g.visual=true;
function monster(pos,difficulty,lootBonus){
 g.map[pos]={type:'room',doors:[1,4],drawn:true,item:'monster',difficulty,lootBonus};
 assert.ok(step(g,pos,max)); let rolls=[.99,.99];assert.ok(step(g,'resolve',()=>rolls.shift()??.99));
 assert.equal(g.turn,1);assert.equal(p.energy,0);assert.ok(step(g,'end',max));assert.equal(g.turn,0);
}
monster('1,0',7,1);assert.deepEqual(p.weapons,[1]);assert.equal(p.weapon,1);
monster('2,0',9,2);assert.deepEqual(p.weapons,[2,1]);assert.equal(p.weapon,3);
monster('3,0',14,3);assert.deepEqual(p.weapons,[3,2]);assert.equal(p.weapon,5);assert.deepEqual(g.map['3,0'].groundWeapons,[1]);
monster('4,0',14,3);assert.deepEqual(p.weapons,[3,3]);assert.equal(p.weapon,6);assert.deepEqual(g.map['4,0'].groundWeapons,[2]);assert.equal(combatBonus(p),7);
monster('5,0',14,3);assert.deepEqual(p.weapons,[3,3]);assert.deepEqual(g.map['5,0'].groundWeapons,[3]);
assert.equal(bestGroundWeapon(p,g.map['5,0']),0);
assert.ok(step(g,'end',max));
q.pos='2,0';assert.ok(step(g,'3,0',max));assert.equal(g.pending.kind,'pickup');assert.equal(botAction(g,max),'pickup');assert.ok(step(g,'pickup',max));assert.equal(g.turn,0);assert.deepEqual(q.weapons,[1]);assert.equal(q.energy,0);assert.deepEqual(g.map['3,0'].groundWeapons,[]);
assert.ok(step(g,'end',max));assert.ok(step(g,'4,0',max));assert.equal(g.pending.kind,'pickup');assert.ok(step(g,'continue',max));assert.equal(g.turn,1);assert.equal(g.map['4,0'].groundWeapons[0],2);assert.ok(step(g,'pickup',max));assert.deepEqual(q.weapons,[2,1]);assert.equal(q.weapon,3);
assert.ok(step(g,'end',max));assert.ok(step(g,'5,0',max));assert.ok(step(g,'pickup',max));assert.deepEqual(q.weapons,[3,2]);assert.deepEqual(g.map['5,0'].groundWeapons,[1]);
console.log('Two weapon slots, axes +6, replaced weapon drop, voluntary pickup, skipped pickup, immediate turn end, and chain trade verified.');
const job=createSimulationJob(1000,4,2026,'balanced');let s=job.snapshot();
for(let i=0;i<500&&!s.done;i++){s=job.tick(5000);if(i%20===19||s.done)console.log(s.finished+'/1000 complete');}
assert.equal(s.finished,1000);console.log('All 1,000 simulations ended with dragon victory, mean rounds',s.avgRounds);

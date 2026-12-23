import assert from 'node:assert/strict';
import {createGame,step} from './engine.js';
function attack(a,b,difficulty=7,boss=false,init=()=>{}){
 const g=createGame([{hero:'mira',bot:false},{hero:'veyra',bot:false}],42);
 g.visual=true;g.map['1,0']={type:'room',doors:[1,4],drawn:true,item:boss?'boss':'monster',difficulty,lootBonus:0};g.bossPlaced=boss;
 const p=g.players[0];init(p);step(g,'1,0',()=>.99);
 let r=[(a-.5)/6,(b-.5)/6];step(g,'resolve',()=>r.shift()??.99);
 return {g,p};
}
{
 const {g,p}=attack(1,2);
 assert.deepEqual(g.event.combat.flip,{die:1,from:1,to:6});assert.equal(g.event.combat.sum,8);assert.equal(g.event.combat.win,true);assert.equal(p.keys,1);
}
{
 const {g}=attack(6,5);assert.equal(g.event.combat.flip,null);assert.equal(g.event.combat.sum,11);
}
{
 const {g}=attack(2,1);assert.deepEqual(g.event.combat.flip,{die:2,from:1,to:6});assert.equal(g.event.combat.win,true);
}
{
 const {g}=attack(1,6,15,true,p=>{p.weapon=4});assert.equal(g.over,true);assert.equal(g.event.combat.sum,16);
}
{
 const {g,p}=attack(2,5,12,false,p=>{p.runes=2});assert.equal(g.pending.combat.flip.from,2);assert.equal(g.pending.combat.sum,10);step(g,'rune',()=>.99);assert.equal(g.pending.combat.sum,11);step(g,'rune',()=>.99);assert.equal(g.event.combat.tie,true);assert.equal(p.hp,5);
}
console.log('Schicksalswende flips at most one die, only improves a roll, works on bosses and respects runes.');

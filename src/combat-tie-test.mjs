import assert from 'node:assert/strict';
import {createGame,step,botAction,HEROES,combatTarget} from './engine.js';
function setup(hero='doran',difficulty=7,boss=false){
 const g=createGame([{hero,bot:false},{hero:hero==='garron'?'lyra':'garron',bot:false}],42);
 g.visual=true;g.map['1,0']={type:'room',doors:[1,4],drawn:true,item:boss?'boss':'monster',difficulty,lootBonus:0};g.bossPlaced=boss;
 return {g,p:g.players[0]};
}
const roll=(a,b)=>{let rolls=[(a-.5)/6,(b-.5)/6];return ()=>rolls.shift()??.99};
function attack(g,a,b){assert.ok(step(g,'1,0',()=>.99));assert.ok(step(g,'resolve',roll(a,b)))}
{
 const {g,p}=setup();p.hp=2;p.armor=1;attack(g,3,4);
 assert.equal(p.hp,2);assert.equal(p.armor,1);assert.equal(p.pos,'0,0');assert.equal(p.keys,0);assert.equal(g.turn,1);assert.equal(g.map['1,0'].item,'monster');assert.equal(g.event.combat.tie,true);assert.equal(g.event.combat.win,false);
}
{
 const {g,p}=setup();attack(g,3,3);assert.equal(p.hp,4);assert.equal(g.event.combat.tie,false);assert.equal(p.keys,0);
}
{
 const {g,p}=setup();attack(g,4,4);assert.equal(p.keys,1);assert.equal(g.map['1,0'].item,'empty');assert.equal(g.event.combat.win,true);
}
{
 const {g,p}=setup();p.runes=1;attack(g,3,4);assert.equal(g.pending.kind,'combat');assert.equal(botAction(g,()=>.99),'rune');step(g,'rune',()=>.99);assert.equal(g.event.combat.win,true);assert.equal(p.runes,0);
}
{
 const {g,p}=setup('doran',15,true);p.weapon=2;attack(g,6,6);assert.equal(g.over,false);assert.equal(p.hp,5);assert.equal(g.event.combat.tie,true);assert.ok(g.event.dragonMove);assert.equal(g.turn,1);
}
{
 const h=HEROES.find(h=>h.skills.includes('tiebreak'));assert.ok(h);
 const {g,p}=setup(h.id);p.skills=['tiebreak'];assert.equal(combatTarget(p,7),7);attack(g,3,4);assert.equal(g.event.combat.win,true);assert.equal(g.event.combat.tie,false);assert.equal(p.keys,1);
 const result=setup(h.id,15,true);result.p.skills=['tiebreak'];result.p.weapon=3;attack(result.g,6,6);assert.equal(result.g.over,true);assert.equal(result.p.score,1.5);
}
console.log('Strict combat victories, harmless ties, runes, dragon escapes and tie ability passed.');

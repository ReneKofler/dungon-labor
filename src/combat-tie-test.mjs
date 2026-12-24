import assert from 'node:assert/strict';
import {createGame,step,botAction,HEROES,combatTarget,respawnAction,respawnDestinations} from './engine.js';
function setup(hero='doran',difficulty=7,boss=false){
 const g=createGame([{hero,bot:false},{hero:hero==='garron'?'lyra':'garron',bot:false}],42);
 g.visual=true;g.map['1,0']={type:'room',doors:[1,4],drawn:true,item:boss?'boss':'monster',difficulty,lootBonus:0};g.bossPlaced=boss;
 return {g,p:g.players[0]};
}
const roll=(a,b)=>{let rolls=[(a-.5)/6,(b-.5)/6];return ()=>rolls.shift()??.99};
function attack(g,a,b){assert.ok(step(g,'1,0',()=>.99));assert.ok(step(g,'resolve',roll(a,b)))}
{
 const {g,p}=setup();p.hp=2;p.armor=1;attack(g,3,4);
 assert.equal(p.hp,2);assert.equal(p.armor,1);assert.equal(p.pos,'0,0');assert.equal(p.keys,0);assert.equal(g.turn,1);assert.equal(g.map['1,0'].item,'monster');assert.equal(g.event.combat.tie,true);assert.equal(g.event.combat.win,false);assert.equal(p.experience,0);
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
 assert.equal(p.respawn,false);
}
{
 const {g,p}=setup('borin',15,true);
 const well='0,1';
 g.map[well]={type:'fountain',doors:[5],item:'empty'};
 p.experience=15;
 p.hp=6;
 p.armor=1;
 attack(g,1,1);
 assert.equal(p.hp,0);
 assert.equal(p.respawn,true);
 assert.equal(p.lastStandUsed,false);
 assert.equal(g.event.fainted,true);
 assert.ok(g.event.dragonMove);
 assert.equal(g.turn,1);
 assert.deepEqual(respawnDestinations(g),[]);
 assert.equal(step(g,respawnAction(well),()=>.99),false);
 assert.ok(step(g,'end',()=>.99));
 assert.equal(p.hp,0);
 assert.equal(p.energy,0);
 assert.deepEqual(respawnDestinations(g),['0,0',well]);
 assert.equal(step(g,respawnAction('1,0'),()=>.99),false);
 assert.equal(step(g,respawnAction('2,0'),()=>.99),false);
 assert.equal(step(g,'end',()=>.99),false);
 assert.equal(botAction(g,()=>.99),respawnAction('0,0'));
 assert.ok(step(g,respawnAction(well),()=>.99));
 assert.equal(p.pos,well);
 assert.equal(p.respawn,false);
 assert.equal(p.hp,6);
 assert.equal(p.energy,0);
 assert.equal(g.turn,1);
 assert.equal(g.pending,null);
 assert.ok(step(g,'end',()=>.99));
 assert.equal(g.turn,0);
 assert.equal(p.energy,p.maxEnergy);
}
{
 const h=HEROES.find(h=>h.skills.includes('tiebreak'));assert.ok(h);
 const {g,p}=setup(h.id);p.skills=['tiebreak'];assert.equal(combatTarget(p,7),7);attack(g,3,4);assert.equal(g.event.combat.win,true);assert.equal(g.event.combat.tie,false);assert.equal(p.keys,1);
 const result=setup(h.id,15,true);result.p.skills=['tiebreak'];result.p.weapon=3;attack(result.g,6,6);assert.equal(result.g.over,true);assert.equal(result.p.score,1.5);
 assert.equal(result.p.experience,15);assert.equal(result.g.event.experience,15);assert.equal(result.g.event.levelUp,2);
}
console.log('Strict combat victories, harmless ties, runes, dragon escapes and tie ability passed.');

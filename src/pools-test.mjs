import assert from 'node:assert/strict';
import {createGame,step,PLAYER_COUNTS,HEROES,MONSTERS,MONSTER_COPIES,dragonChance,objectCount,moves} from './engine.js';
const mk=(id='garron')=>createGame([{hero:id,bot:false},{hero:'doran',bot:true}],42),r=()=>.99;
let g=mk(),p=g.players[0];
for(const count of PLAYER_COUNTS){
 const slots=HEROES.slice(0,count).map((h,i)=>({hero:h.id,bot:i!==0}));
 const game=createGame(slots,42);
 const rooms=37+5*count;
 assert.equal(game.roomTotal,rooms);
 assert.equal(game.tileTotal,rooms+47);
 assert.equal(game.roomPool.length,rooms);
 assert.equal(game.tilePool.length,rooms+47);
 assert.equal(dragonChance(game),1/rooms);
 for(const m of MONSTERS)assert.equal(game.roomPool.filter(x=>x.monsterId===m.id).length,MONSTER_COPIES(m));
 for(const [type,n] of Object.entries({room:rooms,fountain:8,portal:8,straight:5,corner:10,tee:8,cross:5,star:2,hex:1})){
  assert.equal(game.tilePool.filter(x=>x===type).length,n);
 }
 for(const [item,n] of Object.entries({boss:1,monster:28,chest:8,potion:3*count,rune:2*count})){
  assert.equal(game.roomPool.filter(x=>x.item===item).length,n);
 }
 assert.ok(game.players.every(p=>objectCount(p)===0));
}
const put=(g,pos,type)=>{g.map[pos]={type,doors:[1,4],drawn:true,item:'empty'}};
g.tilePool=['room','room','portal','portal'];g.roomPool=[{item:'potion',difficulty:0},{item:'rune',difficulty:0},{item:'boss',difficulty:15}];
assert.ok(step(g,'1,0',r));assert.ok(step(g,'place',r));assert.equal(g.roomPool.length,2);assert.equal(p.potions,1);assert.equal(g.turn,1);assert.equal(dragonChance(g),1/2);assert.ok(step(g,'end',r));
p.hp=3;let energy=p.energy;assert.ok(step(g,'drink',r));assert.equal(p.hp,4);assert.equal(p.potions,0);assert.equal(p.energy,energy);assert.equal(g.turn,0);
put(g,'2,0','room');g.map['2,0'].drawn=false;g.map['1,0'].doors=[1,4];assert.ok(step(g,'2,0',r));assert.equal(p.runes,1);assert.equal(g.turn,1);
g=mk();p=g.players[0];p.runes=3;put(g,'1,0','room');g.map['1,0'].item='boss';g.map['1,0'].difficulty=15;g.bossPlaced=true;
assert.ok(step(g,'1,0',r));assert.ok(step(g,'resolve',r));assert.equal(g.pending.kind,'combat');assert.equal(g.pending.combat.sum,13);assert.ok(step(g,'rune',r));assert.equal(p.runes,2);assert.equal(g.pending.combat.sum,14);assert.ok(step(g,'rune',r));assert.equal(g.over,false);assert.equal(p.runes,1);assert.equal(g.pending.combat.sum,15);assert.ok(step(g,'rune',r));assert.equal(g.over,true);assert.equal(p.runes,0);
g=mk();p=g.players[0];p.runes=2;p.potions=2;put(g,'1,0','room');g.map['1,0'].item='potion';assert.ok(step(g,'1,0',r));assert.equal(objectCount(p),4);assert.equal(g.map['1,0'].item,'potion');assert.equal(g.turn,0);
p.hp=4;assert.ok(step(g,'drink',r));assert.ok(step(g,'takeObject',r));assert.equal(g.turn,1);assert.equal(objectCount(p),4);
g=mk();p=g.players[0];put(g,'1,0','portal');put(g,'20,0','portal');g.map['1,0'].portalNumber=1;g.map['20,0'].portalNumber=2;g.portals=['1,0','20,0'];p.pos='1,0';assert.ok(moves(g).some(m=>m.portal&&m.to==='20,0'));assert.ok(step(g,'20,0',r));assert.equal(p.pos,'20,0');assert.equal(p.energy,3);
g.tilePool=[];assert.ok(moves(g).every(m=>!m.unknown));
g=mk('lyra');g.tilePool=['portal','room'];assert.ok(step(g,'1,0',r));assert.ok(step(g,'place',r));assert.equal(g.pending,null);assert.equal(g.tilePool.length,1);assert.equal(g.tilePool[0],'room');assert.equal(g.portals.length,1);
console.log('Player-scaled room and tile decks for 2–6 players, drawing, 4-item cap, healing, runes, teleportation and empty deck checked.');

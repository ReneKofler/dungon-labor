import assert from 'node:assert/strict';
import {HEROES,createGame,step,rng,botAction,progressOptions} from './engine.js';
function setup(keys,energy=4,newRoom=false,hero=HEROES[0].id){
 const r=rng(123),g=createGame([{hero,bot:false},{hero:HEROES[1].id,bot:false}],123);
 g.visual=true;g.players[0].keys=keys;g.players[0].energy=energy;
 if(newRoom){g.tilePool=['room'];g.roomPool=[{item:'chest',difficulty:0}];}
 else g.map['1,0']={type:'room',doors:[1,4],item:'chest',drawn:true};
 return {g,r,p:g.players[0]};
}
for(const newRoom of [false,true]){
 let {g,r,p}=setup(1,4,newRoom);step(g,'1,0',r);
 if(newRoom)assert.ok(step(g,'place',r));
 assert.equal(g.pending,null);assert.equal(p.keys,0);assert.equal(p.chests,1);assert.ok(p.score>=1);assert.equal(g.map['1,0'].item,'empty');assert.equal(g.turn,1);assert.equal(g.event.chestOpened,true);
}
{
 let {g,r,p}=setup(0);step(g,'1,0',r);assert.equal(g.pending,null);assert.equal(p.energy,3);assert.equal(g.turn,0);assert.equal(g.map['1,0'].item,'chest');assert.equal(g.event.chestLocked,true);
 step(g,'0,0',r);assert.equal(p.pos,'0,0');
}
{
 let {g,r}=setup(0,1);step(g,'1,0',r);assert.equal(g.turn,1);assert.equal(g.pending,null);
}
{
 const {g,r,p}=setup(1,4,false,'kael');
 g.map['2,0']={...g.map['1,0']};
 g.map['3,0']={...g.map['1,0']};
 assert.ok(step(g,'1,0',r));
 assert.equal(p.keys,0);
 assert.equal(p.lockpickUsed,false);
 assert.equal(g.event.chestPicked,false);
 assert.ok(step(g,'end',r));
 assert.equal(progressOptions(g,p).best,'2,0');
 assert.equal(botAction(g,r),'2,0');
 assert.ok(step(g,'2,0',r));
 assert.equal(p.lockpickUsed,true);
 assert.equal(p.chests,2);
 assert.equal(g.event.chestPicked,true);
 assert.equal(g.turn,1);
 assert.ok(step(g,'end',r));
 assert.ok(step(g,'3,0',r));
 assert.equal(g.event.chestLocked,true);
 assert.equal(g.map['3,0'].item,'chest');
 assert.equal(p.chests,2);
}
console.log('Automatic chest interactions passed.');

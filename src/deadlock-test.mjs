import assert from 'node:assert/strict';
import {HEROES,SKILLS,createGame,botAction,step,rng,moves,opposite,near,progressOptions} from './engine.js';
const cases=[
 {seed:4036293024,ids:['spring','shield'],solo:true},
 ...[[364,603859744],[496,2328106630],[6534,1166448864],[7097,3645930123],[9039,3405586776]].map(([i,seed])=>({seed,ids:i%2===0?['veyra','mira']:['mira','veyra']}))
];
for(const c of cases){
 const saved=HEROES.slice();
 if(c.solo)HEROES.splice(0,HEROES.length,...SKILLS.map(s=>({id:s.id,name:s.name,skills:[s.id]})));
 const g=createGame(c.ids.map(hero=>({hero,bot:true})),c.seed),r=rng(c.seed^0xBA42);
 let actions=0;
 while(!g.over&&actions<20000){assert.ok(step(g,botAction(g,r,'balanced'),r));actions++}
 console.log('Seed',c.seed,'Runden',g.round,'Notausgänge',g.emergencyExits||0,'Drachensieg',g.endReason, 'Aktionen',actions);
 assert.equal(g.endReason,'dragon');
 for(const [pos,t] of Object.entries(g.map)) for(const d of t.emergencyDoors||[]){const to=near(pos,d);assert.ok(t.doors.includes(d));if(g.map[to]&&g.map[to].emergencyDoors?.includes(opposite(pos,d)))assert.ok(g.map[to].doors.includes(opposite(pos,d)))}
 HEROES.splice(0,HEROES.length,...saved);
}
// Structural stall in both interactive play and simulation; the passage does not draw a tile or award a victory.
for(const visual of [false,true]){
 const g=createGame([{hero:'kael',bot:false},{hero:'aelin',bot:false}],42);
 g.visual=visual;
 g.map={'0,0':{type:'camp',doors:[1],item:'empty'},'1,0':{type:'room',doors:[1,4],item:'monster',difficulty:14,drawn:true,lootBonus:3}};
 const r=()=>.99,before=g.tilePool.length;
 assert.equal(progressOptions(g,g.players[0]).best,null);
 for(let i=0;i<6;i++)assert.ok(step(g,'end',r));
 assert.equal(g.emergencyExits,1);assert.equal(g.over,false);assert.equal(g.tilePool.length,before);
 assert.ok(moves(g,g.players[0].pos).some(m=>m.unknown));
 if(visual)assert.ok(g.event.emergencyExit);
}
{
 const g=createGame([{hero:'kael',bot:false},{hero:'aelin',bot:false}],42);
 for(let i=0;i<8;i++)assert.ok(step(g,'end',()=>.99));
 assert.equal(g.emergencyExits||0,0); // merely waiting isn't a structural block
}
{
 const g=createGame([{hero:'kael',bot:false},{hero:'aelin',bot:false}],42);
 g.tilePool=[];
 g.map={'0,0':{type:'camp',doors:[1],item:'empty'},'1,0':{type:'room',doors:[4],item:'monster',difficulty:14,drawn:true,lootBonus:3},'0,1':{type:'room',doors:[],item:'rune',drawn:true}};
 for(let i=0;i<6;i++)assert.ok(step(g,'end',()=>.99));
 assert.equal(g.emergencyExits,1);assert.equal(g.tilePool.length,0);assert.ok(moves(g,'0,0').some(m=>m.to==='0,1'));assert.ok(moves(g,'0,1').some(m=>m.to==='0,0'));assert.equal(g.over,false);
}
console.log('All six known regression seeds and shared human/bot emergency rule passed.');

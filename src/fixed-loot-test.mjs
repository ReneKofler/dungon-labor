import assert from 'node:assert/strict';
import {HEROES,PLAYER_COUNTS,createGame,lootCounts,monsterCards,monsterLoot,roomDeck,rng,step,createSimulationJob} from './engine.js';
for(let n of PLAYER_COUNTS){
 const counts=lootCounts(n),cards=monsterCards(n);
 assert.equal(cards.length,34);
 assert.equal(cards.filter(c=>c.lootBonus===null).length,6);
 assert.equal(counts.key,8);
 assert.equal(cards.filter(c=>c.lootBonus===0).length,8);
 assert.ok(cards.every(c=>(c.lootBonus===0)===(c.monsterId==='bone')));
 assert.equal(counts.dagger,10-n);
 assert.equal(cards.filter(c=>c.lootBonus===1).length,counts.dagger);
 assert.equal(cards.filter(c=>c.lootBonus===2).length,counts.sword);
 assert.equal(cards.filter(c=>c.lootBonus===3).length,2*n);
 assert.equal(counts.dagger,counts.sword);
 const armed=cards.filter(c=>c.lootBonus!==null);
 assert.ok(armed.every((c,i)=>!i||c.lootBonus>=armed[i-1].lootBonus));
 const g=createGame(HEROES.slice(0,n).map(h=>({hero:h.id,bot:true})),2026);
 assert.equal(g.players.length,n);assert.equal(g.roomPool.filter(c=>c.lootBonus===3).length,2*n);
 assert.deepEqual(roomDeck(rng(123),n).filter(c=>c.item==='monster').sort((a,b)=>a.difficulty-b.difficulty||a.copy-b.copy),cards);
}
console.log('Fixed loot allocation verified for 2–6 players, 8 keys, equal daggers and swords, axes twice player count.');
for(let n of PLAYER_COUNTS){
 let job=createSimulationJob(200,n,2026,'balanced'),s=job.snapshot();
 for(let i=0;i<200&&!s.done;i++){s=job.tick(5000);if(i%50===49||s.done)console.log(n+' players: '+s.finished+'/200 complete');}
 assert.equal(s.finished,200);assert.ok(Math.abs(s.heroes.reduce((a,b)=>a+b.wins,0)-200)<1e-8);
}

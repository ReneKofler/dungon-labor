import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame, step, moves, EDGES, near, opposite, tileCounts} from './engine.js';

const start = (type, bot=false) => {
 const g=createGame([{hero:'garron',bot},{hero:'lyra',bot:false}],42);
 g.visual=true;
 g.tilePool=[type,'corner'];
 g.roomPool=[{item:'chest',difficulty:0}];
 return g;
};
const random=()=>0;
const noRoll=()=>{throw Error('Rotating or placing a tile should not redraw it')};
const choices={room:3,fountain:1,portal:1,straight:1,corner:2,tee:1,cross:2,star:5,hex:1};

test('Jede mögliche Ausrichtung bleibt auf beiden Seiten mit dem Ausgangsfeld verbunden',()=>{
 for(const type of Object.keys(tileCounts(4)))for(const d of EDGES){
  const to=near('0,0',d),back=opposite('0,0',d);
  const g=start(type);
  assert.ok(step(g,to,random));
  assert.equal(g.pending.kind,'placement');
  assert.equal(g.pending.options.length,choices[type]);
  const seen=new Set();
  for(let i=0;i<choices[type];i++){
   const doors=g.pending.tile.doors;
   assert.ok(doors.includes(back));
   seen.add([...doors].sort().join(','));
   const placed=structuredClone(g);
   assert.ok(step(placed,'place',noRoll));
   assert.deepEqual(placed.map[to].doors,doors);
   assert.equal(placed.players[0].energy,3);
   assert.equal(placed.players[0].pos,to);
   assert.deepEqual(placed.tilePool,['corner']);
   assert.equal(placed.portals.length,type==='portal'?1:0);
   assert.ok(moves(placed,to).some(m=>m.to==='0,0'));
   assert.ok(moves(placed,'0,0').some(m=>m.to===to&&!m.unknown));
   assert.equal(step(placed,'place',noRoll),false);
   assert.equal(step(g,'rotateRight',noRoll),choices[type]>1);
  }
  assert.equal(seen.size,choices[type]);
  assert.equal(g.pending.index,0);
 }
});

test('Vorschau verbraucht weder Ausdauer noch Karten und zeigt die Begegnung erst nach Bestätigung',()=>{
 const g=start('room');
 g.roomPool=[{item:'boss',difficulty:15}];
 assert.ok(step(g,'1,0',random));
 const initial=g.pending.tile.doors;
 assert.ok(step(g,'rotateLeft',noRoll));
 assert.notDeepEqual(g.pending.tile.doors,initial);
 assert.ok(step(g,'rotateRight',noRoll));
 assert.deepEqual(g.pending.tile.doors,initial);
 for(const action of ['end','0,1','resolve','drink',0])assert.equal(step(g,action,noRoll),false);
 assert.equal(g.players[0].energy,4);
 assert.equal(g.players[0].pos,'0,0');
 assert.equal(g.map['1,0'],undefined);
 assert.equal(g.tilePool.length,2);
 assert.equal(g.roomPool.length,1);
 assert.equal(g.bossPlaced,false);
 assert.ok(step(g,'place',noRoll));
 assert.equal(g.pending.kind,'encounter');
 assert.equal(g.bossPlaced,true);
 assert.equal(g.roomPool.length,0);
});

test('Die letzte offene Erkundungsrichtung bleibt bei passender Drehung frei',()=>{
 const g=start('corner');
 // Both existing tiles lead to the same unexplored space.
 g.map['0,0'].doors=[1,2];
 g.map['0,1']={type:'corner',doors:[5,0],item:'empty'};
 assert.ok(step(g,'1,0',random));
 assert.equal(g.pending.options.length,1);
 assert.ok(step(g,'place',noRoll));
 assert.ok(moves(g).some(m=>m.unknown));
});

test('Bots platzieren ohne Dialog und mit begehbarem Rückweg',()=>{
 for(const type of Object.keys(choices)){
  const g=start(type,true);
  assert.ok(step(g,'1,0',random));
  assert.equal(g.pending,null);
  assert.ok(moves(g).some(m=>m.to==='0,0'));
 }
});

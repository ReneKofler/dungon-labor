import { tileGeometry, near, opposite, EDGES, createSimulationJob } from './engine.js';
import assert from 'node:assert/strict';
for (let c=-5;c<=5;c++) for (let r=-5;r<=5;r++) for (let e of EDGES) {
 const p=c+','+r,q=near(p,e),oe=opposite(p,e),a=tileGeometry(p).points,b=tileGeometry(q).points;
 assert.equal(near(q,oe),p);
 assert.equal(opposite(q,oe),e);
 assert.deepEqual(a[e],b[(oe+1)%6]);
 assert.deepEqual(a[(e+1)%6],b[oe]);
 const dx=(a[e][0]-a[(e+1)%6][0])*Math.sqrt(3)/2,dy=(a[e][1]-a[(e+1)%6][1])/2;
 assert.ok(Math.abs(Math.hypot(dx,dy)-1)<1e-10);
}
const job=createSimulationJob(30,4,2026,'balanced');
let r=job.snapshot();
for(let i=0;i<25&&!r.done;i++)r=job.tick(1000);
assert.equal(r.finished+r.unfinished,30);
assert.ok(Math.abs(r.heroes.reduce((acc,h)=>acc+h.wins,0)-r.finished)<1e-8);
console.log('726 reciprocal edge checks passed;',r.finished,'completed games;',r.unfinished,'still-running games');

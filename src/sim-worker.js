import {createSimulationJob} from './engine.js?v=26';
let job=null;
self.onmessage=({data:{n,count,seed,strategy}})=>{
 if(job)return;try{job=createSimulationJob(n,count,seed,strategy);const pump=()=>{try{let result=job.tick(1500);self.postMessage({result});if(!result.done)setTimeout(pump,0);else job=null}catch(e){self.postMessage({error:e.message});job=null}};pump()}catch(e){self.postMessage({error:e.message});job=null}
};

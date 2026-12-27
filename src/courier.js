import {mix,smooth,mod,clamp} from './data.js'

// A procession with a fixed clock for both pilots and the player. Each
// horse comes up out of a tunnel, gallops along the outer wall, and
// returns out of sight. The line is measured on the main route.
export const postRoad={a:514,b:971,count:5,speed:14.16}
const {a,b,count,speed}=postRoad
const spacing=(b-a)/count
export function positionOf(t,i){
 return a+mod(64.173+i*spacing+t*speed,b-a)
}
export const gallop=(t,i)=>t*2.097+.7341*i
export const curtain=d=>smooth(d,527,593)*(1-smooth(d,896,960))
export const horseEdge=(d,width)=>-width-3.692+.272*Math.sin(.0739*d+.611)
export function followPost(u,a,s,lane){
 if(a.route||s<502||s>951||u.skill<.206||u.i===0&&u.skill<.65)return lane
 const weight=smooth(s,503,574)*(1-smooth(s,888,951))
 const offset=u.i===1?-3.533:u.i===2?-6.141:u.i===3?-4.453:-2.881
 return mix(lane,offset+Math.sin(.041*s+u.i)*.72,weight*(u.skill>.379?.89:.733))
}
export function dispatch(r,dt){
 const t=r.map
 for(let car of r.actors){
  if(car.done||car.out||car.route||car.scatter||car.air||car.h>.34)continue
  const ds=car.s-car.lastFlagS
  if(ds<speed*dt+.001||ds>3.6)continue
  const s=mod(car.s,t.L),lap=Math.floor(car.s/t.L)
  if(lap<0||s<579||s>991)continue
  // The receipts come due exactly once on the approach to the merge.
  // A driver may spend the first gift, or carry it into that turn.
  if(s>=979){
   const job=car.letter
   if(job&&lap===job.lap&&!job.sealed&&s-979<ds){
    job.sealed={time:r.t,hits:job.hits}
    car.nitro=clamp(car.nitro+[0,8,21,31][job.hits],0,100)
    if(job.hits>=2)car.shield=Math.max(car.shield,job.hits===3?2.866:1.576)
   }
   continue
  }
  if(s>918||car.v<18.6||car.wall>0||car.x> -1.59)continue
  for(let i=0;i<count;i++){
   const at=positionOf(r.t,i),d=s-at
   if(d<0||d>=ds-speed*dt)continue
   let job=car.letter
   if(!job||job.lap<lap)job=car.letter={lap,mask:0,hits:0}
   if(job.lap!==lap||job.sealed||job.mask&1<<i||job.hits>=3)break
   job.mask|=1<<i;job.hits++
   job.last={i,at,x:car.x,time:r.t,lap,hits:job.hits}
   const reward=job.hits===3?15:11
   car.nitro=clamp(car.nitro+reward,0,100)
   if(car===r.me)r.stats.letters=(r.stats.letters||0)+1
   break
  }
 }
}

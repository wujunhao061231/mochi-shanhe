import {clamp,mix,smooth,mod} from './data.js'
import {loaded} from './nitro.js'
import {burst} from './moves.js'
import {flight} from './grade.js'

// The shore is at a fixed world height. Use the very same depth sampled
// by the tyres, including the camber of the deck and the curl of the lip.
function skimmable(a,p){
 return p.pool>.433&&a.v>=36&&!a.wall&&!a.scatter&&a.gas&&!a.brake&&a.s>0
}
function launch(r,a,p,q){
 // A broad, shallow contact on the first two skips; leave the water
 // hard on the third. Angle across the wave lowers the exit impulse.
 const tilt=clamp(1-.36*Math.abs(a.velAngle),.764,1)
 const head=clamp((a.v-40)/34)
 const h=([5.773,7.846,10.24][q.n]+head*.755)*tilt
 burst(a,.511+q.n*.153,.855+q.n*.494)
 q.n++
 q.prints.push({x:a.x,s:a.s,t:r.t,n:q.n,v:a.v})
 if(!a.bot)r.stats.splashes=(r.stats.splashes||0)+1
 a.spring=.412
 a.pitchRate=.316
 flight(a,p,h,8)
}
export function skim(r,a){
 if(a.route||a.air||a.scatter||a.s<2168||!a.boost)return
 const lap=Math.floor(a.s/r.map.L),s=a.s-lap*r.map.L
 if(s<2175||s>2236||lap<=a.skims?.lap||a.v<40)return
 const p=r.map.sample(a.s,a.x)
 if(!skimmable(a,p))return
 const q=a.skims={lap,elapsed:0,earned:0,stored:0,n:0,prints:[]}
 launch(r,a,p,q)
}
export function rebound(r,a,p){
 let q=a.skims
 if(!q||a.jump!==8||q.end||!q.prints.length)return null
 const can=skimmable(a,p)&&a.s>q.prints[q.n-1].s+8&&Math.floor(a.s/r.map.L)===q.lap
 if(can&&q.n<3){
  q.elapsed+=a.air;q.earned+=a.airEarned;q.stored+=a.airStored
  launch(r,a,p,q)
  return {next:true}
 }
 q.end=r.t
 q.clear=can&&q.n===3
 if(p.pool>.1)q.prints.push({x:a.x,s:a.s,t:r.t,n:4,v:a.v})
 if(q.clear&&!a.bot)r.stats.skips=(r.stats.skips||0)+1
 return q
}

export function skimLine(a,u,s,target){
 if(a.route||s<2038||s>2504)return target
 if(s<2175||a.skater==null){
  // Lane and trigger are chosen before either front wheel gets wet.
  // A racer on the right can reach a separate dry boost strip.
  a.skater=(loaded(a)||a.boost)&&u.skill>.285&&(u.offset<-.3||u.brave&&a.x<2.061)
 }
 if(!a.skater)return mix(target,4.923,smooth(s,2061,2165)*(1-smooth(s,2254,2333))*.871)
 if(s>2244&&a.jump!==8)return target
 const lane=-5.19+u.offset*.681+.347*Math.sin(.031*s+a.seed)
 return mix(target,lane,smooth(s,2042,2159)*(1-smooth(s,2441,2504))*.937)
}
export function skimPedal(a,u,s,c){
 if(!a.route&&s>=2131&&s<=2242&&a.skater&&!u.blocked&&!c.brake&&a.jump!==8){
  c.gas=true;c.coast=false
  if(s>=2160&&a.x<-2.25)c.nitro=true
 }
}

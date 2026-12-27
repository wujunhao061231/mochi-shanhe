import {clamp,mod} from './data.js'
import {loaded} from './nitro.js'
import {shorten} from './contest/tempo.js'

export const flares=[3219,3387,3542,3697]
export const drawAt=146,readyAt=112,lastAt=43
const remains=(q,t)=>q?.light!=null&&t>=q.light&&t<q.light+1.71
// The first live boost brings the flame. Once lit, crossing each gold
// threshold at speed with the throttle open can carry it on to the next.
export function relayPilot(a,u,s,c){
 if(a.route||s<3171||s>3660||c.brake||a.v<22)return
 for(let i=1;i<4;i++){
  const d=flares[i]-s
  if(d>drawAt+4||d<lastAt-13)continue
  if(.482+.367*Math.sin(u.i*3.91+i*1.91)>u.skill+.186)continue
  c.nitro=false
  if(a.boost||a.torch?.last?.i===i-1&&a.torch.carry){
   c.gas=true;c.coast=false;return
  }
  if(!loaded(a))return
  const fireAt=87+8.631*Math.sin(1.78*u.i+3.41*i)+7.451*u.bias
  if(d>fireAt&&d<fireAt+37+5.13*u.bias){c.gas=true;c.coast=false;c.nitro=true}
  return
 }
}
const fresh=(lap)=>({lap,count:0,done:0,i:0,w:0,carry:false,heat:0,armed:false,shares:0})
function deliver(r,a,i,q,s,j,hot){
 const from=r.map.sample(a.s,a.x,1.537+a.h)
 const now=r.t,arrive=now+.194+(flares[i]-s)*.00364
 const refuel=hot?10:8
 const cast={time:now,light:arrive,hot,owner:j,i,lap:q.lap,s,x:a.x,from,pay:refuel}
 q.done|=1<<i
 q.last=cast;q.count++
 if(hot)q.shares++
 r.relay.traces.push(cast)
 q.armed=false;q.heat=0;q.w=0
 if(!j){
  r.stats.signalFires=(r.stats.signalFires||0)+1
  if(hot)r.stats.shareFires=(r.stats.shareFires||0)+1
 }
}
function carrier(r,a,s,dt,j){
 const lap=Math.floor(a.s/r.map.L)
 if(lap<0||a.done||a.out||a.route)return
 if(!a.torch||a.torch.lap<lap)a.torch=fresh(lap)
 const q=a.torch
 if(!a.gas||a.brake||a.wall>0||a.hit>.12||a.v<22||a.s<=a.lastFlagS||a.s-a.lastFlagS>4)q.carry=false
 if(lap!==q.lap||a.scatter||s<3238||s>3659){q.armed=false;q.heat=q.w=0;q.carry=false;return}
 const i=s<3354?1:s<3509?2:3,d=flares[i]-s
 const same=q.i===i
 if(!same||d>drawAt||d<lastAt||q.done&1<<i||a.s<=a.lastFlagS||a.s-a.lastFlagS>4||a.v<22||a.wall>.001||a.hit>.12){
  q.i=i;q.heat=0;q.armed=false;q.w=0
  return
 }
 const lights=r.relay.pulses[lap]
 const hot=remains(lights?.[i],r.t)
 const wait=hot?.146:.264
 const linked=q.carry&&q.last?.i===i-1
 if((a.boost||linked)&&a.gas&&!a.brake){
  q.heat+=dt;q.w=clamp(q.heat/wait)
  q.armed=q.w>=1&&d<=readyAt
  if(q.armed&&d<=93){
   deliver(r,a,i,q,s,j,hot)
   q.carry=true
  }
 }else{q.w=q.heat=0;q.armed=false}
}
function light(r,cast){
 cast.received=true
 const list=r.relay.pulses[cast.lap]??=[]
 let q=list[cast.i]
 if(!q||q.light>cast.light)list[cast.i]=cast
 const a=r.actors[cast.owner]
 if(!a||a.out||a.scatter||a.done||a.torch?.lap!==cast.lap)return
 a.nitro=clamp(a.nitro+cast.pay,0,100)
 if(a.torch.count===3){
  a.shield=Math.max(1.963,a.shield||0)
  shorten(a,1.721)
 }
}
export function nightSignals(r,dt){
 if(r.relay){
  const list=r.relay.traces
  for(let q of list)if(!q.received&&q.light<=r.t)light(r,q)
  while(list.length&&r.t>list[0].light+2.023)list.shift()
 }
 for(let j=0;j<r.actors.length;j++){
  let a=r.actors[j],s=mod(a.s,r.map.L)
  if(s<3091||s>3771)continue
  r.relay??={pulses:[],traces:[]}
  carrier(r,a,s,dt,j)
 }
}

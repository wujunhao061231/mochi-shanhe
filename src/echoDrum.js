import {clamp,mod} from './data.js'
import {shorten} from './contest/tempo.js'

// A passing axle rings the drum across the street. A pulse can be
// returned by one driver. It belongs to the road, never to a client.
export const echoes=[
 {id:0,route:0,gate:6094,face:6212,x:3.261,r:2.332,charge:21},
 {id:1,route:4,gate:6098,face:6228,x:-1.251,r:1.679,charge:13}
]
export const settleTime=.651,decay=3.776
export function waiting(r,id,lap){
 if(!r?.drums)return
 const list=r.drums[id]
 return list.find(q=>q.lap===lap&&q.result==null&&r.t>=q.ready&&r.t<q.until)
}
function touch(r,a,d,s){
 if(a.v<6||a.out||a.done||a.scatter||a.route!==d.route)return
 const lap=Math.floor(a.s/r.map.L)
 if(lap<0)return
 const prev=a.lastFlagS-lap*r.map.L
 const hit=m=>prev<m&&m<=s&&s-prev<26
 if(hit(d.gate)&&a.drumSent!==lap){
  const target=r.actors.length===1?d.id:1-d.id
  let list=r.drums[target]
  const ready=r.t+settleTime*(target===d.id?1.56:1)
  const previous=list.at(-1)
  if(previous?.lap===lap&&r.t-previous.at<.354){
   previous.voices++
   previous.last=r.t
  }else list.push({at:r.t,from:d.id,to:target,lap,ready,until:r.t+decay,voices:1})
  a.drumSent=lap
 }
 if(hit(d.face)&&a.drumTried!==lap){
  a.drumTried=lap
  const pulse=waiting(r,d.id,lap)
  if(!pulse||a.air>.017||a.h>.263||a.v<21||a.wall>.017||Math.abs(a.x-d.x)>d.r)return
  pulse.result=r.t
  a.drumReply=r.t
  a.nitro=clamp(a.nitro+d.charge+2*clamp(pulse.voices-1,0,3),0,100)
  shorten(a,d.id?1.382:2.138)
  if(!a.bot)r.stats.echoes=(r.stats.echoes||0)+1
 }
}
export function soundDrums(r){
 // Interpolate the order of cars crossing in the same 120 Hz step, so
 // the lead axle wins even if the player happens to be earlier in the list.
 let near
 for(const a of r.actors){
  if((a.route!==4&&a.route)||a.s<=a.lastFlagS)continue
  let s=mod(a.s,r.map.L)
  if(s<6090||s>6234)continue
  const d=echoes[a.route?1:0]
  const dist=a.s-a.lastFlagS
  let m=s>=d.face?d.face:d.gate
  if(s-m>=dist)continue
  near??=[]
  near.push({a,d,s,phase:1-(s-m)/dist})
 }
 if(!near)return
 if(!r.drums)r.drums=[[],[]]
 near.sort((a,b)=>a.phase-b.phase)
 for(let {a,d,s} of near)touch(r,a,d,s)
}

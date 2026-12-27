// A single mark sewn onto a continuous driveable lane. It is local to
// its caster, cannot follow a car into a fork or across a cut, and is
// consumed exactly once, whether claimed or missed.
import {clamp,mod} from '../data.js'
import {scale} from './brushwork.js'
import {nearCut} from '../crossings.js'
export function setPrize(r,a,b,input){
 const lion=a.id===19
 if(a.v<11||a.spanFlight)return
 let aim,side
 if(lion){
  side=Math.sign(input.turn||-a.x||a.steer||1)
  aim=a.x+side*2.308
 }else{
  let wave=r.duel.shots.find(m=>m.from===a&&m.mode==='surge'&&!m.spent)
  if(!wave)return
  aim=wave.aim;side=Math.sign(aim-a.x||1)
 }
 const k=scale(r,a),t=r.map,length=clamp(a.v*(lion?1.418:1.173),39,95)
 const f=a.route&&t.forks[a.route-1]
 for(let j=1;j<=12;j++){
  const u=mod(a.s+length*j/(12*k),t.L)
  if(f&&(u<f.s||u>f.e-2)||nearCut(t,u,a.route,4,5))return
 }
 const s=a.s+length/k,road=t.sample(s,0,0,{},a.route)
 const safe=x=>clamp(x,2.03-road.left,road.rightEdge-2.03)
 let x=safe(aim)
 if(lion&&Math.abs(x-a.x)<1.069)x=safe(a.x-side*2.308)
 b.prize={s,x,route:a.route,half:lion?1.921:1.29,launch:a.s,prev:a.s}
}
export function takePrize(r,a,b,earn){
 const q=b.prize
 if(!q)return
 if(a.route!==q.route||a.spanFlight||a.v<0){b.prize=null;return}
 const lion=a.id===19
 const align=Math.abs(a.x-q.x)<=q.half&&!a.air&&!a.wall&&!a.hit
 if(!lion){
  if(a.s>q.launch+.39*(q.s-q.launch)&&align&&a.gas)b.wake+=Math.max(0,a.s-q.prev)*scale(r,a)
  q.prev=a.s
 }
 if(a.s<q.s)return
 b.prize=null
 if(!align)return
 if(lion){
  b.leavesAt=b.age;b.prizeSide=Math.sign(q.x||1)
  earn(r,'采青',11,1.46,1.477,0)
 }else{
  if(b.wake<Math.min(14,(q.s-q.launch)*.241*scale(r,a)))return
  b.rideAt=b.age
  earn(r,'借流',8,1.269,1.376,0)
 }
}

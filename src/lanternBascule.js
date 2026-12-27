// The ferrymen work two wooden leaves on opposite beats. A row of
// lamps relays the movement up the approach. All six drivers read the
// same mechanical clock, even while approaching in a different order.
import {shorten} from './contest/tempo.js'
import {clamp,mod,mix,smooth} from './data.js'
export const hinge=5438,lip=5464,pearl=5518.5
export const axle=5.617,maximum=2.932,board=7.682
export const cycle=12.816
export function leaves(){
 return [-1,1].map(k=>({s:lip,len:lip-hinge,route:0,x:k*axle,w:board,hoist:k,h:maximum,power:1.241}))
}
// During crossover both lanes offer a shallow arc. Waiting for a bridge
// is never required. Minimum height is precisely flush with the road.
export function opening(t,k){
 let phase=Math.cos(t*6.28318530718/cycle-.472)
 return smooth(.5+.5*k*phase,.218,.799)
}
export function working(t,k){
 return maximum*(opening(t+.008,k)-opening(t-.008,k))/.016
}
export function lampSide(t){return opening(t,1)>opening(t,-1)?1:-1}
export function signalAt(t,s){return lampSide(t+clamp((lip-s)/63.14,0,3.7))}
export function liftForce(a,leaf){
 // Carry the vertical velocity of the plank into the first free tick.
 // No kick from the winch when sliding off the side or creeping up.
 let u=Math.cos(a.velAngle)*Math.max(0,a.v)
 const flow=Math.min(2.28,.041*u)*leaf.fraction
 const force=u*leaf.ratio+leaf.up*smooth(u,4,16)+flow
 return clamp(force,-1.4,14.63)
}
export function lanternPilot(a,s,r,u,lane){
 if(a.route||a.air||u.skill<.268||s<5223||s>5564||u.blocked)return lane
 if(s<5409||!a.takeLantern){
  const eta=Math.max(0,lip-s)/Math.max(43,a.v)
  a.takeLantern=lampSide(r.t+eta)
  if(a.nitro<19||a.hindered>.3||!u.brave&&a.nitro<43)a.takeLantern*=-1
 }
 let off=clamp(u.bias*1.816,-.886,.886)
 const follow=smooth(s,5231,5383)*(1-smooth(s,5464,5553))
 return mix(lane,a.takeLantern*axle+off,follow*(.738+.262*u.skill))
}
// The two gilt carvings on the high beam align with the open leaves.
// Jump underneath either one. On the lower route the three ordinary
// drops on the centre line remain accessible.
export function reachBrocade(r,a,prev){
 if(a.route||a.scatter||a.s<=prev||!a.air)return
 const s=mod(a.s,r.map.L)
 if(s<pearl||s-a.s+prev>=pearl)return
 const lap=Math.floor(a.s/r.map.L)
 if(lap<0||a.pearlLap===lap)return
 const near=Math.abs(Math.abs(a.x)-axle)
 if(near>2.813||a.h<2.86||a.h>13.11)return
 a.pearlLap=lap;a.pearlTime=r.t;a.pearlSide=Math.sign(a.x)
 const amount=shorten(a,2.4)
 a.shield=Math.max(a.shield,1.861)
 if(!a.bot){
  r.stats.silks=(r.stats.silks||0)+1
  r.events.push({type:'brocade',text:'',val:amount})
 }
}

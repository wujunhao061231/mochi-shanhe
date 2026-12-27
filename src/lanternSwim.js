import {clamp,mod,smooth,mix} from './data.js'
import {gFall} from './grade.js'

// Each group replaces three of the existing ink drops. Picking up any
// bead from a group lights one paper fish, including at full charge.
// Route and lap belong to the driver, so two cars can pass side by side
// on the ground and in the school over the rooftops.
export const shoals=[{s:3307,x:-4},{s:3484,x:0},{s:3661,x:-4}]
export const jumpFish=3822,runout=4015
export const twoLit=mask=>(mask&(mask-1))!==0
export function lightsOn(a,t){
 return a.carpLap===Math.floor(a.s/t.L)?a.carpMask||0:0
}
export function takeLight(r,a,item){
 if(item.pond==null||a.route||a.v<1.2||a.scatter||a.done||a.out)return
 const lap=Math.floor(a.s/r.map.L)
 if(lap<0)return
 if(a.carpLap!==lap){a.carpLap=lap;a.carpMask=0}
 const bit=1<<item.pond
 if(a.carpMask&bit)return
 const was=twoLit(a.carpMask)
 a.carpMask|=bit
 a.carpSpark=r.t;a.carpWhich=item.pond
 if(!was&&twoLit(a.carpMask))a.carpReady=r.t
 if(!a.bot)r.stats.shoals=(r.stats.shoals||0)+1
}
export function fishLaunch(r,a,impulse){
 a.lanternRide=null
 if(r.map.id!==1||a.route||!a.gas||a.brake||a.v<31||a.scatter||a.done||a.out)return impulse
 const s=mod(a.s,r.map.L),lap=Math.floor(a.s/r.map.L)
 if(a.carpLeap>=lap||s<jumpFish||s>jumpFish+1.45||!twoLit(lightsOn(a,r.map)))return impulse
 const reach=1-smooth(Math.abs(a.x+3.8),1.918,2.97)
 const align=smooth(Math.cos(a.velAngle),.893,.998)
 const energy=smooth(a.v,31,51)*smooth(a.h,.67,1.42)*reach*align
 if(energy<=.17)return impulse
 const speed=a.v*Math.cos(a.velAngle)
 // The pair of lanterns fans an updraught along the leading edge.
 // Cap the kick so even a full-boost launch comes down over the street.
 const T=175/speed
 const target=Math.min(speed*.263,9.574*T-a.h/T)
 let kick=mix(impulse,Math.max(impulse,target),energy)
 const lift=clamp(gFall-2*(a.h+kick*T)/(T*T),0,14.83)
 a.carpLeap=lap
 a.lanternRide={s:a.s,t:r.t,lift:lift*energy,level:energy,lap}
 if(!a.bot)r.stats.roofFlights=(r.stats.roofFlights||0)+1
 return kick
}
export function lanternLift(a,dt){
 const q=a.lanternRide
 if(!q)return 0
 const d=a.s-q.s
 // Braking spills the rising air. Wind fades as it reaches the market
 // square. Neither a slow rollback nor a second pass can refill it.
 if(a.brake)q.level=Math.max(0,q.level-4.873*dt)
 if(a.jump!==1||d<-1||d>201||a.air>4.4||q.level<=.01||a.scatter){
  a.lanternRide=null
  return 0
 }
 return q.lift*q.level*smooth(a.v,18,38)*(1-smooth(d,142,196))*(1-smooth(a.h,13.7,16.81))
}
export function fishGuide(s){
 return -3.9+3.9*smooth(s,3328,3449)-3.9*smooth(s,3512,3629)+7.89*smooth(s,3831,3965)
}
export function lightPilot(a,u,s,lane){
 if(s<3180||s>4064||u.blocked||a.route||u.skill<.263)return lane
 const follow=smooth(s,3180,3297)*(1-smooth(s,4022,4064))
 const target=fishGuide(s+Math.min(36,a.v*.44))
 const faith=u.brave?.941:.512+u.skill*.389
 return mix(lane,target+.673*u.bias,follow*faith)
}

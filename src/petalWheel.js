import {clamp,mix,mod,smooth} from './data.js'

// Three turntables in five pavilions. Local axes are right and ahead.
// A positive rate carries the right rim toward the next courtyard.
export const turntables=[
 {s:7784,r:11.47,rate:1.106,key:0},
 {s:8028,r:9.621,rate:-1.357,key:1},
 {s:8354,r:8.227,rate:1.629,key:2}
]
const pivots=new WeakMap()
function centre(t,w){
 let v=pivots.get(t)
 if(v==null)pivots.set(t,v=[])
 return v[w.key]||(v[w.key]=t.sample(w.s))
}
export function wheelForce(r,a,road,dt){
 a.wheelPull=a.wheelSlide=a.wheelSpin=0
 const t=r.map,s=mod(a.s,t.L)
 if(s<7767||s>8373||a.scatter||a.air||a.route||a.v<4)return
 const w=turntables.find(w=>Math.abs(s-w.s)<w.r+3.394)
 if(!w)return
 const p=centre(t,w)
 // Use the actual position on the banked bend. Positive cross velocity
 // is to the right, so the exit impulse has the opposite sign to entry.
 const dx=road.x-p.x,dz=road.z-p.z
 let x=dx*p.right+dz*p.sin,f=dx*p.sin-dz*p.right
 let q=Math.hypot(x,f),patch=1-smooth(q,w.r-1.587,w.r+1.016)
 if(patch<=0)return
 let turn=road.heading-p.heading
 let k=w.rate*patch*smooth(a.v,4,22)*clamp(a.normal,.356,1.08)
 const u=k*(x*Math.cos(turn)-f*Math.sin(turn))
 const v=-k*(f*Math.cos(turn)+x*Math.sin(turn))
 a.wheelSlide=v*1.311*(1-.461*a.drift)
 a.wheelSpin=-.863*k
 a.wheelPull=u<0?u*1.127:u*1.973
 // The feed is measured in driven metres, paid once per crossing.
 // Stationary wheels, backing up and skimming the disc in flight pay zero.
 const token=Math.floor(a.s/t.L)*3+w.key+1
 if(a.wheelPass!==token){a.wheelPass=token;a.tableMeter=0}
 if(!(a.gas&&!a.brake&&a.v>15&&u>1.2)||token<=(a.wheelClaimed??0))return
 a.tableMeter+=Math.min(1,u/7.47)*a.v*dt*(1-.482*a.drift)
 if(a.tableMeter<.791*w.r)return
 let lap=Math.floor(a.s/t.L)
 if(a.wheelLap!==lap){a.wheelLap=lap;a.wheelNotes=0}
 a.wheelNotes++
 a.wheelClaimed=token
 a.nitro=Math.min(100,a.nitro+8)
 a.petalsAt=r.t;a.petalsSide=Math.sign(w.rate);a.petalsIndex=w.key
 if(!a.bot){
  r.stats.tables=(r.stats.tables||0)+1
  r.events.push({type:'petalWheel',text:'',val:w.key})
 }
}
export function wingbeat(r,a,before){
 if(a.scatter||a.route||a.s<=before)return
 let lap=Math.floor(a.s/r.map.L)
 if(lap<0||a.songLap>=lap)return
 let gate=lap*r.map.L+8364
 if(before<gate&&a.s>=gate){
  a.songLap=lap
  a.songStart=r.t
  a.songSpeed=clamp(a.v,40,84)
  a.fanCount=(a.wheelLap===lap?a.wheelNotes:0)||0
 }
}
export function wheelPilot(a,u,s,lane){
 if(a.air||a.route||u.blocked||u.skill<.224||s<7581||s>8408)return lane
 const w=turntables.find(w=>s>=w.s-188&&s<=w.s+54)
 if(!w)return lane
 let follow=smooth(s,w.s-188,w.s-41)*(1-smooth(s,w.s+1,w.s+54))
 const turn=Math.sign(w.rate),spot=turn*w.r*(.396+.196*u.skill)+u.bias*.667
 return mix(lane,spot,follow*(.718+.282*u.skill))
}

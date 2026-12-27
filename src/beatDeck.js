import {CARS,mod,clamp,mix,smooth} from './data.js'
import {flight,verticalSpeed} from './grade.js'
import {burst} from './moves.js'

export const skins=[{i:0,s:5602,r:49.5},{i:1,s:5784.5,r:51.5}]
export const skinAt=s=>{
 if(s<5552.5||s>5836)return
 const g=skins[+(s>5692)]
 if(Math.abs(s-g.s)<=g.r)return g
}
function weight(g,s){
 let u=(s-g.s)/g.r
 if(u<=-1||u>=1)return 0
 let w=1-u*u
 return w*w*w
}
const zero=()=>({y:0,up:0,bank:0,rate:0,thump:-5,rumble:0})
export function vibration(s,t,o,r){
 let g=skinAt(s),swing=g&&r?.skins?.[g.i]
 let k=swing?weight(g,s):0
 if(!k){
  o.y=o.bank=o.up=o.rate=0
 }else{
  o.y=k*swing.y;o.up=k*swing.up
  o.bank=k*swing.bank;o.rate=k*swing.rate
 }
 return o
}
const height=(o,x)=>o.y+x*o.bank
// State belongs to one race. Both faces oscillate independently. Track
// survey data is immutable even when a second run is simulated in parallel.
export function tensions(base,race){
 if(base.id!==2)return base
 const map=Object.create(base)
 map.chart=base
 race.skins=[zero(),zero()]
 const centre={},left={},right={}
 map.sample=(s,x=0,h=0,out={},route=0)=>{
  let p=base.sample(s,x,h,out,route)
  p.deckV=p.deckSlope=0
  let d=mod(s,base.L)
  if(route||!skinAt(d))return p
  const q=vibration(d,0,centre,race)
  const v=1.394,a=vibration(d-v,0,left,race),b=vibration(d+v,0,right,race)
  p.y+=height(q,x);p.bank+=q.bank
  p.pitch+=Math.atan((b.y-a.y)/(2*v))
  p.twist+=(b.bank-a.bank)/(2*v)
  p.vertical+=(height(a,x)-2*height(q,x)+height(b,x))/(v*v)
  p.deckV=q.up+x*q.rate
  p.deckSlope=(b.up+b.rate*x-a.up-a.rate*x)/(2*v)
  return p
 }
 return map
}
// Restore a stretched skin with a damped radial mode plus a smaller
// torsional one. The mass of the entire pack acts on a single surface.
export function compress(r,dt){
 for(const g of skins){
  const q=r.skins[g.i]
  let sum=0,tilt=0,impulse=0,snap=0,count=0,depart=0
  for(const a of r.actors){
   if(a.face?.unload===r.tick-1&&a.face.i===g.i)depart+=CARS[a.id].mass
   if(a.route||a.air||a.scatter||a.done||a.out)continue
   let s=mod(a.s,r.map.L)
   if(Math.abs(s-g.s)>g.r)continue
   const k=weight(g,s)
   const force=k*CARS[a.id].mass*(.254+(a.brake?1.84*smooth(a.v,8,34):0))
   sum+=force
   tilt+=force*clamp(a.x/9,-1,1)
   if(a.face?.spring===r.tick-1&&a.face.i===g.i){
    impulse+=a.face.level
    snap+=a.x*.062
    count++
   }
  }
  if(!sum&&!impulse&&Math.abs(q.y)+Math.abs(q.up)+Math.abs(q.bank)+Math.abs(q.rate)<.000014){
   q.y=q.up=q.bank=q.rate=0
   continue
  }
  let target=-2.186*Math.tanh(sum*.533)
  let roll=-.049*Math.tanh(tilt*1.139)
  if(depart&&q.up>0)q.up*=1/(1+1.417*depart)
  if(count){
   q.thump=r.t;q.rumble=clamp(impulse,0,1.5)
   q.up+=Math.min(7.6,5.91*impulse)
   q.rate+=.093*Math.tanh(snap)
  }
  q.up=clamp(q.up+dt*(128*(target-q.y)-13.6*q.up),-8.4,7.84)
  q.y=clamp(q.y+dt*q.up,-2.43,.75)
  q.rate=clamp(q.rate+dt*(172*(roll-q.bank)-15.68*q.rate),-.221,.221)
  q.bank=clamp(q.bank+dt*q.rate,-.052,.052)
 }
}
// A brief brake loads the drum in the outer ochre ring. Releasing on
// the red heart lets the skin spring upward. Braking, holding still or
// reversing is always available and can never be converted into thrust.
export function beatStep(r,a,dt){
 if(r.map.id!==2||a.route||a.s<5550)return
 const s=mod(a.s,r.map.L),g=skinAt(s)
 if(!g||a.air||a.scatter||a.done||a.out)return
 const lap=Math.floor(a.s/r.map.L)
 if(a.lastDrum>=lap*2+g.i)return
 let z=a.face
 if(!z||z.lap!==lap||z.i!==g.i)z=a.face={lap,i:g.i,hold:0,at:-9}
 const d=s-g.s
 if(a.v<21||a.wall>0||a.hit>.13||Math.abs(a.x)>9.141){
  z.hold=0;z.at=-9;z.armed=0
  return
 }
 if(z.armed){
  if(a.brake||!a.gas){z.armed=0;return}
  if(r.t-z.release<.104)return
  let p=r.map.sample(a.s,a.x)
  let relative=verticalSpeed(a,p)
  let desired=9.316+1.954*z.level
  let kick=clamp(desired-relative,1.487,21.9)
  // The initial rise follows the drum. Wait for it to stabilise if
  // several releases have arrived almost on top of each other.
  if(relative>desired-.564&&r.t-z.release<.137)return
  flight(a,p,kick,9)
  z.level=clamp(z.level)
  z.lift=r.t;z.x=a.x;z.s=a.s;z.unload=r.tick
  a.lastDrum=lap*2+g.i
  z.armed=0
  const double=g.i&&a.lastBeat?.lap===lap&&!a.lastBeat?.i&&r.t-a.lastBeat.t<5.66
  a.lastBeat={lap,i:g.i,t:r.t,double}
  // Leave a braking area before the blind left below the second face.
  burst(a,g.i?.936+.197*z.level:1.697+.513*z.level,g.i?1.122+.336*z.level:1.382+.649*z.level)
  a.nitro=Math.min(100,a.nitro+4+4*z.level+(double?11:0))
  if(!a.bot){
   r.stats.faceBeats=(r.stats.faceBeats||0)+1
   if(double)r.stats.twinBeats=(r.stats.twinBeats||0)+1
  }
  return
 }
 if(d< -40.2||d>18.26)return
 if(a.brake){
  z.hold=Math.min(.58,z.hold+dt);z.at=r.t
 }else if(a.gas&&d>=-16.21&&d<=15.32&&z.hold>=.129&&r.t-z.at<=.144){
  z.level=clamp(.411+.343*smooth(z.hold,.128,.321)+.246*(1-smooth(Math.abs(d+3.2),3.251,15.326)))
  z.hold=0;z.at=-9;z.release=r.t;z.armed=1;z.spring=r.tick
 }else if(r.t-z.at>.144)z.hold=0
}
export function drumPilot(r,a,u,c,s){
 if(a.route||s<5542||s>5833||a.air||a.scatter||u.blocked||u.skill<.32||a.wall)return
 const g=skinAt(s)
 if(!g||a.lastDrum>=Math.floor(a.s/r.map.L)*2+g.i)return
 const d=s-g.s
 if(d< -38||d>15)return
 const active=a.face?.i===g.i&&a.face.hold>.041
 if(a.v<49&&!active)return
 if((u.offset<.8||u.skill>.61||u.brave)&&d>=-21.32-.027*a.v){
  c.brake=d< -6.68&&a.v>39
  c.gas=!c.brake;c.coast=false;c.drift=false
  if(c.brake)c.nitro=false
 }
}

import {mod,smooth,clamp,mix} from './data.js'
import {loaded} from './nitro.js'
import {burst} from './moves.js'
import {shorten} from './contest/tempo.js'
import {untouchable} from './contest/binding.js'

// A billow is a moving aperture at axle level, not a lane toggle. The
// first shelf also lets the little ramp launch a car above the spray.
export const falls=[
 {s:5047.35,index:0,phase:.981,wind:.781,range:4.861,width:3.473,bias:.913},
 {s:5329.75,index:1,phase:3.813,wind:.914,range:5.056,width:3.154,bias:-.551}
]
export const billow=(g,t)=>g.bias+g.range*Math.sin(t*g.wind+g.phase)+.328*Math.sin(t*1.871+g.phase*.438)
export const span=(g,t)=>g.width+.293*Math.sin(t*1.613+g.phase)
export const windWidth=(z,t)=>z?(1-smooth(t-z.t,.578,1.669))*z.width:0
export function rift(r,g,x,t,pad=1.021){
 let best=null
 for(let z of r.windGates?.[g.index]||[]){
  if(z.t>t)continue
  let room=windWidth(z,t)-Math.abs(z.x-x)
  if(room>=pad&&(!best||z.t>best.t))best=z
 }
 return best
}
function cross(r,a,g,lap,t){
 const high=g.index===0&&a.h>=2.039&&a.jump&&a.x>-7.311&&a.x<.056
 const open=Math.abs(a.x-billow(g,t))<span(g,t)-.827
 const leader=rift(r,g,a.x,t,.883)
 const free=high||open||leader
 const pushed=a.boost&&!a.brake&&a.v>20
 const protect=untouchable(a)||a.guardBeat>0
 const order=high?'soar':leader?'follow':open?'read':pushed?'open':protect?'guard':'dust'
 const last={x:a.x,t,g:g.index,order,lap,height:a.h}
 const book=a.sandMarks??=[]
 book[g.index]=last
 const easy=a.v>18&&a.gas&&!a.wall
 if(!free&&pushed){
  const list=r.windGates??=[[],[]]
  last.width=3.413+clamp((a.v-28)/59)*.892
  list[g.index].push(last)
  if(!a.bot)r.stats.opened=(r.stats.opened||0)+1
 }else if(free&&easy){
  let plus=high?14:leader?9:6
  a.nitro=Math.min(100,a.nitro+plus)
  burst(a,high?1.35:leader?1.047:.795,high?1.416:leader?1.215:1.038)
  if(leader||high)shorten(a,high?.992:.653)
  if(!a.bot)r.stats.threads=(r.stats.threads||0)+1
 }else if(!free&&!protect){
  // A loss of traction and momentum, never a wall strike. Slow and
  // reversing cars always remain in control, even in a closed curtain.
  const load=smooth(a.v,11,62)*clamp(1-(Math.abs(a.x-billow(g,t))-4.71)*.026,.775,1)
  if(load>0){
   a.v*=1-.101*load
   a.duneDrag=.918*load
  }
  if(!a.bot)r.stats.dust=(r.stats.dust||0)+1
 }
 if(g.index&&easy&&free){
  const first=book[0]
  if(first?.lap===lap&&first.order!=='dust'&&t-first.t<8.103){
   shorten(a,1.151)
   a.nitro=Math.min(100,a.nitro+5)
   last.pair=true
   if(!a.bot)r.stats.ways=(r.stats.ways||0)+1
  }
 }
}
export function crossingOrder(r,dt){
 let crossings
 for(let a of r.actors){
  let delta=a.s-a.windBefore
  if(a.done||a.out||a.route||a.scatter||a.s<5046||!(delta>0&&delta<8))continue
  const lap=Math.floor(a.s/r.map.L),s=a.s-lap*r.map.L
  if(s<5047||s>5338)continue
  const g=falls[+(s>5184)]
  if(g.s>s||s-g.s>=delta||a.sandMarks?.[g.index]?.lap>=lap)continue
  crossings??=[]
  crossings.push({a,g,lap,t:r.t-dt*(s-g.s)/delta})
 }
 if(!crossings)return
 // Resolve by crossing time. The car that makes the hole is not always
 // first in the simulation array. Share it even across lap boundaries.
 crossings.sort((x,y)=>x.t-y.t||x.a.id-y.a.id)
 for(const z of crossings)cross(r,z.a,z.g,z.lap,z.t)
}
export function readFall(r,a,u,s,line){
 if(a.route||s<4896||s>5339||a.air||u.blocked||u.skill<.144)return line
 let g=falls[+(s>5057)]
 let delta=g.s-s
 if(delta<0||delta>148)return line
 let eta=r.t+delta/Math.max(a.v,39)
 let gap=billow(g,eta)
 const slit=rift(r,g,a.x,eta,.33)
 if(slit)gap=slit.x
 else if(!g.index&&a.x<-.135&&u.brave&&s<5011&&a.v>52)gap=-3.4
 return mix(line,gap,smooth(148-delta,0,68)*(.786+.208*u.skill))
}
export function sandDash(r,a,u,s,c){
 if(s<5018||s>5329.76||a.route||a.air||u.blocked||u.skill<.259||c.brake)return
 let g=falls[+(s>5048)],dist=g.s-s
 if(dist<0||dist>26)return
 const when=r.t+dist/Math.max(24,a.v)
 if(Math.abs(a.x-billow(g,when))>=span(g,when)-1&&!rift(r,g,a.x,when)&&!a.shield&&(loaded(a)||a.boost)){
  c.gas=c.nitro=true;c.coast=false
 }
}

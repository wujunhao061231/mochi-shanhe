import {mod,clamp,smooth,mix} from './data.js'
import {shorten} from './contest/tempo.js'

// D is the distance to the standard. Both lines end short of the gate,
// so even the slowest successful arrow lands while the ball is visible.
export const standards=[
 {i:0,s:4910,k:-1,sky:5.16,low:5.36},
 {i:1,s:5116,k:1,sky:5.7,low:5.13},
 {i:2,s:5342,k:1,sky:5.48,low:5.71}
]
export const fletch=(g,high)=>g.k*(high?g.sky:-g.low)
export const beginDraw=101,endDraw=36
export function iceMark(t,g,high){
 const s=g.s-(high?0:6.93),p=t.sample(s)
 const x=high?fletch(g,true):-g.k*(p.width+2.729)
 return {x,h:high?7.342:2.223,s}
}
export function icePilot(a,u,s,lane){
 if(a.route||s<4740||s>5351)return lane
 for(const g of standards){
  const m=g.s-s
  if(m<4||m>152)continue
  const odds=.41*Math.sin(7*g.i+1.848*u.i)+.484
  if(u.skill+.2<odds)return lane
  const high=a.nitro<44||a.cool<.1&&u.i%2===1
  const x=fletch(g,high)+u.bias*1.716
  return mix(lane,x,(.773+.221*u.skill)*smooth(m,4,53)*(1-smooth(m,94,152)))
 }
 return lane
}
const amount=[16.7,19.6]
function shoot(r,a,g,draw,high){
 const dst=iceMark(r.map,g,high)
 const from=r.map.sample(a.s,a.x,1.451),to=r.map.sample(dst.s,dst.x,dst.h)
 const runtime=.183+Math.hypot(to.x-from.x,to.z-from.z)*.00363
 const q={high,from,to,x:a.x,g,launch:draw.s,at:r.t,wait:runtime,drop:r.t+runtime,
  fwd:from.heading+a.yaw,slot:a.bot?1:0,bonus:0,owner:r.actors.indexOf(a)}
 draw.taken|=1<<g.i
 draw.last=q
 draw.aim=0
 ;(r.plumes??=[]).push(q)
}
function score(r,q){
 let a=r.actors[q.owner]
 q.tallied=true
 if(a.done||a.out||a.scatter)return
 if(q.high){
  a.nitro=clamp(a.nitro+14,0,100)
 }else{
  // Guard is useful even if the car is coasting and its art is ready.
  a.shield=Math.max(a.shield,2.11)
  q.bonus=shorten(a,1.12)
 }
 if(!a.bot){
  let stats=r.stats
  if(q.high)stats.skyBall=(stats.skyBall||0)+1
  else stats.snowBall=(stats.snowBall||0)+1
 }
}
function onIce(r,a,s){
 const lap=Math.floor(a.s/r.map.L),ds=a.s-a.lastFlagS
 if(!a.hunt||a.hunt.lap<lap)a.hunt={lap,i:-1,aim:0,taken:0,high:false}
 const q=a.hunt
 if(q.lap!==lap||a.done||a.out)return
 q.s=s
 const g=standards.find(g=>s>=g.s-beginDraw&&s<=g.s-endDraw)
 if(!g||q.taken&1<<g.i){q.aim=0;return}
 const high=g.k*a.x>0,H=+high
 if(q.i!==g.i||high!==q.high){q.i=g.i;q.aim=0;q.high=high}
 if(ds<=0||ds>3||a.scatter||a.wall>.001||a.v<13.8||a.air||a.h>.29){
  q.aim=0
  return
 }
 // Integrate clean travel in the direction of the moving car. A controlled
 // counter-steer is allowed. Sliding through sideways never tightens the string.
 const aim=a.x-fletch(g,high)
 const bearing=.634*a.velAngle+.366*a.yaw
 const err=Math.abs(aim+6.58*bearing)
 const focus=(1-smooth(err,1.73,3.084))*(1-smooth(Math.abs(bearing),.136,.354))
 const charge=focus-.468*(1-focus)
 q.aim=clamp(q.aim+charge*ds/amount[H])
 if(q.aim>=1)shoot(r,a,g,q,high)
}
export function iceGames(r){
 const arrows=r.plumes
 if(arrows){
  for(let q of arrows)if(!q.tallied&&r.t>=q.drop)score(r,q)
  while(arrows.length&&r.t>arrows[0].drop+1.632)arrows.shift()
 }
 for(let a of r.actors){
  if(a.route)continue
  let s=mod(a.s,r.map.L)
  if(s<4799||s>5376)continue
  onIce(r,a,s)
 }
}

import {shorten} from './contest/tempo.js'
import {mod} from './data.js'
import {eventGain} from './moves.js'

// Two sets of five stone chimes. A straight run along either outer
// line plays a complete melody. A crossover only changes the response.
export const resonators=[1453,1489,1525,1561,1597]
export function playQing(r,prev){
 const a=r.me,L=r.map.L,lap=Math.floor(a.s/L)
 const s=mod(a.s,L)
 if(a.route||a.s<=prev||s<1427||s>1604||lap<r.split.length)return
 for(let i=0;i<resonators.length;i++){
  const plane=resonators[i]-12+lap*L
  if(prev>=plane||a.s<plane)continue
  if(!r.qing||r.qing.lap!==lap)r.qing={lap,played:0,hits:0,side:0,strikes:[],first:r.t}
  const q=r.qing
  if(q.played&(1<<i))continue
  q.played|=1<<i
  const side=a.x<0?-1:1
  const valid=Math.abs(a.x)>=1.21&&!a.hit&&!a.wall
  if(!q.side&&valid)q.side=side
  const strike=valid&&q.side===side
  if(strike)q.hits++
  q.strikes[i]={time:r.t,side,strike}
  const high=side<0
  const freq=(high?[440,523.251,587.33,659.255,783.991]:[392,329.628,293.665,261.626,220])[i]
  r.events.push({type:'qing',text:'',val:freq,side,air:a.air>.012,strike})
  if(i===4&&q.hits>=4&&!q.done){
   q.done=true
   shorten(a,2.1)
   eventGain(r,'tuned','',8,{side:q.side})
  }
 }
}

// A clean line through both painted eyes opens the swallow's wings. The
// larger turquoise pad underneath is still useful if the eye is missed.
// Each eye shares its pickup's lap lock and cannot be farmed in reverse.
export function followKites(r,item){
 const a=r.me,lap=Math.floor(a.s/r.map.L)
 let pair=r.loft
 if(!pair||pair.lap!==lap)pair=r.loft={lap,clean:0,times:[-99,-99],done:false}
 const k=item.kite
 pair.times[k]=r.t
 let good=Math.abs(a.x-item.x)<=1.086&&Math.abs(a.velAngle||0)<.211&&a.gas&&!a.brake&&!a.hit&&!a.wall&&!a.air&&a.v>25
 if(good)pair.clean|=1<<k
 if(k===1&&pair.clean===3&&!pair.done){
  pair.done=true
  shorten(a,2.2)
  r.stats.twinWind=(r.stats.twinWind||0)+1
  eventGain(r,'loft','扶摇',6)
  return true
 }
 return false
}

// The open sky wheel has a broad clearance for an ordinary flight.
// The narrow, luminous centre is an optional trick line. Match a roll
// before crossing it, then supply the clean touchdown on the same jump.
export const wheelAt=6843.19
const places=[[1139,'悬泉台'],[1966,'九曲云盘'],[4011,'流霞涧'],[5891,'松风晚钟'],[8454,'日照天门']]
export function mountainPlaces(r,prev){
 const a=r.me
 if(a.route||a.h>=.15||a.s<=prev||a.s<0)return
 const lap=Math.floor(a.s/r.map.L),base=lap*r.map.L
 for(const [s,name] of places){
  if(prev>=base+s||a.s<base+s||r.lastMountain===base+s)continue
  r.lastMountain=base+s
  r.events.push({type:'region',text:name})
 }
}
export function toll(r,prev){
 const a=r.me,L=r.map.L,lap=Math.floor(a.s/L),point=lap*L+6143.506
 if(!a.route&&a.v>0&&a.s>=point&&prev<point&&r.bellMark?.lap!==lap){
  r.bellMark={time:r.t,lap}
  r.events.push({type:'nightBell',side:1})
 }
}
export function skyRoll(r,prev){
 const a=r.me,L=r.map.L,lap=Math.floor(a.s/L),s=mod(a.s,L)
 if(s<6785||s>7051||a.route||a.s<=prev||lap<r.split.length)return
 const crossing=lap*L+wheelAt
 if(a.spanFlight?.soar&&a.s>=crossing&&prev<crossing&&r.wheel?.lap!==lap){
  const hit=!!(a.spinDir&&a.spanClean&&a.air>.094&&a.spanSpeed>=48&&Math.abs(a.x)<3.06)
  r.wheel={lap,t:r.t,hit,dir:a.spinDir||1,stamp:0}
 }
}
export function readSky(r,a,w,clean){
 const z=r.wheel
 if(r.map.id!==7||a.bot||!w.soar||!z?.hit||z.stamp||z.lap!==a.launchLap||r.t-z.t>2.51)return false
 if(!clean||!a.spinDir||a.spin<a.spinEnd*.874)return false
 z.stamp=r.t
 z.saved=shorten(a,3)
 r.stats.starRolls=(r.stats.starRolls||0)+1
 r.events.push({type:'starRoll',text:'摘星',val:a.spinDir,saved:z.saved})
 return true
}

export function followSun(r,dt){
 const a=r.me,L=r.map.L,s=mod(a.s,L),lap=Math.floor(a.s/L)
 if(r.phoenix?.lap===lap){
  if(r.phoenix.flight>=6744)return
 }else{
  if(s<6340||s>6810||a.route||a.v<=0)return
  r.phoenix={lap,flight:s+55.3}
 }
 let state=r.phoenix
 let distance=55.3-11.77*Math.sin(Math.PI*Math.min(1,Math.max(0,(s-6406)/197)))
 state.flight=Math.max(state.flight+dt*33.2,s+distance)
}

// Aim for the blossom to the left of the launch line. The lamp can
// escape if the driver stops, but the flower stays put for that lap.
export const moonSpray={s:8046.8,x:-2.14,h:3.21}
export function chaseMoon(r,prev,dt){
 const a=r.me,L=r.map.L,s=mod(a.s,L),lap=Math.floor(a.s/L)
 if(a.route!==4||lap<r.split.length||s<7832||s>8309)return
 if(r.hare?.lap!==lap){
  if(a.v<=0||a.s<=prev)return
  r.hare={lap,flight:s+64.4}
 }
 let animal=r.hare
 if(animal.flight<8286){
  const arc=Math.min(1,Math.max(0,(s-7862)/238))
  animal.flight=Math.max(animal.flight+dt*38.2,s+64.4-21.3*Math.sin(Math.PI*arc))
 }
 if(r.cassia?.lap===lap||a.v<=0||a.s<=prev)return
 const cross=lap*L+moonSpray.s
 if(prev>=cross||a.s<cross||a.jump!==1||a.air<=.074)return
 if(Math.abs(a.x-moonSpray.x)>1.817||Math.abs(a.h+.72-moonSpray.h)>1.819)return
 if(a.railSide||a.lastRamp<lap*L+7984||a.lastRamp>lap*L+7989)return
 r.cassia={lap,t:r.t,source:a.lastRamp,finish:0}
 r.events.push({type:'qing',side:-1,val:783.99,air:true})
}
export function keepMoon(r,a){
 const m=r.cassia
 if(!m||a!==r.me||m.finish||a.route!==4||a.jump!==1||m.source!==a.lastRamp)return
 if(m.lap!==Math.floor(a.s/r.map.L)||r.t-m.t>2.36||a.railSide||a.s<m.lap*r.map.L+moonSpray.s)return
 m.finish=r.t
 a.shield=Math.max(2,a.shield||0)
 r.stats.moonCatch=(r.stats.moonCatch||0)+1
 r.events.push({type:'moonCatch',text:'逐月',val:2})
}

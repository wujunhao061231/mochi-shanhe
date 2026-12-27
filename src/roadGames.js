import {hearRidge} from './journeys/passBy.js'
import {streamScore} from './journeys/tiller.js'
import {powered,floodLine as mingLine} from './journeys/flood.js'
import {bellPilot} from './paths/echoPass.js'
import {strikeIce,cutCord,whipLine} from './paths/iceWhip.js'
import {followHares,rabbitLine,leaveHares} from './paths/hareRelay.js'
import {foldHorse,lightHorse,screenLine} from './paths/horseShadow.js'
import {thresh,breakStroke} from './paths/riceFan.js'
import {skyVault,upperRail} from './paths/wingRoad.js'
import {onSilk,innerSweep} from './paths/silkLine.js'
import {paintCoast,painter} from './drawRiver.js'
import {silkFan,readingFans} from './fans.js'
import {whirl,swirlPilot} from './sandDervish.js'
import {playIce,icePilot} from './glassPass.js'
import {firstFlush} from './teaMist.js'
import {passLift,lampPilot} from './mapleLift.js'
import {updraft,skyRunner} from './cloudReach.js'
import {beamTide,floodLine} from './paths/hold.js'
import {seaRace,tidePilot} from './seaPursuit.js'
import {notice,ink,crossOnce} from './workScore.js'
// 机关只有一只赛场时钟。房间内共享的活动构件放在本局地图上，离开时一并释放。
// 行车成绩放在车上。每圈每道只结算一次，停在机关上或倒车不会重复结算。
import {clamp,mix,mod,smooth} from './data.js'
import {shorten} from './contest/tempo.js'
import {burst} from './moves.js'
const {abs,max,min,floor,cos,PI}=Math

export const foot={s:8678,x:-4.57,half:2.737}
export const plank={s:8951,x:4.509,len:28.76,w:7.903,h:3.276,power:.971,route:0,lever:true}
export const flumes=[
 {s:2142,phase:0,period:6.85,w:5.37},
 {s:2429,phase:.205,period:6.85,w:5.12},
 {s:4583,phase:.493,period:7.69,w:5.65},
 // 末架翻筒移至分畦弯出弯下坡，避免竹架跨在折返内侧。
 {s:5011,phase:.316,period:7.69,w:5.16}
]
// 斗满倾下的一侧有水帘。换向留一小段两边都安全的时间。
export const filling=(v,t)=>cos((t/v.period+v.phase)*PI*2)
export const stream=(v,t,k)=>smooth(k*filling(v,t),.019,.526)
export const sluiceX=4.852
export const latchHold=7.46
export function rigging(base){
 if(base.id===7){const t=Object.create(base);t.chart=base;return t}
 if(base.id!==6)return base
 const t=Object.create(base)
 t.chart=base
 t.jack={open:0,hit:-99,until:-99,from:0,stamp:-99}
 t.jumps=base.jumps.concat({...plank,h:0})
 return t
}
export function advanceWork(r,dt){
 const t=r.map,f=t.jack
 if(t.id===1)for(const a of r.actors){
  const h=a.roadArt?.lamp
  if(h&&(a.scatter||a.out||a.done)){
   foldHorse(h);h.ride=0
  }
 }
 const waves=r.works?.huskWaves
 if(waves){
  while(waves.length&&r.t-waves[0].t>1.665)waves.shift()
  if(!waves.length)r.works.huskWaves=null
 }
 if(t.id===9){
  for(let a of r.actors)if((a.scatter||a.done||a.out)&&a.roadArt?.husk?.active)breakStroke(a.roadArt.husk)
 }
 if(!f)return
 // 有车压住木板时锁住绞盘。放平后又能被下一位车手重新踏起。
 let goal=r.t<f.until?1:0
 if(f.open===goal)return
 if(r.actors.some(a=>{
  if(a.route||a.air||a.scatter||a.done||abs(a.x-plank.x)>5.553)return false
  const s=mod(a.s,t.L)
  return s>=plank.s-plank.len-5&&s<=plank.s+4
 }))return
 f.open=clamp(f.open+dt*(goal?1.73:-.962))
 f.stamp=r.t
 t.jumps[t.jumps.length-1].h=plank.h*smooth(f.open,0,1)
}
export function afterWork(r,a,prev,dt){
 const t=r.map
 if(t.id===11&&a.route===1)streamScore(r,a,prev)
 if(t.id===11&&a.route>=4)hearRidge(r,a,prev)
 if(t.id===3&&(a.route||a.scatter||a.s<prev||a.done||a.v<=0))cutCord(a)
 if(t.id===2&&(a.route||a.scatter||a.s<prev||a.done||a.v<=0))leaveHares(a)
 if(t.id===1&&(a.route||a.scatter||a.s<=prev||a.v<=0))foldHorse(a.roadArt?.lamp)
 if(t.id===0&&a.roadArt?.reel&&(a.scatter||a.s<prev-.0001))a.roadArt.reel.dry=true
 if(t.id===9&&(a.s<prev||a.route||a.scatter||a.done||a.v<=0)&&a.roadArt?.husk?.active)breakStroke(a.roadArt.husk)
 if(a.route||a.scatter||a.s<=prev||a.s<0||a.done)return
 const lap=floor(a.s/t.L),s=a.s-lap*t.L,q=prev-lap*t.L
 if(!a.roadArt||a.roadArt.lap!==lap){
  // 只有真正多跑了一圈才重置奖励，防止在起点反复横跳。
  if(a.roadArt&&lap<a.roadArt.lap)return
  a.roadArt={lap,bits:0,splash:0,signal:null}
 }
 const log=a.roadArt
 const ready=!a.air&&!a.wall&&!a.rubbing&&a.v>9
 if(t.id===11)return powered(r,a,log,s,q,ready,dt)
 if(t.id===8&&s>4560)return beamTide(r,a,log,s,q,ready,dt)
 if(t.id===8)return seaRace(r,a,log,s,q,ready,dt)
 if(t.id===7)return s>11000?skyVault(r,a,log,s,q,ready):updraft(r,a,log,s,q,ready,dt)
 if(t.id===5)return passLift(r,a,log,s,q,ready,dt)
 if(t.id===4)return firstFlush(r,a,log,s,q,ready,dt)
 if(t.id===3&&s>4441)return strikeIce(r,a,log,s,q,ready,dt)
 if(t.id===3)return playIce(r,a,log,s,q,ready,dt)
 if(t.id===2&&s>8999)return followHares(r,a,log,s,q,ready)
 if(t.id===2)return whirl(r,a,log,s,q,ready,dt)
 if(t.id===1)return s>1700?lightHorse(r,a,log,s,q,ready,dt):silkFan(r,a,log,s,q,ready,dt)
 if(t.id===0){
  if(s>7900)return onSilk(r,a,log,s,q,ready)
  return paintCoast(r,a,log,s,q,ready,dt)
 }
 if(t.id===6&&t.jack){
  const jack=t.jack
  if(crossOnce(log,0,s,foot.s,q)&&ready&&abs(a.x-foot.x)<=foot.half){
   jack.hit=r.t;jack.until=r.t+latchHold
   ink(a,7)
   notice(r,a,foot.s,'jack','trip',a.x)
  }
  if(crossOnce(log,1,s,plank.s,q)&&a.air&&a.jump===1&&a.h>1.7&&abs(a.x-plank.x)<3.376){
   log.sprang=true
   ink(a,9)
   shorten(a,1.61)
   notice(r,a,plank.s,'jack','lift',a.x)
  }
 }
 if(t.id===9){
  if(s>=6777&&s<7144)return thresh(r,a,log,s,q,ready,dt)
  if(s<2030||s>flumes.at(-1).s+12)return
  for(let i=0;i<flumes.length;i++){
   const v=flumes[i]
   if(!crossOnce(log,i,s,v.s,q)||a.v<5)continue
   const side=a.x>0?1:-1
   const flux=stream(v,r.t,side)
   // 中线不受干扰。水帘可以绕行，也能借氮气破开。过水不参与撞墙判定。
   if(abs(abs(a.x)-sluiceX)>v.w*.5+.51||a.h>3.7||a.scatter)continue
   if(flux>.393){
    if(a.boost&&a.gas||a.ward>0||a.shield>0){
     ink(a,9);shorten(a,1.33)
     log.splash++
     if((i&1)&&log.pair===i-1)burst(a,.584,.804)
     log.pair=i
     notice(r,a,v.s,'sluice','cut',a.x)
    }else{
     const impact=smooth(a.v,8,55)*flux
     a.v*=1-impact*.095
     notice(r,a,v.s,'sluice','wet',a.x)
    }
   }else if(ready&&flux<.154){
    ink(a,6);log.splash++
    if((i&1)&&log.pair===i-1)burst(a,.584,.804)
    log.pair=i
    notice(r,a,v.s,'sluice','dry',a.x)
   }
  }
 }
}
// 电脑只调自己的目标线，不写玩家的方向输入。先观察机关再决定是否冒险。
export function workLine(r,u,s,line){
 const t=r.map,a=u.me
 if(a.route||a.air||u.blocked||u.skill<.204)return line
 if(t.id===11)return mingLine(r,u,s,line)
 if(t.id===8&&s>4525)return floodLine(r,u,s,line)
 if(t.id===8)return tidePilot(r,u,s,line)
 if(t.id===7)return s>11000?upperRail(r,u,s,line):skyRunner(r,u,s,line)
 if(t.id===5)return lampPilot(r,u,s,line)
 if(t.id===3&&s>7100)return bellPilot(u,s,line)
 if(t.id===3&&s>4441)return whipLine(r,u,s,line)
 if(t.id===3)return icePilot(r,u,s,line)
 if(t.id===2&&s>8919)return rabbitLine(u,s,line)
 if(t.id===2)return swirlPilot(r,u,s,line)
 if(t.id===1)return s>1700?screenLine(r,u,s,line):readingFans(r,u,s,line)
 if(t.id===0)return s>7900?innerSweep(t,a,u,s,line):painter(r,u,s,line)
 if(t.id===6&&t.jack){
  const f=t.jack
  if(s>8474&&s<8719&&(!f.open||f.until-r.t<4.65)){
   const x=foot.x+u.bias*1.21
   return mix(line,x,smooth(s,8474,8651)*(1-smooth(s,8678,8719))*(.54+.444*u.skill))
  }
  if(s>8719&&s<8959&&f.until-r.t>(plank.s-s)/max(28,a.v)){
   return mix(line,plank.x+.711*u.bias,smooth(s,8720,8880)*(1-smooth(s,8947,8960)))
  }
 }
 if(t.id===9&&s>1900&&s<flumes.at(-1).s+22){
  for(const v of flumes){
   let d=v.s-s
   if(d< -14||d>171)continue
   const time=r.t+max(0,d)/max(35,a.v)
   const k=filling(v,time)<0?1:-1
   const gain=smooth(171-d,0,123)*(1-smooth(-d,0,14))
   if(a.boost&&a.surge>max(0,d)/max(35,a.v)&&u.brave)return line
   return mix(line,k*(sluiceX-.599)+u.bias*.954,gain*(.54+.439*u.skill))
  }
 }
 return line
}

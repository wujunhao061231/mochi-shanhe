// 落匣台。借上层左弯的横移合拢两爿匣钵。下层落地后，陶衣能托住一次碰栏。
// 只读车轮在支路坐标中的实际位移。主道入岔或出岔时的坐标换算不能刷出横移。
import {mod,smooth,mix} from '../data.js'
const {min,max,abs,floor}=Math
export const mantle={lane:4,delay:4.76,reach:4.21,flank:1.124,valid:.306,grace:.193,keep:2.742}
function click(r,a,stage,k){
 if(!a.bot)r.events.push({type:'turnWork',key:'saggar',stage,side:k.hand})
}
export function drawCase(r,a,before,dt,started){
 const c=mantle
 if(a.route!==c.lane||started!==c.lane||a.out||a.scatter||a.done||a.spanFlight)return
 const L=r.map.L,s=mod(a.s,L),f=r.map.forks[c.lane-1]
 if(s<f.s+c.delay||s>=f.feature.s)return
 const lap=floor(a.s/L)
 if(a.caseShell?.lap>lap)return
 const k=a.caseShell?.lap===lap?a.caseShell:a.caseShell={
  lap,high:-1,start:-60,wrap:-60,land:-60,shatter:-60,now:-60,pressed:0,reach:0,
  primed:false,held:false,closed:false,spent:false,hand:0,x:0
 }
 if(k.primed||k.closed)return
 const from=max(k.high,before-L*lap)
 if(s<=from)return
 k.high=s
 if(s-from>3.49||a.wall>0||a.rubbing||a.air||a.h>.17||a.v<14||a.hit>.15||abs(a.x)>r.map.sample(s,0,0,{},c.lane).width){
  k.start=k.now=-60;k.pressed=k.reach=0
  return
 }
 // 延续收漂时的惯性。漂移时间、跨过路心及车尾方向三者都要吻合。
 const real=a.driftTime>0&&a.drift>.08,hand=real?a.slideDir:0
 if(r.t-k.now>c.grace||hand&&k.hand!==hand){
  k.x=a.x;k.pressed=0;k.start=r.t;k.hand=hand;k.reach=0
 }
 if(real&&hand){
  k.now=r.t;k.pressed+=dt
 }
 if(!k.hand||r.t-k.now>c.grace)return
 k.reach=max(k.reach,(a.x-k.x)*k.hand)
 if(k.pressed<c.valid||k.reach<c.reach||k.hand*k.x>-c.flank||k.hand*a.x<c.flank)return
 k.primed=true;k.wrap=r.t;k.at=s
 click(r,a,'lock',k)
}
export function dropCase(a){
 const k=a.caseShell
 if(!k)return
 k.closed=k.spent=true
 k.held=k.primed=false
 k.until=0
}
export function castCase(r,a,w){
 if(w.route!==mantle.lane||!w.drop)return
 const k=a.caseShell
 if(!k||k.lap!==a.launchLap||k.closed)return
 k.closed=true;k.lift=r.t
 if(!k.primed||a.hit||a.scatter||a.wall||r.t-k.wrap>3.164||a.v<24)return
 k.held=true
}
export function landCase(r,a,w){
 const k=a.caseShell
 if(w.route!==mantle.lane||!w.drop||!k?.held)return
 k.held=false
 if(k.lap!==a.launchLap||a.s<k.lap*r.map.L+w.e||r.t-k.lift>2.72||a.hit||a.scatter||k.spent)return
 k.land=r.t;k.until=r.t+mantle.keep
 if(!a.bot)r.stats.cases=(r.stats.cases||0)+1
 click(r,a,'land',k)
}
// 只挡已有碰撞逻辑认定的首次实撞。无效贴边、腾空、另有护盾与车手间挤靠都不消耗。
export function loseCase(r,a,side){
 const k=a.caseShell
 if(!k?.until||k.spent||r.t>k.until||a.scatter||k.lap!==floor(a.s/r.map.L))return false
 k.shatter=r.t;k.spent=true;k.hand=side;k.station=a.s;k.lane=a.route;k.edge=a.x
 if(!a.bot)r.stats.brokenCases=(r.stats.brokenCases||0)+1
 click(r,a,'crack',k)
 return true
}
export function packCase(a,u,s,line){
 if(a.route!==mantle.lane||u.blocked||u.skill<.55||s>5271||a.air)return line
 const w=smooth(s,5138,5161)*(1-smooth(s,5247,5262))
 const x=2.926-5.624*smooth(s,5165,5213)+2.617*smooth(s,5223,5262)
 return mix(line,x+.32*u.bias,(.37+.556*u.skill)*w)
}


// 桐花渠。三架筒车错在两岸，抛出的水脉各自由静止的落水口向坡下游动。
// 压到连续一小段水线才回气，走直线错过一段也不会丢掉之前的进度。
import {smooth} from '../data.js'
import {ink} from '../workScore.js'
const {abs,min,max,floor,sin}=Math
export const canals=[
 {s:75,side:-1,reach:2.476,phase:.236,span:1.011},
 {s:148,side:1,reach:2.311,phase:2.142,span:1.122},
 {s:225,side:-1,reach:2.278,phase:.746,span:.896}
]
export const creekX=(u,d,t)=>u.side*(u.reach+.649*sin((d-u.s)*.071+u.phase+1.236*t))
export function streamScore(r,a,prev){
 const f=r.map.forks[0],lap=floor(a.s/r.map.L),s=a.s-lap*r.map.L
 if(s<=f.s||s>=f.e||a.done||a.s<0||a.s<=prev)return
 let c=a.canal
 if(!c||lap>c.lap)c=a.canal={lap,last:0,hit:0,drops:[0,0,0],bits:0,at:-31,fit:0}
 if(c.lap!==lap)return
 c.fit=0
 const d=(s-f.s)*f.scale
 const delta=d-max(c.last,d-(a.s-prev)*f.scale)
 c.last=max(c.last,d)
 if(a.air||a.wall||a.rubbing||a.scatter||a.hit||a.dodge||!a.gas||a.brake||a.v<17||delta<=0||a.s-prev>2.613)return
 const j=d<112?0:d<186?1:2,u=canals[j]
 if(abs(d-u.s)>24)return
 const miss=abs(a.x-creekX(u,d,r.t))
 c.fit=(1-smooth(abs(d-u.s),9.16,23.617))*(1-smooth(miss,0.947,2.038))
 if(!c.fit||c.bits&(1<<j))return
 c.drops[j]+=c.fit*delta
 if(c.drops[j]<7.817)return
 c.bits|=1<<j;c.hit++;c.at=r.t
 ink(a,c.hit===3?5:3)
 if(!a.bot)r.events.push({type:'turnWork',key:'barrel',stage:['dip','flow','bank'][c.hit-1],x:a.x,s})
}


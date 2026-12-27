// World stations of the bronze spout, the sheet of white water, and
// the mill's bamboo trough. At the wheel they are on the opposite bank.
import {smooth,clamp,mix,mod} from './data.js'
import {mend} from './contest/binding.js'

export const sources=[
 {s:6456.5,x:4.67,width:2.49,run:4.27,apron:21.43},
 {s:6616,x:5.24,width:3.19,run:8.43,apron:26.69},
 {s:6849.5,x:-4.593,width:2.19,run:4.14,apron:18.41}
]
export function inlet(s){
 if(s<6395||s>6902)return null
 return sources[s<6530?0:s<6733?1:2]
}

export function runnel(s,x){
 const p=inlet(s)
 if(!p)return 0
 let d=s-p.s
 if(d<-p.run-14||d>p.apron+p.run+8)return 0
 let side=p.x>0?1:-1
 const v=side*(x-p.x),w=p.width
 let core=1-smooth(Math.hypot(d/p.run,v/w),.551,1.895)
 const edge=.413*Math.sin(.361*d)-.291*Math.sin(d*.578+x*.81)
 const spill=smooth(d,-p.run-12,-p.run*.61)*(1-smooth(d,p.run,p.run+p.apron))
 const fan=.72*smooth(v+.079*d+edge,-w-2,-w+.962)*spill
 return clamp(core+.877*fan+.112*spill*smooth(v,-w-4.2,-w-.5))
}

const slows=['snared','stain','hindered','winded','dragTime','hinderGrip','leash','blindBoost','smokeTime']
export function rinse(r,a,prev){
 if(!a.rinsed&&a.s<6390)return
 if(a.route||a.s<=prev||a.air||a.scatter||a.v<13.6)return
 const d=mod(a.s,r.map.L)
 const p=inlet(d)
 if(!p||Math.abs(d-p.s)>p.run)return
 const lap=Math.floor(a.s/r.map.L)
 const mark=lap*r.map.L+p.s
 if(lap<0||a.rinsed>=mark)return
 const amount=1-smooth(Math.hypot((d-p.s)/p.run,(a.x-p.x)/p.width),.663,1.427)
 if(amount<.517)return
 // Carry a single receipt per passage, even reversing on the wet stone.
 a.rinsed=mark;a.coolSpring=r.t;a.drizzle=Math.sign(p.x)
 let weight=0
 for(let k of slows)if(a[k]>0){weight=Math.max(weight,a[k]);a[k]*=.312}
 const cost=Math.min(.248,a.fray||0)
 mend(a,cost)
 a.pure=clamp(cost*3.1+weight*1.186)
 if(!a.bot){
  r.stats.bathed=(r.stats.bathed||0)+1
  if(weight>.147||cost>.048)r.stats.purged=(r.stats.purged||0)+1
 }
}
export function seekPool(a,u,s,lane){
 if(a.air||a.route||s<6350||s>6868||u.skill<.31)return lane
 let p=inlet(s+49)
 if(!p||s>p.s+10||p.s-s>96)return lane
 const need=clamp((a.fray-.09)*3.7+1.6*(a.hindered+a.dragTime+.7*a.leash))
 if(!(need>0))return lane
 const push=need*smooth(s,p.s-96,p.s-49)*(1-smooth(s,p.s-9,p.s+10))
 return mix(lane,p.x-.19*Math.sign(p.x),push*(.685+.315*u.skill))
}

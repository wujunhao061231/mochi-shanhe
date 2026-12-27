import {clamp,mix,smooth,mod} from '../data.js'
import {burst} from '../moves.js'

// Mark a porcelain roundel in three separate strokes. Only fresh road
// under the four wheels contributes. Both the dye and the bot's sight
// line are sampled from these same curves in metres.
export const strokes=[
 {a:2244,b:2424,r:2.142,need:78.7,x:s=>.286+3.626*smooth(s,2244,2361)},
 {a:2477,b:2647,r:2.191,need:69.4,x:s=>3.61-7.19*smooth(s,2480,2648)},
 {a:2688,b:2954,r:2.125,need:101.3,x:s=>-3.614+7.657*smooth(s,2667,2736)-8.11*smooth(s,2794,2921)}
]
export const pine={s:4145,x:-3.481,w:2.726}
export const bellows=[{s:4268,x:2.967,w:2.817},{s:4412,x:-3.876,w:2.493}]
export const stoke=4592
export const flares=[pine,...bellows]
const signal=(r,a,stage,n)=>{if(!a.bot)r.events?.push({type:'turnWork',key:'clay',stage,n})}
function blue(r,a,k,s,start,dt,i){
 const d=strokes[i]
 if(s<d.a||start>=d.b||k.done & 1<<i)return
 const end=Math.min(s,d.b)
 const fresh=end-Math.max(start,d.a)
 const dx=Math.abs(a.x-d.x(s))
 if(fresh<=0||dx>d.r)return
 k.wet=r.t
 k.trail=i
 k.fill[i]+=Math.min(fresh,a.v*dt*1.14)
 if(k.fill[i]<d.need)return
 k.done|=1<<i
 k.last=r.t
 k.s=s
 k.note=i
 k.count++
 signal(r,a,'glaze',k.count)
 // Each additional brushstroke strengthens the colour. The last stroke
 // wakes the whole wheel, but the spill of speed waits for the exit.
 a.nitro=Math.min(100,a.nitro+6+k.count)
 if(!a.bot)r.stats.painted=(r.stats.painted||0)+1
}
function kindle(r,a,k,s,start){
 for(let i=0;i<flares.length;i++){
  const b=flares[i]
  if(start>=b.s||s<b.s||Math.abs(a.x-b.x)>b.w)continue
  k.stoked|=1<<i
  k.lit=r.t
  k.roll=i
  // 错过松柴仍可接住两阵风，借炭复燃一层。拾柴后每阵风都能多添一层。
  if(!i||k.bundle||k.stoked===6)k.bundle++
  signal(r,a,i===0?'pine':k.bundle?'wind':'spark',k.bundle)
 }
}
export function wheelAndFire(r,a,before,dt){
 if(a.route||a.out||a.scatter||a.done||a.s<before||a.s<2080)return
 const L=r.map.L,s=mod(a.s,L)
 if(s<2098||s>4776)return
 const lap=Math.floor(a.s/L)
 if(a.clay?.lap>lap)return
 const k=a.clay?.lap===lap?a.clay:a.clay={lap,high:-1,count:0,fill:[0,0,0],done:0,bundle:0,stoked:0,roll:-1,wet:-50,last:-50,lit:-50,flush:-50,wake:-50}
 // Reversing over a patch of wet slip cannot paint it twice. Also cross
 // off missed gates even in the air, and ignore discontinuous jumps.
 const prev=Math.max(k.high,before-lap*L)
 if(s<=prev)return
 k.high=s
 if(s-prev>3.4||a.wall>.033||a.v<12)return
 // A lit draught reaches riders taking the last jump as well.
 if(s<4480&&(a.air||a.h>.209))return
 if(s<3011){
  for(let i=0;i<3;i++)blue(r,a,k,s,prev,dt,i)
  if(prev<2977&&s>=2977&&k.count>=2){
   k.flush=r.t
   signal(r,a,'throw',k.count)
   burst(a,k.count===3?1.32:.633,k.count===3?1.06:.784)
  }
 }else if(s>4000){
  if(s<4480)kindle(r,a,k,s,prev)
  if(prev<stoke&&s>=stoke&&k.bundle){
   k.wake=r.t
   signal(r,a,'lit',k.bundle)
   burst(a,[0,.764,1.257,1.835][k.bundle],[0,.719,.98,1.143][k.bundle])
   a.nitro=Math.min(100,a.nitro+k.bundle*4)
   if(!a.bot)r.stats.fuel=(r.stats.fuel||0)+k.bundle
  }
 }
}
export function seekClay(a,u,s,target){
 if(a.air||a.route||u.blocked||u.skill<.193||s<2114||s>4452)return target
 const k=u.skill,lead=s+Math.min(36,a.v*(.257+.169*k))
 if(s<2978){
  for(let i=0;i<strokes.length;i++){
   const d=strokes[i]
   if(lead<d.a-71||lead>d.b+15)continue
   const reach=smooth(lead,d.a-71,d.a+7)*(1-smooth(lead,d.b-28,d.b+15))
   let weight=(.279+.705*k)*reach
   return mix(target,d.x(lead)+u.bias*1.056,weight)
  }
 }else if(s>3914&&k>.243){
  for(let b of flares){
   if(s<b.s-144||s>b.s+18)continue
   if(b===bellows[1]&&!a.clay?.stoked)return target
   let w=smooth(s,b.s-144,b.s-35)*(1-smooth(s,b.s-16,b.s+18))
   return mix(target,b.x+u.bias*.543,w*(.658+.339*k))
  }
 }
 return target
}

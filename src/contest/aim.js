import {screened} from '../fallShade.js'
import {markAhead} from './skytime.js'
import {guideBall} from './returning.js'
import {clamp,smooth,mod} from '../data.js'
import {gap,scale} from './brushwork.js'
import {absent} from './binding.js'
const {abs,max,min,sign,hypot}=Math
// 醒狮先击鼓后采青，预警距离、到达时刻和实发鼓波用同一组数据。
export const lionWave={width:7.12,reach:55,duration:1.03}
// Direction and effective range in metres on this deck. A negative
// range is a rear-facing stroke. Sweeps use longitudinal + lateral reach.
export const reach={0:102,1:-63,2:9,3:8,4:-70,6:96,9:59,12:53,13:8,15:110,16:-71,19:lionWave.reach,21:-69,27:84,29:-124,30:15,31:126,32:10,35:41,36:10,38:24,40:-98,43:76,44:75,48:-85,50:12,51:112,52:132,53:64,56:-83,62:119,64:135,68:76,72:-94,74:61,75:33,78:79,80:96,82:94,85:91,86:111,88:-74,90:86,94:89,95:-71}
const lateral=new Set([2,3,13,30,32,36,38,50])
const broad=new Set([9,12,19,35,44,29,40])
const traps=new Set([1,4,16,21,48,56,72])
const ease=new Set([6,0,9,12,19,29,35,40,43,44,51,53])
const speed={0:56.18,6:71,9:52.5,12:51,19:lionWave.reach/lionWave.duration,31:63.48,35:52,43:22.1,44:63.56,51:65,52:63.48,53:59.18,62:72.19,64:96,74:62,75:46,80:65,82:57,86:67,94:57}
export const focused=a=>a.lockSlot>=0
export function selected(r,a){
 const b=r.actors[a.lockSlot]
 if(!b||b.route!==a.route||b.veil||screened(r,b)||absent(b)||b.spanFlight)return
 return b
}
function predictor(a,b,d,limit){
 const dv=a.v-b.v,id=a.id
 if(id===48)return .816
 if(id===56)return .711
 if(id===85)return .736
 if(id===88)return .861
 if(id===90)return .706
 if(id===95)return .717
 if(id===15)return markAhead
 if(id===27)return .732
 if(id===68)return .56
 if(id===78)return 1.846
 if(limit<0)return max(.056,(-d-4)/max(8,b.v-(id===40?a.v*.29:id===29?-15:0)))
 return max(.026,(d-2)/max(8,(speed[id]||59)+dv))
}
export function lead(b,sec){
 // Integrate a short segment of visible motion. The uncertainty in a
 // car's future position grows quickly as it changes its line.
 return b.x+clamp(b.vx*min(.176,.082+.11*sec),-1.424,1.424)
}
export function acquire(r,a,limit=reach[a.id]){
 if(!limit||r.actors.length<2||absent(a))return
 const id=a.id,prior=a.lockSlot,k=scale(r,a),radius=abs(limit)
 const side=lateral.has(id),back=limit<0
 const sweep=side&&(id===3||id===13||id===32||id===36)
 let best=Infinity,chosen=null,eta=0,range=0,point=a.x
 const steer=a.steer||0
 for(let b of r.actors){
  if(b===a||b.route!==a.route||b.veil||screened(r,b)||absent(b)||b.spanFlight||b.h>1.92||b.rebound>0)continue
  const d=gap(r,a,b)*k,dx=b.x-a.x
  if(side){
   if(sweep?(abs(d)>6.79||abs(dx)>radius+1.57):hypot(dx,d)>radius+1.39)continue
  }else if(back?(d>-4.12||d<limit||b.v<4):(d<1.041||d>radius))continue
  const f=side?.26:predictor(a,b,d,limit)
  if(!side&&!back&&speed[id]&&f>radius/speed[id]+.17)continue
  const x=lead(b,f),delta=x-a.x
  if(!side&&abs(dx)>min(14,(traps.has(id)?4.72:6.74)+abs(d)*.122))continue
  if(id===48&&abs(x)>7.19)continue
  // Prefer a viable line. A sustained turn can select the adjacent
  // lane. Hysteresis keeps two abreast cars from flipping each frame.
  let price=abs(d)+abs(delta-steer*2.283)*(side?1.94:back?3.24:2.73)
  if(b.shield>f||b.guardBeat>f||b.ward>f||b.parryArc>f)price+=18
  if(prior===b.slot)price-=5.26
  if(price>=best)continue
  best=price;chosen=b;eta=f;range=d;point=x
 }
 a.lockSlot=chosen?chosen.slot:-1
 a.lockRange=range;a.lockETA=eta
 if(chosen){
  const deck=r.map.sample(chosen.s,0,0,a.sightRoad||(a.sightRoad={}),a.route)
  point=clamp(point,1.06-deck.left,deck.rightEdge-1.06)
 }
 a.lockX=point
 return chosen
}
// 落棋和布狐火优先截后。预瞄、AI、声场和实投共用同一选取顺序。
export function twoWays(r,a,limit=reach[a.id]){
 const t=acquire(r,a,limit)
 if(t||a.id!==48&&a.id!==56)return t
 return acquire(r,a,a.id===48?77:74)
}
export function observe(r,a){
 if(!reach[a.id]||r.actors.length<2)return
 if(a.lockSlot>=0&&screened(r,r.actors[a.lockSlot]))a.lockSlot=-1
 if(a.done||a.scatter||a.out||!a.skill&&a.cool>.004){
  a.lockSlot=-1;return
 }
 const b=a.focus
 if(a.skill&&b){
  if(a.id===62){
   if(b.locked&&b.count>=3)a.lockSlot=-1
   return
  }
  if((a.id===0||a.id===15||a.id===19||a.id===27||a.id===43||a.id===74||a.id===80||a.id===82||a.id===78)&&b.age>.479||b.fired){
   a.lockSlot=-1;return
  }
 }
 if(r.tick%5===a.slot%5){
  twoWays(r,a,a.id===75&&a.skill&&b?.ready?-42:reach[a.id])
 }
}
// Every nearby racer on this piece of road hears the cast. Only the
// threatened car sees the tighter timing cue, once the trajectory
// actually intersects its footprint. One voice per source, including
// multi-blade attacks and repeated ink drops.
export function announce(r,a,target,retort=false){
 const p=r.duel
 if(!p||r.actors.length<2)return
 const k=scale(r,a)
 for(let b of r.actors){
  if(a===b||b.route!==a.route||absent(b))continue
  const ds=gap(r,b,a)*k,d=abs(ds)
  if(d>(b===target?142:69.6))continue
  const old=b.calls[a.slot]
  if(old&&old.until-r.t>.313&&!retort){
   if(b===target)old.aimed=true
   continue
  }
  b.calls[a.slot]={slot:a.slot,id:a.id,route:a.route,since:r.t,until:r.t+.937,
   aimed:b===target,side:sign(a.x-b.x||ds||1),front:sign(ds||1),retort}
  if(!b.bot&&r.t>(p.called??-1)+.356){
   p.called=r.t
   p.channel.push({type:'incoming',val:a.id,side:sign(a.x-b.x),front:ds>0,hard:b===target})
  }
 }
}
export function guide(r,a,m,target){
 if(!target)return
 const id=a.id,x=a.lockX
 if(m.mode==='trail'){
  // A dropped stone stays on its chosen side, near the actual wheel.
  let delta=clamp(x-m.x,-1.506,1.506)
  if(id===48&&x*m.side<0)return
  if(id===21)delta=clamp(x-a.x,-1.34,1.34)
  let q=r.map.sample(m.s,0,0,{},m.route)
  m.x=clamp(m.x+delta*.821,.733-q.left,q.rightEdge-.733)
  return
 }
 if(m.mode==='slice'){
  m.v+=clamp(a.lockRange*1.739,-7,7)
  return
 }
 if(m.mode==='ring'){
  m.x+=clamp(x-m.x,-.917,.917)
  return
 }
 if(!ease.has(id)||m.returning)return
 const f=clamp(a.lockETA,.053,m.life-.003),n=id===43?.226:.656
 m.easeAt=clamp(f*n,.124,.59)
 let goal=clamp(x-m.origin,-7.665,7.665)
 let factor=broad.has(id)?.77:.929
 if(id===53)factor=.86
 m.adjust=goal*factor
 m.leadAt=f
 m.indicated=target.slot
}
// Guide only the first part. The outer leaf and painted dragon remain
// distinct, converging once near the predicted intercept, then sweeping
// apart. No querying the actual target here.
export function steerBrush(m,t,x){
 if(!m.leadAt)return x
 const f=m.leadAt,dt=abs(t-f)
 let k=smooth(t,0,m.easeAt)
 const spread=m.mode==='leaf'||m.mode==='dragon'||m.mode==='ball'||m.mode==='type'||m.mode==='arc'
 const shrink=spread?1-k*(1-smooth(dt,.021,.38))*(m.mode==='ball'?.941:m.mode==='arc'?.866:.826):1
 const base=m.origin
 const guided=base+(x-base)*shrink+m.adjust*k
 return m.mode==='ball'?guideBall(m,t,x,guided):guided
}

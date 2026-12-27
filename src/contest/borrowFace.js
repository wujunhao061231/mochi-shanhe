// 影戏读公开动作，九尾截取已释放的余势。永远不交换车、方向、位置或按键状态。
import {CARS,clamp} from '../data.js'
import {screened} from '../fallShade.js'
import {burst} from '../moves.js'
import {absent,mend,cleanse} from './binding.js'
import {acquire} from './aim.js'
import {mark,gap,scale} from './brushwork.js'
const {abs,min,max,sign}=Math
const tone=(r,id,step,side)=>r.duel.channel.push({type:'silhouette',val:id,pitch:step,side})
const lit=(r,a,t)=>!absent(a)&&t&&!absent(t)&&a.route===t.route&&!a.scatter&&!t.veil&&!t.spanFlight&&!screened(r,t)&&abs(gap(r,a,t)*scale(r,a))<104
const role={'攻势':0,'疾行':1,'守御':2,'辅助':3,'控场':4,'换势':5}
export function theatre(r,a,b){
 if(a.id!==33)return
 const candidate=acquire(r,a,86)||acquire(r,a,-49)
 a.lockSlot=-1
 if(!candidate)return
 b.paper={slot:candidate.slot,role:role[CARS[candidate.id].role],start:b.age,done:0,face:candidate.id,
  side:sign(candidate.x-a.x||1),route:a.route,tint:candidate.id}
}
// 对方先交大招，皮影借其势。迟迟不动，灯影只借到车的本色。
// 拿到一次回声后立即收竿，复制的是一个动作，不能复制另一只皮影的复制。
export function imitate(r,a,b,counter){
 const m=b.paper
 if(!m||m.done)return
 const u=r.actors[m.slot]
 const cut=!lit(r,a,u)||a.route!==m.route
 if(cut){m.cut=true;m.done=b.age||.001;return}
 if(b.age<.385)return
 const nitro=u.surge>.063,shelter=u.shield>.02||u.ward>.02||u.brace>.3
 const real=nitro||shelter||u.skill>0&&u.id!==33
 if(!real&&b.age<2.632)return
 const k=m.role=nitro?1:shelter?2:m.role
 m.done=b.age;m.real=real
 const q=real?1:.624
 if(k===0||k===4){
  m.caught=!!counter(r,a,u,0,.238,q)
  // 对手离开了可交战的路段时不隔山出手。
  if(!m.caught){m.cut=true;return}
 }else if(k===1){
  const span=nitro?clamp(u.surge,.594,1.313):.827
  burst(a,span*q+.343,1.517+.279*q)
  a.nitro=clamp(a.nitro+6*q,0,100)
 }else if(k===2){
  a.shield=max(a.shield,1.76*q)
  a.shielded=max(a.shielded,2.213*q)
 }else if(k===3){
  cleanse(a);mend(a,.35*q)
  a.secondary=max(0,a.secondary-3.187*q);a.nitro=clamp(a.nitro+16*q,0,100)
 }else{
  if(a.nitro>=50){a.brace=max(a.brace,1.36*q);a.shielded=max(a.shielded,2.07*q)}
  else a.nitro=clamp(a.nitro+19*q,0,100)
 }
 mark(r,a,'echo',.51,u.id,m.side)
 if(!a.bot)tone(r,a.id,k,m.side)
 r.duel.audit?.('borrow',{from:a,cast:r.stats.casts,id:a.id},u,k,+real)
}
// 第一次狐火从目标前方的路面开花。落点只算一次，0.71 秒预警期内可以变线或防守。
export function foxGate(r,a,b,add,enemy){
 if(!enemy)return false
 const at=.711,k=scale(r,a),x=a.lockX,side=sign(x-a.x||1)
 const m=add(r,a,{mode:'foxGate',s:enemy.s+max(9,enemy.v)*at/k,x,origin:x,v:0,wait:at-.062,
   w:1.715,len:6.28,h:1.125,life:at+.318,power:.88,i:0,side,aimed:enemy.slot})
 if(!m)return false
 b.hunt=enemy.slot
 return true
}
export function attachFox(r,m,target){
 const a=m.from
 if(!m.cast||a.grasped===m.cast||target.foxBind||!lit(r,a,target)||target.brace)return
 a.grasped=m.cast
 target.foxBind={from:a.slot,cast:m.cast,age:0,limit:1.736,x:target.x,route:a.route,side:sign(a.x-target.x||1)}
 if(!target.bot||!a.bot)tone(r,56,0,target.bot?-target.foxBind.side:target.foxBind.side)
}
function steal(r,a,u,b,fuel,seconds){
 // 大满的一瞬推力仍然属于出手的人。只截取一次尾段，既不重放首冲，也不清除下一槽。
 u.nitro=max(0,u.nitro-fuel)
 u.surge=max(0,u.surge-seconds)
 if(seconds){
  burst(a,.398+seconds*1.389,1.768)
  a.nitro=clamp(a.nitro+seconds*8,0,100)
 }else a.nitro=clamp(a.nitro+fuel,0,100)
 const h=mark(r,a,'echo',.691,56,-b.side)
 if(h){h.foxSource=u.slot;h.seconds=seconds;h.taken=fuel}
 if(!a.bot||!u.bot)tone(r,56,seconds?2:1,a.bot?b.side:-b.side)
 r.duel.audit?.('siphon',{from:a,cast:b.cast,id:56},u,fuel,seconds)
 u.foxBind=null
}
export function resolveFox(r,dt){
 for(const u of r.actors){
  const b=u.foxBind
  if(!b)continue
  b.age+=dt
  const a=r.actors[b.from]
  if(!a||b.route!==a.route||!lit(r,a,u)||u.air>.104||u.shield||u.parryArc||u.brace||u.immune||abs(u.x-b.x)>2.815){
   u.foxBind=null
   if(!absent(u)){
    mark(r,u,'guard',.396,56,b.side)
    if(!u.bot)tone(r,56,-1,b.side)
   }
   continue
  }
  // 先留一小段变线窗口。附影期内用护持、解缚、跃起或换到另一条路，都能主动斩断。
  if(b.age>.615&&u.surge>.251){
   const span=min(.828,u.surge*.378)
   steal(r,a,u,b,0,span)
  }else if(b.age>=b.limit){
   const fuel=max(0,min(13,u.nitro*.296,100-a.nitro))
   if(fuel>0)steal(r,a,u,b,fuel,0)
   else u.foxBind=null
  }
 }
}


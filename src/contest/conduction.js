// 相遇才触发的后半招。记录触发的施法，不让同一辆车反复拿到第二份奖励。
import {clamp} from '../data.js'
import {burst} from '../moves.js'
import {mark,owner} from './brushwork.js'
import {absent,cleanse,mend} from './binding.js'
const {sign}=Math
const tone=(r,a,n,side)=>{if(!a.bot)r.duel.channel.push({type:'bodyNote',val:a.id,pitch:n,side})}
export function earnThunder(r,m,a){
 const car=m.from,b=car.focus
 if(!b||!car.skill||!m.cast||owner(r,car).stats.casts!==m.cast||b.chargeAt||absent(car)||car.route!==a.route)return
 b.chargeAt=b.age;b.glow=.71;b.msg='引雷'
 b.storm=1;b.arcLife=2.236
 b.hand=sign(a.x-car.x||m.side||1)
 b.spark={route:a.route,x:a.x,s:a.s,k:m.k}
 // 雷击沿来路回引，挡住一次反击。无人追击时余电回到自己的氮气槽。
 tone(r,car,0,b.hand)
 r.duel.audit?.('storm',m,car,1,0)
}
export function groundThunder(r,a,b,blocked){
 if(!b.storm)return
 b.storm=0;b.glow=.507;b.discharge=b.age;b.msg=blocked?'化雷':'归电'
 a.nitro=clamp(a.nitro+(blocked?13:9),0,100)
 if(blocked)burst(a,.856,1.376)
 mark(r,a,'thunder',.461,85,b.hand)
 tone(r,a,blocked?1:2,b.hand)
}
// 百草不抹掉命中瞬间和横移，只看接下来的一剂余药能否消去后效。
export function taste(r,a,b){
 if(!b.potion||b.age>b.potion||a.scatter)return
 const bitter=a.leash>0||a.snared>0||a.hindered>0||a.winded>0||a.blindBoost>0||a.foxBind||a.eclipse||a.hinderGrip>0
 if(!(bitter||a.dragTime>0))return
 b.potion=0;b.glow=.57;b.aftertaste=b.age;b.msg='回甘'
 a.nitro=clamp(a.nitro+(bitter?15:9),0,100)
 cleanse(a);mend(a,.112)
 mark(r,a,'herb',.751,63,sign(a.x||1))
 tone(r,a,0,sign(a.x||1))
 r.duel.audit?.('herb',{id:63,from:a,cast:owner(r,a).stats.casts},a,bitter?15:9,0)
}
export function passCurrent(r,dt){
 for(const a of r.actors){
  if(a.id!==85&&a.id!==63||absent(a)||!a.skill)continue
  const b=a.focus
  if(!b)continue
  if(a.id===63&&b.potion)taste(r,a,b)
  if(a.id===85&&b.storm&&(a.skill<=dt+.001||b.age>=b.chargeAt+b.arcLife))groundThunder(r,a,b,false)
 }
}

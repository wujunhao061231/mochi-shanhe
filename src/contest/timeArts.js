// 漏刻借时与日晷留影。都以物理秒为准。封住的是这一小段推力与冷却，
// 车辆的踏板、方向盘、落地、碰撞保护和解体计时始终按正常时间工作。
import {mark,owner} from './brushwork.js'
import {shorten} from './tempo.js'
import {absent} from './binding.js'
const {min,max,abs}=Math
import {CLOCK} from './hours.js'
const tell=(r,a,val,k,side=0)=>{
 if(!a.bot)r.duel.channel.push({type:'dialNote',val,pitch:k,side})
}
export function shade(r,m,a,side,k){
 const car=m.from
 const span=CLOCK.span*min(1,k)
 if(a.eclipse||span<=0||absent(a)||a.brace>0)return
 a.eclipse={age:0,from:car.slot,span,side:m.side,x:a.x,route:a.route,held:0,rebate:0}
 a.boost=false
 a.drawWind=0
 tell(r,a,78,0,side)
}
// 推力停在晷影中，原来尚未耗完的氮气在出影后接着燃烧。留给原车的冷却
// 只取自对手实际被冻结的时间，扫到多人也不能突破每轮的上限。
export function moveSun(r,dt){
 for(let a of r.actors){
  const e=a.eclipse
  if(!e)continue
  const car=r.actors[e.from]
  if(!car||absent(a)||a.route!==e.route||a.air>.083||a.h>.428||a.shield||a.veil||a.brace||abs(a.x-e.x)>CLOCK.exit||e.age>=e.span){
   a.eclipse=null
   if(!absent(a)){
    const q=mark(r,a,'sunrise',.49,78,e.side)
    if(q)q.early=e.age<e.span
    tell(r,a,78,e.age<e.span?2:1,e.side)
   }
   continue
  }
  e.age+=dt
  if(!absent(car)&&car.skill&&car.focus){
   const b=car.focus
   const part=min(CLOCK.returnCap-(b.eclipseGain||0),dt*.676)
   if(part>0){
    const v=shorten(car,part)
    b.eclipseGain=(b.eclipseGain||0)+v
    e.rebate+=v
   }
  }
 }
}
// 铜壶中的水只给一次机会。正在喷气时，减慢尾段流逝，不能增加大满的起喷峰值。
// 否则回拨一次副术冷却。副术尚在手上时保留到本次铜漏收势为止。
export function pourTime(r,a,b,n){
 const value=n===3?.711:n===2?.524:.263
 if(a.surge>.1){
  a.timeWater=value;b.flowMode=1
  tell(r,a,71,1)
 }else{
  b.savedZ=n===3?3.08:n===2?2.372:1.061
  b.flowMode=2
  sideTime(r,a,b)
 }
}
export function sideTime(r,a,b){
 if(!b.savedZ||a.secondary<=.001)return
 const held=min(a.secondary,b.savedZ)
 a.secondary=max(0,a.secondary-held)
 b.savedZ=0;b.turned=b.age
 mark(r,a,'hour',.617,71,1)
 tell(r,a,71,2)
 r.duel.audit?.('clock',{id:71,from:a,cast:owner(r,a).stats.casts},a,held,0)
}


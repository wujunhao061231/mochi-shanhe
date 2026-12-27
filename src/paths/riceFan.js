// 龙脊下坡。甩出第一道穗浪能自净，横掠整幅簸席才能把谷风送出去。
// 每辆车只计一笔连续漂移的净横移。车身转角、被撞位移和来回摆动都不累计。
import {burst} from '../moves.js'
import {cleanse} from '../contest/binding.js'
import {notice} from '../workScore.js'
const {max,min,abs}=Math
export const fan={a:6842,z:7037,first:4.116,big:9.534,reach:139,speed:116}
// 若换道、解体或逆行打断这一笔，已结算的净化仍有效，不补发出弯提速。
export function breakStroke(b){
 if(!b)return
 b.active=false
 if(b.first)b.release=true
}
export function thresh(r,a,log,s,q,ready,dt){
 const b=log.husk??={far:fan.a,active:false,best:0,first:0,big:0,release:false,blown:0}
 if(b.release||s<=b.far||s<fan.a)return
 const firstFrame=b.far
 b.far=s
 if(a.wall||a.rubbing||a.scatter||a.rebound>.5||a.railSide||a.brake||a.hit||a.air||
   a.crowdGrace>.031||a.dodge>.001||(b.active&&firstFrame<q-.128))return breakStroke(b)
 const tracking=ready&&a.gas&&a.v>=17&&!a.hit&&!a.air&&a.driftTime>0&&a.slideDir===1&&a.slipAngle>.09&&s<fan.z
 if(tracking){
  if(!b.active||firstFrame<q-.128||b.lost>.119){
   b.active=true;b.low=b.x=a.x;b.span=b.width=b.lost=0;b.began=r.t
  }
  // 接触脉冲与位置矫正不能替车手扬谷。物理子步内的位移受当前横向车速约束。
  const dx=a.x-b.x
  b.x=a.x;b.lost=0
  if(abs(dx)>(abs(a.vx)+1.34)*dt+.015)return breakStroke(b)
  b.low=min(b.low,a.x)
  b.span=max(0,a.x-b.low)
  b.best=max(b.best,b.span)
  b.width=b.span
  if(!b.first&&b.span>=fan.first){
   b.first=r.t;b.at=s
   cleanse(a)
   notice(r,a,s,'rice','toss',a.x)
  }
  if(!b.big&&b.span>=fan.big){
   b.big=r.t;b.seed=s
   const waves=r.works.huskWaves??=[]
   waves.push({t:r.t,s,lap:log.lap,x:a.x,owner:a.slot,log:b})
   notice(r,a,s,'rice','winnow',a.x)
  }
 }else if(b.active){
  b.lost+=dt
  if(b.lost<.061&&s<fan.z&&a.driftTime)return
  b.active=false
  if(b.first&&!b.release&&ready&&a.gas&&!a.hit){
   b.release=true;b.out=r.t;b.exit=s
   burst(a,b.big?2.063:.706,b.big?1.926:1.024)
   notice(r,a,s,'rice',b.big?'gale':'eddy',a.x)
  }
 }
}
// 每个风头只清理前方落在同一路面的两类轻陷阱，保留自己的布置和其他对抗。
// 风按桩号推进，使用与飞穗完全相同的速度。跳台另一端和岔路上的陷阱不受影响。
export function fanPasses(r,m,dt){
 if(m.route||m.v||m.wind>0||m.age<m.wait||m.age>=m.life||m.mode!=='trail'&&m.mode!=='sugar')return false
 for(let w of r.works.huskWaves){
  const age=r.t-w.t
  if(age<0||age>fan.reach/fan.speed+.17||m.from.slot===w.owner)continue
  const dist=m.s-w.s-w.lap*r.map.L
  if(dist<0||dist>fan.reach||dist>age*fan.speed+3||dist<(age-dt)*fan.speed-9)continue
  w.log.blown++
  w.clean={s:w.s+dist,x:m.x,t:r.t}
  if(w.owner===0&&w.log.blown===1)r.events.push({type:'turnWork',stage:'sift',key:'rice',s:m.s,x:m.x})
  return true
 }
 return false
}

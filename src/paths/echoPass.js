// 九门水关。上层第六孔处的跳台，正对回程可穿行的第六券门。
// 两声风铎相隔大半段山路。凭记忆选线，错过上层仍可直接走近道。
import {notice} from '../workScore.js'
import {receiveBell} from '../pickup/clash.js'
export const hanging={lift:7352,answer:11089.3,route:7,bell:7348.835}
export function bridgeChimes(r){
 const {L}=r.map,{lift,answer,route}=hanging
 for(let a of r.actors){
  if(a.s<=0||a.s<=a.lastFlagS||a.scatter||a.done||a.out||a.v<6)continue
  const lap=Math.floor(a.s/L),s=a.s-lap*L,q=a.lastFlagS-lap*L
  if(s<lift||s>answer+4)continue
  const log=a.roadArt
  if(!log||log.lap!==lap)continue
  if(!a.route&&q<lift&&s>=lift&&!log.highBell&&a.air&&a.jump===1&&a.h>.35&&Math.abs(a.lastRamp-lap*L-7349)<1.71){
   log.highBell={t:r.t,lap}
   notice(r,a,s,'bronzeBell','first',a.x)
  }
  if(q>=answer||s<answer||a.route!==route||log.lowBell)continue
  const ring=!!log.highBell
  // 道具已满、道具关闭时照常走近路，绝不替换车手保留的道具。
  const charm=ring&&receiveBell(r,a)
  if(ring&&!charm)a.shield=Math.max(a.shield||0,1.719)
  log.lowBell={t:r.t,lap,ring,charm}
  notice(r,a,s,'bronzeBell',ring?'pair':'second',a.x)
 }
}
export function bellPilot(u,s,line){
 if(s<7181||s>7406||u.skill<.481||u.me.route||u.me.air)return line
 const hold=Math.min(1,(s-7181)/98,(7406-s)/51)
 return line+(-3.2+u.bias*.94-line)*hold*.874
}


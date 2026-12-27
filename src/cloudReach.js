import {clamp,mix,smooth,mod} from './data.js'
import {notice,ink,crossOnce} from './workScore.js'
import {burst} from './moves.js'
const {min,max,abs}=Math
export const cloudEye=5240,cloudX=3.518,windTime=.19,landingX=1.834
// 天门崖边的云涌补一次垂直冲量。保留整段原有飞行时间、翻转、氮气和俯仰，绝不再发一次起跳。
// 飞得越快，越早遇到下坡。云涌的托力随初速度减小，只补不抢回玩家已有的纵向动量。
export function updraft(r,a,log,s,q,ready,dt){
 if(s<cloudEye||q>5518)return
 if(crossOnce(log,0,s,cloudEye,q)&&a.air>0&&a.h>=.617&&a.h<6.983&&a.v>28&&abs(a.x-cloudX)<3.321){
  let aim=11.981-7.332*smooth(a.v,55,92)
  let kick=clamp(aim-a.vy,0,16.325)*(1-smooth(a.h,4.21,6.13))
  log.stack={t:r.t,age:0,kick,jump:a.lastRamp,on:true}
  ink(a,5)
  notice(r,a,s,'draft','leap',a.x)
 }
 const h=log.stack
 if(!h?.on)return
 if(a.lastRamp!==h.jump||a.scatter){h.on=false;return}
 if(a.air){
  let t=h.age
  h.age+=dt
  if(t<windTime)a.vy+=h.kick*(smooth(h.age,0,windTime)-smooth(t,0,windTime))
  return
 }
 h.on=false
 h.touch=s
 if(s>5269&&s<5490&&!a.wall&&!a.rubbing&&a.v>20&&abs(a.x-landingX)<3.64){
  burst(a,.894,1.198)
  ink(a,7)
  h.gold=true
  notice(r,a,s,'draft','braid',a.x)
 }
}
export function skyRunner(r,u,s,line){
 if(s<4961||s>5472||!u.brave&&u.skill<.537||u.i===1)return line
 let x=s<5246?cloudX:landingX
 return mix(line,x+u.bias*.786,smooth(s,4978,5151)*(1-smooth(s,5318,5472))*(.754+.226*u.skill))
}
// 穿过斜上方的扶摇廊时气流被高桥挡回。仅对很高的滑翔压低升力，渐进减速，不设位置硬上限。
export function underpass(a,s,g,slope){
 if(a.route||s<5204||s>5380||a.h<3.96)return g
 let level=smooth(a.h,3.96,8.31)*smooth(s,5204,5267)*(1-smooth(s,5343,5380))
 let up=max(0,a.vy-slope)
 return g+level*(max(0,22.74-g)+min(26,max(0,up-(9.261-a.h)*1.01)*3.48))
}

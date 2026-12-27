// 刺桐 · 和海鲲竞渡。每名车手从过线那一刻独立计时，不会因前车先过而丢掉起跑机会。
// 潮影是计时标志，没有碰撞包络。它的行程只服从赛场时间，玩家变速、倒车不能令它停下等人。
import {clamp,mix,mod,smooth} from './data.js'
import {notice,ink,crossOnce} from './workScore.js'
import {burst} from './moves.js'
import {shorten} from './contest/tempo.js'
const {sin,cos,PI,min,max,abs}=Math
export const reefStart=3912,reefEnd=4425,travelTime=7.384,lead=76.8
export const podX=s=>.47+3.142*cos((s-3989)*PI/186.73)
export const markS=age=>{
 let u=clamp(age/travelTime)
 return reefStart+lead+(reefEnd-reefStart-lead)*u-26.321*u*(1-u)-9.27*sin(u*PI*2)
}
export function inPlume(diff,side){
 return smooth(diff,6.2,24.127)*(1-smooth(diff,49,91.62))*(1-smooth(abs(side),.785,2.665))
}
export function seaRace(r,a,log,s,q,ready,dt){
 if(s<reefStart||q>reefEnd+42)return
 if(crossOnce(log,0,s,reefStart,q)){
  log.ray={launch:r.t-dt*clamp((s-reefStart)/(s-q)),energy:0,draft:0,
   over:false,first:0,best:s,pass:-92,fail:false}
  notice(r,a,s,'ray','call',a.x)
 }
 const h=log.ray
 if(!h||h.fail||h.over)return
 let age=r.t-h.launch,p=markS(age)
 let lag=p-s
 h.draft=0
 if(age>travelTime&&s<reefEnd){h.fail=true;return}
 if(ready&&a.gas&&a.v>26&&s>h.best&&h.energy<21){
  h.draft=inPlume(lag,a.x-podX(s))
  let old=h.energy
  h.energy=min(21,old+dt*6.786*h.draft)
  ink(a,h.energy-old)
  if(old<7&&h.energy>=7){
   h.first=r.t
   notice(r,a,s,'ray','wake',a.x)
  }
 }
 h.best=max(s,h.best)
 if(lag<=0){
  // 前后两车都能在两个固定物理步之间过终点。用线性插值判定毫秒级的先后。
  const stamp=age-dt*clamp((s-reefEnd)/max(.00001,s-q))
  if(stamp<=travelTime&&!a.wall&&!a.rubbing){
   h.over=true;h.pass=r.t;h.s=s;h.draft=0;h.time=age
   burst(a,1.044,1.194)
   ink(a,11)
   shorten(a,1.368)
   notice(r,a,s,'ray','overtake',a.x)
  }else if(stamp>travelTime)h.fail=true
 }
}
export function tidePilot(r,u,s,line){
 if(s<3896||s>4419||u.i===4||u.skill<.361)return line
 let h=u.me.roadArt?.ray
 if(h&&(h.fail||h.over))return line
 const d=h?markS(r.t-h.launch)-s:64
 const f=smooth(s,3896,3968)*(1-smooth(s,4347,4419))*(1-smooth(d,63,86))
 return mix(line,podX(s+23)+u.bias*1.81,(.41+.476*u.skill)*f)
}
export function tideSprint(r,u,a,s,c){
 if(a.route||u.skill<.431||!c.gas||a.air||a.wall||c.drift||s<4046||s>4361)return
 const h=a.roadArt?.ray
 if(h&&!h.fail&&!h.over&&markS(r.t-h.launch)-s<49&&a.nitro>=50&&!a.surge)c.nitro=true
}

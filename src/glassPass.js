// 长城 · 冰面上的每扇六出花都独立计时。雪上留下的车辙与裂冰分开，后车可以借前车的裂纹漂移。
import {mix,clamp,smooth} from './data.js'
import {notice,ink,crossOnce} from './workScore.js'
import {shorten} from './contest/tempo.js'
import {burst} from './moves.js'
const {min,max,floor,abs}=Math
export const floes=[2406,2483,2565,2652]
export const thaw=4.277,grace=.478,span=5.782
const rifts=[1,2,0,1]
export const fissure=(pool,time,row,lane)=>{
 const dt=time-(pool?.[row*3+lane]??-41)
 if(rifts[row]===lane)return 1
 return smooth(dt,grace-.062,grace+.062)*(1-smooth(dt,thaw-.851,thaw))
}
export function playIce(r,a,log,s,q,ready){
 if(s<2391||s>2671)return
 const pool=r.works.frost??=new Float64Array(12).fill(-41)
 for(let i=0;i<4;i++){
  const p=floes[i]
  if(!crossOnce(log,i,s,p,q)||!ready)continue
  let lane=clamp(Math.round(a.x/span)+1,0,2),broken=fissure(pool,r.t,i,lane)>.5
  const seam=i*3+lane
  // 追在同一辆车后面时，不因物理步里先后结算的顺序挨罚，也不反复延长结冰时间。
  if(r.t-pool[seam]>thaw-.426)pool[seam]=r.t
  if(broken&&(!a.driftTime||a.drift<.384||a.v<24)){
   log.cold=true
   if(!a.ward&&!a.shield)a.v*=1-.053*smooth(a.v,12,55)
   notice(r,a,p,'frost','crunch',a.x)
  }else{
   ink(a,broken?7:4)
   log.clear=(log.clear||0)+1
   if(broken){
    shorten(a,.466)
    log.slide=true
   }
   if(i!==3||log.clear<3)notice(r,a,p,'frost',broken?'slide':'star',a.x)
  }
  if(i===3&&log.clear>=3){
   log.bonus=true
   burst(a,.646,.877)
   notice(r,a,p,'frost','clear',a.x)
  }
 }
}
export function icePilot(r,u,s,line){
 const i=floes.findIndex(v=>v>s)
 if(s<2297||i<0||u.skill<.334)return line
 const a=u.me,p=floes[i],d=p-s
 if(d>121||a.driftTime>.13)return line
 let choice=line,best=-99
 // One decision on the approach, then commit. Do not dart across two
 // other cars because a piece of ice changed colour as we approached.
 if(u.pane?.s===p&&d<39)choice=u.pane.x
 else{
  for(let j=0;j<3;j++){
   let x=(j-1)*span+u.bias*1.173
   let loss=fissure(r.works.frost,r.t+d/max(32,a.v),i,j)
   let score=-loss*8.171-abs(x-a.x)*.688-abs(x-line)*.514
   for(let b of r.actors)if(b!==a&&!b.route&&!b.done&&abs(b.s-a.s)<16&&abs(b.x-x)<2.621)score-=4.2
   if(score>best){choice=x;best=score}
  }
  u.pane={s:p,x:choice}
 }
 return mix(line,choice,smooth(121-d,0,92)*(.66+.321*u.skill))
}

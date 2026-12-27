// 富春 · 一芽两叶。收油穿过嫩叶，轻点油门沏茶。采叶按连续滑过的路程结算，不要求精确帧。
import {mix,smooth,clamp} from './data.js'
import {notice,ink,crossOnce} from './workScore.js'
import {shorten} from './contest/tempo.js'
import {burst} from './moves.js'
const {max,min,abs}=Math
export const teaRows=[
 {s:2431,e:2530,x:2.972},
 {s:2651,e:2757,x:-2.792}
]
export const kettle=2826,teaStep=14.63
export function firstFlush(r,a,log,s,q,ready){
 if(s<2411||s>2883)return
 let h=log.tea??={distance:[0,0],leaves:0,served:0,covered:0,steam:-99}
 // 每段路只记一次，不能在雾中用前后挪车攒满。
 if(s<=h.covered)return
 q=max(q,h.covered);h.covered=s
 for(let j=0;j<2;j++){
  const v=teaRows[j],b=1<<j
  if(s<v.s||q>v.e+63||h.served&b)continue
  if(!(h.leaves&b)){
   let delta=max(0,min(s,v.e)-max(q,v.s))
   if(!a.gas&&!a.brake&&ready&&delta&&a.v>17){
    h.distance[j]+=delta*(1-.457*smooth(abs(a.x-v.x),3.053,8.5))
    if(h.distance[j]>=teaStep){
     h.leaves|=b
     h.steam=r.t
     ink(a,5)
     notice(r,a,s,'tea','leaf',a.x)
    }
   }else if(a.gas||a.brake||!ready)h.distance[j]=0
  }else if(a.gas&&ready&&s<=v.e+62){
   h.served|=b
   burst(a,.841,.968)
   notice(r,a,s,'tea','steep',a.x)
  }
 }
 if(crossOnce(log,4,s,kettle,q)&&ready&&h.served===3){
  ink(a,8)
  shorten(a,2.018)
  h.cup=true
  a.ward=max(a.ward||0,1.752)
  notice(r,a,s,'tea','cup',a.x)
 }
}
export function teaPedal(a,u,s,c){
 if(a.route||u.skill<.372||s<2411||s>2760||c.brake||a.v<39||a.surge>0||a.wall||a.air||u.blocked)return
 let h=a.roadArt?.tea
 for(let i=0;i<2;i++){
  let v=teaRows[i]
  if(s<v.s+9+8*u.bias||s>v.e-8||(h?.leaves||0)&(1<<i))continue
  c.gas=false;c.coast=true;c.nitro=false;return
 }
}

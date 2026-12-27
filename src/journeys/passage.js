// 支路上的 d 是车轮实际走过的米数。用它排木柱和匣钵，别用主路投影里程。
// z 正方向朝车道。宽边顺巷，短边朝向车手，弯心处单独检查四角与平行道路的净空。
import {beside} from './yards.js'
const {sin,cos,abs,max,min,ceil,hypot}=Math
export function passages(o,lane){
 const f=o.t.forks[lane-1],len=f.ds*f.scale,s=d=>f.s+d/f.scale
 const station=(d,x=0,h=0)=>o.t.sample(s(d),x,h,{},lane)
 function verge(d,dir,away,w,deep,rise=0){
  const p=o.pos(s(d),dir,away,rise,lane)
  if(d<w*.56||len-d<w*.56)return null
  for(let j=0;j<4;j++){
   const x=w*(j/3-.5)
   for(let k of [-.36,.36]){
    const v=beside(p,p.theta,x,0,k*deep)
    if(!o.clear.rim(v,hypot(w*.177,deep*.25)+.84,lane))return null
   }
  }
  return p
 }
 // 留出真正要占的地块。连续的墙面允许承台相接，商户、舟楫和树木另择位置。
 function reserve(p,w,d,gap=.318){
  const n=ceil(w/max(4.7,d))
  for(let i=0;i<n;i++)o.free(beside(p,p.theta,w*((i+.5)/n-.5),0,0),max(d*.5,.471*w/n)+gap,true)
 }
 function lot(p,w,d,type='ci_wall',h=.161,limit=.913){
  if(!p)return
  const [low,high]=o.sampleLot(p,p.theta,w,d)
  p.y+=min(limit,max(0,high-p.y+.324))
  reserve(p,w,d)
  o.pad(p,p.theta,w,d,type,h)
 }
 return {lane,f,len,s,station,verge,reserve,lot}
}

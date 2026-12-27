// 汴京 · 合扇。过街时的空隙有几种节奏。口越窄，扇尖挪动得越慢。
// 中央金色软绸下给灯芯上色。擦到纸扇时扇骨退让，后车也能借这个空当。
import {ink,notice,crossOnce} from './workScore.js'
import {smooth,mix,clamp} from './data.js'
import {footprint} from './guardrail.js'
import {shorten} from './contest/tempo.js'
const {sin,cos,PI,abs,max,min}=Math
export const stalls=[
 {s:353,period:8.627,phase:.811,r:2.861,gap:4.539,open:.509},
 {s:479,period:10.829,phase:.264,r:1.753,gap:3.713,open:1.953},
 {s:792,period:9.287,phase:.412,r:2.947,gap:3.69,open:.658}
]
export const song=(f,time)=>(time/f.period+f.phase)*PI*2
export function folding(f,time){
 let t=song(f,time)
 // 缓入缓出，靠近极限位置时有余地观察。
 return f.r*sin(t)*(1.115-.115*sin(t)**2)
}
export function foldSide(works,f,time,i,k){
 const dt=time-(works?.fans?.[2*i+(k>0?1:0)]??-90)
 return .204+.796*max(1-smooth(dt,0,.167),smooth(dt,.727,1.579))
}
export function swivel(works,t,f,i,time,k){
 const w=t.sample(f.s).width+.129
 const shift=folding(f,time),phase=song(f,time)
 const gap=f.gap+f.open*(.5+.5*cos(2*phase+.295))
 return (w+(k*shift+gap-w)*foldSide(works,f,time,i,k))*k
}
export function silkFan(r,a,log,s,q,ready){
 if(s<338||s>798)return
 for(let i=0;i<stalls.length;i++){
  const f=stalls[i]
  if(!crossOnce(log,i,s,f.s,q)||a.air||a.h>.163||a.v<5||a.wall)continue
  const left=swivel(r.works,r.map,f,i,r.t,-1),right=swivel(r.works,r.map,f,i,r.t,1)
  const middle=folding(f,r.t)
  const half=clamp(.862*footprint(a),.833,1.575)
  const deep=max(left-a.x,a.x-right)+half
  if(deep>.002){
   // 纸面擦过，没有刚体弹开，也不写围栏碰撞或受伤计数。
   const side=left-a.x>a.x-right?-1:1
   let folds=r.works.fans??=new Array(6).fill(-90)
   folds[2*i+(side>0?1:0)]=r.t
   let shield=a.ward>0||a.shield>0
   if(!shield)a.v*=1-(.039+.085*smooth(deep,0,2.917))*smooth(a.v,6,41)
   notice(r,a,f.s,'silkFan','touch',side)
  }else if(ready&&abs(a.x-middle)<1.778){
   log.tassel=(log.tassel||0)+1
   ink(a,i===2?9:6)
   if(log.tassel===3){a.ward=max(a.ward||0,1.781);shorten(a,1.858)}
   notice(r,a,f.s,'silkFan',log.tassel,a.x)
  }
 }
}
export function readingFans(r,u,s,line){
 if(s<164||s>799)return line
 for(let f of stalls){
  let d=f.s-s
  if(d>156||d< -22)continue
  const eta=clamp(d/max(33,u.me.v),0,3.151)
  const blend=smooth(156-d,0,93)*(1-smooth(-d,0,22))*(.612+.39*u.skill)
  return mix(line,folding(f,r.t+eta)+u.bias*1.013,blend)
 }
 return line
}

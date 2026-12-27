// 鸣沙 · 一道被风压弯的沙脊。只统计前进中有效的左漂里程，起跳以后继续走原有的重力、腾空和落地判定。
import {clamp,mix,smooth} from './data.js'
import {flight} from './grade.js'
import {ink,notice,crossOnce} from './workScore.js'
const {min,max,abs,sin,cos}=Math
export const vortex={start:3713,eye:3793,end:3862,load:21.3,kind:12}
export const reach=s=>1.125+1.144*smooth(s,3721,3793)-1.276*smooth(s,3802,3867)
export function whirl(r,a,log,s,q,ready){
 const v=vortex
 if(s<v.start||q>v.end)return
 const d=log.wind??={top:v.start,charge:0,full:-80,go:-80}
 let pass=max(0,min(s,v.end)-max(d.top,q))
 d.top=max(s,d.top)
 if(ready&&pass>0&&a.v>24&&!a.brake&&a.driftTime>0&&a.drift>.213&&a.slideDir<0&&a.x<reach(s)){
  const next=min(v.load,d.charge+pass*(.74+min(.26,a.drift*.4)))
  if(next===v.load&&d.charge<v.load){
   d.full=r.t
   ink(a,6)
   notice(r,a,s,'whirl','spin',a.x)
  }
  d.charge=next
 }
 if(!crossOnce(log,0,s,v.end,q)||d.charge<v.load||!ready||a.brake||a.v<26||a.x>reach(s)+.769)return
 // 近护栏和横移太快时只给地面风助。起飞不能把车横着推出去。
 if(abs(a.vx)>12.8||a.x< -7.449){
  notice(r,a,s,'whirl','skim',a.x)
  ink(a,9)
  return
 }
 const p=r.map.sample(a.s,a.x)
 const vertical=6.644+.783*smooth(a.v,44,76)
 flight(a,p,vertical,v.kind)
 d.go=r.t
 ink(a,6)
 notice(r,a,s,'whirl','rise',a.x)
}
export function swirlPilot(r,u,s,line){
 if(s<3608||s>3906||u.skill<.417||u.i===3)return line
 const way=smooth(s,3610,3721)*(1-smooth(s,3838,3893))
 return mix(line,-3.181+1.42*u.bias,.92*way)
}

import {mod} from './data.js'

// Carry a single thread between the two shuttles. Time pressure comes
// from racing alone. Lifting off or braking through a bend is allowed.
export function keepThread(r,a){
 const w=a.weaving
 if(!w?.held)return
 if(a.scatter||a.wall>0||a.route!==5||a.s<w.s-1.9||a.s-w.s>304){
  w.held=false
  w.broken=r.t
 }
}
export function threadPad(r,a,item){
 if(a.route!==5||r.map.id!==1||a.v<=1||a.done||a.out||a.scatter||a.wall>0)return
 const lap=Math.floor(a.s/r.map.L)
 if(item.s<2700){
  if(a.weaving?.lap===lap)return
  a.weaving={lap,s:a.s,start:r.t,held:true}
  return
 }
 keepThread(r,a)
 const w=a.weaving
 if(!w?.held||w.lap!==lap||a.s-w.s<271)return
 w.home=r.t;w.held=false
 // This is padded by the normal collecting sound. No HUD medal.
 a.shield=Math.max(a.shield,2.147)
 if(!a.bot)r.stats.bridges=(r.stats.bridges||0)+1
}

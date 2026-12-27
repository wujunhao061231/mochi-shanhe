import {inks} from '../washField.js'
import {curve,WASH,WEAVE,TRACE,WINDOW} from './quill.js'
import {baseWash} from './bones.js'
import {PI} from '../util.js'
import {mix} from '../data.js'
// A cross-section has a dorsal brush, a folded chine, a lower return and
// two independent rakes. Build both faces from the very same section,
// so side paint, seams and fine highlights follow the moving surface.
export function shell(b,knots,hood,side,opts={}){
 const [d,i,m,p,e]=inks[b.id]
 const {flare=.064,fold=1.84,shape=.028,mode=WASH,under=d,edge=i,rim,span=.597}=opts
 const at=curve(knots), count=knots.length*(b.lod?3:7)
 baseWash(b,span,.464,knots.at(-1)[0]-.141)
 // z, half breadth, ridge, shoulder, skirt, rake, lateral skirt flare
 function roof(u,v,lift=0){
  let [z,x,h,r,f,t]=at(u)
  return [v*x,h+(r-h)*Math.abs(v)**fold+lift,z+t*v*v]
 }
 function cheek(u,v,lift=0){
  let [z,x,h,r,f,t,s]=at(u)
  return [x+v*s+4*v*(1-v)*flare+lift,mix(r,f,v),z+t*(1-v)]
 }
 function belly(u,v){
  let [z,x,h,r,f,t,s]=at(u)
  return [v*(x+s),mix(.183,f,v*v),z]
 }
 b.add(count,b.lod?9:21,(u,v)=>roof(u,v*2-1),hood,{mode,shade:edge})
 b.pair(k=>{
  b.add(count,b.lod?5:10,(u,v)=>cheek(u,v),side,{mode,grade:-1,shade:under})
  b.add(count,b.lod?3:5,belly,under,{shade:d})
  if(rim)stroke(b,v=>cheek(v,.111,.006),rim,.01,{n:count})
 })
 // Ink folds down into the nose and back up at the signature edge.
 for(let u of [0,1])b.add(b.lod?8:16,b.lod?4:8,(j,v)=>{
  let x=2*j-1,q=roof(u,x),z=belly(u,x)
  return [mix(q[0],z[0],v)+4*v*(1-v)*x*flare,mix(q[1],z[1],v),mix(q[2],z[2],v)+shape*(u?1:-1)*4*v*(1-v)*(1-x*x)]
 },u?side:hood,{shade:under,grade:-1})
 return {roof,cheek,at}
}
export function stroke(b,fn,c,width=.009,o={}){
 const n=o.n||(b.lod?11:24)
 const pts=Array.from({length:n+1},(_,j)=>{
  let u=j/n,t=Math.sin(PI*u)
  return [...fn(u).slice(0,3),width*(o.full?1:.034+.966*t**.67)]
 })
 b.line(pts,c,width,{n,m:b.lod?3:4,...o})
}
export function glaze(b,rows,col,edge,tint=col,lift=.011){
 const at=curve(rows)
 const top=(u,v)=>{let [z,w,y,h,q=0]=at(u);return [w*v,y+h*v*v,z+q*v*v]}
 b.add(b.lod?18:41,b.lod?11:24,(u,v)=>top(u,2*v-1),col,{mode:WINDOW,shade:tint})
 b.pair(k=>{
  // A curved side light closing the cabin to the painted shoulder.
  // The turn-in runs inside the shell, clear of the front cutaway.
  b.add(b.lod?18:42,b.lod?4:8,(u,v)=>{
   const [x,y,z]=top(u,1)
   return [x*(1-.177*v*v),mix(y,.571,v),z+.011*v]
  },col,{mode:WINDOW,shade:inks[b.id][0],grade:-1})
 })
 if(edge)b.pair(k=>{
  stroke(b,u=>top(u,.948),edge,lift,{n:b.lod?14:29})
  if(!b.lod)stroke(b,u=>top(u,.893),inks[b.id][3],.003)
 })
 return top
}
export function inkLines(b,at,lines,o={}){
 for(const [pts,c,w,opt] of lines){
  let p=curve(pts)
  stroke(b,t=>at(...p(t)),c,w,{...o,...opt})
 }
}

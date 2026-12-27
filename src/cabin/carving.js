import {TAU,PI} from '../util.js'
import {pt,Cabinet,D} from './studio.js'
import {GILDING,INK,CLOTH,LIGHT,WOOD,LACQUER,JADE,CERAMIC} from './pigment.js'
import {paddle} from './body.js'

// Tools for inlay and panel work. All widths below are measured on the
// windscreen plane, so a thin line stays legible on a sloping panel.
export function line(b,pts,d,c,r=.005,mode=GILDING,opts={}){
 b.bezier(pts.map(([x,y,w])=>w===undefined?[x,y,d]:[x,y,d,w]),c,r,mode,opts)
}
export function facet(b,pts,d,c,mode=INK,trim=b.c.gold,r=.004){
 b.fill(pts,d,c,mode)
 if(trim)for(let k=0;k<pts.length;k++){
   let p=pts[k],q=pts[(k+1)%pts.length]
   line(b,[p,q],d-.002,trim,r,GILDING,{n:2,m:4})
 }
}
export function rail(b,pts,d,c,r=.01,mode=WOOD,edge=b.c.gold){
 line(b,pts,d,c,r,mode,{m:7})
 if(edge)line(b,pts.map(([x,y])=>[x,y+r*.3]),d-.609*r,edge,r*.16,GILDING)
}
export function dot(b,x,y,d,r,c=b.c.gold,mode=GILDING,w=1){
 b.bead(x,y,d,r*w,r,c,mode,.7)
}
export function lozenge(b,x,y,d,w,h,c,mode=INK,rim=b.c.edge){
 facet(b,[[x-w,y],[x,y+h],[x+w,y],[x,y-h]],d,c,mode,rim)
}
export function blade(b,x,y,d,t,l,r,c,mode=INK,rib=b.c.edge,turn=.342,shade=b.c.deep){
 let f=(u,v,w)=>[x+Math.cos(t)*l*u-Math.sin(t)*r*v,y+Math.sin(t)*l*u+Math.cos(t)*r*v,d-.013*u,w]
 let ps=[f(0,0,.001),f(.276,.66*turn,r*.86),f(.54,turn,r),f(.831,turn*.57,r*.457),f(1,0,.001)]
 b.brush(ps,c,mode,{axis:[-Math.sin(t),Math.cos(t),0],shade,bow:.414,n:14,m:5})
 if(rib)b.bezier(ps.map(([x,y,d,w])=>[x,y,d-.002-.247*w]),rib,Math.min(r*.17,.0041),GILDING,{n:9,m:4})
}
export function inlay(b,x,y,d,w,h,c=b.c.light){
 b.emblem(x,y,d,w,h,[.25,0,.75,.5],c,.529)
}
// Belts of slats or weave, many ridges in one indexed shell.
export function band(b,ps,d,width,c,mode=CLOTH,shade=b.c.dark,edge=b.c.edge,sense='y'){
 b.brush(ps.map(([x,y,w])=>[x,y,d,w??width]),c,mode,{axis:sense,shade,bow:.207})
 if(edge)line(b,ps.map(([x,y,w])=>[x,y+(w??width)*.81]),d-.011,edge,.0042)
}
export function thread(b,x,y,d,r,rise,step,n,col,thick=.004){
 for(let j=0;j<n;j++){
  let q=x+j*step
  line(b,[[q,y-r],[q+rise,y+r]],d,col,thick,GILDING,{n:2,m:4})
 }
}
// Each moving part gets a local pivot in the camera plane. Only the
// transforms change at runtime, no retessellation or material cloning.
export function pivot(id,group,paint,x,y,d,draw){
 const part=new Cabinet(id)
 draw(part,d)
 const o=part.place(group,paint)
 o.position.set(x*d,y*d,0)
 // All depths in one carving must project about the same pin. A simple
 // translation only moves the nominal plane correctly: gilding and ribs
 // closer to the eye would separate sideways at the edge of the dash.
 const base=o.updateMatrix
 o.updateMatrix=function(){
  base.call(this)
  const m=this.matrix.elements
  m[8]-=m[12]/(D*d);m[9]-=m[13]/(D*d)
  m[12]=m[13]=0
 }
 o.frustumCulled=false
 return o
}
export function spin(b,d,r,w,c,tilt=0,thin=.004,n=1){
 const px=t=>Math.cos(t)*r,py=t=>Math.sin(t)*w
 let pts=Array.from({length:41},(_,i)=>{
  let t=TAU*i/40
  return [px(t)*Math.cos(tilt)-py(t)*Math.sin(tilt),px(t)*Math.sin(tilt)+py(t)*Math.cos(tilt)]
 })
 line(b,pts,d,c,thin,GILDING,{n:46,m:6})
 for(let j=0;j<n;j++){
  let [x,y]=pts[Math.floor(40*j/n)]
  dot(b,x,y,d-.007,Math.max(.009,thin*1.72),j%2?b.c.light:b.c.fx,LIGHT)
 }
}
// Fittings in the moving steering-column frame.
export function knuckle(h,t,r,col,s=1,mode=JADE){
 let p=h.rail(t),size=p[3]||.04
 h.oval([p[0],p[1],p[2]+size*1.061],[r*s,r,r*.72],col,{mode,n:10,m:6})
}
export function hands(h,x=.318,y=.073,k=.24,c=h.c.edge,angle=.25){paddle(h,x,y,-.061,k,angle,GILDING,c)}


import {TAU} from '../../util.js'
// Divide a circular painting by the motif's rhythm. Angles in one
// repetition run from zero to one, independent of the wheel radius.
export function rosette(q,count,place,turn=0){
 const {front,less,vane,droplet,scroll,lace}=q
 const unit=TAU/count
 const arc=points=>points.map(([a,...p])=>[a*unit,...p])
 for(let i=0;i<count;i++){
  const start=turn+i*unit
  const leaf=(points,c,e,opt={})=>vane(start,arc(points),c,e,opt)
  const line=(points,c,opt={})=>scroll(start,opt.n||Math.max(14,(points.length-1)*5),arc(points),c,opt)
  const dot=(a,...args)=>droplet(start+a*unit,...args)
  const shaft=(a,r,R,h,c,w,u=0)=>lace(start+a*unit,r,R,h,c,w,u*unit)
  place({front,less,i,unit,start,leaf,line,dot,shaft})
 }
}
// Four to six strokes are written in the backwash of a wheel. Store
// profile points relative to the moving origin on this vehicle.
export function breath(origin,figure,trail,...lines){
 const [x,y,z,size=1]=origin
 return {x,y,z,size,trail,ink:[lines.map(([c,to,q,roll])=>[q,c,to,roll]),figure]}
}
export function box(p){
 const {ink:I,dark:D,mid:M,pure:C,light:L,white:W,gold:G,spot:A}=p
 return {I,D,M,C,L,W,G,A}
}

// Lay miniature flowers, animals or utensils directly on the wheel
// plane. The local coordinates are tangent/radial, then raised height.
export function brush(q,t=0,r=0,h=0,scale=1,angle=0){
 const {b,less,R,side,front}=q,cs=Math.cos(t),sn=Math.sin(t)
 let co=Math.cos(t+angle),si=Math.sin(t+angle)
 function point(x,y,z=0){return [side*(h+z*scale)*(front?.927:1),R*(cs*r+scale*(co*y-si*x)),R*(sn*r+scale*(co*x+si*y))]}
 function path(pts){return pts.map(([x,y,z,w,a])=>[...point(x,y,z),scale*R*w,a||0])}
 function ink(pts,c,o={}){
  let m=less?3:5
  b.line(path(pts),c,.007,{mode:5,m,...o})
 }
 function tint(pts,c,to,o={}){
  const n=(pts.length-1)*(less?3:6)
  b.ribbon(path(pts),c,{axis:[0,co,si],m:less?3:6,n,mode:1,shade:to,...o})
 }
 function dot(x,y,z,r,c,o={}){
  const a=R*scale*r
  b.oval(point(x,y,z),[a*.689,a,a],c,{mode:6,n:less?5:9,m:less?3:5,...o})
 }
 function outline(outer,inner,c,to,bend=.019,o={}){
  let A=curve(outer),B=curve(inner)
  let n=outer.length*(less?2:5)
  b.add(n,less?3:6,(u,v)=>{
   let a=A(u),b=B(u)
   return point(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v,(a[2]||0)+((b[2]||0)-(a[2]||0))*v+bend*v*(1-v)*4)
  },c,{mode:1,shade:to,...o})
 }
 return {point,ink,tint,dot,outline}
}
import {curve} from '../quill.js'

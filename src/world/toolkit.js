import {CatmullRomCurve3} from 'three'
import {skin} from '../craft.js'
import {PI,TAU,V} from '../util.js'
import {mix,clamp} from '../data.js'

// A longitudinal member with a constant frame, so even nearly vertical
// rigging shares a precise joint with its neighbour.
export function beam(b,p,q,r,c,R=r,n=5,layer=0){
 let a=V(...p),z=V(...q),axis=z.clone().sub(a).normalize()
 let up=Math.abs(axis.y)>.96?V(1,0,0):V(0,1,0)
 let u=V().crossVectors(axis,up).normalize(),v=V().crossVectors(axis,u)
 const point=(at,angle,s)=>[at.x+s*(u.x*Math.cos(angle)+v.x*Math.sin(angle)),at.y+s*(u.y*Math.cos(angle)+v.y*Math.sin(angle)),at.z+s*(u.z*Math.cos(angle)+v.z*Math.sin(angle))]
 for(let k=0;k<n;k++){
  let x=TAU*k/n,y=TAU*(k+1)/n
  b.quad(point(a,x,r),point(z,x,R),point(z,y,R),point(a,y,r),c,.825+.237*Math.sin(x+.371),layer)
 }
}
export function chain(b,points,c,r=.04,n=4,layer=0){
 for(let j=1;j<points.length;j++){
  let a=points[j-1],z=points[j]
  beam(b,a,z,a[3]??r,c,z[3]??r,n,layer)
 }
}
export function relief(b,point,n,m,c,layer=0,shade=()=>1,repeat=1){
 let front=[]
 for(let i=0;i<=n;i++){
  let v=i/n,row=[]
  for(let j=0;j<=m;j++){
   let u=j/m
   row.push(point(v,u))
   if(j&&i){
    let col=typeof c==='function'?c(v,u):c
    b.quad(front[j-1],row[j-1],row[j],front[j],col,shade(v,u),layer,[0,0,0,1,repeat,1,repeat,0])
   }
  }
  front=row
 }
}
export function jewel(b,cx,cy,cz,rx,ry,rz,c,n=9,m=6,layer=0){
 relief(b,(v,u)=>[cx+rx*Math.sin(v*PI)*Math.cos(u*TAU),cy+ry*Math.cos(v*PI),cz+rz*Math.sin(v*PI)*Math.sin(u*TAU)],m,n,c,layer,(v,u)=>.895+.27*Math.cos(v*PI)+.106*Math.cos(u*TAU))
}
export function ovalArc(b,x,y,z,rx,ry,c,r,start=0,end=TAU,n=24){
 const p=[]
 for(let i=0;i<=n;i++){
  let ang=mix(start,end,i/n)
  p.push([x+rx*Math.cos(ang),y+ry*Math.sin(ang),z])
 }
 chain(b,p,c,r,5)
}

// Swept profile for a continuous carved line. Parallel transport keeps
// successive rings joined even as the tangent passes through vertical.
export function carved(b,list,c,r=.14,n=6,m=3,layer=0){
 const path=new CatmullRomCurve3(list.map(([x,y,z])=>V(x,y,z)))
 let segments=m*(list.length-1),prev,normal
 for(let i=0;i<=segments;i++){
  const u=i/segments,p=path.getPoint(u),t=path.getTangent(u)
  if(!normal)normal=V().crossVectors(Math.abs(t.y)<.927?V(0,1,0):V(1,0,0),t).normalize()
  else normal.addScaledVector(t,-normal.dot(t)).normalize()
  let v=V().crossVectors(t,normal)
  let j=Math.min(list.length-2,Math.floor(i/m)),amt=(i-j*m)/m
  let radius=mix(list[j][3]??r,list[j+1][3]??r,amt)
  let row=[]
  for(let k=0;k<n;k++){
   let a=TAU*k/n
   row.push(p.clone().addScaledVector(normal,radius*Math.cos(a)).addScaledVector(v,radius*Math.sin(a)).toArray())
  }
  for(let k=0;k<n;k++){
   let z=(k+1)%n
   if(prev)b.quad(prev[k],prev[z],row[z],row[k],c,.92+.16*Math.cos(TAU*k/n),layer,[k/n,(i-1)/m,(k+1)/n,(i-1)/m,(k+1)/n,i/m,k/n,i/m])
   if(i===0||i===segments)b.quad(row[k],row[z],p.toArray(),p.toArray(),c,.829,layer)
  }
  prev=row
 }
}

import * as T from 'three'
import {color,V,PI,TAU} from '../util.js'
import {rng,clamp,smooth,mix} from '../data.js'
// Local coordinates are metres. The nib follows a three-dimensional
// centreline. The fourth coordinate is pressure (half width), the fifth
// rotates the nib about the path. Positive Z points towards the tail.
const hues=new Map()
function rgb(c){
 if(!hues.has(c)){
  const s=color(c)
  hues.set(c,[Math.sqrt(s.r),Math.sqrt(s.g),Math.sqrt(s.b)])
 }
 return hues.get(c)
}
export function curve(pts){
 let n=pts.length-1,dim=pts[0].length
 if(n===1)return t=>pts[0].map((x,i)=>mix(x,pts[1][i],t))
 return t=>{
  let f=clamp(t)*n,i=Math.min(n-1,Math.floor(f)),u=f-i,v=1-u
  const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(n,i+2)],out=[]
  for(let j=0;j<dim;j++){
   let p=b[j]??0,q=c[j]??0
   out.push(p*v*v*(1+2*u)+q*u*u*(1+2*v)+u*v*.5*((q-(a[j]??0))*v-((d[j]??0)-p)*u))
  }
  return out
 }
}
const up=V(0,1,0),across=V(1,0,0),deep=V(0,0,1)
const guide=v=>v==='x'?across:v==='y'?up:v==='z'?deep:Array.isArray(v)?V(...v):up
function frames(path,n,orient,round=false){
 const pts=[],normal=guide(orient)
 let previous=null
 for(let i=0;i<=n;i++){
  let t=i/n,mid=path(t),p=path(clamp(t-.0007)),q=path(clamp(t+.0007))
  let tangent=V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize()
  let axis=round&&previous?previous:normal
  let side=axis.clone().addScaledVector(tangent,-tangent.dot(axis))
  if(side.lengthSq()<.0001){
   side.crossVectors(tangent,Math.abs(tangent.x)>.9?up:across)
  }
  side.normalize()
  if(previous&&previous.dot(side)<0)side.negate()
  previous=side.clone()
  let angle=mid[4]||0
  if(angle)side.applyAxisAngle(tangent,angle)
  let face=V().crossVectors(tangent,side).normalize()
  pts.push({mid,side,face})
 }
 return pts
}
export const WASH=1,DRY=2,WINDOW=3,LIGHT=4,STOP=5,SCRIPT=6,TRACE=7,MOTIF=8,LANTERN=9,JADE=10,STARRY=11,VERSE=12,WEAVE=13,MOON=14,NACRE=15,CELL=16,SPECULUM=17
// A distant plume is thin but still travels the full distance. Keep
// samples along the bend and reduce the cross section instead.
const steps={1:20,2:23,4:21,9:12,10:18,11:13,17:28,21:24,22:23,23:12,25:17,32:14}
export class Quill{
 constructor(id,lod=false){
  this.id=id;this.lod=lod
  this.r=rng(7729+id*1839)
  this.side=1;this.vertex=[];this.shades=[];this.uv=[];this.mark=[];this.index=[];this.soul=[];this.patches=[]
 }
 adorn(key,fn){
  let start=this.index.length
  fn()
  if(typeof __DEV__!=='undefined'&&__DEV__)(this.pendants||=[]).push([key,start,this.index.length])
 }
 pair(fn){
  let old=this.side
  for(let k of [1,-1]){this.side=k;fn(k)}
  this.side=old
 }
 add(n,m,location,c,o={}){
  n=Math.max(1,Math.round(n));m=Math.max(1,Math.round(m))
  let {mode=WASH,grade=1,shade=c,wind=0,seed=this.r()*21}=o
  const A=rgb(c),B=rgb(shade),toe=o.toe&&rgb(o.toe)
  let base=this.vertex.length/3
  this.patches.push([base,n,m])
  for(let i=0;i<=n;i++){
   const u=i/n
   for(let j=0;j<=m;j++){
    const v=j/m,p=location(u,v,i,j),w=base+i*(m+1)+j
    let k=grade<0?v:grade===0?0:grade>1?clamp(u*grade):u
    let f=p[3]??1
    this.vertex.push(this.side*p[0],p[1],p[2])
    this.shades.push(mix(A[0],B[0],k)*f,mix(A[1],B[1],k)*f,mix(A[2],B[2],k)*f)
    if(toe&&u>.648){
     let f=smooth(u,.648,.892)
     for(let h=0;h<3;h++)this.shades[w*3+h]=mix(this.shades[w*3+h],toe[h],f)
    }
    this.mark.push(mode,seed,wind*(p[4]??smooth(u,.45,1)))
    this.soul.push(o.life||0,o.phase||0,o.range??1)
    this.uv.push(u,v)
    if(j<m&&i<n)this.index.push(w,w+m+1,w+1,w+1,w+m+1,w+m+2)
   }
  }
 }
 ribbon(points,c,o={}){
  let n=Math.max(6,o.n||Math.ceil((points.length-1)*(this.lod?3.6:8)))
  if(this.lod)n=Math.max(n,steps[o.life]||0)
  let m=o.m||(this.lod?3:6)
  const f=frames(curve(points),n,o.axis||'x'),bow=o.bow??.217,tip=o.tip??1
  this.add(n,m,(u,v,i)=>{
   let a=f[i],p=a.mid,x=2*v-1
   let radius=Math.max(.00027,p[3]??.017)*tip
   const off=radius*x,arch=radius*(1-x*x)*bow
   return [p[0]+off*a.side.x+arch*a.face.x,p[1]+off*a.side.y+arch*a.face.y,p[2]+off*a.side.z+arch*a.face.z]
  },c,o)
 }
 line(points,c,width=.009,o={}){
  const count=points.length-1
  const detail=count>14?(this.lod?1:1.65):count>6?(this.lod?1.26:2.62):(this.lod?2:5)
  const n=Math.max(this.lod?steps[o.life]||0:0,o.n||Math.max(2,Math.ceil(count*detail))),m=o.m||(this.lod?width>.019?4:3:width>.019?6:5)
  const samples=frames(curve(points),n,o.axis,true)
  this.add(n,m,(u,v,i)=>{
   let f=samples[i],p=f.mid,w=Math.max(.0001,p[3]??width)
   let x=Math.cos(TAU*v)*w,y=Math.sin(TAU*v)*w
   return [p[0]+x*f.side.x+y*f.face.x,p[1]+x*f.side.y+y*f.face.y,p[2]+x*f.side.z+y*f.face.z]
  },c,{mode:TRACE,...o})
 }
 leaf(A,B,c,o={}){
  let left=curve(A),right=curve(B)
  const n=o.n||Math.ceil(Math.max(A.length,B.length)*(this.lod?3:6.6))
  const h=o.bow||0,d=o.bulge||0
  this.add(n,o.m||(this.lod?3:7),(u,v)=>{
   const a=left(u),b=right(u),m=4*v*(1-v)
   return [mix(a[0],b[0],v)+d*m,mix(a[1],b[1],v)+h*m,mix(a[2],b[2],v)]
  },c,o)
 }
 // A crown, broad at the waist and much thinner towards the lifted edges.
 ridge(rows,c,o={}){
  const path=curve(rows)
  const n=o.n||Math.ceil(rows.length*(this.lod?4:8)),m=o.m||(this.lod?12:24)
  const shape=o.shape??2
  this.add(n,m,(u,v)=>{
   let [z,w,h,dh,flap]=path(u),x=v*2-1
   return [x*w,h+dh*Math.pow(Math.abs(x),shape),z+(flap||0)*x*x]
  },c,o)
 }
 oval(center,radius,c,o={}){
  const [x,y,z]=center,[rx,ry,rz]=radius
  this.add(o.n||(this.lod?12:26),o.m||(this.lod?6:12),(u,v)=>{
   let a=TAU*u,h=v*PI
   return [x+rx*Math.sin(a)*Math.sin(h),y+ry*Math.cos(h),z+rz*Math.cos(a)*Math.sin(h)]
  },c,{mode:TRACE,...o})
 }
 // Cut a contour with true through-holes. The outline and holes lie
 // in a flat paper pattern before the entire sheet is folded into place.
 cut(edge,holes,map,c,o={}){
  const contour=a=>a.map(([x,y])=>new T.Vector2(x,y))
  const a=contour(edge),b=holes.map(contour)
  let faces=T.ShapeUtils.triangulateShape(a,b)
  const A=rgb(c),B=rgb(o.shade||c),seed=this.r()*21
  const base=this.vertex.length/3
  for(let {x,y} of a.concat(...b)){
   let [X,Y,Z]=map(x,y)
   this.vertex.push(this.side*X,Y,Z)
   this.shades.push(mix(A[0],B[0],x),mix(A[1],B[1],x),mix(A[2],B[2],x))
   this.mark.push(o.mode||WASH,seed,(o.wind||0)*x)
   this.soul.push(o.life||0,o.phase||0,o.range??1)
   this.uv.push(x,y)
  }
  this.patches.push([base,0,this.index.length,faces.length*3])
  for(let [i,j,k] of faces)this.index.push(base+i,base+j,base+k)
 }
 build(){
  const g=new T.BufferGeometry()
  for(let [k,size,a] of [['position',3,this.vertex],['color',3,this.shades],['uv',2,this.uv],['mark',3,this.mark],['soul',3,this.soul]])g.setAttribute(k,new T.Float32BufferAttribute(a,size))
  g.setIndex(this.index)
  g.userData.patches=this.patches
  g.computeVertexNormals();g.computeBoundingSphere()
  return g
 }
}

import * as T from 'three'
import {PI,TAU,blobTexture} from '../util.js'
import {groundInk,leaf} from './inkmarks.js'
import {pen,spot} from '../wash/nib.js'
import {foil} from './goldFoil.js'
import {runner} from './runningHare.js'
import {mix,smooth,clamp,mod,rng} from '../data.js'
const {abs,sin,cos,min,max}=Math
const colors=['#ffcc4a','#38d5b4','#ff5936','#fff7b9','#fffce9']
const deep=['#ba4318','#164c4c','#b92721']
function stream(g,i){
 const R=rng(3194+i)
 for(let j=0;j<26;j++){
  const tone=j%5===2?colors[4]:j%4===3?colors[3]:j%3===2?deep[i]:colors[i]
  const u=R(),p=R()*.341
  pen(g,Array.from({length:11},(_,k)=>{
   const v=k*.1
   return [5+v*(503-87*u),17+89*u+(8+7*p)*sin(v*12+u*3.7),.23+(j%3?4:16)*sin(PI*v)**.755]
  }),tone,33+j,7,j%4?.786:.94,1.579)
 }
 for(let d=0;d<133;d++)spot(g,92+R()*410,2+R()*123,.11+R()**3*4,colors[3],-.23,.51)
}
function tail(o,i){
 const k=24,data=new T.BufferAttribute(new Float32Array(3*k*4),3).setUsage(T.DynamicDrawUsage)
 const tex=[],ix=[]
 for(let j=0;j<2;j++)for(let h=0;h<k;h++){
  tex.push(h/(k-1),0,h/(k-1),1)
  let p=2*(j*k+h)
  if(h)ix.push(p,p-1,p-2,p+1,p-1,p)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',data);g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.setIndex(ix)
 const m=groundInk(leaf(g=>stream(g,i),512,128))
 m.forceSinglePass=true
 const silk=new T.Mesh(g,m)
 silk.visible=false;silk.frustumCulled=false;silk.renderOrder=4
 o.scene.add(silk)
 const p={}
 return pose=>{
  silk.visible=!!pose
  if(!pose)return
  const {s,x,h,side,age,size,view,bot}=pose
  m.opacity=(bot?.451:view?.636:.862)*smooth(age,0,.122)
  for(let j=0;j<2;j++)for(let a=0;a<k;a++){
   const u=a/(k-1),d=sin(u*PI),v=age*9.48-7.52*u+1.967*j
   const fade=.5+.5*cos(u*PI)
   const dx=side*size*(.494-3.46*u-.155*j+(.331*cos(v)+.463*j)*d)
   const high=.891*size+max(0,h)*fade+size*(.509*d*sin(v)+.114*j-u*.598)
   const r=size*(.021+d*(j?.084:.196))*(.67+.27*cos(v+.26))
   for(let e of [-1,1]){
    o.t.sample(s+size*(.28-u*(j?3.278:4.916)),x+dx+r*e*.618,max(.172,high+e*r),p)
    // 丝尾连接颈后第二道箔边。起笔藏在远离镜头一面，不穿过眼或耳。
    const start=pose.knot,w=smooth(u,0,.263)
    data.setXYZ((j*k+a)*2+(e>0),mix(start.x,p.x,w),mix(start.y,p.y,w),mix(start.z,p.z,w))
   }
  }
  data.needsUpdate=true
 }
}
// 三色丝带的落点来自实车。触发者不在近景时，只在视野两翼表现远处对手的接力。
export function followSilks(o){
 const dust=foil(o,210,colors)
 const shade=blobTexture()
 const herd=[0,1,2].map(i=>{
  const move=runner(o,i),ribbon=tail(o,i)
  const shadow=new T.Mesh(new T.PlaneGeometry(1,1),groundInk(shade,.331))
  shadow.visible=false;shadow.renderOrder=-11
  o.scene.add(shadow)
  const a={},b={},q={}
  return (pose,fx)=>{
   move(pose);ribbon(fx&&pose)
   shadow.visible=!!pose
   if(!pose)return
   const {at,side,age,duration,s,x,h,yaw,size,bot}=pose
   o.t.sample(s,x,.091,a)
   shadow.position.copy(a)
   shadow.rotation.set(-PI/2+a.pitch,-a.heading,a.bank,'YXZ')
   shadow.scale.set(3.075*size,2.042*size,1)
   shadow.material.opacity=.517/(1+1.118*h)
   if(!fx)return
   const cloud=smooth(age,0,.131)*(1-smooth(age,duration-.25,duration))
   const len=bot?18:53
   for(let n=0;n<len;n++){
    const u=mod(age*(.937+n%7*.092)+n*.618,1),phase=n*7.39+age*7-3.84*u
    const amp=sin(u*PI)**.634
    const w=(.022+n%6*.014)*amp*cloud
    const z=s-u*(4.433+1.141*(n%4))
    const dx=side*(.18-3.487*u+cos(phase)*.916*amp)
    const k=n%3?n%7?3:4:i
    o.t.sample(z,x+dx,max(.12,h*(1-u)+size*(.832+sin(phase)*amp*.83+.318*u)),q)
    dust.leaf(q,0,0,0,w,w*(1.85+n%3*.52),phase*.457,phase,k,(bot?.48:.89)*amp)
   }
  }
 })
 const poses=herd.map(()=>({at:{},knot:new T.Vector3()})),time=[1.087,1.068,1.269]
 return (r,s,log,view,fx)=>{
  const t=o.t,live=s>8974&&s<9392,a=r.me
  for(let i=0;i<3;i++){
   let driver=a,mark=live&&log?.marks[i],duration=time[i],pose=null
   if(live&&fx&&!mark)for(const other of r.actors){
    const z=other.roadArt?.chase?.marks[i]
    if(!z||a===other||other.s-a.s<17||other.s-a.s>93||r.t-z.t<0||r.t-z.t>duration||other.roadArt.lap!==Math.floor(a.s/t.L))continue
    if(!mark||other.s<driver.s){driver=other;mark=z}
   }
   const age=mark?r.t-mark.t:8
   if(mark&&age>=0&&age<duration&&!driver.scatter&&!driver.route&&driver.v>11){
    const bot=a!==driver,side=mark.side,e=age/duration
    const p=poses[i],jump=smooth(e,0,.61),rise=smooth(e,.58,1)
    const phase=mod(e*1.861+.349,1),high=.5+.5*cos(phase*TAU)
    const lead=(view?14.624:10.482)+7.41*jump+3.68*rise
    p.s=mod(driver.s,t.L)+lead
    const road=t.sample(p.s,0,0,p.at)
    const edge=side<0?road.left:road.rightEdge
    const cx=(i===2?8.429:9.126)+.513*sin(e*TAU*1.473+.7*i)
    const reach=min(edge-1.461,cx)
    p.x=side*mix(min(reach,abs(mark.x)+3.386),reach,smooth(e,0,.342))
    p.h=.094+high*.646+1.182*sin(PI*jump)+rise*(i===2?4.947:2.173)
    const apart=abs(p.x-driver.x)
    p.h+=(view?1.63:1.268)*(1-smooth(apart,1.741,4.219))
    t.sample(p.s,p.x,p.h,p.at)
    p.yaw=PI*.5-p.at.heading-side*(1.313-.286*cos(PI*e)-.492*rise)
    p.size=(bot?.851:view?1.178:1.481)*smooth(e,0,.136)*(1-smooth(e,.752,1))
    p.phase=phase;p.pitch=p.at.pitch+.269*rise;p.side=side;p.age=age
    p.view=view;p.bot=bot;p.duration=duration
    if(p.size>.019)pose=p
   }
   herd[i](pose,fx)
  }
  dust.flush()
 }
}

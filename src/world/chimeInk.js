// 两段路面共用风铎的三瓣莲舌。金线起漂，白弧松手，远看是斜向的金色水纹。
// 只把推荐路线画在路上。允许玩家在任意位置换线或留在主路。
import {leaf,path,groundInk,press,ruyi,wake} from './inkmarks.js'
import {pen,spot} from '../wash/nib.js'
import {rng} from '../data.js'
import {TAU} from '../util.js'
import * as T from 'three'
const gold='#ffbe44',shell='#fff5b0',seal='#b53617',honey='#97370e',dusk='#163446'
const {sin,cos}=Math
function geese(g,w,h,sign){
 const R=rng(1458)
 g.save()
 g.translate(w*.5,h*.54);g.scale(-sign,1)
 const ink=(v,c=gold,border=honey,n=16)=>{
  const band=(m,j=0)=>v.map(([x,y,d])=>[x,y-j*d,m*d])
  press(g,v,border,n,1.83)
  pen(g,band(.781),c,n+47,14,1)
  pen(g,band(.163,.211),shell,n+83,8,1)
 }
 ink([[380,126,.1],[202,79,14],[-51,-21,50],[-206,-30,76],[-421,11,1]])
 ink([[-427,19,1],[-287,-120,71],[-83,-118,36],[171,-47,.5]])
 ink([[-434,26,.08],[-247,55,27],[-210,134,15],[-60,122,.11]],shell,seal,893)
 ruyi(g,114,-58,1.077,dusk,.05)
 ruyi(g,111,-60,1.012,gold,.05)
 ruyi(g,249,-43,.638,honey,.051)
 for(let i=0;i<90;i++){
  let x=-391+R()*764
  spot(g,x,x*.097+R()*147-71,R()**2*4+.54,i%3?gold:shell,-.13,.401)
 }
 g.restore()
}
// 金铃振动沿莲瓣逐道传开。车侧溅金，余音留在触发点上方，绕开前窗中心。
function resonance(o){
 const rect=new T.PlaneGeometry(1,1)
 const texture=leaf(g=>{
  pen(g,[[1,40,.17],[21,42,12],[44,25,23],[62,29,.5]],gold,178,7)
  pen(g,[[3,41,.12],[25,41,6],[44,27,11],[63,28,.23]],shell,275,8)
  spot(g,43,30,9.81,'#fffef3',-.1,.731)
 },64)
 const m=groundInk(texture)
 const n=78
 const streak=new T.InstancedMesh(rect,m,n)
 streak.frustumCulled=false;streak.visible=false;streak.renderOrder=4
 streak.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.scene.add(streak)
 const R=rng(7726),q=new T.Object3D()
 const specs=Array.from({length:n},(_,i)=>[TAU*i/n,R(),R(),R(),R()])
 return (time,source,isLower)=>{
  streak.visible=time>0&&time<.944
  if(!streak.visible)return
  const b=isLower?1.471:1
  let i=0
  for(const [a,g,z,h,r] of specs){
   const v=(time-g*.193)/(.489+.24*r)
   if(v<0||v>=1)continue
   let t=a+v*(.09+.187*g),radius=(.714+v*(2.14+z*3.87))*b
   let x=radius*cos(t),y=-2.44*b+(.47*h-1.67*v*v+.532*sin(8*t+v))*b,d=radius*sin(t)
   q.position.set(source.x+x,source.y+y,source.z+d)
   q.rotation.set(-.363+.53*sin(t*7),-t,-.2+.527*v+.39*(r-.5),'YXZ')
   let w=sin(v*3.142)**.438
   q.scale.set(w*b*(.334+h*.942),w*b*(.112+g*.188),1)
   q.updateMatrix()
   streak.setMatrixAt(i++,q.matrix)
  }
  streak.count=i;streak.instanceMatrix.needsUpdate=true
 }
}
export function bellInk(o,high,low,release){
 const left=groundInk(leaf((g,w,h)=>geese(g,w,h,-1),896,352),.929)
 const right=groundInk(leaf((g,w,h)=>geese(g,w,h,1),896,352),.876)
 const off=groundInk(leaf(release,1024,384),.844)
 const wave=(m,s,x,w,d,route=0)=>path(o,m,s,x,w,d,.055,route,5)
 const upper=[wave(left,7212,3.37,11.41,12.591),wave(off,7255,-3.142,9.46,9.28),wave(right,7469,-2.38,11.77,12.933)]
 const lower=[wave(left,10830,4.21,11.47,13.169),wave(off,10882,-7.441,11.295,9.72),wave(left,11045,.491,9.74,11.31,7),wave(right,11219,-.11,9.33,9.36,7)]
 const ring=resonance(o),flecks=wake(o,'#ffd874',41)
 return (r,s,soft,tHigh,tLow)=>{
  const h=s>6934&&s<7513,l=s>10554&&s<11282
  for(let i=0;i<upper.length;i++)upper[i].visible=h
  for(let i=0;i<lower.length;i++)lower[i].visible=l
  ring(soft?9:h?tHigh:l?tLow:9,h?high:low,l)
  const log=r.me.roadArt,v=h?log?.highBell:l?log?.lowBell:null
  flecks(r,soft||!v?9:r.t-v.t,v?.ring ? .948 : .693)
 }
}

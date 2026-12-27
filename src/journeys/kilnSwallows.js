import * as T from 'three'
import {shape,plumage} from '../inkSwallow.js'
import {basic,PI,TAU} from '../util.js'
import {clamp,smooth,mix,mod} from '../data.js'
const {cos,sin,pow,abs,max,min,hypot}=Math
// Follow an arc outside the parapet. After the final upstroke they climb
// into the well of the wheel, leaving both mirrors and racing line clear.
export function flightOfInk(o){
 const g=shape(),n=14,m=plumage(o.clock)
 const A=new T.InstancedBufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('voyage',A)
 const flock=new T.InstancedMesh(g,m,n),instance=new T.Object3D()
 flock.frustumCulled=false;flock.count=0;flock.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.scene.add(flock)
 function draw(x,y,z,yaw,pitch,bank,scale,i,speed,tint=0){
  if(flock.count>=n||scale<.008)return
  instance.position.set(x,y,z)
  instance.rotation.set(pitch,yaw,bank,'YXZ')
  instance.scale.setScalar(scale)
  instance.updateMatrix()
  const index=flock.count++
  flock.setMatrixAt(index,instance.matrix);A.setXYZ(index,i*2.11,speed,tint)
 }
 return (r,eye,prefs)=>{
  flock.count=0
  let a=r.me,t=o.t,s=mod(a.s,t.L)
  flock.visible=s>1888&&s<3222
  if(!flock.visible)return
  let k=a.clay?.lap===Math.floor(a.s/t.L)?a.clay:null
  for(let j=0;j<6;j++){
   let phi=r.t*.423+j*.181+(j<3?0:PI),rad=49+7*cos(j*1.451+r.t*.419)
   let y=78+7.3*sin(r.t*.637+j*1.019)+3.147*sin(phi)
   draw(650+rad*sin(phi),y,-261+rad*cos(phi),phi-PI*.5,.223*cos(r.t*.637+j*1.019),-.516,1.17+.19*sin(phi),j,8.231+j*.187,k?.count===3?1:0)
  }
  if(k&&r.t-k.last<2.717){
   let count=k.count===3?5:k.count+1
   for(let j=0;j<count;j++){
    let u=clamp((r.t-k.last-j*.066)/2.071)
    if(u===0||u===1)continue
    let at=k.s+31+u*95+3.47*j
    // The first flight leaves the inner ledge beyond the crossing.
    if(k.s<2390)at=max(2355+7.11*j,at)
    const q=t.sample(at)
    let approach=smooth(u,.473,1)
    const x=q.width+3.598+.876*j+31*approach+4.626*(1-smooth(u,.07,.32))
    const y=4.922+u*13.22+1.426*sin(4.276*u+1.813*j)+.866*j
    const p=t.sample(at,x,y)
    let yaw=-p.heading+.321-.97*approach+.192*sin(5*u+j+.45)
    let size=smooth(u,0,.127)*(1-smooth(u,.719,1))
    draw(p.x,p.y,p.z,yaw,.21+.167*cos(u*4.78),-.681+.41*cos(u*TAU+j),size*(j===0?1.723:1.233),j+7,13.8-j*.493,k.count===3?.61:0)
   }
  }
  A.needsUpdate=flock.instanceMatrix.needsUpdate=true
 }
}

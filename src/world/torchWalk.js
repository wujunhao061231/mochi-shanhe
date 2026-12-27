import * as T from 'three'
import {flares,readyAt,lastAt} from '../nightRelay.js'
import {PI,TAU,basic} from '../util.js'
import {mod,smooth,mix,clamp} from '../data.js'
import {piece} from './fabrication.js'
import {skin} from '../craft.js'
import {beam,jewel,carved,chain,ovalArc} from './toolkit.js'
import {buildPart} from './movingPart.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
import {local} from '../portals.js'

const {cos,sin,abs,sqrt,hypot,max,min}=Math
const red='#982617',brown='#63271b',sun='#ffb134',gold='#e49831',rim='#70402b',pale='#ffeba1',green='#145051',light='#b3e0ec',ice='#c6d9e1',rock='#425977',both=[-1,1]
const point=(p,x=0,y=0,z=0)=>[p.x+x*p.right-z*p.sin,p.y+y,p.z+x*p.sin+z*p.right]
const gateRed='#e34c15'
const x0=Math.PI/2

function cresset(b){
 for(let [y,r,k,high,h,slot] of [[-.197,.75,rock,.64,.382,skin.brick],[.18,.64,light,.68,.076],[.26,.468,brown,.312,.717,skin.wood],[.832,.412,gold,.351,.121],[.94,.314,red,.224,2.016,skin.wood],[2.578,.287,gold,.277,.089],[2.97,.325,green,.351,.142],[3.088,.413,gold,.524,.087],[3.169,.561,rim,.781,.391],[3.521,.791,gold,.82,.081],[3.604,.819,rock,.796,.154]]){
  b.pole(0,0,y,h,r,k,high,10,slot)
 }
 for(let k of both){
  let pts=[[.074,2.431],[.53,2.791],[.872,3.387],[1.179,3.847],[1.11,4.036],[.897,3.971]]
  carved(b,pts.map(([x,y])=>[k*x,y,.001]),gold,.061,5)
  if(k>0)for(let j=0;j<4;j++){
   let a=PI*.5*j+PI/4
   let p=[.68*sin(a),3.707,.68*cos(a)]
   beam(b,p,[p[0]*1.08,4.093,p[2]*1.08],.094,red,.019,5)
  }
 }
}
function ropePaint(q,i){
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=shader=>{
  shader.uniforms.driftFire=q
  shader.fragmentShader='uniform vec4 driftFire;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   float wave=driftFire[${i}];
   diffuseColor.rgb*=vec3(1.1,.636,.561)*(.373+.942*wave);
   diffuseColor.rgb+=vec3(.031,.014,.003)+vec3(1.,.516,.087)*wave*wave*.48;
  `)
 }
 m.customProgramCacheKey=()=>'nightSignal-'+i
 return m
}
function dress(o,charge){
 const bowls=buildPart(o,'lampKeeper',cresset)
 const stops=[]
 for(let i=1;i<4;i++){
  const s=flares[i],start=s-readyAt,n=4
  const seams=[]
  for(let k of both){
   const positions=[]
   for(let j=0;j<=n;j++){
    const u=j/n,d=mix(start,s-lastAt,u)
    const p=o.t.sample(d),l=o.t.sample(d,k*(p.width+1.761))
    const sz=j===0||j===n?.971:.752
    const h=sz*3.67
    o.at(bowls,l,-l.heading+k*PI*.5,sz)
    positions.push({l,h,d})
    stops.push({p:l,j,u,h,d,i,sz})
   }
   for(let j=0;j<n;j++){
    const a=positions[j],b=positions[j+1],seg=[]
    for(let l=0;l<=24;l++){
     let u=l/24
     let d=mix(a.d,b.d,u),f=o.t.sample(d)
     let loc=o.t.sample(d,k*(f.width+1.761),mix(a.h,b.h,u)-sin(u*PI)*1.217-.471)
     seg.push(loc)
    }
    seams.push(seg)
   }
  }
  piece(o,'relayCords'+i,b=>{
   for(let seg of seams)for(let j=0;j<24;j++){
    let a=seg[j],z=seg[j+1]
    beam(b,point(a),point(z),.049,brown,.054,4)
    if(j%6===1)beam(b,point(a),point(z),.057,gold,.062,5)
    if(j>1&&j<21&&j%4===0){
     let p=point(a),[x,y,w]=p
     b.pole(x,w,y-.284,.217,.096,rim,.091,8)
     b.pole(x,w,y-.782,.144,.122,gold,.118,8)
     b.pole(x,w,y-1.101,.431,.048,red,.036,5)
    }
   }
  })
  piece(o,'relayGlow'+i,b=>{
   for(let seg of seams)for(let j=4;j<21;j+=4){
    let a=seg[j]
    jewel(b,...point(a,0,-.476),.369,.431,.369,j%8===0?gateRed:sun,10,6)
   }
   for(let {i:j,p,h,sz} of stops)if(i===j){
    jewel(b,...point(p,0,h),.651*sz,.223*sz,.651*sz,sun,12,6)
   }
  },ropePaint(charge,i))
 }
 return stops
}

function flutter(col,b,tip,w,h,t,phase,scale=1){
 // Thin, unequal paper tongues; only their bright centres are additive.
 const p=new T.Vector3()
 const dx=tip.right,dz=tip.sin
 for(let j=0;j<5;j++){
  const a=j*2.39996+phase,f=t*7.15+a
  const radius=w*(.163+.694*j/5)*scale
  const length=h*(1.16-.139*j+.116*sin(1.81*f))*scale
  const x=radius*cos(a),z=radius*sin(a)
  b.brush(u=>{
   const tall=length*u
   const v=x+.147*u*sin(f-6*u)+u*.219
   const q=z+.231*u*sin(.61*f-3*u)
   return p.set(tip.x+v*dx-q*dz,tip.y+tall,tip.z+v*dz+q*dx)
  },dx,dz,j===0?2:j===4?3:0,w*scale*.482,j===0?.537:.369,f)
 }
 for(let j=0;j<9;j++){
  const a=j*1.4791+phase,k=mod(t*(1.02+.27*cos(a*.371))+j*.3193,1)
  let x=w*cos(a)*scale*(.57+1.127*k)+.416*k
  let v=h*scale*k*(.74+.394*cos(a+t))
  let z=w*sin(a)*scale*(.729+.21*k)
  const width=w*(1-k)*.441
  col.leaf(tip,x,v,z,width,width*(2.832+.426*cos(4*t)),.09+.83*cos(1.431*t+a),a+k*3,j%2?0:2,1-k**4)
 }
}

const mix4=(f,g,h,t)=>mix(f,h,t)+2*t*(1-t)*(g-.5*(f+h))
function falcon(t,q,post,threads,cloud,r){
 const time=r.t
 const age=time-q.light,move=time-q.time
 if(age>1.494||move<0||!post)return
 const bot=q.owner>0
 const amount=bot?.376:.784
 const p=q.from,b=post,m=t.sample((flares[q.i]+q.s)*.5,q.x*.74,4.07+max(0,p.y-t.sample(q.s).y-1.737)*.6)
 const v=new T.Vector3(),f=clamp(move/(q.light-q.time))
 const tip={x:post.x,y:post.y+1.701,z:post.z,right:p.right,sin:p.sin}
 const turn=q.i*1.37+q.x*.207
 const trace=(u,x=0,y=0)=>{
  const dip=sin(u*PI*2)*1.7
  return v.set(mix4(p.x,m.x,tip.x,u)+(dip+x)*p.right,
    mix4(p.y,m.y,tip.y,u)+y,mix4(p.z,m.z,tip.z,u)+(dip+x)*p.sin)
 }
 const ink=amount*(1-smooth(age,.157,.613)),w=bot?.72:1.
 if(ink>.01){
  let L=Math.min(f*.69,.514)*(1-smooth(age,0,.57))
  for(let i=0;i<(bot?4:10);i++){
   const phase=turn+i*2.396
   threads.brush(u=>{
    let t=f-u*L
    let wave=phase+t*23.6
    let h=i?sin(u*PI)*.788:.01
    return trace(t,h*cos(wave),h*sin(wave))
   },p.right,p.sin,i%3?0:i%2?3:2,(i?.111:.261)*w,(i?.464:.599)*ink,phase,.83)
  }
  for(let i=0;i<(bot?19:57);i++){
   let phi=i*1.328+turn,u=mod(move*2.418+i*.338,1)
   let n=phi+u*3.573
   let path=trace(f-L*u,cos(n)*(.22+1.136*u),sin(n)*(1.483*u+.43))
   let l=(.071+.111*u)*w
   cloud.leaf({x:path.x,y:path.y,z:path.z,right:p.right,sin:p.sin},0,0,0,l,l*2.317,n,phi+5*u,i%3===0?2:i%4===0?1:0,ink*(1-u*.72))
  }
  // A pair of swept wings opens on release, follows the curved path
  // and folds together when the ember dives into the next brazier.
  let span=sin(PI*f)*4.083*w
  if(f<1)for(let k of both)for(let j=0;j<(bot?3:8);j++){
   let a=j/8,fold=cos(f*12.4+.516*a)
   threads.brush(u=>{
    let swept=f-(.023+.068*a)*u-.019*a
    return trace(max(0,swept),k*span*(.184+u)*(1-a*.446),(.267+fold*.681)*u*u*span+sin(u*PI)*1.037)
   },p.right,p.sin,j%3===1?0:j%3===2?3:2,w*(.137+.121*a),ink*(.799-.427*a),turn+a,1.)
  }
 }
 if(age>=0){
  const f=clamp(age/1.494)
  for(let i=0;i<(bot?64:151);i++){
   let phase=i*2.39996+turn,v=f-.053*(1+cos(phase*4.13))
   if(v<=0)continue
   const a=phase+1.716*v
   const wing=(8.31+6.691*cos(phase*37.4))*v*(1.6-v)
   const height=v*(29.614+11.431*sin(phase*6.18))-32.671*v*v
   const l=(.071+.221*sin(i*3.216)**2)*sin(PI*sqrt(v))**.621
   cloud.leaf(tip,wing*cos(a),height,wing*sin(a),l,l*(i%5?2.417:4.684),a+4.861*v,phase+5.16*v,i%9===0?4:i%2?2:1,amount*(1-v*v))
  }
 }
}
export function runFire(o){
 const {t}=o
 if(t.id!==3)return
 const sign={value:new T.Vector4()}
 const stops=dress(o,sign)
 const targets=flares.map(s=>t.hearths.find(h=>h.s===s))
 if(__DEV__&&targets.some(p=>!p))throw Error('Beacon missing '+targets.map((p,i)=>p?'':flares[i]).join(' '))
 const cloud=foil(o,1108,['#ff9d21','#ffe3a1','#ff571a','#12384a','#ffaa41'])
 const glow=filament(o,242)
 let last=true
 for(let stop of stops)stop.tip={...stop.p,y:stop.p.y+stop.h}
 return r=>{
  let a=r.me,s=mod(a.s,t.L)
  let near=s>2892&&s<4031
  if(!near&&!last)return
  last=near
  const pace=a.torch,lap=Math.floor(a.s/t.L)
  let pulses=r.relay?.pulses[lap]||[]
  for(let i=1;i<4;i++){
   const heat=r.t-(pulses[i]?.light??-100)
   const hot=(1-smooth(heat,1.49,1.81))*smooth(heat,0,.117)
   const wait=flares[i]-s
   const wick=pace?.i===i?pace.w:0
   let charge=.094+.491*smooth(171-wait,0,63)+.79*wick+.483*hot
   sign.value.setComponent(i,charge)
  }
  if(near){
   for(let q of r.relay?.traces||[])falcon(t,q,targets[q.i],glow,cloud,r)
   for(let b of r.actors){
    let q=b.torch
    if(!q||q.w<.047||abs(b.s-a.s)>117||b.done||b.out)continue
    const p=t.sample(b.s,b.x,.617+b.h)
    p.sin=sin(p.heading+b.yaw);p.right=cos(p.heading+b.yaw)
    const size=(b.bot?.586:r.p.camera>1?.449:1)
    for(let k of both){
     let x=1.015*k
     let tip={...p,...local(p,x,.007,1.547)}
     if(!b.bot&&r.p.camera>1)tip=Object.assign(tip,local(p,1.608*k,-.52,-3.891))
     const v=new T.Vector3()
     for(let j=0;j<5;j++){
      const f=r.t*13.841+2.39996*j
      glow.brush(u=>{
       const amp=.037+.081*u
       const z=u*(2.017-.184*j)+.117*(j-2)
       return v.set(tip.x+amp*cos(f-6.6*u)*p.right-z*p.sin,tip.y+amp*sin(f-6.6*u)+.051*j+.576*u*u,tip.z+amp*cos(f-6.6*u)*p.sin+z*p.right)
      },p.right,p.sin,j%2?3:0,.113*size,q.w*(j?.44:.666),f,.391)
     }
     if(q.armed)glow.brush(u=>{
      let h=.091+sin(u*PI)*.166,z=1.31+u*2.821
      let x=k*(1.133+.091*cos(r.t*17+u*4.36))
      return local(p,x,h,z)
     },p.right,p.sin,0,.121*size,.648,r.t*5,.416)
    }
   }
   for(const {i,p,h,d,tip,j,sz} of stops){
    if(d<s-56||d>s+193)continue
    const gain=sign.value.getComponent(i)
    flutter(cloud,glow,tip, .477,2.439,r.t,i*4.13+j*1.665,sz*(.28+.734*gain))
   }
  }
  glow.end();cloud.flush()
 }
}

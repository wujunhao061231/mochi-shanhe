import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {rng,clamp,mix,smooth,mod} from '../data.js'
import {spear} from './saplings.js'
import {Quill} from '../atelier/quill.js'
import {beam,carved,jewel,chain} from './toolkit.js'
import {buildPart} from './movingPart.js'
import {skin} from '../craft.js'
import {raisedBed} from './abutment.js'

const greens=['#152e29','#285448','#376350','#688249','#afb662','#e3c279']
const {sin,cos,max,min,abs,pow}=Math
const both=[-1,1]
function culms(b,seed,bower){
 let R=rng(seed)
 b.lazyShade=true
 let count=bower?5:7
 let z0=2.634
 for(let i=0;i<count;i++){
  let z=((i+R()*.494)/(count-.032)-.5)*2*z0
  let x=R()*.626-.314
  let h=(bower?14.273:9.197)+R()*(bower?3.514:5.633)
  let dx=(bower?4.167:1.254)+R()*(bower?5.331:4.139),sway=R()*2.912-1.456
  let radius=.077+.101*R(),reach=R()*2.617-1.252,g=greens[1+i%3]
  const at=u=>[x+sway*u+dx*pow(max(0,u),3.463),h*u,z+reach*u+.09*sin(u*PI)]
  let n=14+Math.floor(6*R())
  beam(b,[x,-.987,z],at(0),radius*1.053,g,radius,7)
  for(let j=0;j<n;j++){
   let u=j/n,v=(j+1)/n,r=radius*(1-.722*u)
   beam(b,at(u),at(v),r,g,r*.967,7)
   beam(b,at(v-.004),at(v),r*1.138,greens[j%3===0?4:2],r*1.064,7)
   if(j<6||j%3===1||R()>.674)continue
   let a=R()*TAU,run=1.068+R()*1.849,node=at(v),lift=R()*1.523+.217
   const stem=u=>[node[0]+cos(a)*u*run,node[1]+lift*u+.213*sin(PI*u),node[2]+sin(a)*u*run]
   chain(b,[[...node,.044],[...stem(.533),.031],[...stem(1),.011]],greens[0],.041,4)
   for(let m=0;m<3;m++){
    let t=.353+.316*m
    let p=stem(t),yaw=a+(m%2?-.873:.862)
    let q=[p[0]+cos(yaw)*.778,p[1]+R()*.374-.239,p[2]+sin(yaw)*.778]
    if(m%2===1)q=p
    else beam(b,p,q,.024,greens[1],.009,3)
    let j0=Math.floor(R()*3)
    for(let l=0;l<11;l++){
     let j=l-4
     let h=.12+.31*sin(3*l+seed)+R()*.37-.721*abs(j/7)
     let dx=.846+R()*.457
     spear(b,...q,yaw+j*.312,dx,h,.068+.073*R(),greens[1+(l+j0)%3],.862+.318*R(),42)
    }
   }
  }
 }
 // New shoots and three cut ends at the foot of the clump.
 for(let i=0;i<6;i++){
  let z=4.671*R()-2.337,x=.63*R()-.147,h=.647+R()*1.871
  let r=.05+R()*.071
  b.pole(x,z,-.34,h+.339,r*1.18,greens[2],r,8)
  b.pole(x,z,h-.072,.076,r*1.12,greens[5],r,9)
  b.pole(x,z,h,.006,r*.769,greens[0],r*.762,8)
  for(let j=0;j<6;j++)spear(b,x,.07,z,j*2.4,.46+R()*.31,.642*R(),.132,greens[(i+j)%3+1],.9+.23*R(),42)
 }
}

function sheath(o){
 const q=new Quill(7531,true)
 const arc=(x,d)=>[[0,0,-.271,.002],[x,.077,-.094,.047],[x*.3,.057,.143,.041],[.031,-.063,.318,.001]]
 q.ribbon(arc(.039),'#94a04b',{axis:'x',n:7,m:2,shade:'#ffcc62'})
 q.ribbon(arc(.047).map(([x,y,z,r])=>[x,y+.006,z,r*.16]),'#dfbd64',{axis:'x',n:7,m:2})
 let g=q.build()
 let flock=new T.InstancedMesh(g,basic('#fff',{vertexColors:true,side:T.DoubleSide}),332)
 flock.frustumCulled=false;flock.visible=false
 flock.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.scene.add(flock)
 const v=new T.Object3D(),R=rng(80217),t=o.t,samples=[]
 const p0=t.sample(4817,0,5,{},3)
 for(let i=0;i<326;i++){
  let sign=R()<.5?-1:1
  let pack=i<72?.5:i<161?.244:.739
  let s=i<114?4694+R()*278:4604+422*pack+R()*63
  samples.push({s,sign,x:sign*(R()**.536*4.53),phase:R()*TAU,scale:.28+R()*.664,speed:1.76+R()*.871})
 }
 let q0={}
 return (r,eye,prefs)=>{
  flock.visible=false
  if(!r||prefs?.fx===false||(eye.x-p0.x)**2+(eye.z-p0.z)**2>355**2)return
  let n=0,t0=r.t
  for(let [index,row] of samples.entries()){
   let {s,x,phase,sign,scale,speed}=row
   let cycle=(t0*.137*speed+phase)%1
   let rise=0,stir=0,side=0,speed0=0
   for(let a of r.actors){
    if(a.route!==3||a.air>0||a.v<17)continue
    let gap=(s-mod(a.s,t.L))*.868
    if(gap< -55||gap>31)continue
    let amount=smooth(gap,31,-9)*(1-smooth(-gap,19,55))*smooth(a.v,18,71)
    let response=amount*(1-smooth(abs(x-a.x),2.237,6.781))
    if(response>stir){
     stir=response;side=Math.sign(x-a.x);speed0=clamp(-gap/33,-1,1)
    }
   }
   let far=index>111
   let pos=mod(t0*.229+phase,1)
   let low=far?.134+sin(pos*PI)*.016:7.91*(1-cycle)+.151
   let swirl=phase+t0*speed+speed0*1.172
   rise=stir*(.471+1.217*sin(phase)**2+.551*sin(swirl))
   let off=x+(far?.027:.883)*cos(swirl)+stir*(sin(swirl)*.632+side*1.466)
   let along=s+stir*(6.421+1.072*sin(swirl))+cos(phase-t0*2.371)*(far?.062:1.881)
   let place=t.sample(along,off,max(.124,low+rise),q0,3)
   v.position.copy(place)
   let h=far?1:smooth(cycle,0,.066)*(1-smooth(cycle,.891,1))
   v.rotation.set((far?stir:1)*(.324+1.14*cos(swirl)),t0*(far?.02:speed)+phase,stir*3.34+cos(swirl)*(far?.17:1.11),'YXZ')
   v.scale.setScalar(h*scale*(far?.576+.46*stir:1))
   v.updateMatrix()
   flock.setMatrixAt(n++,v.matrix)
  }
  flock.visible=n>0;flock.count=n;flock.instanceMatrix.needsUpdate=true
 }
}

export function bambooShade(o){
 if(o.t.id!==1)return
 for(let i=0;i<4;i++)buildPart(o,'paintedCulm'+i,b=>culms(b,51618+471*i,i>=2),o.fresh,116)
 let R=rng(4287618)
 const intervals=[[4761,4873,1],[4694,4759,1]]
 for(let [a,z,k] of intervals)for(let s=a;s<z;s+=6.537+2.482*R()){
  let x=k*(o.t.sample(s,0,0,{},3).width+3.253+R()*1.188)
  let p=o.t.sample(s,x,-.122,{},3)
  if(!o.clear.rim(p,3.483))continue
  raisedBed(o,p,k,-p.heading,1.061,1.292)
  o.at(o.model['paintedCulm'+(R()<.516?3:2)],p,-p.heading+(k>0?PI:0),1,.869+R()*.219,1.153)
 }
 return sheath(o)
}

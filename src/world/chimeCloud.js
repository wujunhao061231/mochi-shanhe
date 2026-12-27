import * as T from 'three'
import {PI,TAU} from '../util.js'
import {mix,clamp,smooth,rng,mod} from '../data.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {local} from '../portals.js'
import {beam,carved,jewel,chain,relief,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
const {sin,cos,abs,pow}=Math
const both=[-1,1],ink='#272526',pear='#efe0a0',brass='#c9984c',copper='#b1743a',cane='#a15c29',wood='#5f301c',red='#85311e'
const moss='#3c6650',green='#325049',bark='#442f24',patina='#6b7961',blue='#213b34',stone='#6e6751',smoke='#514f43'
const xyz=p=>[p.x,p.y,p.z]
function bell(b){
 // The face curves up between the two corners of the mouth.
 // A different bearing across the narrow and wide axes gives the cast
 // its oval silhouette, with a hollow skirt and two raised panels.
 const p=(u,a,x=0)=>{
  let across=sin(a),front=cos(a)
  let w=.79+.067*u+.012*u*u+.169*u**5
  let y=-.491-2.114*u-.429*(across*across)*u*u
  return [(w+x)*across,y,(.708*w+x)*front]
 }
 for(let [m,c,inside] of [[0,green,false],[-.096,blue,true]]){
  relief(b,(u,v)=>p(u,v*TAU,m),8,24,c,0,(u,v)=>inside?.423:.876+.341*cos(v*TAU+.74)-.1*u)
 }
 for(let [u,w,c] of [[0,.079,brass],[.146,.022,copper],[.854,.041,brass],[.961,.026,moss],[1,.067,brass]]){
  chain(b,Array.from({length:29},(_,j)=>p(u,TAU*j/28,.037)),c,w,6)
 }
 for(let j=0;j<24;j++){
  let u=j*TAU/24,v=(j+1)*TAU/24
  b.quad(p(1,u),p(1,u,-.112),p(1,v,-.112),p(1,v),brass)
  b.quad(p(0,u),p(0,v),[0,-.389,0],[0,-.389,0],patina)
 }
 for(let side of [0,PI]){
  for(let k of both){
   let d=x=>side+x*k
   for(let c of [.159,1.211]){
    chain(b,Array.from({length:6},(_,i)=>p(.103+i*.146,d(c),.021)),brass,.02,4)
   }
   for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
     let u=.249+i*.218,a=d(.357+.33*j)
     beam(b,p(u,a),p(u,a,.162),.086,brass,.062,6);jewel(b,...p(u,a,.162),.068,.071,.068,brass,6,3)
    }
    chain(b,Array.from({length:8},(_,j)=>p(.35+i*.22,d(.159+.15*j),.023)),moss,.026,4)
   }
  }
  jewel(b,...p(.791,side,.031),.19,.186,.069,copper,10,4)
  jewel(b,...p(.791,side,.076),.13,.126,.061,brass,8,4)
 }
 for(let j of both)ovalArc(b,0,-.232,j*.08,.244,.266,copper,.088,0,TAU,13)
 b.pole(0,0,-.694,.463,.191,blue,.112,8)
}
function prop(b){
 for(let k of both){
  let z=2.486*k
  b.pole(0,z,-2.26,10.1,.348,red,.286,8,skin.wood)
  b.pole(0,z,-1.769,3.276,.486,bark,.421,8,skin.wood)
  for(let y of [1.51,2.091,6.479,7.171])b.pole(0,z,y,.232,.424,brass,.434,8)
  for(let j of both){
   beam(b,[0,5.1,z],[0,7.179,j*1.143+z],.134,wood,.168)
   beam(b,[0,6.46,z],[0,7.52,z+j*.936],.169,patina,.177)
  }
  b.pole(0,z,7.77,.671,.267,moss,.092,8)
  jewel(b,0,8.113,z,.214,.29,.223,brass,7,4)
  carved(b,[[.121,7.421,3.092*k,.171],[.171,7.714,k*3.623,.327],[.02,8.211,4.308*k,.156],[.036,8.624,4.165*k,.134],[0,8.531,3.923*k,.057]],brass,.131,6,3)
 }
 b.clad(skin.wood,0,7.116,0,.751,.73,7.267,wood)
 b.clad(skin.rail,0,7.285,0,.761,.379,7.071,cane)
 b.clad(skin.wood,0,7.796,0,.817,.226,7.415,moss)
 b.pole(0,0,6.263,.987,.101,copper,.111,7)
 b.pole(0,0,6.774,.362,.217,brass,.273,8)
 b.pole(0,0,6.118,.221,.109,ink,.153,7)
 for(let k of both){
  b.clad(skin.wood,0,-2.279,k*2.519,6.121,.689,.931,wood)
  beam(b,[-2.685,-2.027,2.53*k],[0,2.286,2.53*k],.224,cane,.204,7)
  beam(b,[2.685,-2.027,2.53*k],[0,2.286,2.53*k],.224,cane,.204,7)
 }
}
export function bianzhong(make,id){
 if(id!==6)return
 make('qingBronze',bell)
 make('qingBeam',prop)
 make('qingKnocker',b=>{
  for(let k of both){
   beam(b,[k*.062,.114,0],[k*.136,-2.773,0],.028,pear,.027)
   beam(b,[k*.039,.13,.186],[k*.087,-2.781,.232],.028,copper,.026)
  }
  beam(b,[0,-2.84,-.265],[0,-2.84,.336],.183,cane,.169,9,skin.wood)
  for(let z of [-.179,.162])beam(b,[0,-2.84,z],[0,-2.84,z+.045],.193,brass,.192,8)
  jewel(b,0,-2.84,-.251,.181,.178,.174,bark,8,4)
  jewel(b,0,-2.84,.335,.163,.163,.085,brass,8,4)
 })
}

// Major-second, fifth and fourth against the large outer bells. Mark
// the blow just *before* the passing point, while the mallet is in view.
const steps=[
 [6261,-1,1],[6299,1,9/8],[6339,-1,3/2],[6361,1,4/3],
 [6414,-1,9/8],[6451,1,4/3],[6494,-1,1]
]
export function chimeBridge(o){
 const {at,t,model}=o,unit=new T.Object3D(),parts=[]
 foundations(o)
 const anchors={'-1':[],1:[]}
 t.chimeWay=[]
 for(let [s,k,pitch] of steps){
  let p=t.sample(s),q=t.sample(s,k*(edge(p,k)+3.208))
  let m=1.117,yaw=-p.heading+.476*k,bearing=yaw-.823*k,size=1.286/pitch
  anchors[k].push({s,ear:j=>[q.x+sin(yaw)*2.486*m*j,q.y+5.814*m,q.z+cos(yaw)*2.486*m*j]})
  at('qingBeam',q,yaw,m)
  let tip={...q,y:q.y+6.211*m}
  at('qingBronze',tip,bearing,size)
  let bell=model.qingBronze.data.at(-1)
  let z=1.713
  let top={x:q.x+sin(yaw)*z,y:q.y+7.042*m,z:q.z+cos(yaw)*z}
  let h=(.831*m+2.123*size)/2.84
  at('qingKnocker',top,yaw,size,h,size)
  let hammer=model.qingKnocker.data.at(-1)
  let strike=s-15.5,blow=Math.asin((z-1.065*size)/(2.84*h))
  hammer.b.radius+=.993
  bell.b.radius+=.284
  t.chimeWay.push({s,side:k,pitch,strike})
  parts.push({tip,top,bell,hammer,h,bearing,size,yaw,blow,k,strike})
  o.reserved.push({...q,radius:5.218})
 }
 braid(o,anchors)
 model.qingBronze.animated=model.qingKnocker.animated=true
 for(let key of ['qingBronze','qingKnocker','qingBeam'])model[key].reach=281
 return r=>{
  let a=r?.me,u=a?mod(a.s,t.L):0,time=r?.t||0
  for(let {tip,top,bell,hammer,h,bearing,size,yaw,blow,k,strike} of parts){
   let d=u-strike
   if(abs(d)>367)continue
   let met=1-smooth(abs(d),0,18.267)
   let wave=d>0?sin(.119*d)*Math.exp(-.021*d):0
   let sway=.009*sin(time*2.36+strike)
   unit.position.copy(top)
   unit.rotation.set(sway+(blow-sway)*met-.129*wave,yaw,.005*cos(time*2.93+strike),'YXZ')
   unit.scale.set(size,h,size);unit.updateMatrix()
   hammer.mat.copy(unit.matrix)
   unit.position.copy(tip)
   unit.rotation.set(sway*.37+.053*wave,bearing,.018*wave*k,'YXZ')
   unit.scale.setScalar(size);unit.updateMatrix()
   bell.mat.copy(unit.matrix)
  }
 }
}

// Rest the timber vaults on natural knife-edge ridges. The ends of
// the voussoirs are pegged at both the crown and the springings.
function foundations(o){
 const {t,at,terrain}=o
 let marks=[6252,6319,6394,6469,6533],R=rng(64619)
 const spot=(s,x,y)=>{let p=t.sample(s,x);return [p.x,p.y+y,p.z]}
 for(let [j,s] of marks.entries()){
  let p=t.sample(s),g=terrain.at(p.x,p.z)
  let floor=Math.min(g-18,p.y-61),base=p.y-42-floor
  at('jianCliff3',{...p,y:floor},-p.heading+.042,23.6+R()*1.933,base,15.529)
  for(let k of both){
   let q=t.sample(s+R()*7-4,k*(R()*4+17))
   let h=p.y-42-R()*34
   at('jianCliff'+(j%2===0?0:2),{...q,y:floor-20},-q.heading+.39,10.731,h-floor+20,8.736)
   if(R()>.244)o.ridge.pine({...q,y:h},-p.heading,1.332,k,true)
  }
  let z=marks[j+1]
  piece(o,'drumVault'+s,b=>{
   for(let k of both){
    let a=spot(s,k*6.94,-22.72),height=a[1]-p.y+56
    b.pole(a[0],a[2],p.y-56,height,5.177,stone,3.827,8,skin.brick)
    for(let y of [-5.841,-1.913,-.477]){
     b.pole(a[0],a[2],a[1]+y,.816,4.397,smoke,4.391,8,skin.wall)
     b.pole(a[0],a[2],a[1]+y+.74,.339,4.482,patina,4.23,8)
    }
    for(let l of both){
     beam(b,spot(s,k*7+l*1.417,-22.61),spot(s,k*7+l*1.417,-1.45),.817,red,.726,8,skin.wood)
     beam(b,spot(s,k*7+l*1.417,-19.61),spot(s,-k*7+l*1.417,-1.495),.556,wood,.51)
    }
    if(!z)continue
    const cross=(u,x,y)=>spot(mix(s,z,u),k*x,y)
    for(let j of [0,1]){
     let w=7.214+1.217*j,curve=v=>cross(v,w,-2.831-1.192*j-19.4*pow(abs(2*v-1),2.281))
     let beamline=Array.from({length:17},(_,i)=>curve(i/16))
     chain(b,beamline,j?wood:red,.877,8,skin.wood)
     for(let i=1;i<16;i++){
      let u=i/16
      if(j===0&&abs(u-.5)>.094){
       beam(b,curve(u),cross(u,7.289,-1.43),.39,wood,.37,6,skin.wood)
       if(abs(u-.5)>.231)beam(b,curve(u),cross(u+(u<.5?.061:-.061),7.289,-1.43),.35,cane,.32)
      }
      if(j===1){
       let base=curve(u)
       let q=x=>{let y=cross(u,x,0);return [y[0],base[1]+.465,y[2]]}
       beam(b,q(6.1),q(10.263),.313,copper,.312)
       jewel(b,...q(10.231),.456,.461,.446,brass,5,2)
      }
     }
    }
    for(let l of [0,1,2])chain(b,Array.from({length:11},(_,j)=>cross(j*.1,6.181+2.361*l,-1.521+.2*l)),l===1?wood:l?red:ink,.615,6,skin.wood)
    for(let i=0;i<10;i++){
     let u=.1*i
     beam(b,cross(u,11.831,-1.913),cross(u,-.251,-1.91),.412,bark,.383,6,skin.wood)
    }
   }
  })
 }
 for(let [s,x,w,h,i,pine] of [
  [6264,-48,19,9.918,0,1.673],[6302,31,13,12,1,1.168],[6345,-38,16,34,2,1.273],
  [6365,-26,9,9,0,.924],[6384,52,24,6.652,3,1.571],[6424,-51,21,19.75,2,1.16],
  [6441,-27,9,4.122,1,1.112],[6469,58,23,36,1,2.071],[6487,32,13,12.2,2,1.142],
  [6527,-45,18,28,3,1.539],[6542,49,22,34,2,2.106]
 ]){
  let p=t.sample(s,x)
  o.buttress(p,w,t.sample(s).y+h,i,-p.heading+R()-.518,.858,pine)
 }
}
function braid(o,anchors){
 const {t}=o
 const point=(s,k,d,h)=>{let p=t.sample(s,k*(edge(t.sample(s),k)+d));return [p.x,p.y+h,p.z]}
 const R=rng(137)
 for(let k of both){
  let list=anchors[k]
  for(let i=1;i<list.length;i++){
   let a=list[i-1],z=list[i]
   const span=z.s-a.s
   let left=a.ear(-1),right=z.ear(1)
   let pin=a.s+span*(.5+.081*(R()-.5))
   piece(o,'chimeCord'+a.s,b=>{
    let centre=point(pin,k,1.691,3.943)
    let foot=point(pin,k,1.691,-1.77)
    beam(b,point(pin,k,-2.13,-1.78),point(pin,k,2.681,-1.763),.287,bark,.314)
    beam(b,foot,centre,.198,red,.137,7,skin.wood)
    jewel(b,...centre,.226,.288,.224,brass,8,3)
    for(let [p,q,s0,s1] of [[left,centre,a.s+2.52,pin],[centre,right,pin,z.s-2.52]]){
     let ring=(u,offset=0)=>{
      let pt=point(mix(s0,s1,u),k,2.146,0)
      let fix=smooth(u,0,.21)*(1-smooth(u,.79,1))
      let x=mix(mix(p[0],q[0],u),pt[0],fix),z=mix(mix(p[2],q[2],u),pt[2],fix)
      return [x,mix(p[1],q[1],u)+offset-u*(1-u)*6.36,z]
     }
     chain(b,Array.from({length:15},(_,i)=>ring(i/14)),ink,.07,5)
     chain(b,Array.from({length:15},(_,i)=>ring(i/14,.179)),brass,.041,5)
     for(let j=0;j<4;j++){
      let u=(j+.454)/4,y=.42+.46*R(),clasp=ring(u,-y)
      beam(b,ring(u,.16),clasp,.044,brass,.031)
      jewel(b,...clasp,.148,.254,.147,brass,5,2)
      beam(b,clasp,ring(u,-y-.451),.081,'#ca3b15',.161,6)
     }
    }
   })
  }
 }
}

import * as T from 'three'
import {PI,TAU,basic,canvas,texture} from '../util.js'
import {rng,mod} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,chain,carved,relief,jewel} from './toolkit.js'
import {tablet} from './jianGate.js'
import {orient} from './shuVillage.js'
import {piece} from './fabrication.js'

const ox='#8c3d18',olive='#425440',nut='#543326',oak='#643624',sun='#dba259',silk='#d5ac75',red='#a32f1a'
const slate='#5f6055',ink='#291f1b',brass='#b67937',jade='#19574d',granite='#847663',cane='#b47135',straw='#dfb670',cream='#ffde97'
const {cos,sin,hypot,abs}=Math
const xyz=p=>[p.x,p.y,p.z]
const both=[-1,1]

// A fanciful wooden ox. The cart takes the weight, while a cam on the
// axle moves the neck. The two baskets sit in saddles inboard of the rims.
function spoke(b,m=1){
 const begin=b.v.length
 const spoke=(a,r,z=0)=>[z,r*cos(a),r*sin(a)]
 for(let [r,h,x,c] of [[.676,.752,.074,nut],[.751,.781,.082,ink],[.117,.211,.149,ox]]){
  const section=[[r,x],[h,x],[h,-x],[r,-x],[r,x]]
  relief(b,(u,v)=>spoke(v*TAU,...section[Math.round(u*4)]),4,23,c,skin.wood,(u,v)=>.928+.179*cos(v*TAU))
 }
 for(let i=0;i<10;i++){
  let a=TAU*i*.1
  beam(b,spoke(a,.182),spoke(a,.681),.064,brass,.041,5)
 }
 for(let k of both)jewel(b,.115*k,0,0,.089,.114,.114,sun,7,4)
 for(let i=begin;i<b.v.length;i++)b.v[i]*=m
}
function pack(b){
 b.clad(skin.wood,0,-.071,-.14,1.854,.211,2.376,ox)
 beam(b,[-1.283,0,0],[1.283,0,0],.128,nut,.125,8)
 for(let k of both){
  b.clad(skin.wood,k*.427,.14,-.149,.198,.426,2.397,oak)
  beam(b,[k*.593,.26,-.847],[k*.911,.86,-2.297],.094,nut,.054,5)
  b.prism(k*.719,.146,-.196,.143,.929,1.991,brass,1,1.191)
  let x=k*.564,z=-.126
  b.pole(x,z,.153,1.236,.339,cane,.437,10,skin.cloth)
  for(let j=0;j<6;j++){
   let h=.161+j*.231
   b.pole(x,z,h,.0391,.356+j*.019,silk,.362+j*.019,10)
  }
  for(let i of [0,1,2,3]){
   let a=PI*i*.5
   beam(b,[x+.367*cos(a),.116,z+.367*sin(a)],[x+.461*cos(a),1.424,z+.461*sin(a)],.039,nut,.041)
  }
  jewel(b,x,1.4,z,.421,.21,.427,straw,12,5,skin.paper)
  b.pole(x,z,1.391,.068,.473,nut,.47,12)
  for(let d of both){
   let z=d*.741-.146
   b.pole(k*.597,z,.195,1.129,.102,ox,.087,6,skin.wood)
   b.pole(k*.597,z,1.292,.083,.13,brass,.131,7)
  }
  b.prism(k*.604,1.028,-.146,.12,.164,1.802,nut)
 }
 for(let k of both){
  beam(b,[k*.306,.104,-.345],[k*.214,-.442,-1.116],.079,oak,.061)
  beam(b,[k*.314,.114,-1.032],[k*.214,-.442,-1.116],.062,brass,.051)
 }
 beam(b,[-.281,-.443,-1.116],[.281,-.443,-1.116],.068,ink,.066)
 b.clad(skin.wood,0,.366,.636,1.618,.037,.348,ink)
 b.prism(0,.291,-.941,1.674,.64,.147,ox)
 b.prism(0,.817,-1.014,1.899,.117,.236,sun)
}
function head(b){
 let backbone=[[0,.116,.11,.14],[.113,.39,.17,.261],[.337,.799,.246,.429],[.437,.968,.256,.342],[.57,1.087,.344,.306],[.731,1.036,.321,.322],[1.01,.784,.186,.193],[1.214,.746,.26,.161],[1.336,.734,.189,.137]]
 relief(b,(u,v)=>{
  let [z,y,x,h]=backbone[Math.round(u*8)]
  return [x*sin(v*TAU),y+h*cos(v*TAU),z]
 },8,9,(u,v)=>u>.869?nut:(v>.49?ox:'#a85223'),skin.wood,(u,v)=>.91+.189*cos(v*TAU))
 for(let k of both){
  carved(b,[[k*.179,1.263,.493,.123],[k*.396,1.346,.454,.129],[k*.606,1.417,.436,.094],[k*.712,1.562,.471,.061],[k*.729,1.688,.589,.032],[k*.708,1.764,.68,.004]],cream,.082,7,2)
  beam(b,[k*.32,1.314,.469],[k*.408,1.351,.453],.147,ink,.138,8)
  jewel(b,.278*k,1.109,.816,.067,.061,.075,ink,7,4)
  jewel(b,.31*k,1.141,.848,.032,.025,.041,cream,5,3)
  jewel(b,k*.13,.818,1.312,.057,.06,.05,ink,6,3)
  beam(b,[.21*k,1.082,.562],[.578*k,1.224,.332],.108,brass,.034,5)
  chain(b,[[.222*k,.939,1.069],[.317*k,1.042,.869],[.344*k,1.107,.49],[.259*k,.974,.259],[.163*k,.591,.161]],red,.038)
 }
 carved(b,[[0,.417,.116,.063],[.041,.282,.386,.03],[.048,.252,.477,.013]],ink,.039,5,3)
 b.pole(.048,.467,.036,.221,.171,brass,.079,9)
 jewel(b,.048,.042,.467,.05,.074,.057,nut,6,3)
}
function granary(b){
 const roof='#ad783d'
 // Stacks rise on a short stone plinth, with clay under the thatch.
 b.pole(0,0,-9.25,9.439,5.841,granite,5.221,16,skin.brick)
 b.pole(0,0,.048,.56,5.242,nut,4.871,16,skin.wood)
 b.pole(0,0,.605,6.634,4.547,straw,4.789,20,skin.cloth)
 for(let j=0;j<4;j++)b.pole(0,0,.954+j*1.829,.16,4.676+j*.074,oak,4.667+j*.074,20)
 const R=rng(29661)
 for(let i=0;i<20;i++){
  let a=i*TAU/20,x=sin(a),z=cos(a)
  beam(b,[x*4.543,.526,z*4.543],[x*4.862,7.26,z*4.862],.11,ox,.127)
  beam(b,[4.709*x,5.563,4.709*z],[5.417*x,7.232,5.417*z],.12,nut,.098,5)
 }
 b.pole(0,0,7.042,.376,5.582,nut,5.991,20,skin.wood)
 b.pole(0,0,7.342,4.914,6.171,roof,.211,24,skin.cloth)
 for(let j=0;j<4;j++){
  let h=7.348+j*1.173,r=6.506-j*1.414
  let arr=Array.from({length:42},()=>R()*.427)
  relief(b,(u,v)=>{
   let a=v*TAU,vari=arr[Math.round(v*42)%42]
   return [sin(a)*(r-1.85*u+.28*vari),h+1.265*u-vari*(1-u),cos(a)*(r-1.85*u+.28*vari)]
  },1,42,j%2?'#c38a43':'#d39848',skin.cloth,(u,v)=>.81+.391*R())
  b.pole(0,0,h+.373,.116,r-.391,olive,r-.49,24)
 }
 b.pole(0,0,11.582,1.308,.823,nut,.059,10)
 b.clad(skin.wood,0,1.231,4.66,2.097,3.597,.32,oak)
 for(let k of both)b.clad(skin.rail,k*.549,1.644,4.856,.817,2.924,.1,brass)
 b.roof(0,4.839,4.871,3.431,2.564,.766,olive,sun,false)
 for(let i=0;i<4;i++)b.clad(skin.wall,0,i*.314,6.041-i*.39,2.6,.313,.86,slate)
}
function depot(b){
 b.clad(skin.brick,0,-15.4,0,10.733,15.331,10.878,granite,.932,.91)
 for(let k of both){
  b.clad(skin.wood,3.72*k,-1,0,.951,7.879,9.119,nut)
  for(let j of [-1,0,1]){
   b.pole(3.371*k,j*4.484,-1,8.535,.303,ox,.299,7,skin.wood)
   b.pole(3.371*k,j*4.484,5.819,.531,.454,brass,.579,7)
  }
  b.clad(skin.lattice,4.226*k,1.516,0,.12,4.774,8.497,straw)
  for(let j of both){
   beam(b,[3.324*k,4.441,4.421*j],[1.796*k,6.214,4.421*j],.178,cane,.146,5)
   b.lantern(2.912*k,5.144,4.513*j,'#dd3b13',1.17)
  }
 }
 b.clad(skin.wood,0,6.129,0,8.918,1.075,10.251,ox)
 b.roof(0,7.142,0,11.771,12.838,3.77,olive,brass,true,.344)
 for(let j of both)b.prism(0,6.471,5.162*j,8.646,.243,.17,sun)
}
export function grainModels(make,id){
 if(id!==6)return
 make('cartHead',head)
 make('cartWheel',spoke)
 make('cartGuide',b=>spoke(b,.437))
 make('cartTray',pack)
 make('barnShu',granary)
 make('trussShu',depot)
}

const start=4050,finish=4251,offset=17.398
function aisle(o){
 const {t,terrain,reserved,at}=o,R=rng(52691)
 function path(s,x=0,dy=0){
  let p=t.sample(s),d=offset+x
  p.x+=p.right*d;p.z+=p.sin*d
  p.y+=1.349+dy
  return p
 }
 let arc=[0],n=finish-start
 for(let j=0;j<n;j++){
  let a=path(start+j),b=path(start+j+1)
  arc.push(arc[j]+hypot(a.x-b.x,a.y-b.y,a.z-b.z))
 }
 function station(d){
  let a=0,b=n
  while(a+1<b){
   let m=a+b>>1
   if(arc[m]<=d)a=m
   else b=m
  }
  let s=start+a+(d-arc[a])/(arc[b]-arc[a])
  return s
 }
 piece(o,'grainRamp',b=>{
  const low=(s,x)=>{let p=path(s,x);p.y=terrain.at(p.x,p.z)-3.33;return xyz(p)}
  const p=(s,x,h)=>xyz(path(s,x,h))
  for(let s=start-6;s<finish+6;s+=2){
   let w=Math.min(s+2,finish+6)
   for(let k of both){
    let d=3.474*k,x=3.014*k
    let col=k>0?slate:'#75614c'
    b.quad(p(s,d),p(w,d),low(w,d),low(s,d),col,.818+R()*.219,skin.brick)
    b.quad(p(s,d),p(w,d),p(w,d,-.373),p(s,d,-.373),silk,.886,skin.wall)
    b.quad(p(s,x),p(w,x),p(w,d),p(s,d),'#ac8361',1,skin.wall)
    b.quad(p(s,x),p(w,x),p(w,0),p(s,0),'#86674a',.928+.12*R(),skin.wood)
    if(s>=start+7&&s<finish-8){
     beam(b,p(s,x,.517),p(w,x,.517),.073,nut,.074)
     if((s-start)%4===2){
      beam(b,p(s,x),p(s,x,.756),.116,oak,.095)
      beam(b,p(s,x,.629),p(s,x,.794),.141,brass,.092)
     }
    }
   }
   if((s-start)%4===0){
    reserved.push({...path(s,0),radius:4.714})
    b.quad(p(s,-2.82,.034),p(s+.126,-2.82,.034),p(s+.126,2.82,.034),p(s,2.82,.034),oak)
   }
  }
  for(let [s,k] of [[start,-1],[finish,1]]){
   let w=s+4.61*k
   b.quad(p(w,-3.52,-.94),p(w,3.52,-.94),p(w,3.52,6.389),p(w,-3.52,6.389),nut,.734,skin.wood)
   for(let col=0;col<13;col++){
    let x=col*.505-3.276,z=w+.041*k
    b.quad(p(z,x,-.498),p(z,x+.482,-.498),p(z,x+.482,6.149),p(z,x,6.149),col%2?ox:oak,.946,skin.wood)
   }
   for(let h of [.59,1.021,2.839,5.028,5.446]){
    let z=w+.122*k
    b.quad(p(z,-3.282,h),p(z,3.282,h),p(z,3.282,h+.184),p(z,-3.282,h+.184),ink)
    for(let j=-3;j<=3;j++)jewel(b,...p(z+.051*k,j*.943,h+.092),.069,.076,.091,brass,5,3)
   }
   for(let j of both){
    jewel(b,...p(w+.177*k,.424*j,2.967),.214,.226,.138,sun,7,4)
    chain(b,Array.from({length:14},(_,i)=>p(w+.276*k,.424*j+.21*sin(TAU*i/13),2.72+.237*cos(TAU*i/13))),ink,.051,5)
   }
   let u=s+5.93*k
   b.quad(p(u,-3.474),p(u,3.474),low(u,3.474),low(u,-3.474),slate,.951,skin.brick)
   let q=path(s)
   at('trussShu',q,-q.heading,1.008)
   let mask=o.pack.asset(new T.PlaneGeometry(4.637,1.466),basic('#fff',{map:tablet('转运仓')}))
   at(mask,local(q,0,6.584,5.347),-q.heading)
  }
 })
 return {path,station,length:arc[n]}
}
function shadowAsset(o){
 let c=canvas(128),grad=c.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'#21100cd4');grad.addColorStop(.42,'#27191094');grad.addColorStop(1,'#22070000')
 c.fillStyle=grad;c.fillRect(0,0,128,128)
 let g=new T.PlaneGeometry(4.749,4.327)
 g.rotateX(-PI*.5)
 let shadow=o.pack.asset(g,basic('#fff',{map:texture(c.canvas),depthWrite:false,transparent:true}))
 o.model.cartContact=shadow
 if(__DEV__)shadow.tag='cartContact'
}
function caravans(o,line){
 shadowAsset(o)
 const {at,model}=o,{path,station,length}=line
 const origin=path(start),mover=new T.Object3D(),part=new T.Object3D(),cargo=[]
 function mount(key){
  let k=model['cart'+key]
  at(k,origin)
  k.reach=146;k.animated=true
  let item=k.data.at(-1)
  item.b.radius+=3.247
  return item
 }
 for(let [d,m] of [[.016,1.486],[.089,1.373],[.292,1.46],[.377,1.39],[.458,1.447],[.683,1.522],[.769,1.363],[.846,1.249]])cargo.push({d:d*length,m,axle:mount('Tray'),neck:mount('Head'),tail:mount('Guide'),soft:mount('Contact'),tires:both.map(()=>mount('Wheel'))})
 function pose(item,x,y,z,a){
  part.position.set(x,y,z)
  part.rotation.x=a;part.updateMatrix()
  item.mat.multiplyMatrices(mover.matrix,part.matrix)
  item.b.center.setFromMatrixPosition(item.mat)
 }
 const speed=1.796
 o.t.convoy=cargo.map(c=>c.axle.b.center)
 return (r)=>{
  let t=r?.t??0
  if(r?.me&&abs(mod(r.me.s,o.t.L)-4066)>417)return
  for(let {m,d,axle,neck,tail,soft,tires} of cargo){
   let travel=((t*speed-d)%length+length)%length,s=station(length-travel)
   let p=path(s),a=path(s-1),z=path(s+1),angle=Math.atan2(z.y-a.y,hypot(z.x-a.x,z.z-a.z))
   let theta=(t*speed-d)/(.781*m)
   mover.position.set(p.x,p.y+m*.781/cos(angle),p.z)
   mover.rotation.set(angle,-p.heading,0,'YXZ')
   mover.scale.setScalar(m);mover.updateMatrix()
   pose(soft,0,-.751,0,0)
   pose(axle,0,0,0,0)
   pose(tail,0,-.4397,-1.116,theta/.437)
   pose(neck,0,.238,.725,.107*sin(theta*2)-.053)
   pose(tires[0],-1.148,0,0,theta)
   pose(tires[1],1.148,0,0,theta)
  }
 }
}
export function grainRoad(o){
 const {at,t,terrain,reserved}=o,R=rng(53172)
 const lane=aisle(o)
 for(let [s,x,m,g,a] of [[3953,-34.792,.968,2.368,.468],[3971,-32.941,1.297,3.224,.34],[3994,-28.51,1.166,3.16,.071],[4016,-24.891,1.007,2.21,-.229],[4031,-42.873,1.441,11.487,.016],[4003,-42.36,1.247,14.56,.316]]){
  let q=t.sample(s,x),base=orient(q,a,-1)
  base.y=t.sample(s).y+g
  at('barnShu',base,-base.heading,m)
  reserved.push({...base,radius:6.83*m})
  if(s<4021){
   let p=(x,h,z)=>xyz(local(base,x*m,h,z*m))
   let toe=p(0,0,8.314),y=terrain.at(toe[0],toe[2])
   let n=Math.max(1,Math.ceil((base.y-y+.31)/.284))
   if(n>1)piece(o,'barnSteps'+s,b=>{
    for(let i=0;i<n;i++){
     let a=6.327+2.121*i/n,z=6.327+2.121*(i+1)/n
     let h=(y-base.y-.241)*i/n,d=(y-base.y-.241)*(i+1)/n
     b.quad(p(-1.373,h,a),p(1.373,h,a),p(1.373,h,z),p(-1.373,h,z),i%2?'#a48d72':granite,1,skin.wall)
     b.quad(p(-1.373,h,z),p(1.373,h,z),p(1.373,d,z),p(-1.373,d,z),slate,1,skin.wall)
     for(let k of both){
      let x=1.373*k
      b.quad(p(x,h,a),p(x,h,z),p(x,y-base.y-4,z),p(x,y-base.y-4,a),slate,1,skin.brick)
     }
    }
   })
  }
 }
 for(let [s,k] of [[3882,-1],[4057,1],[4111,1],[4187,1]]){
  let q=t.sample(s,k*(k<0?21.721:12.642)),m=.804+R()*.344
  let y=terrain.at(q.x,q.z)
  q.y=y+.114
  o.flag(q,k,m,s)
  reserved.push({...q,radius:1.51})
 }
 return caravans(o,lane)
}

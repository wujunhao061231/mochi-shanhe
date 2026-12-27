import * as T from 'three'
import {PI,TAU} from '../util.js'
import {rng,mix,smooth,clamp,mod} from '../data.js'
import {edge} from '../forks.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
const bark='#46301f',earth='#744929',ochre='#875b2b',reed='#af7e3b',pith='#dab267',green='#5c7133',fern='#304b36',moss='#7f8a39',shadow='#213527'
const {sin,cos,abs}=Math
const xyz=p=>[p.x,p.y,p.z]

const groves=[[2654,1,1.036],[2675,-1,.871],[2726,-1,1.006],[2743,1,.882],[2781,-1,1.172],[2811,1,.963],[2863,1,1.131],[2903,-1,.872],[2931,1,.972]]
function leafSprig(b,p,angle,spread,R){
 let c0=R()<.33?shadow:fern,c1=R()<.32?moss:green
 let pair=(u,h,w)=>[p[0]+spread*(u*cos(angle)+w*sin(angle)),p[1]+h*spread,p[2]+spread*(u*sin(angle)-w*cos(angle))]
 for(let k of [-1,1]){
  for(let j=0;j<6;j++){
   let u=.21+j*.13,h=.13+.148*sin(u*PI)
   b.quad(pair(u,h,0),pair(u+.035,h+.031,k*.076),pair(u+.268,h-.154,k*.321),pair(u+.183,h,k*.037),j%3?c1:c0,.671+.677*R())
  }
  b.quad(pair(0,0,k*.01),pair(.571,.283,k*.016),pair(1.154,.083,0),pair(.568,.212,0),green)
 }
}
// The forest briefly closes overhead at the narrowest part of the fork.
// Give the rope an explicit curve; hands attach to this very section.
function liana(base,w,h,sag,u){
 return local(base,w*(2*u-1),h-4*u*(1-u)*sag,.264*sin(PI*u))
}
function canopies(o){
 let {at,t,terrain,clear}=o,R=rng(347111),rows=[]
 for(let [s,k,m] of groves){
  let point=t.sample(s,0,0,{},3)
  let y=point.y,w=(k<0?point.left:point.rightEdge)+9.563
  let p=t.sample(s,k*w,0,{},3),q=t.sample(s,k*(w+8.164),0,{},3)
  let spur=false
  if(!clear.rim(p,8.599))continue
  for(let i=0;i<2;i++){
   let u=i?q:p,x=i?10.42:5.517
   if(i){
    while(x>4.122&&!clear.rim(u,1.554*x))x-=.82
    if(x<=4.122)continue
    spur=true
   }
   let foot=Math.min(terrain.at(u.x,u.z)-7,y-9)
   at('jianCliff'+(i?1:3),{...u,y:foot},-p.heading+(k>0?PI:0),x,y+(i?7.841*m:.82)-foot,x*.897)
  }
  at('tree_shuCypress4',{...p,y:y-2.447},-p.heading+(k>0?PI:0),m*1.196,m*1.223,m*1.34)
  if(spur)at('tree_juniper',{...q,y:y+4.03*m},-p.heading+R(),m*2.13,m*1.693,m*2.317)
  rows.push({s,k,p,m,y,w})
 }
 let hangers=[]
 piece(o,'banyanRoots',b=>{
  for(let {s,k,p,m,y,w} of rows){
   let q=(x,h,z)=>xyz(local({...p,y},x*k,h,z))
   for(let j=0;j<5;j++){
    let sign=j%2?1:-1,dx=(R()-.47)*2.591,z=R()*1.84
    let x=1.7*R()+2.657
    let path=[[...q(dx,5.155+j*1.17,z*sign),.236],[...q(-2.27,1.486,sign*3.218),.319],
     [...q(-4.95,.412,sign*x*.871),.216],[...q(-5.281,-3.434,sign*x),.141],
     [...q(-5.77,-8.227,sign*x-.987),.127],[...q(-6.147,-16.454,sign*x-1.834),.047]]
    carved(b,path,j%2?bark:earth,.23,5,3)
   }
   for(let j=0;j<18;j++){
    let x=-3.884+R()*7.3,z=(R()-.5)*7.261
    leafSprig(b,q(x,.741-.22*abs(z),z),TAU*R(),1.746+1.137*R(),R)
   }
   for(let j=0;j<6;j++){
    let h=12.344+j*1.23,d=(j%2===0?1:-1)*(4.712+R()*1.82)
    let limb=[q(0,7.26,0),q(-.536,h*.761,d*.434),q(-2.845,h,d*.721),q(-4.62-R()*2.197,h+1.336,d)]
    carved(b,limb.map((p,n)=>[...p,.417-.122*n]),bark,.254,5,3)
    for(let r=0;r<4;r++)leafSprig(b,limb[3],R()*TAU,1.893+R()*1.43,R)
    let x=limb[3]
    let down=1.74+R()*6.716
    chain(b,[x,[x[0]-.26,x[1]-down*.56,x[2]+.423],[x[0]-.44,x[1]-down,x[2]+.194]],earth,.056)
   }
  }
 })
 // Trained creepers span opposing spurs of rock. Sculpt a pair of
 // cantilevered branches at the ends so the roots have visible anchors.
 for(let [s,w,h,sag,len,count] of [[2667,14.522,13.147,2.31,1.18,2],[2732,13.661,12.618,2.61,1.38,3],[2796,13.76,13.401,2.928,1.238,1]]){
  let base=t.sample(s,0,0,{},3)
  let twig=(u,y=0)=>xyz(liana(base,w,h+y,sag,u))
  let group=[]
  for(let k of [-1,1]){
   let pair=rows.filter(p=>p.k===k).sort((a,b)=>abs(a.s-s)-abs(b.s-s))[0]
   if(!pair||abs(pair.s-s)>33)continue
   group.push(pair)
  }
  if(group.length!==2)continue
  piece(o,'arboreal'+s,b=>{
   for(let {p,y,k} of group){
    let u=k<0?0:1
    let firm=xyz({...p,y:y+7.757}),tip=twig(u)
    let turn=firm.map((v,i)=>mix(v,tip[i],.537)+(i===1?2.51:0))
    carved(b,[[...firm,.657],[...turn,.511],[...tip,.236],[...twig(u-k*.117,.4),.094]],bark,.43,7,5)
    for(let j=0;j<9;j++)leafSprig(b,j%2?tip:turn,TAU*R(),1.54+R()*2.67,R)
   }
   for(let i=0;i<3;i++){
    let points=Array.from({length:35},(_,j)=>twig(j/34,i?i*.21*sin(j*.417)*sin(j*PI/34):0))
    chain(b,points,i===1?ochre:i===2?green:bark,i?.061:.134,5)
   }
   for(let k of [-1,1])for(let j=0;j<23;j++){
    let u=k<0?.213*R():1-.213*R(),p=twig(u)
    let e=[p[0]+.179,p[1]-(R()**2*5.71+.841),p[2]-.29]
    beam(b,p,e,.034,fern,.013,4)
    leafSprig(b,p,R()*TAU,1.73+1.276*R(),R)
    leafSprig(b,e,R()*TAU,.781+.782*R(),R)
   }
  })
  hangers.push({s,w,h,sag,len,count,base})
 }
 return hangers
}
function catwalk(o){
 let {t,at}=o
 let bays=[2605,2654,2718,2783,2849,2904,2951,2984]
 for(let k of [-1,1]){
  const p=(s,h,off)=>xyz(t.sample(s,(edge(t.sample(s,0,0,{},3),k)+off)*k,h,{},3))
  for(let a=0;a<bays.length-1;a++){
   let x=bays[a],z=bays[a+1]
   let high=a===0||a===bays.length-2
   piece(o,'creeperRail'+(k<0?'L':'R')+x,b=>{
    let n=Math.floor((z-x)/4.17)
    const cord=(u,v=0,d=0)=>{
     let h=(high?3.302:4.611)*(1-.641*sin(u*PI))
     return p(mix(x,z,u),h+v,.954+d)
    }
    for(let j=0;j<3;j++){
     let path=Array.from({length:n+1},(_,i)=>cord(i/n,j*.087*cos(i*.864),j*.088*sin(i*.864)))
     chain(b,path,[bark,earth,reed][j],j?.057:.106,4)
    }
    for(let i=0;i<=n;i++){
     let u=i/n,s=mix(x,z,u)
     let thick=i===0||i===n
     beam(b,p(s,-1.48,.959),cord(u,thick?1.156:.184),thick?.278:.057,thick?earth:bark,thick?.191:.073)
     beam(b,p(s,-1.392,-1.178),p(s,-1.392,1.339),.191,bark,.167)
     if(thick){
      for(let j=0;j<4;j++){
       let h=.212+.092*j
       beam(b,cord(u,h),cord(u,h+.081),.269,reed)
      }
      for(let v of [-1,1])beam(b,p(s+v*4.137,-.424,1.011),cord(u,-.69),.118,earth,.072)
     }
    }
   })
  }
 }
}

export function canopyBridge(o){
 threshold(o)
 catwalk(o)
 const lines=canopies(o)
 const swing=crossing(o,lines)
 swing(null)
 return swing
}

const coat='#362a23',chest='#62503d',hair='#1e1b19',face='#e6c489'
export function gibbons(make,id){
 if(id!==6)return
 make('apeBody',b=>{
  // Origin is midway between the shoulders. No tail.
  jewel(b,0,-.356,-.044,.283,.427,.216,coat,10,7)
  jewel(b,0,-.093,.021,.341,.275,.26,chest,12,7)
  jewel(b,0,.194,.096,.222,.251,.209,hair,12,7)
  jewel(b,0,.189,.23,.199,.179,.134,face,12,7)
  jewel(b,0,.201,.265,.164,.138,.122,hair,10,6)
  jewel(b,0,.132,.35,.096,.077,.082,chest,8,5)
  for(let k of [-1,1]){
   jewel(b,.064*k,.233,.374,.019,.016,.014,face,6,4)
   jewel(b,.223*k,.175,.066,.064,.079,.066,chest,7,4)
   jewel(b,.157*k,-.647,-.003,.155,.144,.122,coat,8,5)
   for(let j=0;j<5;j++)beam(b,[(.217+.012*j)*k,.017,.102-j*.043],[.173*k,-.263,.131-j*.048],.082,j===3?face:coat,.009,4)
  }
 })
 make('apeArm',b=>{
  b.pole(0,0,0,1,.115,coat,.074,8)
  jewel(b,0,.024,0,.116,.139,.116,chest,8,4)
  jewel(b,0,.939,0,.092,.144,.092,hair,7,4)
 })
 make('apeGrip',b=>{
  jewel(b,0,0,0,.147,.139,.143,hair,8,5)
  for(let k of [-1,1])b.pole(k*.052,.13,-.097,.166,.032,face,.029,4)
 })
 make('apeLeg',b=>{
  carved(b,[[0,0,0,.127],[.197,-.227,.15,.121],[.189,-.32,.206,.088],[.153,-.584,.057,.059],[.132,-.642,.197,.043]],coat,.119,7,3)
  jewel(b,.164,-.644,.137,.07,.064,.117,hair,7,3)
 })
}

// Arms have two segments of equal length. During the support half-cycle,
// the fingers are fixed in rope coordinates; the free hand reaches the next
// grip with zero horizontal velocity at either end of its swing.
function crossing(o,lines){
 const {at,t,model}=o
 const R=rng(528862)
 function spawn(key,base){
  let set=model['ape'+key]
  set.animated=true;set.reach=165
  at(set,base)
  let part=set.data.at(-1)
  part.b.radius+=.44
  return part
 }
 const actors=[]
 for(let path of lines){
  let {base,len,count}=path
  for(let j=0;j<count;j++){
   let m=len*(j===0?1:.738+.218*R())
   let arm=()=>({upper:spawn('Arm',base),lower:spawn('Arm',base),hold:spawn('Grip',base),foot:spawn('Leg',base)})
   actors.push({path,m,body:spawn('Body',base),left:arm(),right:arm(),seed:R()*TAU,index:j})
  }
 }
 let obj=new T.Object3D(),up=new T.Vector3(0,1,0),dir=new T.Vector3()
 let a=new T.Vector3(),b=new T.Vector3(),elbow=new T.Vector3(),offset=new T.Vector3()
 let xAxis=new T.Vector3(),zAxis=new T.Vector3(),root=new T.Vector3()
 const draw=part=>{
  obj.updateMatrix()
  part.mat.copy(obj.matrix)
  part.b.center.copy(obj.position)
 }
 function limb(part,p,q,m){
  obj.position.copy(p)
  dir.subVectors(q,p)
  let n=dir.length()
  obj.quaternion.setFromUnitVectors(up,dir.normalize())
  obj.scale.set(m,n,m)
  draw(part)
 }
 return function swing(r){
  let s=r?mod(r.me.s,t.L):0,time=r?.t||0
  if(r&&(s<1961||s>3553))return
  for(let p of lines){
   let mark=p.s-156
   if(s<mark-148||s>p.s+242)p.start=null
   else if(s>=mark&&p.start==null)p.start=time-clamp((s-mark)/67,0,5.8)
  }
  for(let {path,m,body,left,right,index,seed} of actors){
   let {base,h,w,sag,len}=path,dt=path.start==null?-2:time-path.start
   let travel=clamp((dt-.081*index)*2.348,0,8)
   let beat=travel-Math.floor(travel)
   let step=1.167*len,side=path.s===2732?-1:1
   let spacing=(.5*(path.count-1)-index)*3.431
   let x=((travel-4.071)*step+spacing)*side
   let bias=sin(travel*PI+seed)*.18+.17*cos(time*2.44+seed)
   let u=.5+x/(2*w)
   let lift=h-4*u*(1-u)*sag
   let y=lift-(1.058+.163*sin(PI*beat)**2+.068*sin(seed+time*3.61))*m
   let top=local(base,x,y,.237*sin(PI*u)+.227*sin(travel*PI))
   root.copy(top)
   let yaw=-base.heading+side*.432+.213*sin(seed+time*1.72)
   let bank=side*(.278*cos(travel*PI)+bias*.353)
   obj.position.copy(root);obj.rotation.set(.021,yaw,bank,'YXZ')
   obj.scale.setScalar(m)
   draw(body)
   xAxis.set(1,0,0).applyQuaternion(obj.quaternion)
   zAxis.set(0,0,1).applyQuaternion(obj.quaternion)
   for(let k of [-1,1]){
    let part=k>0?right:left
    let lead=k===1?0:1
    let where=travel+lead
    let even=Math.floor(where*.5)*2-lead
    let free=clamp(travel-even-1)
    let stepAt=even+.5+2*smooth(free)
    let xEnd=((stepAt-4.071)*step+spacing)*side
    let drop=sin(free*PI)
    b.copy(liana(base,w,h-.488*drop*m,sag,.5+xEnd/(2*w)))
    b.addScaledVector(zAxis,drop*.437*m)
    a.copy(root).addScaledVector(xAxis,k*.239*m)
    let reach=a.distanceTo(b)*.5
    let bend=Math.sqrt(Math.max(.002, (.817*m)**2-reach*reach))
    dir.subVectors(b,a).normalize()
    offset.copy(zAxis).multiplyScalar(.817).addScaledVector(xAxis,.714*k)
    offset.addScaledVector(dir,-offset.dot(dir)).normalize()
    elbow.lerpVectors(a,b,.5).addScaledVector(offset,bend)
    limb(part.upper,a,elbow,m)
    limb(part.lower,elbow,b,m)
    obj.position.copy(b);obj.scale.setScalar(m)
    obj.rotation.set(0,yaw,-drop*.413)
    draw(part.hold)
    obj.position.copy(root).addScaledVector(xAxis,k*.146*m)
    obj.position.y-=m*.596
    obj.position.addScaledVector(xAxis,bank*m*.567)
    obj.rotation.set(.64*cos(travel*PI+.784*k)+.105*sin(3.726*time+seed),yaw,bank+.29*k,'YXZ')
    obj.scale.set(k*m,m,m)
    draw(part.foot)
   }
  }
 }
}

// Bundled cane gateposts flare out on either side, with one length of
// sisal carrying a line of bell weights between them. No overhead lintel.
function threshold(o){
 const {t}=o,s=2619,base=t.sample(s,0,0,{},3)
 piece(o,'caneThreshold',b=>{
  let q=(x,y,z=0)=>xyz(local(base,x,y,z))
  for(let k of [-1,1]){
   beam(b,q(k*3.724,-1.349),q(k*8.773,-1.372),.336,bark,.294,5,skin.wood)
   for(let j=0;j<=5;j++){
    let dx=(j-2.5)*.188,x=k*(6.938+dx)
    let pt=u=>q(x+k*(.061+dx*.863)*u*u,11.316*u-.991,cos(j*TAU/5)*(.324+u*.529))
    let nodes=Array.from({length:8},(_,i)=>pt(i/7))
    chain(b,nodes,j%2?ochre:green,.135,6,skin.wood)
    for(let i=1;i<8;i++)beam(b,pt(i/7-.008),pt(i/7),.154,reed)
   }
   for(let j=0;j<=3;j++){
    let u=(j+.475)/4
    for(let i=0;i<3;i++){
     let y=11.316*u-.991+.09*i
     beam(b,q(k*6.945,y),q(k*6.945,y+.083),.61+.45*u,i===1?pith:bark,.61+.45*u,8)
    }
   }
   beam(b,q(k*6.962,7.279),q(k*6.83,-1.236,3.69),.171,bark)
   beam(b,q(k*6.962,7.783),q(k*6.756,-1.112,-3.691),.137,bark)
   for(let i=0;i<5;i++){
    let p=q(k*(6.077+.146*i),6.173-.216*i,1.041)
    b.pole(p[0],p[2],p[1]-2.27,2.394,.097,i%2?ochre:reed,.095,5)
    beam(b,p,q(k*6.518,8.733,.285),.018,bark)
   }
  }
  let cord=u=>q(13.781*(u-.5),9.137-1.227*sin(PI*u))
  chain(b,Array.from({length:24},(_,i)=>cord(i/23)),earth,.076,5)
  for(let j=0;j<9;j++){
   let [x,y,z]=cord(.122+.0945*j)
   b.pole(x,z,y-.531,.52,.027,bark,.021,5)
   b.pole(x,z,y-.813,.361,.233,j%2?pith:reed,.108,9)
   b.pole(x,z,y-.939,.217,.087,bark,.042,6)
   if(j%2===0)b.pole(x,z,y-1.567,.714,.079,'#c34321',.046,7)
  }
 })
}

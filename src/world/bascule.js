import * as T from 'three'
import {skin} from '../craft.js'
import {beam,chain,relief,ovalArc} from './toolkit.js'
import {PI,TAU,basic,blobTexture} from '../util.js'
import {clamp,smooth,rng} from '../data.js'
import {local} from '../portals.js'
import {apron,flank} from '../leaps.js'
import {axle,hinge,lip,board,maximum,opening,working,pearl,signalAt} from '../lanternBascule.js'
import {rampOcclusion} from '../pickup/closeup.js'
import {buildPart,articulate,coord,joints} from './movingPart.js'
const {sin,cos,abs,max,min,pow}=Math
const side=[-1,1],gold='#e2a14c',shine='#ffe699',cinnabar='#b93319',elm='#723522',oak='#431f15',silt='#93755a',jade='#145353',slate='#27484b',cream='#ffedbc',night='#302434',lacquer='#bc4927'

function drawCarp(b){
 // An inlay cut into the slatted surface. All of its points use the
 // height and crown of the very same moving board as the four tyres.
 const point=(s,x)=>[x,.014,-s]
 const brush=(path,c,w)=>{
  for(let i=1;i<path.length;i++){
   let [a,x,r=w]=path[i-1],[d,y,z=w]=path[i]
   const pt=(a,x,f)=>point(a,x+f)
   b.quad(pt(a,x,-r),pt(a,x,r),pt(d,y,z),pt(d,y,-z),c,1.092,-7)
  }
 }
 for(let k of side){
  for(let s of [1.93,5.7,9.47]){
   brush([[s,k*2.059,.031],[s+.47,k*1.776,.17],[s+1.043,k*1.104,.29],[s+2.18,k*.142,.171],[s+2.26,0,.017]],shine,.16)
  }
  for(let row=0;row<2;row++)brush([[.16,k*(3.176+.213*row),.021],[2,k*(3.126+.184*row),.071],[18,k*(3.116+.184*row),.063],[25.97,k*(3.067+.214*row),.022]],gold,.03)
  brush([[10.8,k*1.71,.037],[11.39,k*1.782,.173],[12.5,k*1.327,.34],[13.61,k*.372,.106],[14.47,k*.02,.031]],gold,.21)
  brush([[15.11,k*2.16,.024],[16.67,k*1.246,.21],[18.21,k*1.28,.307],[19.55,k*.261,.084]],shine,.21)
 }
 const profile=(u,v)=>{
  let x=v*Math.pow(Math.sin(PI*u),.58)*(.391+u*1.063)+.222*sin(6.28*u)
  return point(13.79+9.2*u,x)
 }
 for(let k of side)for(let j=0;j<21;j++){
  let a=j/21,d=(j+1)/21
  b.quad(profile(a,k),profile(d,k),profile(d,k*.61),profile(a,k*.61),j%2?shine:gold,1.2,-7)
 }
 for(let i=0;i<7;i++){
  const y=15.43+i*.832
  for(let k of side)brush([[y,k*.359,.036],[y+.309,k*.257,.128],[y+.44,k*.071,.04]],cream,.08)
 }
 for(let i=0;i<24;i++){
  let a=i*TAU/24,d=a+TAU/24
  let p=(a,r)=>point(23.996+r*sin(a),r*cos(a))
  b.quad(p(a,.631),p(d,.631),p(d,.372),p(a,.372),shine,1.36,-7)
 }
}
function plank(o,k,mat){
 const j=o.t.jumps.find(q=>q.hoist===k)
 const piece=buildPart(o,'lockLeaf'+k,b=>{
  for(let i=0;i<42;i++){
   let s=i*26/42+.011,z=(i+1)*26/42-.011
   for(let l=0;l<18;l++){
    let x=(l/18-.5)*board,y=x+board/18
    let c=l===1||l===16?gold:l===2||l===15?oak:i%3===0?'#983f25':cinnabar
    b.quad([x,0,-s],[y,0,-s],[y,0,-z],[x,0,-z],c,.81+sin(i*4.791)*.076,skin.wood,[l/9,0,(l+1)/9,0,(l+1)/9,.251,l/9,.251])
    if(i===41){
     b.quad([x,-.076,-26],[y,-.076,-26],[y,0,-26],[x,0,-26],elm,.74,-8)
    }
   }
   // Fine dark seams and gold-headed pegs remain attached in both poses.
   if(i>0)for(let l=0;l<18;l++){
    let x=(l/18-.5)*board,y=x+board/18
    b.quad([x,-.005,-s+.024],[y,-.005,-s+.024],[y,-.005,-s-.002],[x,-.005,-s-.002],oak,.763)
   }
  }
  for(let l=0;l<18;l++){
   let x=(l/18-.5)*board,y=x+board/18
   b.quad([x,-.086,-26],[y,-.086,-26],[y,0,-26],[x,0,-26],elm,.896,-9)
  }
  drawCarp(b)
 },mat,246)
 // Preserve the curve and the bank through the hinge. Deform the position
 // array again only when this leaf actually moves in view. The sun camera
 // and reflected image therefore see exactly the same shape.
 const g=piece.geo,attr=g.attributes.position,col=g.attributes.color,tag=g.attributes.tileCode
 const n=attr.count,base=new Float32Array(n),rise=new Float32Array(n)
 const natural=col.array.slice(),pin=[]
 for(let i=0;i<n;i++){
  const s=hinge-attr.getZ(i),x=j.x+attr.getX(i),h=attr.getY(i)
  const p=o.t.sample(s,x,.057+h)
  const a=apron((s-hinge)/j.len),f=flank(j,x)
  base[i]=p.y;rise[i]=tag.getZ(i)===-9&&h<-.082?0:maximum*f*a
  if(tag.getZ(i)===-7)pin.push(i)
  attr.setXYZ(i,p.x,p.y,p.z)
 }
 g.computeBoundingSphere();g.boundingSphere.radius+=4
 o.at(piece,{x:0,y:0,z:0})
 attr.setUsage(T.DynamicDrawUsage);col.setUsage(T.DynamicDrawUsage)
 let height=-1,light=-1
 return time=>{
  let y=opening(time,k)
  if(height!==y){
   height=y
   for(let i=0;i<n;i++)attr.array[i*3+1]=base[i]+rise[i]*height
   attr.needsUpdate=true
  }
  let bright=.287+2.13*opening(time+.22,k)
  if(bright!==light){
   light=bright
   for(let i of pin){
    let q=i*3
    col.array[q]=natural[q]*light
    col.array[q+1]=natural[q+1]*light
    col.array[q+2]=natural[q+2]*light
   }
   col.needsUpdate=true
  }
 }
}

function trestle(b){
 // The rope rises to the upper barrel. Two end wheels and sliding
 // counterweights keep the two crests readable from across the quay.
 b.clad(skin.brick,0,-17,0,4.41,17.446,7.228,silt,.843,1.14)
 for(let k of side)for(let l of side){
  let x=k*1.236,z=l*2.191
  b.pole(x,z,.349,11.691,.349,elm,.263,9,skin.wood)
  for(let h of [.416,1.73,6.413,8.264,10.872,11.811]){
   b.pole(x,z,h,.26,.413,cinnabar,.413,8)
   b.pole(x,z,h+.26,.071,.417,gold,.417,8)
  }
  beam(b,[x,.7,z],[x,6.217,0],.166,lacquer,.178,6,skin.wood)
  beam(b,[x,6.839,z],[0,8.471,z],.131,lacquer,.137,6,skin.wood)
  b.lantern(x*1.42,9.922,z*1.19,'#ff6b2e',1.487)
 }
 for(let h of [.448,6.426,8.671,11.334]){
  b.clad(skin.wood,0,h,0,3.864,.422,5.639,elm)
  b.prism(0,h+.42,0,4.15,.123,5.843,gold)
  for(let k of side){
   b.clad(skin.wood,k*1.043,h-.183,0,.468,.317,6.362,cinnabar)
   b.prism(0,h-.173,k*1.733,4.262,.261,.412,jade)
  }
 }
 b.clad(skin.lintel,0,11.693,0,4.826,.691,6.154,lacquer)
 b.roof(0,12.271,0,6.312,8.823,2.789,slate,gold,true,.49)
 for(let k of side){
  beam(b,[k*1.24,1.419,0],[k*1.24,5.813,0],.078,gold,.061,5)
  b.clad(skin.wood,0,7.251,k*1.757,5.41,.434,.517,elm)
  for(let n=0;n<3;n++)b.prism(0,7.716+n*.236,k*1.756,5.332,.079,.177,bronze)
 }
}
const bronze='#a76435'
function ratchet(b){
 for(let j=0;j<12;j++){
  let a=j*PI/6,x=cos(a),y=sin(a)
  beam(b,[x*.29,y*.29,0],[x*1.722,y*1.722,0],.093,elm,.142,5)
  beam(b,[x*1.469,y*1.469,-.196],[x*1.469,y*1.469,.196],.089,gold,.09,5)
 }
 for(let z of [-.106,.106]){
  ovalArc(b,0,0,z,1.488,1.488,lacquer,.142,0,TAU,32)
  ovalArc(b,0,0,z,1.302,1.302,gold,.052,0,TAU,32)
 }
 beam(b,[0,0,-.354],[0,0,.38],.386,gold,.388,10)
 beam(b,[0,0,.38],[0,0,.619],.249,oak,.122,9)
}
function pierLight(b){
 b.clad(skin.brick,0,-16,0,1.546,16.46,1.546,silt)
 b.pole(0,0,.311,7.191,.216,cinnabar,.14,9,skin.wood)
 for(let h of [.436,.821,1.02,4.761,6.94,7.351])b.pole(0,0,h,.127,.249,gold,.248,8)
 b.pole(0,0,7.473,.496,.219,bronze,.049,7)
 b.clad(skin.wood,1.291,6.941,0,3.621,.211,.26,oak)
 beam(b,[0,4.751,0],[2.249,6.994,0],.124,cinnabar,.136,6)
 for(let x of [1.741,2.639]){
  let y=x===1.741?4.176:4.909
  b.pole(x,0,y-.317,7.16-y,.043,oak,.038,5)
  for(let h of [y+1.31,y-1.31]){
   b.pole(x,0,h,.211,.487,bronze,.386,8)
   b.pole(x,0,h+.177,.119,.501,oak,.509,8)
  }
  b.pole(x,0,y-1.811,.539,.082,gold,.157,6)
 }
}
function lamp(b,tint){
 for(let [x,y] of [[1.741,4.334],[2.639,5.067]]){
  const p=(v,u)=>{
   let w=.462+.156*sin(PI*v),h=(v-.5)*2.476
   return [x+w*cos(u*TAU),y+h,w*sin(u*TAU)]
  }
  relief(b,p,7,10,tint,0,(v,u)=>1+.226*sin(PI*v)+.226*cos(u*3*TAU))
  for(let i=0;i<8;i++)chain(b,Array.from({length:7},(_,l)=>p(l/6,i/8)),bronze,.022,3)
  b.pole(x,0,y-.921,.081,.55,oak,.55,9)
  b.pole(x,0,y+.798,.104,.571,oak,.556,9)
 }
}
function highSpan(b){
 for(let k of side){
  let x=13.382*k
  b.clad(skin.brick,x,-16,0,3.813,17.73,4.634,silt,1,1.124)
  for(let z of [-.957,.957]){
   b.pole(x,z,1.426,16.61,.519,cinnabar,.391,10,skin.wood)
   for(let y of [1.56,4.26,11.762,14.351,17.237])b.pole(x,z,y,.311,.574,gold,.57,10)
   beam(b,[x,9.947,z],[x-k*4.78,15.161,z],.255,elm,.166,6,skin.wood)
  }
  b.roof(x,17.53,0,6.829,5.431,2.318,slate,bronze)
  for(let j=0;j<3;j++)b.lantern(x+(j-1)*2.327,14.374,2.03,'#fc580c',1.654)
 }
 b.clad(skin.wood,0,15.234,0,26.974,.626,2.628,elm)
 b.clad(skin.lintel,0,15.861,0,26.443,1.014,2.441,cinnabar,1.463)
 b.prism(0,16.82,0,26.775,.31,2.565,gold)
 // A pair of waves gilded into the lintel marks the high passage.
 // The navigable volume below the beam is entirely empty.
 for(let side of [-1,1]){
  for(let j=0;j<3;j++){
   let points=[]
   for(let n=0;n<=30;n++){
    let u=n/30
    let x=axle-3.124+6.248*u
    let a=2.428*PI*u+.53*j
    points.push([side*x,16.364+(j-1)*.238+.223*sin(a)+.061*sin(a*2),1.249])
   }
   chain(b,points,j===1?shine:gold,j===1?.071:.041,4)
  }
 }
}

function sparks(o,k){
 // Only the outer pillar answers the crossing. The confetti falls
 // behind the racer and the forward view stays open.
 const R=rng(8291+k),g=new T.BufferGeometry(),hues=[],motions=[],faces=[]
 let n=0
 for(let i=0;i<96;i++){
  let a=R()*TAU,r=.62+R()*.514,l=i<18?13:i<44?6:2
  let long=i<18,thread=i<44
  let c=new T.Color(!thread?cream:[gold,cream,'#cc2814',shine,'#ff7a19','#d03b26'][i%6])
  let w=long?.034+R()*.046:thread?.012+R()*.016:.016+R()*.048
  motions.push([cos(a)*r,sin(a)*r,.783+R()*.494,27+R()*37,w,R()*6.283,l,.77+R()])
  for(let j=0;j<=l;j++){
   let u=j/l,h=thread?.51+.91*(1-u):1.791
   for(let f of [h,thread?.793+.229*sin((a+u)*12.51):2.54]){
    hues.push(c.r*f,c.g*f,c.b*f)
   }
   if(j)faces.push(n-2,n-1,n,n,n-1,n+1)
   n+=2
  }
 }
 const arr=new Float32Array(n*3)
 g.setIndex(faces)
 g.setAttribute('position',new T.BufferAttribute(arr,3).setUsage(T.DynamicDrawUsage))
 g.setAttribute('color',new T.Float32BufferAttribute(hues,3))
 const m=new T.Mesh(g,basic('#fff',{vertexColors:true,side:T.DoubleSide,transparent:true,opacity:1,depthWrite:false}))
 m.frustumCulled=false;m.visible=false;m.userData.noReflection=true
 o.scene.add(m)
 return (a,time,eye)=>{
  const t=time-(a?.pearlTime??-100)
  m.visible=t>=0&&t<.958
  if(!m.visible)return
  m.material.opacity=1-smooth(t,.367,.957)
  let idx=0
  let q={}
  for(let [u,v,rate,speed,w,phase,l,turn] of motions){
   for(let j=0;j<=l;j++){
    let d=j/l,z=t-.148*d*(l<3?.123:1)
    let age=max(.001,z)*rate
    let tail=phase+turn*(.69+d*.323+age*10.174)
    let stretch=l>2?.161+.839*sin((.017+.97*d)*PI)**.62:j===1?.911:.141
    let range=.622+2.727*(1-Math.exp(-4.161*age))
    let half=w*stretch*smooth(z,-.007,.045)
    let wing=(.917+sin(tail)*.22)*range
    let f=pearl+.117+speed*.071*age+.486*sin(age*2.12+phase)
    const p=o.t.sample(f,12.93*k+u*wing*.588,8.1+v*wing+1.64*age-4.75*age*age+.216*cos(tail*.91),q)
    const local=(p.x-eye.x)**2+(p.y-eye.y)**2+(p.z-eye.z)**2
    half*=smooth(local,11,51)
    const dx=half*cos(tail*1.47),dy=half*sin(tail*1.47)
    for(let s of side){
     arr[idx++]=p.x+p.right*dx*s
     arr[idx++]=p.y+s*dy
     arr[idx++]=p.z+p.sin*dx*s
    }
   }
  }
  g.attributes.position.needsUpdate=true
 }
}

export function lockGate(o){
 if(o.t.id!==1)return null
 const {pack,t,light,pigment}=o
 const mat=light.receive(pigment(.356),'street')
 let lens=rampOcclusion({value:new T.Vector4()},mat)
 const frame=buildPart(o,'riverJack',trestle)
 const crank=buildPart(o,'riverWheel',ratchet)
 const post=buildPart(o,'riverLights',pierLight)
 const upper=buildPart(o,'riverNeedle',highSpan)
 const flame=buildPart(o,'riverFire',b=>lamp(b,'#ffdf70'),basic('#fff',{vertexColors:true,side:T.DoubleSide}))
 const unlit=buildPart(o,'riverPaper',b=>lamp(b,'#91372b'))
 const chainSite=buildPart(o,'riverLiftCable',b=>b.pole(0,0,0,1,.071,gold,.071,7))
 const anchor=buildPart(o,'riverBob',b=>{
  b.clad(skin.wood,0,-1.016,0,1.631,2.061,2.076,oak)
  for(let h of [-.87,-.354,.245,.763]){
   b.prism(0,h,0,1.712,.136,2.14,gold)
   b.prism(0,h+.057,0,1.761,.038,2.17,jade)
  }
 })
 const updates=[]
 const marks=[]
 const gate=t.sample(pearl)
 o.at(upper,gate,-gate.heading)
 for(let k of side){
  updates.push(plank(o,k,mat))
  const p=t.sample(lip,k*13.794)
  let theta=-p.heading
  o.at(frame,p,theta)
  const barrel=articulate(o,crank,local(p,-1.771*k,8.419,2.937),theta)
  const pulley=articulate(o,anchor,local(p,0,5.856,0),theta)
  const tether=t.sample(lip,k*10.671),rope=articulate(o,chainSite,tether)
  const fly=sparks(o,k)
  updates.push((time,r,eye)=>{
   let rise=maximum*opening(time,k)
   barrel(undefined,theta,1,-k*rise*.91)
   pulley(local(p,0,4.952-rise*.927,0))
   rope({...tether,y:tether.y+.149+rise},0,[1,max(.1,8.296-rise),1])
   let last=null
   if(r)for(let a of r.actors)if(a.pearlSide===k&&time-a.pearlTime<1.526&&(!last||a.pearlTime>last.pearlTime))last=a
   fly(last,time,eye)
  })
  for(let [i,s] of [5253,5312,5368,5412,5441].entries()){
   let a=t.sample(s),p=t.sample(s,k*(a.width+3.376))
   const yaw=-a.heading+(k>0?PI:0)
   o.at(post,p,yaw)
   const bright=articulate(o,flame,p,yaw),dark=articulate(o,unlit,p,yaw)
   const A=marks.length
   marks.push(local(p,-k*1.741,4.36,0),local(p,-k*2.639,5.06,0))
   updates.push((time,r,eye,colors)=>{
    const yes=signalAt(time,s)===k
    bright(p,yaw,yes?1:.00001)
    dark(p,yaw,yes?.00001:1)
    const f=yes?.902+.133*sin(7.13*time+2*i):.024
    colors.setXYZ(A,f,.581*f,.096*f)
    colors.setXYZ(A+1,f,.577*f,.121*f)
   })
  }
 }
 const spots=new T.BufferGeometry().setFromPoints(marks)
 const colors=new T.BufferAttribute(new Float32Array(3*marks.length),3).setUsage(T.DynamicDrawUsage)
 spots.setAttribute('color',colors)
 const corona=new T.Points(spots,new T.PointsMaterial({map:blobTexture(false),size:8.834,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 o.scene.add(corona)
 let last=0
 return {lens,draw(r,eye){
  if(r)last=r.t
  if((gate.x-eye.x)**2+(gate.z-eye.z)**2>721*721)return
  for(let u of updates)u(last,r,eye,colors)
  colors.needsUpdate=true
 }}
}

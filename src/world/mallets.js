import * as T from 'three'
import {PI,TAU} from '../util.js'
import {mix,smooth,clamp,mod} from '../data.js'
import {beam,chain,jewel} from './toolkit.js'
import {sculpt,corolla} from './azurite.js'
import {articulate,buildPart} from './movingPart.js'
import {fabric} from './windSleeves.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
import {skins} from '../beatDeck.js'
import {skin} from '../craft.js'

const {cos,sin,abs,sqrt,atan2,hypot,min,max}=Math
const plum='#6f1b19',red='#ce3917',flower='#f98248',stem='#21483f',blue='#1a707e',turquoise='#5fbcaf',gold='#f0b953',pale='#fff2be',earth='#8b4724',umber='#4f2822'
const seq=(n,f)=>Array.from({length:n+1},(_,j)=>f(j/n))

function beater(q,id){
 let bark=id?stem:plum,glaze=id?blue:red,spring=id?turquoise:flower
 q.line([[0,0,-3.14,.639],[0,0,0,.639],[0,0,4,.53],[0,0,9,.482],[0,0,15.6,.687],[0,0,17.7,.792]],bark,.47,{n:43,m:18,shade:glaze})
 for(let z of [-3.08,-2.79,1.166,1.737,4.28,6.78,9.35,11.87,13.631,14.369,14.912]){
  let r=z<2?.77:z<12?.614:.896
  q.add(24,6,(u,v)=>[(r+sin(v*PI)*.132)*cos(TAU*u),(r+sin(v*PI)*.132)*sin(TAU*u),z+v*.25],gold,{shade:earth})
 }
 for(let i=0;i<4;i++){
  let a=i*PI*.5
  q.line(seq(72,u=>[cos(a+u*TAU*3)*(.559+.19*(u-.5)**2),sin(a+u*TAU*3)*(.559+.19*(u-.5)**2),2.01+u*9.73]),i%2?pale:glaze,.046,{n:48,m:4})
 }
 q.oval([0,0,-3.246],[.884,.884,.567],glaze,{n:18,m:11,shade:gold})
 q.oval([0,0,17.676],[1.933,1.933,2.071],bark,{n:38,m:24})
 for(let i=0;i<18;i++){
  const a=TAU*i/18
  function arch(u,v,extra=.0){
   const t=a+.344*v+.337*sin(u*PI)
   const r=(1.992+.126*sin(PI*v)+extra)*sin(u*PI)
   return [r*cos(t),r*sin(t),17.67-2.293*cos(u*PI)]
  }
  q.add(23,6,(u,v)=>arch(u,v),i%3===1?glaze:spring,{shade:i%2?bark:glaze})
  q.line(seq(22,u=>arch(u,.03,.03)),i%2?gold:pale,.034,{n:20,m:4})
  q.line(seq(12,u=>arch(.28+.28*u,.364,.121)),bark,.04,{n:12,m:4})
 }
 q.oval([0,0,19.859],[1.119,1.119,.3],gold,{n:24,m:11})
 corolla(q,0,0,20.15,1.016,bark,glaze,pale,8)
 for(let j of [-1,1]){
  q.oval([j*.544,.0,15.464],[.627,.687,.547],glaze,{n:14,m:13,shade:glaze})
  q.line(seq(27,u=>[cos(u*TAU)*.883,sin(u*TAU)*.9,15.51+.23*cos(u*TAU)]),gold,.094,{n:24,m:7})
 }
}
function mount(b){
 for(let [y,w,c] of [[-9.65,5.21,umber],[-8.81,4.631,gold],[-8.46,4.977,plum],[-7.997,4.279,red],[-7.81,4.013,stem],[-7.661,3.36,gold]]){
  b.clad(skin.wood,0,y,0,w,.397,w,c)
 }
 for(let side of [-1,1]){
  let x=side*1.31
  for(let k of [-1,1]){
   beam(b,[x,-8.51,k*1.362],[x,-.33,0],.537,plum,.412,8,skin.wood)
   beam(b,[x*1.322,-8.1,k*1.441],[x*1.322,-1.998,k*.074],.148,gold,.136,6)
  }
  jewel(b,x,0,0,.463,1.462,1.462,blue,22,12)
  b.clad(skin.wood,x,-2.285,0,.846,.639,2.058,gold)
  beam(b,[x,-4.654,0],[x,-1.211,0],.697,stem,.626,8)
  jewel(b,x*1.313,0,0,.331,1.12,1.129,gold,18,9)
  jewel(b,x*1.502,0,0,.317,.687,.687,red,16,10)
 }
 beam(b,[-2.271,0,0],[2.271,0,0],.371,earth,.371,16)
}
// The tip moves along an arc: the deeper the stroke, the closer it
// gets to the pivot. Find its bearing on the curved and moving skin
// and stop at the support of the padded, slightly oval beater.
function contactAngle(r,t,g,p,yaw,impact,cap){
 let value=.326,s=impact,u=cap
 const sx=sin(yaw),sz=cos(yaw)
 for(let j=0;j<4;j++){
  let x=p.x+17.67*cos(value)*sx,z=p.z+17.67*cos(value)*sz
  t.sample(s,0,0,u)
  s+=(x-u.x)*u.sin-(z-u.z)*u.right
  t.sample(s,0,0,u)
  const dx=(x-u.x)*u.right+(z-u.z)*u.sin
  const width=sqrt(max(0,g.r*g.r-(s-g.s)*(s-g.s)))
  const free=1-smooth((abs(dx)-u.width)/(width-u.width),.019,1)
  const floor=u.y+dx*u.bank
  const y=mix(floor,r.map.sample(s,dx,0,u).y,free)-.021
  const pad=2.239+.217*sin(value)**2
  value=Math.asin(clamp((p.y-y-pad)/17.67,-.71,.78))
 }
 return value
}
export function beaters(o){
 const pin=buildPart(o,'drumPin',mount,o.wood,264)
 const silk=fabric(o),mist=foil(o,1197,[gold,red,turquoise,pale,flower,blue])
 const echo=filament(o,117),points=[]
 const work={},tmp=new T.Vector3(),from=new T.Vector3(),local=new T.Object3D()
 for(let g of skins){
  const handle=sculpt(o,'mallet'+g.i,q=>beater(q,g.i))
  for(let k of [-1,1]){
   const impact=g.s+21.754
   const start=o.t.sample(impact+15.617,k*22.17,8.281)
   const centre=o.t.sample(impact,k*15.497)
   const yaw=atan2(centre.x-start.x,centre.z-start.z)
   const roll=k*.031
   const pivot=articulate(o,handle,start,yaw)
   o.at(pin,start,yaw,1,1,1)
   const dye=g.i?[blue,turquoise]:[red,flower]
   let flair=[silk.cut(36,.743,dye[0],gold,9.72,true),silk.cut(34,.398,dye[1],pale,7.719,true)]
   points.push({g,k,start,centre,impact,yaw,roll,pivot,flair})
  }
 }
 silk.build()
 let seen=false
 return (r,prefs)=>{
  const s=mod(r.me.s,o.t.L),time=r.t
  if(s<5147||s>6160){
   if(seen){seen=false;mist.flush();echo.end();silk.refresh(false)}
   return
  }
  seen=true
  for(let item of points){
   const {k,g,start,pivot,flair,yaw,roll,impact}=item,v=r.skins?.[g.i]
   const age=v?time-v.thump:9
   const blow=clamp(1-smooth(age,.088,.746)),loaded=clamp(-(v?.y||0)/1.417)
   const build=loaded*.691*(1-blow)
   const strike=clamp(build+1.02*blow)
   const shrug=sin(age*18.211)*.106*(1-smooth(age,.132,1.171))
   const raise=.127+.035*sin(time*1.43+g.i*1.781+k*.443)
   const point=o.t.sample(impact,15.497*k)
   const cap=r.map.sample(impact,k*15.497)
   const contact=contactAngle(r,o.t,g,start,yaw,impact,work)
   const pitch=min(contact,mix(-raise,contact,strike)-shrug)
   pivot(start,yaw,1,roll,pitch)
   local.position.copy(start);local.rotation.set(pitch,yaw,roll,'YXZ');local.updateMatrix()
   for(let [j,sleeve] of flair.entries()){
    from.set((j?-.747:.747)*k,.034,15.592).applyMatrix4(local.matrix)
    for(let i=0;i<=sleeve.count;i++){
     let u=i/sleeve.count
     let a=u*7.871-time*3.469+k*1.463+j*1.746
     let x=k*(u*(j?10.34:13.71)+u*1.418*sin(a))
     let z=(j?3.483:-4.119)*u+sin(a+1.443)*u*2.672
     const y=u*(sin(a*.816)*(j?3.271:2.61)+blow*6.36)+4.717*sin(u*PI*.88)
     tmp.set(from.x+point.right*x-point.sin*z,from.y+y,from.z+point.sin*x+point.right*z)
     sleeve.section(i,tmp,1.031+.079*cos(3.3*a),.891*sin(a*.618))
    }
   }
   if(age>.924||abs(g.s-s)>187||prefs?.fx===false)continue
   for(let j=0;j<163;j++){
    const u=j*.196711%1,d=j*.61721%1,c=j*.317197%1
    const t=age-.131*c
    if(t<0)continue
    let z=8.46*t*sin(u*TAU)+.87
    let x=cos(u*TAU)*(1.061+t*11.221)*(.583+.536*c)
    let y=t*(4.418+10.541*d)-11.85*t*t+.089
    if(y<.071)continue
    const size=.047+.131*d
    mist.leaf(cap,x,y,z,size,size*(1.674+u),t*5.7+j,.413+TAU*c-t*3.2,j%4===0?3:j%3===0?g.i?5:1:j%2?0:g.i?2:4,.979*(1-smooth(t,.361,.921)))
   }
   for(let j=0;j<9;j++){
    const a=j*.75611
    const d=age*26.423+1.132
    echo.brush(u=>{
     const l=d*(1-.298*u),b=a+.911*u
     let x=l*cos(b),z=l*sin(b)
     return tmp.set(point.x+point.right*x-point.sin*z,point.y+.474+1.153*sin(age*PI)+.361*sin(u*PI),point.z+point.sin*x+point.right*z)
    },point.right,point.sin,j%2?0:2,.168,.847*(1-smooth(age,.297,.824)),a+time,.393)
   }
  }
  silk.refresh(true);mist.flush();echo.end()
 }
}

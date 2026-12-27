import * as T from 'three'
import {mix,smooth,mod,rng,clamp} from '../data.js'
import {skin} from '../craft.js'
import {story} from '../gates.js'
import {tablet} from './jianGate.js'
import {filament} from './lanternStreet.js'
import {TAU,PI,basic} from '../util.js'
import {local} from '../portals.js'
import {buildPart} from './movingPart.js'
import {piece} from './fabrication.js'
import {fabric} from './windSleeves.js'
import {foil} from './goldFoil.js'
import {beam,chain,carved,jewel} from './toolkit.js'
import {mounted,hoofLine} from './postHorse.js'
import {postRoad,positionOf} from '../courier.js'

const snow='#e2edfa',cold='#c0d2e3',wall='#576984',basalt='#384360',ink='#182c44',gold='#e6b560',wood='#59292b',rim='#8e3526'
const {sin,cos,abs,hypot,max,min}=Math
const both=[-1,1]
function postHouse(o){
 const hall=buildPart(o,'postExchange',b=>{
  b.clad(skin.brick,0,2.371,0,5.844,1.587,9.815,wall)
  b.prism(0,3.741,0,5.918,.362,10.043,basalt)
  b.prism(0,3.958,0,6.042,.145,10.128,cold)
  for(let d of [-4.84,4.84]){
   b.clad(skin.lintel,0,2.494,d,5.864,1.311,.312,rim)
   for(let x of [-2.137,2.137]){
    b.lantern(x,2.816,d*1.151,'#fe953e',1.184)
    b.pole(x,5.229*Math.sign(d),2.554,1.44,.061,wood,.086,7)
   }
  }
  story(b,o.P,0,4.038,0,4.563,8.833,3.466,'night',false)
  for(let side of both)for(let j=0;j<4;j++){
   const z=j*2.618-3.937,x=side*2.33
   b.prism(x,4.166,z,.175,3.144,.191,wood)
   b.clad(skin.lattice,x+.04*side,4.517,z+1.116,.121,1.692,1.393,'#db9b4d')
   b.prism(x+.045*side,6.251,z+1.127,.169,.209,2.151,wood)
  }
 })
 const label=o.pack.asset(new T.PlaneGeometry(3.37,.927),basic('#fff',{map:tablet('关山驿')}))
 for(let s of [551,936]){
  const f=o.t.sample(s),p=o.t.sample(s,-f.left-4.591)
  p.y=f.y-f.bank*f.left
  o.at(hall,p,-p.heading)
  for(let k of both){
   o.at(label,local(p,0,3.241,5.188*k),-p.heading+(k>0?0:PI))
   o.lights.push(local(p,2.297,3.04,5.113*k))
  }
 }
}
// A narrow, vaulted bridle ramp directly outside the long north turn.
// Its two ends go under the adjacent guard chambers. Keep the outer
// track open to the riders and low enough to see from the driver's seat.
function towpath(o){
 let t=o.t
 const seed=rng(12843)
 const shapes=[]
 for(let s=postRoad.a-1;s<=postRoad.b+1;s++){
  const p=t.sample(s),h=hoofLine(t,s).y,base=p.y-p.left*p.bank
  shapes.push({p,h,base,s})
 }
 piece(o,'postRamp',b=>{
  const u=(k,x,y=0)=>{
   const q=k.p
   return [q.x-q.right*(q.left+x),k.h+y,q.z-q.sin*(q.left+x)]
  }
  const v=(k,x,y=0)=>u(k,x,k.base-k.h+y)
  for(let j=1;j<shapes.length;j++){
   const b0=shapes[j-1],b1=shapes[j]
   const s=b1.s
   function band(coord,x,h,y,k,c,slot=0,tone=1,span=.415){
    const w=hypot(x-y,h-k)*.261
    b.quad(coord(b0,x,h),coord(b0,y,k),coord(b1,y,k),coord(b1,x,h),c,tone,slot,[s*span,0,s*span,w,(s+1)*span,w,(s+1)*span,0])
   }
   band(u,.837,0,6.344,0,'#98b0ce',skin.wall,1,.317)
   band(u,.846,.011,1.834,.012,cold)
   band(u,1.824,.012,2.354,.01,'#afc0d6',skin.rock)
   band(u,6.32,.012,5.064,.023,snow)
   band(u,5.046,.022,4.686,.013,cold)
   band(u,6.08,0,6.08,.708,wall,skin.brick)
   band(u,6.793,.676,6.793,-31,basalt,skin.brick,1,.27)
   band(u,6.025,.688,6.025,.843,cold)
   band(u,6.025,.844,6.841,.844,snow)
   if(s%4===1&&s>558&&s<926){
    for(let k=0;k<2;k++){
     const a=shapes[j-k-2],e=shapes[j-k-1]
     b.quad(u(a,6.13,.79),u(a,6.13,1.469),u(e,6.13,1.469),u(e,6.13,.79),wall,.91,skin.wall)
     b.quad(u(a,6.069,1.466),u(e,6.069,1.466),u(e,6.814,1.466),u(a,6.814,1.466),snow)
     b.quad(u(a,6.683,1.431),u(e,6.683,1.431),u(e,6.683,.76),u(a,6.683,.76),basalt,.93,skin.wall)
     const end=k?a:e
     b.quad(u(end,6.13,.779),u(end,6.13,1.448),u(end,6.683,1.448),u(end,6.683,.778),wall)
    }
   }
   if(s<=557||s>929){
    // No light leak under the two snow galleries.
    band(v,.937,-12,.937,3.107,wall,skin.brick,.911,.228)
    band(v,.911,2.413,.911,2.687,basalt)
    band(v,.906,2.647,.906,2.761,cold)
    band(v,.868,3.079,6.877,3.139,snow)
    band(v,.896,3.028,6.931,2.996,basalt)
    band(v,6.831,3.117,6.831,-9,wall,skin.brick)
    if(s===557||s===930){
     let end=s===557?b1:b0
     b.quad(v(end,.941,2.561),v(end,6.835,2.561),v(end,6.835,3.103),v(end,.941,3.103),basalt,.911,skin.brick)
     for(let x of [1.012,6.574]){
      const y=v(end,x,2.704)
      b.pole(y[0],y[2],y[1]-8,8,.21,rim,.21,8,skin.wood)
      b.pole(y[0],y[2],y[1]-.761,.228,.264,gold,.273,8)
     }
    }
   }
   if(s<553||s>932)continue
   // Snow rib and two shallow cords of staggered hoofprints.
   band(u,.921,.01,.994,.093,snow)
   band(u,.986,.096,1.307,.011,cold)
   if(j%2===1){
    for(let side of both){
     const x=3.684+side*.319+.241*sin(.0739*j)+seed()*.139
     const p=u(b0,x,.031),e=u(b1,x+.057,.031)
     const a=p.map((q,i)=>mix(q,e[i],side===1?.11:.62))
     jewel(b,...a,.104,.011,.146,basalt,6,2)
    }
   }
  }
 })
 const sign=buildPart(o,'postStand',b=>{
  b.pole(0,0,-.73,2.05,.211,basalt,.183,8,skin.wall)
  b.pole(0,0,1.214,.233,.27,ink,.25,9)
  b.pole(0,0,1.413,3.536,.112,wood,.081,9,skin.wood)
  b.pole(0,0,4.725,.171,.13,gold,.097,9)
  b.pole(0,0,4.918,.681,.119,gold,.006,8)
  for(let k of both){
   beam(b,[0,3.57,.02],[.101,4.054,.721*k],.054,wood,.037,6)
   beam(b,[0,4.022,0],[.062,4.022,1.169*k],.073,rim,.071,7)
   b.lantern(0,3.418,.948*k,'#fd993d',.794)
  }
  b.prism(.012,4.042,.084,.129,.098,2.623,snow)
 },o.wood,192)
 for(let s of [603,637,684,739,818,858,904]){
  let p=t.sample(s),q=t.sample(s,-p.left-6.493)
  q.y=hoofLine(t,s).y+.381
  o.at(sign,q,-q.heading)
  o.lights.push({...q,y:q.y+3.416})
 }
}
// A turn of red silk rises on the left at the hand-off. The inside of
// the curve stays below mirror height as it gets close to the car.
function handOff(o,r,glow,flakes){
 const a=r.me,s=mod(a.s,r.map.L)
 if(a.route||a.scatter||a.air||a.out||s<547||s>1042)return
 const lap=Math.floor(a.s/r.map.L)
 const job=a.letter?.lap===lap?a.letter:null
 const p=o.t.sample(a.s,a.x,a.h),hood=r.p.camera>=2
 const tmp=new T.Vector3()
 if(job?.sealed){
  const age=r.t-job.sealed.time
  if(age>.817||age<0)return
  const q=age/.817,wide=sin(q*PI),f=job.hits
  for(let side of both)for(let j=0;j<f;j++){
   let line=u=>{
    let phase=1.617*PI*u+.651*j+q*4.984
    let d=1.237+.164*j+u*.847+.262*sin(phase)
    return local(p,side*d,.281+.231*j+(.06+.141*wide)*cos(phase),-1.271+q*3+u*4.717)
   }
   glow.brush(line,p.right,p.sin,j===2?1:j===1?2:0,.094,.694*wide,j,.347)
  }
  return
 }
 if(a.v<21||a.wall>.02||a.x>-.927||job?.hits>=3||r.reverse)return
 for(let i=0;i<postRoad.count;i++){
  const d=positionOf(r.t,i),lead=d-s
  if(d<571||d>923||lead<=0||lead>21||job?.mask&1<<i)continue
  const t=smooth(lead,0,21)
  const g=hoofLine(o.t,d),strength=smooth(-a.x,.927,2.071)*smooth(lead,0,3.91)*(1-smooth(lead,14.17,21))
  const reach=t**.923,k=1-reach
  const to=local(p,-1.322,.579,1.37)
  for(let j=0;j<4;j++){
   let trace=u=>{
    const v=k*(1-u),h=sin(PI*v),phase=4.216*v+.486*j+i
    const w=(.328+.061*j)*h*cos(phase),r=.182*(j-1.5)
    const left=(1.084+h*2.121)*(1-v)
    return tmp.set(mix(g.x,to.x,v)+p.right*w-p.sin*left,
     mix(g.y+2.92,to.y,v)+h*(-1.07+.879*cos(4.121*v-3.031+.294*j)+r),
     mix(g.z,to.z,v)+p.sin*w+p.right*left)
   }
   glow.brush(trace,p.right,p.sin,[2,3,0,0][j],j===1?.077:.029,strength*(hood?.381:.574),j,.71)
   if(j===0){
    for(let l=0;l<21;l++){
     let u=mod(l*.118-r.t*2.773,1),v=trace(u)
     let size=.026+.037*abs(cos(u*3.11+l))
     flakes.leaf({x:v.x,y:v.y,z:v.z,right:p.right,sin:p.sin},.137*sin(l*2),.169*cos(l*3.2),.13,size,size*1.738,l+2*u,TAU*u,l%2?4:2,strength*.82)
    }
   }
  }
 }
}
function letters(o,r,flakes,thick){
 for(let a of r.actors){
  if(!a.letter?.last||a.out||a.scatter||a.route)continue
  const last=a.letter.last,age=r.t-last.time
  if(age<0||age>.669||a.s-last.at-last.lap*r.map.L>66)continue
  const stage=last.hits
  const q=o.t.sample(a.s,a.x,a.h)
  const front=!a.bot
  let m=front?1:.687
  for(let j=0;j<(thick&&front?42:26);j++){
   const seed=j*2.391+last.i*.571
   const t=clamp((age-.0034*j)/.417)
   if(t<=0||t>=1)continue
   const open=sin(PI*t)
   const x=m*(-1.181-abs(sin(seed)*1.24)*open)-(1-t)*(1-t)*(6.657-abs(a.x)*.742)
   const h=.514+1.264*(1-t)**2+(.53+.6*sin(seed+t*6.2))*open
   const z=1.017+t*1.473+j*.028+.613*cos(seed*6.84)
   // Remain behind the cockpit and never lay a full-screen veil.
   const here=stage===3&&j%3===1?5:j%3===2?3:j%5===1?4:2
   flakes.leaf(q,x,h,z, .031+.044*open,.071+.101*open,.523-1.41*t,seed+6*t,here,.971*open)
  }
 }
}
export function postWay(o){
 towpath(o);postHouse(o)
 const glow=filament(o,20)
 const woven=fabric(o)
 const flakes=foil(o,818,['#cce1ef','#eef9ff','#ffad42','#c43817','#fff0a1','#5febec'])
 const riders=Array.from({length:postRoad.count},(_,i)=>mounted(o,(i+1)%2,i,woven))
 woven.build()
 let visible=false
 return (r,quality)=>{
  const s=mod(r.me.s,r.map.L)
  const near=s>257&&s<1214
  if(!near&&!visible)return
  visible=near
  for(let i=0;i<riders.length;i++)riders[i](r.t,near,quality?flakes:null)
  if(near){handOff(o,r,glow,flakes);letters(o,r,flakes,quality>0)}
  glow.end()
  woven.refresh(near);flakes.flush()
 }
}

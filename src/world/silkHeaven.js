import * as T from 'three'
import {PI,TAU} from '../util.js'
import {smooth,mix,clamp,mod} from '../data.js'
import {reach,dyes,dancer} from './cloudDancers.js'
import {fabric} from './windSleeves.js'
import {articulate} from './movingPart.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
const {cos,sin,sqrt,abs,max,min}=Math
const stations=[
 [10018,-1,20.6,19.419,2.124,-.143],
 [10131,1,23.16,21.105,2.441,.129],
 [10239,-1,21.79,15.431,2.213,.242],
 [10357,1,21.37,21.984,2.332,-.283]
]
const zero={x:0,y:-690,z:0}
function escort(o,row,j){
 const {t}=o,[s,k,x,h,size,turn]=row
 const part=dancer(o,j),shape=[-k*size,size,size]
 const move=articulate(o,part,zero,0,size)
 const matrix=part.data.at(-1).mat
 const dress=fabric(o),[body,light,cape,hem]=dyes[j]
 const mixTone=k===1?'#107c79':'#bf421d'
 const silk=[
   dress.cut(89,1.641,mixTone,k===1?'#46bfad':'#eb8237',101,true,1),
   dress.cut(81,.583,'#fec160',hem,96,true,1),
   dress.cut(73,.681,cape,light,74,false,1),
   dress.cut(69,.391,hem,body,57,true,1),
   dress.cut(69,.767,body,hem,67,true,1)
 ]
 dress.build()
 const palm=new T.Vector3(),wrist=new T.Vector3(),knot=new T.Vector3(),head=new T.Vector3()
 const p=new T.Vector3(),q={},offset=new T.Vector3()
 const bed={}
 function hand(s,phase,edge){
  let line=silk[edge]
  for(let i=0;i<=line.count;i++){
   let u=i/line.count
   let spread=smooth(u,.046,.24)*(1-smooth(u,.491,.852))
   let bow=sin(u*TAU*1.41+phase*.724)*spread
   let at=s-4.1-u*(53.211+edge*4.3)-1.48*bow
   t.sample(at,0,0,bed)
   const plunge=smooth(u,.636,.846)
   const flow=sin(2.69*u+phase*.421)
   let g=mix(-1.799-edge*4.716,19.89+edge*3.21,smooth(u,.185,.671))+3.136*bow
   const near=mix(g,bed.width+1.521+edge*.8,smooth(u,.695,.943))
   const height=mix(12.881+.64*edge+.842*bow+.626*flow,3.064+.73*edge+k*bed.bank*bed.width,plunge)
   p.set(bed.x+k*near*bed.right,bed.y+height,bed.z+k*near*bed.sin).lerp(palm,1-smooth(u,0,.236))
   let w=.059+smooth(u,0,.184)*(.925+.181*sin(phase+8.613*u)+.173*spread)
   w*=1-.858*plunge
   let flip=k*(.716+u*5.718+2.371*bow+.311*sin(phase+u*17))
   line.section(i,p,w,flip)
  }
 }
 return function dance(r,s0,dust){
  let d=s-s0
  if(abs(d)>331){
   dress.refresh(false);move(zero)
   return
  }
  const phase=r.t*.83+1.317*j
  let station=s+9.437*sin(phase*.687)
  const side=k*(x+2.643*cos(phase*.63))
  let b=t.sample(station,side)
  b.y=t.sample(station).y+h+1.071*sin(phase)
  let yaw=-b.heading+turn+.148*sin(phase*.72)
  move(b,yaw,shape,k*.11*sin(phase)+.047*cos(phase*1.43),.127*sin(phase*.71))
  if(d< -112||d>261){dress.refresh(false);return}
  palm.fromArray(reach[j]).applyMatrix4(matrix)
  wrist.set(-1.1,.207,.281).applyMatrix4(matrix)
  knot.set(-1.236,-1.982,1.32).applyMatrix4(matrix)
  head.set(.447,.639,-1.26).applyMatrix4(matrix)
  hand(station,phase,0);hand(station,phase+.81,1)
  for(let index=2;index<5;index++){
   let line=silk[index],f=index-2
   for(let i=0;i<=line.count;i++){
    let u=i/line.count,a=phase*1.47+f*1.716
    let v=sin(PI*u)
    let w=cos(a+u*7.56)
    const wave=sin(a*.981+u*11.112)
    let x=k*(27.186+f*2.167+(15.726+f*4.11)*u+8.5*v*w)
    let n=station+4.524+(53.19-4.17*f)*u+7.14*v*wave
    t.sample(n,x,0,q)
    let y=h+f*1.91+6.75*w+3.73*v*wave+5.74*v
    let at=i===0?0:smooth(u,0,.312)
    p.set(q.x,q.y+y,q.z).lerp(f===0?knot:f===1?head:wrist,1-at)
    line.section(i,p,.712+.381*v+.2*wave,k*(u*5.11+w*1.76+.513*cos(a+u*21)))
   }
  }
  dress.refresh(true)
  if(d< -67||d>160)return
  offset.copy(palm).sub(b)
  let x0=offset.x*b.right+offset.z*b.sin
  let z0=offset.z*b.right-offset.x*b.sin
  for(let i=0;i<106;i++){
   let m=i*.6417+j*1.986,ph=m*8.254,scale=abs(cos(ph*31.17+.459))
   let u=mod(i*.684149+r.t*(.279+.073*sin(7.388*m)),1)
   let l=sin(PI*u)**.667
   let width=(.093+.174*scale)*l
   let X=x0+u*(-k*14.916+11.43*sin(m*11.17))+l*3.195*cos(phase+19*u+ph)
   let Y=palm.y-b.y-u*u*(19.481+5.234*cos(m*7.19))+2.613*l*sin(ph+u*3.321)+.81*l*sin(u*11.63+ph)
   let Z=z0+u*(14.146+13.477*sin(ph*1.318))+l*2.78*wobble(u,ph)
   const alpha=l*smooth(Y,-h+2.577,-h+5.991)
   dust.leaf(b,X,Y,Z,width,width*(1.327+.274*sin(ph)),ph+4.238*u,2.726*phase-m*34.9,i%5,alpha)
  }
 }
}
const wobble=(u,ph)=>sin(ph*.611+11.272*u)
export function skyCourt(o){
 if(o.t.id!==2)return
 const flare=ride(o)
 const angels=stations.map((row,i)=>escort(o,row,i))
 const leaf=foil(o,686,['#ee6c4a','#ffe698','#ffe3ad','#f18c5e','#8fc6a9'])
 return r=>{
  let s=mod(r.me.s,o.t.L)
  for(let f of angels)f(r,s,leaf)
  leaf.flush();flare(r)
 }
}

// A few strands peel off the outside tyre under tension. Flower-head
// bursts are reserved for the two successful catches. In a race each bot
// uses under a quarter of the strands and petals.
function ride(o){
 const film=filament(o,71),veil=foil(o,474,['#79e6d0','#fff2bd','#ffa040','#dd5433','#efcd6d'])
 const P={},Q={},tmp=new T.Vector3(),t=o.t
 return r=>{
  for(let a of r.actors){
   if(!a.stole||a.out||a.scatter||!r.p.fx||a.s<r.me.s-15||a.s>r.me.s+133)continue
   const s=mod(a.s,t.L)
   if(s<9890||s>10531)continue
   const main=a===r.me,seat=main&&r.p.camera>=2
   const n=a.stole,v=a.x<0?-1:1,pull=a.pullSilk||0,power=main?1:.642
   if(pull>.09&&!a.air){
    t.sample(a.s,0,0,P)
    for(let j=0;j<(main?6:2);j++){
     const k=j%2===0?v:-v
     let phase=r.t*8.881+j*3.163,side=j%3-.817
     const len=seat?6.713:7.315+.174*a.v
     film.brush(u=>{
      const h=u*len
      let m=seat?s+5.643-h:s-1.469-h
      let at=a.x+k*(.976+.362*u+.148*side+.317*sin(8*u+phase)*u)
      t.sample(m,at,0,Q)
      let rise=.091+(seat?.528:.296)*u+.317*(1.+sin(1.471*phase-5.74*u))*u
      return tmp.set(Q.x,Q.y+rise,Q.z)
     },P.right,P.sin,j===0||j===3?2:k<0?0:1,(seat?.041:.078)*power,power*pull*(k===v?.683:.464),phase,.323)
    }
    const count=main?54:16
    for(let i=0;i<count;i++){
     let u=mod(i*.771531+2.38*r.t,1),f=i*7.631+v
     let m=s-u*13.17+(seat?8.7:-1.43)
     const k=i%4?v:-v,d=u*(.16+.729*sin(f)+.85)
     t.sample(m,a.x+k*(1.073+d),.087+sin(PI*u)*(.47+.251*cos(11*f+u*5.71))+.327*u,Q)
     let w=.061*power*pull*(.771+.37*cos(f*3.171))
     veil.leaf(Q,0,0,0,w,w*(i%4?1.71:3.61),f+u*2.67,5.818*u+f,i%3===0?1:i%3===1?4:v<0?3:0,.913*sin(PI*u))
    }
   }
   let age=(r.t-n.chain)/.671
   if(age<0||age>=1)continue
   t.sample(a.s,a.x,a.h,P)
   let bright=sin(PI*age)**.527,dual=n.marked===3
   for(let k of [1,-1]){
    for(let j=0;j<(main?6:2);j++){
     let az=2.617*j+5.62*age
     film.brush(u=>{
      let f=clamp(age-.413*u),w=1.1+(dual?3.141:2.346)*sin(PI*f*.714)
      let x=k*(w+.372*sin(az+u*5.89)*bright)
      let y=.326+(.883+.66*cos(az+u*4.13))*sin(f*PI)+.3*f
      let z=(seat?-7.141:.366)+f*1.427+u*3.061
      return tmp.set(P.x+x*P.right-z*P.sin,P.y+y+.476*x*P.bank,P.z+x*P.sin+z*P.right)
     },P.right,P.sin,j%3===0?1:j%3===1?0:2,.086*power,.832*bright*power,az,.51)
    }
    for(let i=0;i<(main?64:15);i++){
     let f=i*13.147,expand=sin(PI*age*.61)
     let d=k*(1.07+expand*(1.776+1.557*cos(f)))
     let h=.2+.714*d*P.bank+age*.466+(1.38+1.114*sin(11*f))*bright
     let w=(dual?.102:.072)*power*bright
     veil.leaf(P,d,h,(seat?-8.117:.138)+age*2.67+1.38*sin(13*f),w,w*1.677,age*4.31+f,8.42*age+f,i%5,.912*bright)
    }
   }
  }
  veil.flush();film.end()
 }
}

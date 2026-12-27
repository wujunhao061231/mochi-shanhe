// 飞沙堰的堰顶比行车面略低，急弯处保留水口。泥沙离开车轮后沿同一条
// 旋流抛出外岸，水花与后车能借到的清水以同一条记录为准。
import {PI,TAU} from '../util.js'
import {mix,rng,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {stream} from '../world/runningWater.js'
import {gyres,rinseFactor} from './flood.js'
import {beside} from './yards.js'
import {cane,weave,fly,tea,red,jade,rice,reed,ochre,coal,pair,grain,pebble} from './cobble.js'
const {sin,cos,min,max,pow,abs,ceil,floor,exp,hypot}=Math
const point=p=>[p.x,p.y,p.z]
function crest(o,i){
 const R=rng(1367+i*19)
 const g=gyres[i],center=g.s,side=g.side
 const wide=g.wide
 let a=center-wide-15,z=center+wide+12
 let n=ceil((z-a)/5.951)
 // 纵向渠唇从护栏外一米半起笔。沿端头逐渐收低，留出两道淹没的分水口。
 function sill(s){
  const h=s-center
  return smooth(s,a,a+12)*(1-smooth(s,z-17,z))*(.976-.246*exp(-((h+19)*(h+19))*.0028)-.513*exp(-((h-33)*(h-33))*.003))
 }
 const loc=(s,u,v=0)=>{
  const lift=sill(s)
  let w=1.92+u*(6.55+(1.63+1.28*sin(.113*s))*lift)
  return o.pos(s,side,w,v-8.141*(1-lift)-.387-.31*u)
 }
 const agePin={value:{x:-22,y:center}}
 const sea=stream(o,45991+i),flow={value:{x:0,y:.56,z:.0001}},flash=stream(o,45274+i,flow,agePin)
 let row=[]
 piece(o,'mj_sandBed'+i,b=>{
  for(let j=0;j<=3*n;j++){
   const s=mix(a,z,j/(3*n))
   const now=[]
   for(let [u,v] of [[0,-16.4],[0,-.094],[.287,.01],[.47,.051],[.724,-.201],[.967,-.981],[1.314,-3.654],[1.682,-16.38]]){
    let p=loc(s,u,v)
    now.push(point(p))
   }
   for(let l=1;j&&l<now.length;l++){
    const c=l<=1?'#62533d':l<5?'#7e6f54':'#7c816c'
    b.quad(row[l-1],row[l],now[l],now[l-1],c,.877+.186*R(),l===1?weave:pebble)
   }
   row=now
  }
 },o.mineral)
 for(let j=0;j<n;j++){
  let s=mix(a,z,(j+.5)/n)
  const q=loc(s,.54,-.678)
  const y=o.t.sample(s).pitch
  let v=loc(s,.25,-.537)
  o.at('mj_net',v,v.theta,1.054,.72,1.143,-side*y)
  let w=loc(s,.819,-.736)
  o.at('mj_bar',w,w.theta,.759,.891+R(),1.158,-side*y)
  if(j%4===2&&sill(s)>.77){
   o.at('mj_streamMark',q,q.theta,.873)
  }
  if((j===3||j===n-4||j===4||j===n-3)&&sill(s)>.6){
   o.at('mj_gauge',v,v.theta,1)
  }
  for(let u of [.133,.675]){
   o.free(loc(s,u),3.361,true)
  }
  // 贴堰的底水被卵石打成细线。末端落回水面。
  for(let u=0;u<2;u++){
   let d=s-1.888+u*2.718+(R()-.5)*2.38
   let r=2.176+R()*2.642,h=2.293+R()*1.899
   const fn=(t,w)=>{
    let f=d+w*r*(1+.316*t)+6.346*t
    let p=loc(f,.208+1.374*t,.576+h*(1-t)*t)
    p.y=mix(p.y,-2.445,smooth(t,.382,.973))
    return point(p)
   }
   sea.panel(fn,3,11,.693,.615+.447*R(),u?'#9cd8c6':'#5aac9d',1)
   sea.beads((d,rand)=>fn(.432+rand()*.227,rand()-.615),14,1.154,rice,.585)
  }
 }
 // 砂头不会越过栏杆飞向镜头。两弯有不同的旋臂与喷幅。
 for(let j=0;j<20;j++){
  let s0=center-43.77+8.246*j+R()*2.511
  let span=4.73+R()*5.942
  let scale=(.629+.59*sin(PI*(j+.82)/22))*(j%4===0?.59:j%3===1?.834:1.061)*(i?.969:1.01)
  for(let l=0;l<4;l++){
   let pos=s0+(R()-.5)*7.249,w=span*(l?.254+R()*.317:.623)
   let h=scale*(l===0?4.872:3.58+R()*3.113)
   let size=6.477+R()*3.467,q=R()
   let fn=(t,v)=>{
    let d=pos+13.985*t-3.12*t*t+w*v*(.476+.526*t)+2.971*sin(q+t*4.251)
    let r=1.284+size*t+.621*cos(v*2.127+t*6.963)+1.031*v*t
    const tear=1-.716*v*v+.164*sin(8.201*v+q*11.71)+.071*cos(18.877*v-4.83*t)
    let y=-.638+4.171*h*tear*t*(1-t)-4.831*t*t+.341*sin(5*t+v)
    d+=t*(t*12.667+2.916*cos(3.861*v+q*5.726))
    return point(o.pos(d,side,r,y))
   }
   let hue=l===0?'#246d69':l===1?'#e09439':l===2?'#ab4417':'#ebc784'
   flash.section(pos)
   flash.panel(fn,l===0?14:9,16,l===0?.889:l===2?.846:.643,.674+R()*.831,hue,l===0?1:0)
   flash.beads((d,r)=>fn(.137+.468*r(),r()*1.567-.73),34,1.176+R()*.876,l===1?rice:l===3?'#f3dfa7':'#efa543',.872)
   if(l===0)flash.beads((d,r)=>fn(.166+.373*r(),r()*1.18-.713),12,1.833,'#f2e6c7',.681,1)
  }
 }
 sea.seal();flash.seal();flash.show(false)
 return r=>{
  const h=r.works?.plumes?.[i]
  const age=h?r.t-h.t:-1
  flash.show(age>=0&&age<3.141)
  agePin.value.x=age
  agePin.value.y=h?.at??center
  flow.value.x=-.472
  flow.value.z=.989
 }
}
export function weirs(o){
 const main=crest(o,0),back=crest(o,1)
 return r=>{main(r);back(r)}
}

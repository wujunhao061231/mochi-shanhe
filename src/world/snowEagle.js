import * as T from 'three'
import {PI,TAU,V} from '../util.js'
import {clamp,mix,mod,smooth} from '../data.js'
import {skin} from '../craft.js'
import {buildPart,articulate} from './movingPart.js'
import {beam,carved,relief,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
import {foil} from './goldFoil.js'
import {local} from '../portals.js'

const {sin,cos,atan2,hypot,abs,max,min}=Math
const pine='#1c474e',ink='#172031',black='#100d13',slate='#33364b',grey='#655d5a',haze='#ab9383',red='#aa4329'
const tawny='#c1833c',brass='#eab353',shell='#f4e7d2',white='#fff8eb',blue='#92a9c4',mist='#d5dde4'
const twin=[-1,1],park=V(0,-999,0)
const root=2383.117
const hard=[0,.117,.453,.74,.929,1]
// A folded shaft, broad at the inner vane, split at the outer tip. Barred
// markings run across adjacent flight feathers rather than along the span.
function quill(b,k,x,y,z,dx,dz,w,lift,tint,pale=false){
 const d=hypot(dx,dz)
 const pt=(v,s,h=0)=>{
  const u=hard[v],shape=sin(PI*u)**.539
  const off=(s<0?.637:1)*shape*w*s,g=off+.159*w*u*(1-u)
  const X=x+dx*u-g*dz/d,Z=z+dz*u+g*dx/d
  return [k*X,y+lift*u+.137*d*sin(PI*u)-.239*abs(off)+h,Z]
 }
 for(let i=0;i<5;i++)for(let s of twin){
  let c=i>3?ink:i===2?(pale?blue:slate):i===3?tint:s>0?tint:pale?mist:slate
  b.quad(pt(i,0),pt(i,s),pt(i+1,s),pt(i+1,0),c,(s>0?1:.881)+.074*cos(x*9))
  if(s>0)beam(b,pt(i,0,.009),pt(i+1,0,.009),.007,haze,.004,3)
 }
}
function plumes(b,k,primary){
 if(primary){
  // Splayed fingers sweep back progressively towards the tail.
  for(let j=0;j<9;j++){
   const u=j/8
   quill(b,k,.041-.138*u,.039*u,-.039+.568*u,1.424+.254*sin(u*PI)-1.554*u**1.883,
    -.216+1.446*u,.224-.048*u,-.012+.229*sin(PI*u),j%3?slate:grey)
  }
  for(let j=0;j<8;j++){
   const u=j/7
   quill(b,k,.054,.139+.031*u,-.143+.398*u,.94-.96*u,.141+.638*u,.186,.069,j%2?haze:mist,true)
  }
  carved(b,[[0,.097,-.127,.149],[.566,.115,-.151,.114],[1.028,.149,-.178,.064],[1.434,.013,-.255,.009]].map(([x,...v])=>[x*k,...v]),ink,.1,6,2)
 }else{
  for(let j=0;j<14;j++){
   const u=j/13
   quill(b,k,1.231*u,-.016-.042*u,-.071-.324*u,.042+.25*u,.872+.377*u,.151,.094-.136*u,j%3===1?haze:grey)
  }
  for(let j=0;j<13;j++){
   const u=j/12
   quill(b,k,1.227*u,.085+.029*sin(PI*u),-.091-.37*u,.088+.122*u,.618+.246*u,.166,.011,j%2?white:mist,true)
  }
  for(let j=0;j<12;j++){
   const u=j/11
   quill(b,k,1.197*u,.142+.032*sin(PI*u),-.131-.361*u,.135+.067*u,.47,.162,.006,j%2?mist:blue,true)
  }
  carved(b,[[0,.08,-.054,.251],[.322,.123,-.223,.179],[.937,.158,-.426,.156],[1.238,.106,-.461,.135]].map(([x,...v])=>[x*k,...v]),slate,.1,7,3)
 }
}
function torso(b){
 const ring=[[-.966,.187,.031,.063],[-.818,.217,.199,.218],[-.617,.246,.278,.254],[-.432,.136,.288,.279],[-.187,.011,.355,.348],[.07,-.031,.34,.327],[.384,-.046,.249,.271],[.693,-.038,.118,.143],[.79,-.01,.036,.038]]
 relief(b,(u,v)=>{
  const [z,y,w,h]=ring[Math.round(u*8)]
  return [w*cos(TAU*v),y+h*sin(TAU*v),z]
 },8,14,(u,v)=>u<.389?white:sin(TAU*v)<-.19?u<.61?mist:haze:slate,0,(u,v)=>.935+.148*sin(TAU*v))
 for(let k of twin){
  // Brow, black malar stripe, a ring of tawny iris, and the cere.
  b.quad([k*.221,.276,-.829],[k*.244,.253,-.741],[k*.293,.043,-.539],[k*.209,.123,-.764],slate)
  jewel(b,k*.233,.266,-.751,.031,.071,.064,ink,8,5)
  jewel(b,k*.267,.266,-.753,.018,.045,.041,tawny,8,4)
  jewel(b,k*.283,.267,-.754,.011,.037,.026,black,6,4)
  beam(b,[k*.223,.289,-.845],[k*.288,.351,-.62],.029,haze,.049,6)
  for(let j=0;j<5;j++)quill(b,k,.054*j,.013,.431,.166*j,.924-.061*j,.146,.115-.022*j,j<3?slate:mist,true)
  for(let j=0;j<5;j++)quill(b,k,.221,.278-.054*j,-.551,.118,.492-.033*j,.091,-.15,mist,true)
  jewel(b,.139*k,-.166,.264,.118,.089,.126,grey,7,4)
 }
 carved(b,[[0,.249,-.849,.122],[0,.223,-1.014,.116],[0,.161,-1.11,.061],[0,.046,-1.102,.003]],brass,.141,6,3)
 jewel(b,0,.181,-1.085,.06,.064,.077,ink,7,4)
}

function talons(b){
 for(let k of twin){
  const x=.138*k
  // The hock is behind the toes. In flight the whole tarsus rotates up.
  carved(b,[[x,.166,.022,.061],[x,.271,.046,.047],[x,.449,.179,.053],[x,.54,.071,.081]],tawny,.059,6,2)
  jewel(b,x,.517,.149,.107,.147,.159,haze,7,4)
  for(let j of [-1,0,1]){
   const w=x+j*.046
   carved(b,[[x,.197,.039,.036],[w,.184,-.061,.029],[w+.014*j,.131,-.139,.026],[w+.019*j,.081,-.169,.019]],brass,.027,6,2)
   carved(b,[[w+.019*j,.087,-.169,.021],[w+.019*j,.049,-.184,.013],[w+.018*j,.022,-.155,.002]],black,.02,5,2)
  }
  carved(b,[[x,.191,.027,.039],[x,.142,.119,.027],[x,.091,.161,.021],[x,.009,.163,.002]],tawny,.026,5,2)
 }
}
function roost(o){
 const p=o.t.sample(root,0,0,{},2),x=p.width+3.294
 const foot=local(p,x,3.142,0)
 piece(o,'aerie',b=>{
  const q=(d,y,z)=>Object.values(local(p,d,y,z))
  for(let z of [-.481,.481]){
   beam(b,q(x-4.147,-3.426,z),q(x,-.314,z),.331,pine,.223,6,skin.wood)
   beam(b,q(x-3.626,-.729,z),q(x+.64,-.729,z),.19,red,.174,7,skin.wood)
  }
  b.pole(foot.x,foot.z,p.y-1.284,4.394,.327,pine,.167,9,skin.wood)
  for(let [h,r,c] of [[-.98,.421,ink],[-.517,.44,slate],[1.745,.235,tawny],[2.876,.233,brass],[3.118,.417,haze]]){
   b.pole(foot.x,foot.z,p.y+h,.123,r,c,.92*r,8)
  }
  beam(b,q(x-.858,3.142,0),q(x+.858,3.142,0),.165,slate,.137,8,skin.wood)
 })
 return foot
}
// The bird departs when the engine reaches the foot of the arch. Once
// airborne it follows its own spline and continues if the player brakes.
export function eagleTrack(t){
 const points=[[root,3.294,3.867],[root+3.47,4.19,5.173],[root+10.8,3.91,5.241],
  [2412,3.216,4.916],[2440,6.65,7.73],[2473,14.4,11.94],[2511,23.83,14.972],
  [2554,52.1,9.12],[2580,94,4.322],[2568,171,47.27]]
 const air=new T.CatmullRomCurve3(points.map(([s,d,h])=>{
  const q=t.sample(s,t.sample(s,0,0,{},2).width+d,h,{},2)
  return V(q.x,q.y,q.z)
 }))
 air.arcLengthDivisions=336
 const distance=air.getLength()
 return age=>{
  const time=max(0,age)
  const d=29.3*(time-.728*(1-Math.exp(-time/.728)))
  const p=air.getPointAt(clamp(d/distance)),n=air.getTangentAt(clamp(d/distance))
  return {p,n,done:d>distance}
 }
}
export function raptor(o){
 const foot=roost(o)
 const feet=articulate(o,buildPart(o,'eagleTalons',talons),park)
 const perch=o.t.sample(root,0,0,{},2)
 const ankle=V(),fixed=V(foot.x,foot.y,foot.z)
 const path=eagleTrack(o.t),track=o.t
 const body=articulate(o,buildPart(o,'hawking',torso),park),dummy=new T.Object3D()
 const wings=twin.map(k=>({
  arm:articulate(o,buildPart(o,'eagleCovert'+k,b=>plumes(b,k,false)),park),
  hand:articulate(o,buildPart(o,'eagleWingtip'+k,b=>plumes(b,k,true)),park),
  pivot:new T.Object3D(),k
 }))
 const flakes=foil(o,84,[white,blue,shell,mist,ink])
 const mast=track.sample(root,track.sample(root,0,0,{},2).width+3.294,3.426,{},2)
 let hidden=false
 function frame(r,quality){
  const s=mod(r.me.s,track.L),lap=Math.floor(r.me.s/track.L)
  const age=r.aerie?.lap===lap?r.t-r.aerie.when:-1
  if(s<2009||s>2790||age>11.44){
   if(!hidden){
    body(park);feet(park)
    for(let {arm,hand} of wings){arm(park);hand(park)}
    flakes.flush()
    hidden=true
   }
   return
  }
  hidden=false
  const {p,n}=path(age)
  const out=smooth(age,0,.397),ready=smooth(age,-.01,.21)
  const phase=age*13.178+1.021+.671*sin(age*2.731)
  const stroke=sin(phase),heave=.047+.871*(1-smooth(age,.777,1.776))+.164*smooth(age,2.57,3.59)
  const yaw=atan2(-n.x,-n.z),tilt=atan2(n.y,hypot(n.x,n.z))
  const roll=out*(.143*cos(age*2.58)-.026-.271*sin(1.271*age+.321))
  const idle=1-out
  p.y+=heave*ready*.16*sin(phase-.718)+idle*(.037+.015*sin(r.t*4.27))
  const pitch=mix(.536,tilt*.781,out)+.07*heave*out*stroke
  const release=smooth(age,.032,.304)
  const heading=yaw+(1-release)*(-perch.heading-yaw+.059*sin(r.t*1.49))
  const scale=1.149
  dummy.position.copy(p);dummy.scale.setScalar(scale)
  dummy.rotation.set(pitch,heading,roll,'YXZ');dummy.updateMatrix()
  body(p,heading,scale,roll,pitch)
  const folded=smooth(age,.107,.548)
  const tiltLeg=-folded*1.13
  ankle.set(0,-.614+.256*folded,.167+.557*folded).applyMatrix4(dummy.matrix)
  ankle.lerp(fixed,1-release)
  feet(ankle,heading,1,roll,pitch*release+tiltLeg)
  for(let {arm,hand,pivot,k} of wings){
   const tuck=1-smooth(age,.014,.294)
   const reach=.041*idle+.097+out*(.057+.61*heave*stroke)
   const back=1.114*tuck+out*heave*(.137+.085*cos(phase))
   pivot.position.set(k*.2,.051,-.157)
   pivot.rotation.set(-.164*tuck,k*-back,k*reach,'YXZ')
   pivot.updateMatrix()
   arm(pivot.position,-k*back,1,k*reach,pivot.rotation.x,dummy.matrix)
   pivot.matrix.premultiply(dummy.matrix)
   hand({x:1.221*k,y:.035,z:-.374},-k*(.691*tuck+.216*heave*(1-cos(phase))),
    1,k*(out*(.123+.35*heave*sin(phase-1.72))-.359*idle),.035,pivot.matrix)
  }
  if(quality&&age>=0&&age<1.43){
   for(let j=0;j<69;j++){
    let u=clamp((age-.0024*j)/(.811+.56*(j%7)/7))
    const a=57.29*j,travel=u*(1.7+j%11*.301)
    flakes.leaf(mast,sin(a)*travel+u,.151+u*(3.7+2.26*cos(a*5))-4.461*u*u,cos(a)*travel,.02+.022*sin(a)**2,.087,.61*a-6.418*u,a+3*u,j%4,.99*sin(PI*u))
   }
  }
  flakes.flush()
 }
 return frame
}

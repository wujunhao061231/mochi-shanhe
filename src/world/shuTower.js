import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {rng,smooth,clamp,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
import {piece} from './fabrication.js'
import {overChasm} from './skyTrestle.js'
import {local} from '../portals.js'
import {orient} from './shuVillage.js'

const grey='#746d58',light='#b1a895',sun='#ad7444',amber='#ddaa58',gold='#c99442',jade='#315446',rust='#914124'
const ash='#70695a',soot='#362722',clay='#cc7e3a',ochre='#c98b4c',paper='#ead6ac',linen='#d0b995'
const bark='#5e3821',fir='#81412b',tile='#233233',pewter='#41453c',shade='#203335',cream='#f4ce81'
const {sin,cos,max,min,abs,pow}=Math,both=[-1,1]
const pt=(x,y,z)=>[x,y,z]
const vec=p=>[p.x,p.y,p.z]

function octagon(b){
 const P=(r,y,j)=>[r*sin(j*PI/4),y,r*cos(j*PI/4)]
 function drum(r,Y,h,w,c,slot){
  for(let j=0;j<8;j++)b.quad(P(r,Y,j),P(r,Y,j+1),P(w,Y+h,j+1),P(w,Y+h,j),c,.948+.129*cos(j*PI/4+.44),slot)
 }
 function ledge(r,y,h,R,c){
  drum(r,y,h*.725,R,c,skin.wall)
  drum(R,y+.725*h,.275*h,R*.947,c,skin.wood)
 }
 b.pole(0,0,-16.54,15.694,14.013,grey,11.194,8,skin.brick)
 ledge(11.94,-.901,1.383,13.57,light)
 ledge(12.57,.421,.871,12.617,grey)
 let y=1.244
 for(let i=0;i<7;i++){
  const n=i===0?1.24:1,m=1-i*.081,r=9.42*m,h=(5.717-.282*i)*n,wide=r+2.734*m+.76
  const H=y+h
  ledge(r+.316,y-.136,.597,r+.581,grey)
  drum(r,y+.324,h-.221,r*.96,i%2?ochre:'#d29958',skin.plaster)
  for(let k=0;k<8;k++){
   const a=k*PI/4+PI/8
   let side=(x,v,z=0)=>{
    let d=r*cos(PI/8)+z
    return [sin(a)*d+x*cos(a),y+v,cos(a)*d-x*sin(a)]
   }
   const f=(u,v,d=.094)=>side(r*.7636*u,v,d)
   const panel=(lo,hi,l,r,c,m,n)=>{
    b.quad(f(l,lo,m),f(l,hi,m),f(r,hi,m),f(r,lo,m),c,.847+.177*cos(a),n)
   }
   let entry=!i&&k%2===0
   // Alternate the deeply inset doors and the narrow side windows.
   let A=entry?.34:i<3?.276:.249,B=entry?.008:h*.256
   panel(B,h*.879,-A,A,soot,.093,skin.wood)
   panel(B+.17,h*.798,-A+.047,A-.047,entry?'#8d3320':jade,.119,entry?skin.lintel:skin.lattice)
   panel(B+.541,h*.784,-.019,.019,fir,.148)
   if(entry){
    for(let v of both)jewel(b,...side(v*.302,h*.316,.221),.125,.132,.08,gold,6,3)
   }
   for(let v of both){
    panel(B,h*.813,v*A-.027,v*A+.027,rust,.16,skin.wood)
    if(i<2)panel(h*.264,h*.68,v*.399-.043,v*.399+.043,tile,.091,skin.lattice)
   }
   const X=P(r,y,k)
   b.pole(X[0],X[2],y,h+.13,.273*m+.034,rust,.213*m,7,skin.wood)
   b.pole(X[0],X[2],y+.21,.532*m,.34*m,grey,.314*m,7,skin.wall)
   b.pole(X[0],X[2],H-.734*m,.178,.309*m,rim,.29*m,7)
   panel(h*.872,h+.266,-.51,.51,fir,.167,skin.lintel)
   // Brackets project in two directions at the octagonal corners.
   for(let l=0;l<3;l++){
    beam(b,P(r-.261,H-.436+l*.242,k),P(r+.711*m+.693*l*m,H-.383+l*.321,k),(.213-.041*l)*m,l===2?amber:bark,.126*m,5,skin.wood)
    if(l<2)beam(b,f(-.19,h-.367+l*.362,.52),f(.19,h-.367+l*.362,.52),.18*m,l?rust:jade,.183*m,5)
   }
   if(i<5){
    const base=y+.348,lo=r+.48*m
    beam(b,P(lo,base+.138,k),P(lo,base+.138,k+1),.071*m,bark)
    beam(b,P(lo,base+.862*m,k),P(lo,base+.862*m,k+1),.083*m,red)
    for(let j=0;j<6;j++){
     let v=j/6,L=P(lo,base,k),R=P(lo,base,k+1)
     let x=mix(L[0],R[0],v),z=mix(L[2],R[2],v)
     b.pole(x,z,base,(j===0?1.207:.923)*m,(j?.062:.109)*m,red,.066*m,5)
    }
   }
  }
  // Eight upturned leading edges. A ridge bird and a hanging bell
  // terminate each corner instead of a continuous gold outline.
  let rise=(i===6?5.719*m:1.724*m)+.68,neck=i===6?.341:r-1.417
  for(let k=0;k<8;k++){
   const flank=(u,v,delta=0)=>{
    let r=mix(wide,neck,v),y=H+.396+rise*(.463*v+.537*v*v)+.864*m*pow(abs(2*u-1),3.4)*(1-v)**2+delta
    let p=P(r,y,k),q=P(r,y,k+1)
    return [mix(p[0],q[0],u),y,mix(p[2],q[2],u)]
   }
   const N=i<4?9:7,D=i===6?4:2
   for(let j=0;j<N;j++){
    let u=j/N,v=(j+1)/N
    b.quad(flank(u,0,-.201),flank(u,0,0),flank(v,0,0),flank(v,0,-.201),i%3===0?gold:sun)
    b.quad(flank(u,0,-.216),flank(v,0,-.216),flank(v,.736,-.754),flank(u,.736,-.754),bark,.627,skin.wood)
    for(let d=0;d<D;d++){
     let lo=d/D,hi=(d+1)/D
     b.quad(flank(u,lo),flank(v,lo),flank(v,hi),flank(u,hi),tile,.84+.163*cos(k*.786+.844)+.086*(j%2),skin.tile,[u*2,lo,v*2,lo,v*2,hi,u*2,hi])
    }
   }
   let line=Array.from({length:5},(_,j)=>flank(0,j*.25,.099))
   chain(b,line,pewter,.099,5)
   const tip=flank(0,0)
   beam(b,tip,P(wide+.457*m,tip[1]+.523*m,k),.151*m,night,.059,6)
   beam(b,tip,flank(0,0,-.741*m),.021,steel,.019,4)
   jewel(b,...flank(0,0,-.836*m),.167*m,.238*m,.167*m,gold,6,4)
  }
  y=H+.311+rise
 }
 b.pole(0,0,y-.39,6.875,.447,steel,.079,10)
 jewel(b,0,y+.237,0,1.233,1.086,1.233,gold,12,8)
 for(let j=0;j<8;j++){
  let r=.942-.07*j,h=y+1.312+.491*j
  b.pole(0,0,h,.24,r,j%2===0?amber:gold,r*.524,12)
 }
 jewel(b,0,y+5.873,0,.391,.644,.391,gold,8,5)
 for(let k=0;k<4;k++){
  let low=P(4.157,y-2.61,k*2)
  chain(b,[low,P(2.324,y-.064,k*2),P(.938,y+2.647,k*2),[0,y+4.766,0]],steel,.035,4)
 }
}
const rim='#c69c65',red='#993d24',night='#283132',steel='#443632'
export function shuTowerModels(make,id){
 if(id!==6)return
 make('mountainPagoda',octagon)
}
export function towerRidge(o){
 const {t,at,ridge,terrain}=o,R=rng(66787)
 let q=t.sample(8274,-45.77)
 q.y=t.sample(8274).y-16.751
 o.buttress(q,21.617,q.y-.71,2,-q.heading,.987)
 at('mountainPagoda',q,-q.heading-.374,1.163)
 o.model.mountainPagoda.reach=418
 o.reserved.push({...q,radius:18.864})
 for(let [s,x,d,h,n,tree] of [
  [8208,-69,21,9,0,1.912],[8226,-26,8,1,2,1.482],[8244,-49,17,-7,1,1.538],
  [8258,-32,13,-15,3,1.36],[8267,-56,14,-10,2,1.126],[8287,-36,15,-18,0,1.936],
  [8301,-48,19,-16,0,1.724],[8319,-26,8,-6,2,1.511],[8347,-53,23,7,1,2.42],
  [8123,65,33,56,0,1.74],[8158,42,19,32,1,2.057],[8184,34,14,14,3,1.871],
  [8207,66,31,52,1,1.381],[8227,39,18,17,3,1.739],[8264,77,36,64,1,2.136],[8339,47,21,43,0,2.438]
 ]){
  let p=t.sample(s,x),y=t.sample(s).y
  o.buttress(p,d,y+h,n,-p.heading+R(),.876,tree)
 }
 overChasm(o,[8194,8227,8261,8294,8321,8347,8372])
}

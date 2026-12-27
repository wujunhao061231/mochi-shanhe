import * as T from 'three'
import {PI,TAU} from '../util.js'
import {mix,rng,smooth,mod} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,chain,carved,jewel,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {windBell} from './starGate.js'
import {inscription} from './inscribed.js'
const {sin,cos,min,max,abs,hypot,atan2,floor,ceil}=Math
const both=[-1,1],pine='#293c39',copper='#ac6431',red='#ac3d26',eaves='#24474b',jade='#347675',gold='#e2aa52',gilt='#ffe6a2',pearl='#ffeece',sun='#ffc653',rust='#723021',oak='#734332',walnut='#442422',stone='#877e7a',night='#231d34',slate='#514653'
const Y=55.73,W=5.077,H=Y+10.32
const xyz=p=>[p.x,p.y,p.z]

function cloudBox(b,bright){
 const hue=bright?red:jade,base=bright?rust:pine
 b.prism(0,-.646,0,6.512,.519,5.779,base,1,1.165)
 b.clad(skin.lintel,0,-.217,0,7.731,.577,6.667,hue,1.7)
 b.prism(0,.326,0,7.633,.14,6.464,gold)
 b.prism(0,.467,0,6.91,1.478,5.813,hue)
 for(let side of both){
  b.clad(skin.lattice,0,.691,2.971*side,6.412,1.341,.166,gold,1.341)
  b.clad(skin.paper,0,1.894,2.778*side,6.466,1.959,.082,bright?'#ffd679':'#e8f8d0',1.94)
  b.prism(0,1.862,2.985*side,7.311,.163,.19,base)
  b.prism(0,3.501,2.978*side,7.311,.114,.19,gold)
  for(let j=-4;j<=4;j++)b.prism(.793*j,1.851,2.928*side,j%2?.097:.17,2.382,.14,base)
  b.clad(skin.lattice,3.389*side,.639,0,.16,3.37,5.92,sun,1.54)
  for(let k of both){
   let x=side*3.313,z=k*2.906
   b.pole(x,z,.33,3.933,.201,base,.179,8,skin.wood)
   for(let h of [.716,1.947,3.609])b.pole(x,z,h,.126,.246,gold,.246,7)
   b.prism(x,3.923,z,.828,.327,.8,base,1,1.339)
   b.lantern(x*1.167,3.125,z*1.198,bright?'#eb5a1c':'#ecac42',1.226)
  }
  // Sliding wooden shoes seat the cabin against both guides.
  for(let y of [-.176,3.896])b.prism(side*4.151,y,1.147,1.383,.492,.62,gold)
 }
 b.clad(skin.lintel,0,3.964,0,7.869,.577,6.437,base,1.442)
 b.roof(0,4.43,0,8.864,7.6,1.845,eaves,gold,true,.554)
 for(let k of both){
  chain(b,[[-3.443,4.477,k*1.742],[-.657,7.553,k*1.742],[.657,7.553,k*1.742],[3.443,4.477,k*1.742]],oak,.141,6,skin.wood)
  b.prism(0,7.384,k*1.742,1.091,.424,.512,copper)
 }
 beam(b,[0,7.525,-2.17],[0,7.525,2.17],.221,gold,.221,8)
}

// Paired drums share one axle. The distance travelled by a cabin is
// exactly the amount of rope paid out at the pitch circle of the drum.
function windingDrum(b){
 const spoke=(r,a,z)=>[r*cos(a),r*sin(a),z]
 for(let side of both){
  const z=side*1.742
  for(let [r,w,c] of [[W,.277,oak],[W-.456,.177,gold],[1.42,.218,red]])ovalArc(b,0,0,z,r,r,c,w,0,TAU,40)
  for(let j=0;j<16;j++){
   let a=j*PI/8
   beam(b,spoke(.399,a,z),spoke(W-.16,a,z),.235,j%2?walnut:copper,.155,6,skin.wood)
   beam(b,spoke(3.63,a,z),spoke(4.794,a+.351,z),.101,gold,.109,5)
   beam(b,spoke(4.898,a,z-.346),spoke(4.898,a,z+.346),.144,gilt,.123,6)
  }
  beam(b,[0,0,z-.74],[0,0,z+.74],.831,red,.831,12)
 }
 for(let k=0;k<8;k++){
  let a=k*PI/4
  beam(b,spoke(4.951,a,-1.732),spoke(4.951,a,1.732),.193,oak,.193,7)
 }
 beam(b,[0,0,-5.43],[0,0,5.34],.436,gold,.436,12)
}
function gearHouse(b){
 b.clad(skin.wall,0,-17,0,26.921,15.971,15.951,stone,.993,.949)
 b.clad(skin.brick,0,-1.383,0,26.24,.867,15.643,slate)
 b.clad(skin.wood,0,-.648,0,26.68,.686,15.933,oak)
 b.prism(0,-.299,0,26.888,.149,16.011,gold)
 for(let s of both){
  for(let j of both){
   let x=s*11.281,z=j*5.948
   b.pole(x,z,-1.145,H+7.71,.747,walnut,.659,9,skin.wood)
   for(let y of [0,3.661,10.4,22.8,34.72,Y-2.633,Y+1.282,H+.68]){
    b.pole(x,z,y,.263,.849,copper,.813,8)
    b.pole(x,z,y+.244,.104,.883,gold,.864,8)
   }
   b.clad(skin.wood,x*.72,H+3.128,z,1.1,2.556,1.253,red,1,1.32)
   b.clad(skin.lintel,x,H+5.17,z,1.915,.868,3.084,jade,1.39)
  }
  if(s===1)for(let z of [-6.21,6.21]){
   b.pole(0,z,-1,H+7.141,.692,red,.613,8,skin.wood)
   for(let y of [1.067,Y+1.06,H+.66])b.pole(0,z,y,.317,.848,gold,.787,8)
   beam(b,[0,H-.431,z],[0,H+.341,z*.768],.83,walnut,.711,8)
  }
  for(let x of [W-4.696,W+4.696]){
   b.prism(x*s,.021,1.147,.26,Y+4.93,.389,copper)
   b.prism(x*s,.021,1.351,.089,Y+4.93,.094,gilt)
  }
  // Open face on the valley side, with diagonal ties along the sides.
  for(let i=0;i<6;i++){
   let y=9.126*i
   b.clad(skin.wood,s*11.27,y,0,1.036,.798,12.38,rust)
   beam(b,[s*11.29,y,-5.7],[s*11.29,y+9.146,5.7],.372,red,.387,6,skin.wood)
   beam(b,[s*11.29,y,5.7],[s*11.29,y+9.146,-5.7],.264,oak,.272,5,skin.wood)
   b.clad(skin.lattice,s*5.684,y,-6.24,10.477,9.194,.356,eaves,.937)
   beam(b,[s*1,y,-5.54],[s*10.97,y+9.18,-5.54],.476,oak,.471,5,skin.wood)
   b.prism(s*5.58,y,-5.687,11.1,.713,1.092,gold)
   if(i%2)b.lantern(s*11.249,y-.653,6.914,'#f5611c',2.332)
  }
  b.clad(skin.wood,0,Y-.79,s*6.376,25.433,.981,3.389,rust)
  b.prism(0,Y-.447,s*7.97,25.62,.223,.364,gold)
  b.clad(skin.wood,s*11.611,Y-.829,0,2.723,.874,16.51,oak)
  b.clad(skin.rail,s*6.935,Y+.229,-7.891,12.56,1.343,.302,copper,1.17)
  b.clad(skin.lintel,0,Y+5.018,s*6.298,25.576,1.283,1.148,eaves,1.73)
  b.prism(0,Y+4.916,s*6.237,26.21,.211,1.482,gold)
  b.roof(0,Y+6.252,7.73*s,28.332,5.313,1.872,jade,gold,false,.796)
  b.clad(skin.lintel,0,H+5.931,s*6.317,28.53,1.404,1.759,red,1.145)
  b.prism(0,H+7.174,s*6.881,29.976,.199,1.819,gold)
  windBell(b,s*14.31,H+4.532,8.413,2.263)
 }
 b.roof(0,H+7.291,0,33.08,20.751,5.886,eaves,gold,true,.683)
 for(let k of both)carved(b,[[k*10.343,H+12.977,0,.743],[k*12.466,H+14.5,0,.614],[k*13.183,H+16.714,0,.341],[k*12.372,H+17.231,0,.046]],copper,.428,8,4)
}

export function liftModels(make,id){
 if(id!==7)return
 make('liftCap',b=>{
  b.clad(skin.brick,0,-.14,0,.473,.53,.556,stone)
  b.clad(skin.wood,0,.33,0,.231,.747,.293,red)
  b.prism(0,.966,0,.326,.159,.338,walnut,1,1.19)
  b.prism(0,1.088,0,.481,.106,.477,gold)
  b.pole(0,0,1.166,.155,.211,eaves,.118,6)
  jewel(b,0,1.364,0,.133,.18,.132,gold,6,3)
 })
 make('liftHall',gearHouse)
 make('liftPine',b=>cloudBox(b,false))
 make('liftRed',b=>cloudBox(b,true))
 make('liftDrum',windingDrum)
 make('liftRopes',b=>{
  for(let s of both)b.pole(0,s*1.742,0,1,.102,'#c3844f',.102,6)
 })
 make('liftBay',bridgeBay)
 make('liftRest',wayStation)
}

// A smooth, reversible trip with a short wait for boarding. Travel
// limits are set by the two decks instead of by a camera-relative offset.
export function altitude(time){
 const cycle=mod(time+2.971,22.6)/11.3
 return smooth(min(cycle,2-cycle),.026,.974)*Y
}
function animate(o,p,yaw){
 const {at,model}=o,hook=new T.Object3D()
 function movable(name,offset){
  const asset=model[name],x=offset*cos(yaw)+p.x,z=-offset*sin(yaw)+p.z
  asset.animated=true
  at(name,{x,y:p.y,z},yaw)
  const entry=asset.data.at(-1)
  return (h,spin=0,stretch=1)=>{
   hook.position.set(x,p.y+h,z)
   hook.rotation.set(0,yaw,spin,'YXZ')
   hook.scale.set(1,stretch,1)
   hook.updateMatrix()
   entry.mat.copy(hook.matrix)
   entry.b.copy(asset.geo.boundingSphere).applyMatrix4(entry.mat)
  }
 }
 const left=movable('liftRed',-W),right=movable('liftPine',W)
 const ropeL=movable('liftRopes',-W),ropeR=movable('liftRopes',W)
 const drum=movable('liftDrum',0)
 function tick(r){
  let d=r?.me?mod(r.me.s,o.t.L):0
  if(r&&(d<8331||d>10110))return
  const h=altitude(r?.p?.fx===false?0:r?.t||0)
  left(h);right(Y-h)
  ropeL(h+7.525,0,H-h-7.525)
  ropeR(Y-h+7.525,0,H-Y+h-7.525)
  drum(H,-h/W)
 }
 tick(null)
 return tick
}

// A covered public gallery runs along the chord of the double bend.
// Tile ridges, purlins and the paired edge seats terminate at a bent
// every eight metres. The centre bay contains no walls.
function bridgeBay(b){
 b.clad(skin.wood,0,-.747,0,5.814,.792,8.04,oak)
 b.prism(0,-.093,0,5.989,.162,8.026,copper)
 for(let k of both){
  const x=k*2.48
  b.clad(skin.wood,x,-1.251,0,.613,.801,8.074,walnut)
  b.clad(skin.lintel,2.91*k,-.573,0,.167,.437,8.03,red,1.411)
  b.clad(skin.lattice,2.516*k,.213,0,.185,.966,7.982,red,1.539)
  b.prism(2.516*k,1.104,0,.222,.183,8.03,gold)
  for(let z of [-4,0]){
   b.pole(x,z,.048,3.98,.172,red,.15,6,skin.wood)
   b.prism(x,3.613,z,.644,.522,.753,eaves,1,1.26)
   b.prism(x,3.993,z,1.092,.193,1.123,gold)
   beam(b,[x,3.239,z],[x+1.29*k,4.048,z],.116,copper,.124,4)
  }
  b.clad(skin.lintel,2.606*k,4.011,0,.654,.523,8.021,eaves,1.631)
  b.prism(3.701*k,4.001,0,.163,.21,8.07,copper)
  for(let i=0;i<4;i++){
   const x=j=>k*3.768*(1-j/4),y=j=>4.177+.264*j+.054*j*j
   b.quad([x(i),y(i),-4.04],[x(i+1),y(i+1),-4.04],[x(i+1),y(i+1),4.04],[x(i),y(i),4.04],eaves,1.327,skin.tile,[0,i*.25,0,i*.25+.25,2,i*.25+.25,2,i*.25])
  }
 }
 b.prism(0,6.016,0,.253,.296,8.09,gold)
}
function wayStation(b){
 b.clad(skin.wood,0,-1.113,0,10.441,1.147,11.866,rust)
 for(let k of both){
  b.clad(skin.rail,k*4.813,.112,0,.326,1.221,10.34,red)
  for(let j of both){
   b.pole(k*4.2,4.69*j,-.718,7.571,.391,red,.321,7,skin.wood)
   b.prism(k*4.2,5.817,4.69*j,1.253,.721,1.244,jade,1,1.51)
   b.lantern(k*5.218,4.756,j*4.552,'#ea4d0e',1.784)
  }
  b.clad(skin.lintel,k*4.349,5.828,0,.657,.918,11.937,eaves,1.533)
  b.clad(skin.lintel,0,5.806,k*4.542,10.841,.874,.51,red,1.49)
  b.prism(k*4.311,6.578,0,.771,.272,12.4,gold)
 }
 b.roof(0,6.74,0,13.513,14.327,3.737,eaves,gold,true,.437)
 b.prism(0,9.279,0,5.433,2.392,6.017,red)
 for(let k of both)b.clad(skin.lattice,0,10.151,k*3.073,4.928,1.331,.175,gilt,1.322)
 b.roof(0,11.627,0,9.871,10.284,2.937,jade,gold,false,.168)
 jewel(b,0,14.78,0,.554,.811,.553,gold,8,6)
}

function gallery(o,A,B){
 const {at,t,terrain}=o
 const yaw=atan2(B.x-A.x,B.z-A.z)
 const length=hypot(B.x-A.x,B.z-A.z)
 const from=d=>({x:mix(A.x,B.x,d/length),y:A.y+Y,z:mix(A.z,B.z,d/length),heading:-yaw,right:cos(yaw),sin:-sin(yaw)})
 const tip=(d,x,y)=>xyz(local(from(d),x,y,0))
 const foot=[94,134,length]
 for(let d of foot){
  let p=from(d),h=p.y-terrain.at(p.x,p.z)
  for(let i of both)for(let k of both){
   const [x,,z]=tip(d+3.531*k,3.284*i,0)
   h=max(h,p.y-terrain.at(x,z))
  }
  at('liftRest',p,yaw,d===length?1.22:1)
  piece(o,'tramAbutment'+Math.floor(d),b=>{
   for(let k of both){
    const n=ceil(h/8.493)
    for(let j of both){
     const node=y=>tip(d+3.531*k,3.284*j,y)
     beam(b,node(-h-4.21),node(-.913),.664,walnut,.433,7,skin.wood)
     for(let i=0;i<n;i++)beam(b,node(-h*i/n),tip(d-3.531*k,3.284*j,-h*(i+1)/n),.368,red,.371,6,skin.wood)
    }
    for(let i=0;i<=n;i++)beam(b,tip(d+3.55*k,-3.672,-h*i/n-.82),tip(d+3.55*k,3.672,-h*i/n-.82),.451,oak,.41)
   }
  })
 }
 const steps=[10,94,134,length]
 for(let j=0;j<steps.length-1;j++){
  const a=steps[j],e=steps[j+1],D=e-a
  const N=Math.round(D/8)
  for(let i=0;i<N;i++){
   at('liftBay',from(a+(i+.5)*D/N),yaw,1,1,D/(N*8))
  }
  // The outer arch is lower on the uphill, near the second crossing.
  piece(o,'liftArch'+a,b=>{
   const rise=[19.771,7.741,11.53][j],panels=2*ceil(D/11.6)
   const y=u=>-2.272-((j===2&&u>.5)?4.881:rise)*(2*u-1)**2
   for(let k of both){
    for(let i=0;i<panels;i++){
     let u=i/panels,v=(i+1)/panels
     let x=k*2.128,d=a+D*u,q=a+D*v,h=y(u),g=y(v)
     const s=tip(d,x,h),z=tip(q,x,g)
     beam(b,s,z,.721,red,.734,6,skin.wood)
     beam(b,tip(d,x,h-.786),tip(q,x,g-.781),.123,gold,.123,5)
     beam(b,tip(d,x,-1.481),s,.367,walnut,.366,5)
     if(h< -4)beam(b,i<panels/2?s:z,tip(i<panels/2?q:d,x,-1.272),.267,oak,.275)
     if(k<0){
      beam(b,tip(d,-2.537,h+.091),tip(d,2.537,h+.091),.427,copper,.418)
      if(i%2===0&&(j!==2||u<.781))b.lantern(...tip(d,0,h-.983),'#d3391c',1.64)
     }
    }
   }
  })
 }
}
export function skyLift(o){
 const {t,at}=o,A=t.sample(9007,-46),B=t.sample(9231,-21)
 const yaw=-A.heading+PI*.5-.367
 A.y=t.sample(9007).y-5.694
 const pedestal=t.sample(9007,-47.284)
 o.summit(pedestal,21.63,A.y-5.417,3,yaw,.827)
 at('liftHall',A,yaw)
 ledge(o,A,yaw)
 gallery(o,A,B)
 return animate(o,A,yaw)
}

// The closer footholds have no shared base with the tower. Selectively
// leave a gap under the red deck from the low side of the bend.
function ledge(o,p,yaw){
 const {t,summit,at,terrain}=o
 for(let [s,x,w,h,j,scale,k=0,depth=.831] of [
  [8792,38,13,11,2,1.08,3],[8822,19,5,4,1,.847,4],[8869,27,10,13,3,1.621,5],
  [8871,53,22,42,3,1.4,3],[8884,67,24,67,0,1.643,1],
  [8895,26,9,9,1,1.17,3],[8905,46,16,32,2,1.227,5],
  [8913,72,31,58,0,2.17,2],[8936,27,10,5,2,.947,3],
  [8941,41,13,19,3,2.171,0],[8956,29,9,8,1,1.18,5],
  [8995,34,13,27,2,1.221,5],[9013,57,27,41,5,1.617,3],
  [9034,42,16,17,2,1.113,4],[9095,51,23,19,5,1.149,1],
  [9146,49,17,19,2,1.697,0],[9163,33,12,6,2,1.613,3],
  [9207,48,19,11,4,1.91,4],[9231,28,9,4,5,1.07,3],
  [9265,71,29,28,0,1.632,1],[9287,34,13,8,1,1.722,0],
  [9321,24,8,3,3,1.12,4],[9340,53,16,24,1,1.917,2],
  [8798,-32,11,8,2,1.427,3],[8827,-46,15,2,3,1.512,4],
  [8876,-29,9,1,3,1.04,3],[8903,-84,23,3,4,1.19,0],
  [8947,-34,11,7,1,1.432,4],[8960,-81,34,57,2,1.994,2],
  [8978,-66,22,42,0,1.87,0],[8988,-47,13,-6,3,1.113,5],
  [8998,-99,39,81,5,1.473,2],[9016,-110,36,98,2,1.678,3],
  [9025,-72,18,32,4,1.592,4],[9039,-63,21,62,0,1.93,1],
  [9053,-94,44,76,0,2.147,2],[9067,-44,19,43,1,1.331,5],
  [9084,-68,24,74,2,1.349,2],[9086,-34,13,9,4,1.071,5],
  [9104,-44,19,31,2,1.532,4],[9113,-88,36,75,3,1.629,3],
  [9130,-28,10,12,2,1.326,1],[9151,-73,28,63,1,1.911,2],
  [9157,-42,14,25,5,1.628,5],[9187,-48,17,9,3,1.322,3],
  [9236,-68,28,33,2,1.047,4],[9255,-41,13,9,0,1.361,3],
  [9276,-68,26,22,4,1.547,2],[9278,-25,7,5,2,1.032,5],
  [9311,-64,27,15,1,1.414,3],[9338,-31,11,4,3,1.261,0]
 ]){
  let q=t.sample(s,x)
  summit(q,w,t.sample(s).y+h,j,-q.heading+.46,depth,scale,k)
 }
 // A narrow stair leaves the boarding landing below the road. The slope
 // is determined by the two real heights and does not inherit road bank.
 const outlet={...p,heading:-yaw,right:cos(yaw),sin:-sin(yaw)}
 const q=local(outlet,0,.031,7.79),u=t.sample(8999,-15.41)
 u.y=terrain.at(u.x,u.z)+.613
 const D=hypot(u.x-q.x,u.z-q.z),X=(q.z-u.z)/D,Z=(u.x-q.x)/D
 function point(a,x,h=0){
  return [mix(q.x,u.x,a)+x*X,mix(q.y,u.y,a)+h,mix(q.z,u.z,a)+x*Z]
 }
 piece(o,'tramApproach',b=>{
  const n=ceil(max(abs(q.y-u.y)/.189,D/.812))
  for(let i=0;i<n;i++){
   let a=i/n,z=(i+1)/n,dh=(u.y-q.y)/n
   b.quad(point(a,-2.811,dh),point(z,-2.811),point(z,2.811),point(a,2.811,dh),stone,1.386,skin.wall)
   b.quad(point(a,-2.812,-.313),point(a,-2.812,dh),point(a,2.812,dh),point(a,2.812,-.313),slate)
  }
  for(let k of both){
   let dx=2.746*k
   beam(b,point(0,dx,-.288),point(1,dx,-.288),.421,oak,.449,7,skin.wood)
   for(let h of [.419,1.069])beam(b,point(0,dx,h),point(1,dx,h),.076,h>1?gold:red)
   for(let i=0;i<=9;i++){
    let foot=point(i/9,dx)
    let h=min(-.432,terrain.at(foot[0],foot[2])-foot[1]-1.18)
    beam(b,point(i/9,dx,h),point(i/9,dx,1.349),.167,red,.096,6,skin.wood)
    if(i%3===0)jewel(b,...point(i/9,dx,1.412),.201,.272,.201,gold,6,4)
   }
   const a=point(1,dx)
   b.pole(a[0],a[2],a[1]-.711,4.607,.171,walnut,.15,6,skin.wood)
   beam(b,point(1,dx-k*1.073,3.831),point(1,dx+k*.357,3.946),.076,oak)
   b.lantern(...point(1,dx-k*.952,3.033),'#f46929',1.513)
  }
  beam(b,point(1,-3.341,3.377),point(1,3.341,3.377),.212,red,.212,8)
 })
 const q0=t.sample(9043,-19.136)
 const seat=summit(q0,4.23,t.sample(9043).y+.45,3,-q0.heading)
 if(seat)inscription(o,seat,'步云',-1,4.72,8.25,'#ffca72','天',.717,'#795643')
}

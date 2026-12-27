import {PI,TAU,basic} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {clamp,smooth,mix,rng} from '../data.js'
import {beam,chain,relief,jewel,carved,ovalArc} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
import {moonWall} from './riverGarden.js'
import {songPaint,tileLayer,post} from './royalTile.js'
import {paintingSilk} from './paintingSilk.js'
import {waterWalk,kiosk} from './springCourt.js'
import {story,balcony,lintel} from '../gates.js'
import {piece} from './fabrication.js'
const {rim,gold,sun,wood,red,teal,mint,roof,blue,ink,rock,stone,stoneLip,paper,lantern,ebony}=songPaint
const {sin,cos,max,min,abs,pow,sqrt}=Math
const both=[-1,1],pearl='#e5c78f',washed='#bac3a7'
export const blindStations=[8151,8198,8245]
function galleryPortal(b,high){
 const w=12.911,y=14.96,d=5.076
 for(let k of both){
  const x=w*k
  b.clad(skin.brick,x,-33,0,4.943,33.217,12.641,rock)
  b.clad(skin.wall,x,-.917,0,5.236,.53,12.931,stone)
  b.prism(x,-.389,0,5.337,.647,13.013,stoneLip)
  for(let l of both){
   let z=d*l
   post(b,x,z,0,y,.473,wood)
   post(b,x+k*1.767,z,.141,y-2.145,.249,teal,1)
   b.clad(skin.wood,x+.813*k,y-2.936,z,4.731,.394,.472,wood)
   beam(b,[x,6.339,z],[x-3.26*k,12.547,z],.185,teal,.166,7,skin.wood)
   carved(b,[[x,7.361,z,.293],[x-k*.451,9.628,z,.234],[x-1.168*k,11.613,z,.36],[x-4.511*k,12.223,z,.114]],wood,.196,6)
   for(let i=0;i<2;i++){
    let h=i?8.221:9.137
    b.lantern(x-k*(1.311+i*.567),h,z+.566,lantern,i?.819:1.226)
    b.pole(x-k*(1.311+i*.567),z+.566,h+.451,y-h-.816,.036,wood,.043,6)
   }
  }
  b.clad(skin.lintel,x,13.071,0,.683,1.073,12.251,teal)
  b.prism(x,14.143,0,.711,.242,12.781,rim)
  for(let i=0;i<5;i++){
   let z=(i-2)*2.246
   b.prism(x,3.469,z,.173,8.764,.189,red)
   b.prism(x,12.328,z,.297,.751,.174,rim)
  }
  b.clad(skin.lattice,x+.684*k,1.142,0,.276,11.28,d*2,washed,.826)
  for(let h of [.31,2.171,6.482,10.839])b.clad(skin.wood,x+.387*k,h,0,.468,.389,10.24,teal)
 }
 for(let k of both){
  b.clad(skin.wood,0,12.283,k*d,28.67,.692,.629,teal)
  b.clad(skin.lintel,0,12.948,k*d,29.27,1.143,.584,wood)
  b.prism(0,12.271,k*d,29.683,.07,.889,rim)
  b.prism(0,14.096,k*d,29.69,.262,.894,ebony)
  for(let j=-6;j<=6;j++){
   let x=j*2.124
   lintel(b,songPaint,x,14.184,k*d,.734)
   b.prism(x,14.738,0,.191,.287,12.967,wood)
  }
  b.clad(skin.wood,0,y,k*5.021,31.517,.486,1.217,red)
  for(let j of [-1,1]){
   const x=10.341*j
   b.pole(x,0,11.418,3.456,.091,rim,.091,7)
   beam(b,[11.724*j,11.909,0],[9.367*j,11.909,0],.174,wood,.139,7)
   beam(b,[11.974*j,11.701,0],[11.974*j,13.374,k*d],.119,teal,.102,6)
  }
 }
 b.prism(0,13.474,0,25.114,.122,10.559,wood)
 b.prism(0,12.249,0,24.469,.224,.411,teal)
 tileLayer(b,0,y+.321,0,33.246,16.491,4.42,roof,.732)
 if(high){
  story(b,songPaint,0,17.831,0,22.749,8.091,6.037,'dusk')
  tileLayer(b,0,24.93,0,28.183,13.414,5.347,teal,.628,false)
 }
}
function windway(o){
 const wall=buildPart(o,'screenMoon',b=>moonWall(b,false))
 const eave=buildPart(o,'screenPortico',b=>galleryPortal(b,false))
 const highest=buildPart(o,'screenTower',b=>galleryPortal(b,true))
 const lean=buildPart(o,'screenPier',b=>{
  b.clad(skin.brick,0,-29,0,6.757,29.123,4,rock)
  b.clad(skin.wall,0,-1.181,0,6.891,.761,4.385,stone)
  b.prism(0,-.424,0,6.894,.536,4.52,stoneLip)
  b.prism(0,.056,1.721,6.846,.172,.364,teal)
  for(let x of [-2.861,2.861]){
   b.pole(x,1.704,.101,6.177,.177,wood,.161,8)
   b.pole(x,1.704,5.403,.244,.218,gold,.238,8)
   beam(b,[x,3.977,1.747],[x*.719,5.831,1.747],.119,wood,.092)
  }
  b.clad(skin.lintel,0,5.496,1.783,6.817,.62,.329,teal)
  b.prism(0,5.497,1.773,6.83,.087,.393,rim)
  for(let j=0;j<4;j++){
   let s=(j-1.5)*1.657
   b.prism(s,6.281,0,.214,.163,5.149,wood)
  }
  for(let k of both){
   b.quad([-3.393,6.469,k*2.611],[3.393,6.469,k*2.611],[3.393,7.561,0],[-3.393,7.561,0],roof,1.056,skin.tile)
   b.prism(0,6.357,k*2.578,6.826,.127,.172,red)
  }
  b.lantern(0,4.296,1.767,lantern,1.129)
 })
 const shutters=blindStations.map((s,i)=>{
  let p=o.t.sample(s)
  o.at(i===1?highest:eave,p,-p.heading)
  o.t.shelters.push({s,back:6.347,front:6.347,h:9.1})
  return paintingSilk(o,s,11.897,9.681,i)
 })
 for(let k of both){
  for(let i=0;i<2;i++){
   const s0=blindStations[i]
   let count=k>0?5:6
   const scale=34.74*(1-.043*k)/(6.77*count)
   for(let j=0;j<count;j++){
    let s=s0+6.249+34.61*(j+.5)/count
    let p=o.t.sample(s,k*13.497),yaw=-p.heading-k*.5*PI
    o.at(lean,p,yaw,scale,1,1)
    o.at(wall,local(p,k*.403,.073,0),yaw,scale*1.019,1.118,1)
    if(j%2===1){
     let q=local(p,-k*1.936,4.413,0)
     o.lights.push(q)
    }
   }
  }
 }
 return (time,eye,r)=>{for(let f of shutters)f(time,eye,r)}
}
function skyline(o){
 const R=rng(85478)
 const deck=buildPart(o,'highRecess',b=>{
  b.clad(skin.brick,0,-44,0,20.928,44.48,13.126,rock)
  b.clad(skin.wall,0,-1.53,0,21.416,.674,13.837,stone)
  b.prism(0,-.619,0,21.366,.686,13.281,stoneLip)
  for(let k of both){
   balcony(b,songPaint,0,.134,6.219*k,20.78)
   b.clad(skin.wood,0,.047,k*6.136,21.416,.503,.818,teal)
  }
  story(b,songPaint,0,.227,0,16.926,9.136,6.028,'dusk')
  story(b,songPaint,0,8.061,0,12.847,7.071,6.347,'dusk',false)
  tileLayer(b,0,14.971,0,19.256,11.296,4.273,teal,.617,false)
 },o.wood,352)
 const low=buildPart(o,'poolLotus',b=>kiosk(b))
 // The far side is deliberately broken. Long openings to the sunset
 // alternate with converging walks leading back to the fifth roof.
 for(let [j,k] of both.entries()){
  let sites=k<0?[[8108,49,4.3,1],[8167,61,8.1,0],[8234,54,5.6,1],[8289,39,6.1,0],[8337,57,10.1,0],[8396,42,8.1,1],[8436,33,2.1,0],[8496,37,3.1,1]]:
   [[8109,33,3.1,0],[8142,42,4.1,1],[8211,51,8.1,1],[8271,38,7.1,0],[8319,53,9.1,0],[8381,37,6.1,1],[8422,26,3.9,0],[8474,33,3.1,1]]
  const road=sites.map(([s,x,h])=>[s,x*k,h])
  waterWalk(o,'highWalk'+j,road,false)
  for(let [s,x,h,u] of sites){
   let p=o.t.sample(s,k*x);p.y=h
   const size=u?.931+R()*.136:1.145+R()*.517
   o.at(u?deck:low,p,-p.heading-k*PI*.5,size)
  }
 }
}
export function clearGallery(o){
 skyline(o)
 return windway(o)
}

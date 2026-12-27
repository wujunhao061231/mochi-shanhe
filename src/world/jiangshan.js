import {pineRig,pineRoof} from './pineSpans.js'
import {silkWater} from './brocadeFall.js'
import {fallenBlossom} from './loosePetals.js'
import {jadePass,pairedGates} from './jadeSpan.js'
import {openScroll} from './mistSpan.js'
import {sailKit,waterGate} from './windVessels.js'
import {bambooKit,riverTea} from './teaPath.js'
import {spoutModels,waterworks} from './springWorks.js'
import {galleryKit,buildGallery} from './blueGallery.js'
import {cragModels,longCliffs} from './azureLedge.js'
import {boatLinks,moor} from './linkedBoats.js'
import {flyingBay,yuBridge} from './cloudTimber.js'
import {hill} from './blueHills.js'
import {bankRock,windPine,leftTurn,valley} from './shore.js'
import {riparian,detailing} from './greenBank.js'
import {pond} from './lotus.js'
import {foamUnderKeel} from './boats.js'
import * as T from 'three'
import {basic,geom,canvas,texture,PI,TAU,color} from '../util.js'
import {clamp,mix,smooth,rng} from '../data.js'
import {skin} from '../craft.js'
import {beam,relief,chain,jewel} from './toolkit.js'

// Ordered clusters of folded blue hills. Their toes are broader than the
// ridges and turn pale in the spray. Each mass has its own angle of repose.
export function scrollModels(make,p,id){
 if(id!==0)return
 bankRock(make,id);windPine(make,id)
 riparian(make,id)
 flyingBay(make)
 boatLinks(make)
 cragModels(make)
 galleryKit(make)
 spoutModels(make)
 bambooKit(make)
 sailKit(make)
 pairedGates(make)
 pineRig(make)
 make('spurFrame',b=>{
  const oak='#70402b',ink='#3c2b23',rust='#8c3523'
  for(let k of [-1,1]){
   let x=k*4.387
   b.clad(skin.wood,x,-5.667,.09,.852,4.332,.861,oak)
   for(let t of [-1,1]){
    beam(b,[x,-5.118,0],[x,-1.27,t*5.017],.249,rust,.246,5,skin.wood)
    beam(b,[x,-2.941,0],[x,-1.222,t*3.678],.187,ink,.187,4,skin.wood)
    b.clad(skin.wood,x,-1.588,t*2.435,.443,.679,5.631,oak)
    let q=t*2.892
    b.prism(x,-2.143,q,.549,1.283,.435,oak)
    b.prism(x,-2.37,q,.714,.326,.584,ink)
   }
   b.clad(skin.rail,k*4.971,-1.682,0,.242,.826,8.878,ink)
   b.clad(skin.wood,k*5.429,-1.477,0,.37,.265,8.947,rust)
   for(let n=-2;n<=2;n++){
    b.prism(k*4.766,-1.007,n*2.134,2.431,.56,.367,ink)
    b.prism(k*4.766,-.559,n*2.134,2.803,.234,.634,oak)
    b.prism(k*6.136,-.562,n*2.134,.137,.234,.635,p.rim)
   }
   beam(b,[x*.81,-4.68,0],[k*5.831,-.591,0],.241,rust,.214,5)
   beam(b,[x,-5.37,0],[-x,-1.28,0],.151,ink,.149,4)
  }
  b.clad(skin.wood,0,-4.317,0,9.782,.449,.618,ink)
 })
 make('archedSill',b=>{
  const white='#cbbd9d',dark='#786a4c',red='#8f3520'
  for(let k of [-1,1]){
   let a=k*8.439
   for(let side of [-1,1]){
    let pt=(u,d)=>[a+side*.529,-7.115+5.872*Math.sin(PI*u)-d,(u-.5)*22.353]
    for(let j=0;j<15;j++){
     let u=j/15,v=(j+1)/15
     b.quad(pt(u,0),pt(v,0),pt(v,.846),pt(u,.846),white,1-.183*(j%2),skin.rock)
     let f=pt(u,0),h=pt(v,0)
     b.quad(f,h,[h[0],-1.131,h[2]],[f[0],-1.131,f[2]],dark,.712+.12*(j%2),skin.brick)
     if(side===1)b.quad(pt(u,.846),pt(v,.846),[a-.529,pt(v,.846)[1],pt(v,.846)[2]],[a-.529,pt(u,.846)[1],pt(u,.846)[2]],dark)
    }
   }
   for(let j=-3;j<=3;j++)b.clad(skin.wood,k*9.041,-1.48,j*3.153,3.713,.96,.481,red)
   b.clad(skin.wood,k*9.971,-1.092,0,.489,.624,22.412,red)
  }
 })
 for(let k=0;k<4;k++)make('spireJiang'+k,b=>hill(b,k))
}
const landform=[
 [122,-82,31,25,32],[189,-71,23,46,21],[260,-111,41,73,38],[344,-63,24,23,32],
 [556,-66,36,39,34],[716,-51,21,46,25],[868,-92,40,69,35],[961,-56,26,43,21],
 [995,79,32,52,38],[1046,54,19,35,17],[1155,64,31,38,24],[1213,48,21,45,23],
 [1250,63,36,68,32],[1352,62,29,54,29],[1447,52,21,35,24],[1604,68,17,36,26],
 [1701,47,19,29,18],[1796,85,39,68,37],[1902,108,51,69,53],[2055,75,28,26,26],
 [2391,-89,48,37,45],[2470,-61,23,21,25],[2582,54,23,32,22],[2721,63,24,31,19],
 [2895,57,28,19,24],[2956,74,35,32,33],[3002,89,39,79,44],[3039,79,36,63,34],[3089,68,32,29,36],
 [3153,-89,36,43,39],[3228,-65,29,35,29],[3282,-96,41,72,51],[3375,-84,41,73,39],[3463,-93,44,79,41],[3497,-64,31,39,26],
 [3603,-66,25,19,26],[3735,-117,52,68,49],[3840,-86,43,47,42],[3909,-89,49,88,46],[3973,-54,23,41,21],
 [4164,62,21,31,25],[4351,-99,37,49,32],[4439,-71,21,47,24],[4622,-59,23,39,26],
 [4694,-83,36,42,31],[4780,-76,35,77,36],[4820,-52,26,44,22],[4894,-72,26,39,31],
 [5312,93,43,58,45],[5393,73,38,47,39],[5628,71,29,41,26],[5913,-73,29,36,29],[6002,-63,27,17,22]
]
function rockGarden({t,terrain,at,clear,plants}){
 const R=rng(81624)
 const base=(s,dx,w,h,d,type=0,road=0,occasion=false)=>{
  let p=t.sample(s,dx,0,{},road),y=terrain.at(p.x,p.z)
  if(!clear.rim(p,Math.max(w,d)*1.328))return
  let z=-p.heading+R()*1.17
  p.y=Math.max(-6,y-h*.246-1)
  let tall=h+Math.min(9,Math.max(0,y-p.y))
  if(type===3)tall=Math.min(tall,1.732*w+1.117)
  else tall=Math.min(tall,2.59*w+2.72)
  if(type===3&&w<12||w<4.581){
   if(valley(s,dx))return
   let h0=Math.min(tall,w*(.588+.544*(.5+.5*Math.cos(s*.75))))
   p.y= Math.max(y,p.y)-.091*w
   at('qStone'+Math.abs(Math.floor(s*2.371)%4),p,z,w,h0,d)
   if(occasion&&w>4)at('arborPine2',{...p,y:p.y+.743*h0},z,w*.459,w*.463,w*.446)
   return
  }
  at('spireJiang'+type,p,z,w,tall,d)
  if(occasion){
   const offset=[.125,-.26,-.188,.092][type]*w
   const top={x:p.x+Math.cos(z)*offset,y:p.y+tall-.65,z:p.z-Math.sin(z)*offset}
   if(w>17&&R()<.186)at('pagoda',{...top,y:top.y-4.1},z,.617)
   else{
    const sz=(R()*6.1+4.4)*Math.min(1,w*.117)
    at(plants[R()<.769?0:5],top,-p.heading+R()*.348,sz*(R()>.5?1:-1),sz*.757,1)
   }
  }
 }
 for(let [s,dx,w,h,d] of landform){
  base(s,dx,w,h,d,(R()*3)|0,0,true)
  let e=Math.sign(dx)
  for(let j=0;j<4;j++){
   let a=R()*TAU,r=(R()*.51+1.18)*w
   let x=dx+Math.cos(a)*r,s0=s+Math.sin(a)*r
   const scale=Math.max(.113,Math.min(.562,(Math.abs(x)-14)/w*.74))
   base(s0,x,w*scale,h*(.184+R()*.54),d*scale,(R()*4)|0,0,j<2)
  }
 }
 for(let k of [-1,1])for(let s=14;s<t.L;){
  let spring=s>=2805&&s<4040
  let height=s>=685&&s<=2043||s>4270&&s<4820
  let cliff=spring&&(s<3162?k>0:k<0)||height&&Math.sin(.008*s)*k>.14
  if(cliff||R()<.338){
   let w=(R()*5+2.657)*(cliff?1:.797)
   let x=(14.62+1.247*w+R()*6.525)*k
   base(s,x,w,(cliff?8.21:2.1)+R()*w*(cliff?1.316:.781),.97*w,3,0,R()<.28)
  }
  s+=cliff?7+R()*8.64:18+R()*31.97
 }
}
function grove({t,at,terrain,clear}){
 const R=rng(2454)
 for(let [a,b,side,name,step] of [
  [456,831,-1,'lotusWillow',16],[650,842,1,'lotusWillow',13],[812,1429,1,'cloudPine',12],
  [949,1337,-1,'cloudPine',24],[1459,1781,1,'plum',13],[1539,1935,1,'lotusWillow',14.57],
  [2364,2840,-1,'plum',16],[2471,2731,1,'lotusWillow',16],
  [4085,4670,1,'cloudPine',11],[4222,4806,-1,'cloudPine',13],[5767,6084,-1,'plum',16],
  [5818,6154,1,'lotusWillow',17.36]
 ]){
  for(let s=a;s<b;s+=step*(.504+R()*.831)){
   let h=.61+R()*.738,dx=side*(16.4+R()*11.44)
   let p=t.sample(s,dx),y=terrain.at(p.x,p.z)
   if(y<-1.83||Math.abs(y-p.y)>13||!clear.rim(p,h*(name==='cloudPine'?10.77:8.271)))continue
   p.y=y-.419
   let rot=-p.heading+R()*TAU,w=h*(.882+.193*R()),tall=h*(.849+R()*.42)
   if(!valley(s,dx))at('tree_'+name,p,rot,w,tall,h)
  }
 }
}
export function riverScroll(opts){
 if(opts.t.id!==0)return
 rockGarden(opts)
 detailing(opts)
 leftTurn(opts)
 grove(opts)
 landingPlaces(opts)
 mountainWalk(opts)
 jadePass(opts)
 silkWater(opts)
 pineRoof(opts)
 yuBridge(opts)
 moor(opts)
 longCliffs(opts)
 buildGallery(opts)
 waterworks(opts)
 riverTea(opts)
 waterGate(opts)
 let {t,at,terrain,clear}=opts
 for(let args of [[140,363,-15],[342,603,10,1,1.64],[399,533,-10,1,1.81],[372,584,16,1,1.1],[1902,2047,-16],[2078,2387,-21],[3701,3909,16],[4502,4710,18],[5667,5898,16],[6101,6233,21]])pond(at,t,terrain,clear,...args)
 const cloud=openScroll(opts),blow=fallenBlossom(opts,[
  [302,525,1,1,1.1,1,2],[1161,1197,2,-1,3.64,.832],[1313,1528,2,0,2.417,.86],
  [1451,1711,0,1,3.617,.517],[2417,2611,0,-1,3.491,.428],[5837,5942,0,-1,2.817,.72]
 ])
 return (r,prefs)=>{cloud(r,prefs);blow(r,prefs)}
}

function landingPlaces({at,t,terrain,pack,clear,clock}){
 const wake=foamUnderKeel(pack,clock)
 const occupied=[]
 function site(s,x,a,k,name,y,lane=0){
  let p=t.sample(s,x,0,{},lane)
  let r=(name==='waterTower'?8.375:name==='landing'?7.511:name==='cloudRoom'?9.44:6.421)*k
  if(!clear.rim(p,r))return
  if(occupied.some(d=>Math.hypot(d.x-p.x,d.z-p.z)<r+d.r-.676))return
  let boat=name==='skiff'||name==='ferry'
  let h=terrain.at(p.x,p.z)
  if(boat&&h>-1.85)return
  if(y==='bank')y=Math.max(.66,h-.017)
  const yaw=-p.heading+a
  p.y=y
  occupied.push({...p,r})
  at(name,p,yaw,k)
  if(boat)at(wake,{...p,y:-1.964},yaw,5.287*k,1,1.277*k)
 }
 const buildings=[
  [104,-39,.428,1.72,'waterTower',.114],[182,42,.684,1.122,'cloudRoom',.144],
  [389,34,.341,1.022,'cloudRoom',.477,1],[529,34,-.61,.91,'waterTower',-.54,1],
  [1103,18,.531,.79,'waterTower','bank'],[1611,33,-1.363,.86,'cloudRoom','bank'],
  [1695,-39,1.171,1.09,'waterTower','bank'],[1764,-29,1.63,1.176,'cloudRoom','bank'],
  [1783,-29,1.63,1.176,'cloudRoom','bank'],[1804,-29,1.63,1.176,'cloudRoom','bank'],
  [1920,29,-.997,1.422,'waterTower','bank'],
  [2148,-31,1.01,.952,'cloudRoom',.32],[2341,26,-1.176,1.494,'waterTower',.671],
  [2458,-19,1.53,.772,'cloudRoom','bank'],[2690,29,-1.144,1.274,'cloudRoom','bank'],
  [3112,-22,1.524,1.06,'waterTower',4.813],[3287,-34,.681,.972,'cloudRoom',1.381],
  [3630,-32,.34,.957,'cloudRoom',1.781],[3821,35,.415,1.16,'waterTower',.83],
  [4186,-31,.73,.862,'waterTower','bank'],[4540,-27,1.277,1.485,'cloudRoom','bank'],
  [4734,36,-.241,.682,'waterTower','bank'],[5233,-41,.162,1.71,'waterTower',.918],
  [5550,32,-.792,1.162,'cloudRoom',1.271],[5967,33,.382,1.139,'waterTower','bank']
 ]
 for(let args of buildings)site(...args)
 for(let [s,k,a] of [[128,-1,1.484],[176,1,.794],[428,1,.16],[1762,-1,.876],[2146,-1,1.3],[2275,1,1.77],[5651,1,.99],[5826,-1,.61]]){
  let lane=s===428?1:0,w=lane?17:21.39
  site(s,k*w,a,1.14,'landing',-1.49,lane)
  site(s+14,k*(w-.4),a,1.127,'skiff',-2.124,lane)
 }
 const boats=[[90,23,.7,1.782],[187,-42,.39,1.368],[310,35,.36,1.421,1],[474,27,-.63,1.18,1],[548,19,.581,1.169,1],[1961,-48,.35,1.043],[2028,47,-.442,1.13],[2154,74,.426,1.44],[2291,-63,1.331,1.317],[2317,-83,.761,1.746],[3151,31,.41,1.014],[3484,29,.362,1.08],[3595,-25,-.521,1.276],[3706,31,.147,1.216]]
 const R=rng(8461)
 for(let i=0;i<26;i++)boats.push([5181+R()*516,(R()>.45?1:-1)*(27+R()*77),-.761+R()*2.28,.948+R()*1.631])
 for(let [s,x,a,k,l] of boats)site(s,x,a,k,R()<.259?'skiff':'ferry',-2.062,l)
}
function mountainWalk({at,t,terrain,clear}){
 let R=rng(81336)
 // Align the feet of the vaults with the survey points for the piers.
 for(let d=23.13;d<t.L;d+=22.26){
  if(!(d>5064&&d<5461||d>1890&&d<2427))continue
  let p=t.sample(d)
  if(terrain.below(p)||!clear.rim(p,p.width+2.45,0))continue
  at('archedSill',p,-p.heading,p.width*.1063,1,1,p.bank,p.pitch)
 }
 let f=t.forks[3]
 for(let d=18;d<f.len-18;d+=8.629){
  let s=f.s+d/f.scale,p=t.sample(s,0,0,{},f.id)
  if(s>4441&&s<5034||terrain.below(p)||!clear.rim(p,p.width+1.624,f.id))continue
  at('spurFrame',p,-p.heading,p.width/4.839,1,1,p.bank,p.pitch)
 }
 let count=0
 for(let [s,dx,h,r] of [
  [4471,-16,-2,6.82],[4518,-34,5,11.161],[4539,-22,7,7.528],[4557,25,-7,7.823],
  [4589,-28,-3,10.1],[4607,18,-1,5.66],[4647,-27,6,9.22],[4687,-17,1,5.11],
  [4712,27,-3,10.82],[4778,24,3,8.115],[4811,-31,7,12.13],[4842,19,6,7.169],[4887,24,1,7.2]
 ]){
  let p=t.sample(s,dx,0,{},4)
  let top=p.y+h,base=Math.max(-6,terrain.at(p.x,p.z)-4)
  if(!clear.rim(p,Math.max(8.55,r*1.38)))continue
  p.y=base
  const yaw=-p.heading+R()*.894
  at('spireJiang2',p,yaw,r,top-base,r*(.87+.31*R()))
  p.y=top-1.147
  p.x-=Math.cos(yaw)*r*.188;p.z+=Math.sin(yaw)*r*.188
  let x=R()*.617+.651
  p.y-=.71*x
  if(count%4!==2)at('tree_cloudPine',p,-p.heading+R()*1.277,Math.sign(dx)*x,x*(.65+R()*.729),x)
  let companion=t.sample(s-1.11,dx+Math.sign(dx)*2.841,0,{},4)
  companion.y=top-5.24
  at('spireJiang3',companion,yaw,r*.51,5.675,r*.459)
  if(count%3===0||count%4===2){
   companion.y=top-.434
   at('tree_cloudPine',companion,-p.heading+2.163,.534,.687,.418)
  }
  count++
  for(let k of [-1,1]){
   let q=t.sample(s+k*6.14,dx+k,0,{},4)
   q.y=base
   if(clear.rim(q,r*.941))at('spireJiang0',q,yaw,r*.577,(top-base)*(.554+R()*.406),r*.584)
  }
 }
}

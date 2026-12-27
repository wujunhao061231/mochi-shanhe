import {rng,clamp,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,relief,jewel,chain} from './toolkit.js'
const {cos,sin}=Math
const pair=[-1,1],silt='#bd733d',dusk='#874223',clay='#ad5b30',fawn='#dd9d56',wheat='#efd28e',shadow='#54291d',salt='#f6df94',wood='#69311c',wine='#8a251c',copper='#bf6e32',jade='#1c645c',red='#b1371d',white='#e4c597'
function bastion(b,roof){
 let w=roof?10.417:9.104,h=roof?12.992:18.474
 let R=rng(811+Number(roof))
 b.clad(skin.wall,0,-15,0,w*1.704,h+15,w*1.704,clay,.971,.582)
 for(let i=0;i<17;i++){
  let y=mix(-10.62,h-.461,i/17),l=(1.701-(15+y)/(h+15)*.71)*w
  b.prism(0,y,0,l+.12,.091+R()*.178,l+.14,i%5===3?dusk:silt)
 }
 for(let k of pair){
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
   let x=(j-2)*1.821,y=h-7+i*2.618,z=w*.5+.093*(h-y)
   b.prism(x,y,k*z,.297,.317,1.072,wood)
   b.prism(k*z,y,x,1.104,.317,.267,wood)
  }
  b.prism(0,h+.039,k*(w*.5-.577),w,1.014,1.191,clay)
  b.prism(k*(w*.5-.574),h+.043,0,1.266,.947,w,silt)
  for(let j=-2;j<=2;j++){
   let x=j*w*.206,H=.589+R()*.968
   b.clad(skin.wall,x,h+.892,k*(w*.5-.586),1.373,H,1.284,silt,.971,.813)
   if(R()>.26)b.prism(x,h+.92+H,k*(w*.5-.579),1.186,.127,1.021,fawn)
   if(j>-2&&j<2)b.clad(skin.wall,k*(w*.5-.532),h+.912,x,1.21,1.63-.238*j,1.316,silt,.911,.91)
  }
 }
 if(!roof){
  b.clad(skin.wall,1.474,h+.048,-.426,4.116,3.719,6.848,clay,.837,.687)
  b.prism(1.336,h+1.557,2.629,.932,1.641,.242,shadow)
 }else{
  b.clad(skin.plaster,0,h-.22,0,7.174,6.431,7.146,fawn)
  for(let j=-1;j<=1;j++)for(let k of pair){
   b.clad(skin.lattice,j*2.171,h+2.164,k*3.582,1.739,2.618,.141,shadow)
   b.clad(skin.lattice,k*3.587,h+2.164,j*2.217,.147,2.704,1.824,wood)
   b.prism(j*2.724,h+5.092,k*3.626,.297,.309,1.691,wood)
   b.prism(k*3.637,h+5.086,j*2.721,1.464,.326,.283,wood)
  }
  b.clad(skin.lintel,0,h+5.386,0,9.143,.711,9.407,jade)
  b.roof(0,h+6.12,0,11.052,11.043,3.128,'#39403a',dusk,false,.052)
 }
}
function outskirts(b,roof){
 let r=rng(4473+Number(roof))
 let h=roof?9.78:6.617
 b.clad(skin.wall,0,-15,0,22.616,h+15,7.413,clay,1,.922)
 for(let k of pair){
  b.prism(0,h-1.028,k*2.983,22,.241,1.397,dusk)
  b.prism(0,h-.614,k*2.983,22,.138,1.147,fawn)
  for(let j=-5;j<=5;j++){
   let H=(1.312+r()*.723)*(roof?1:.611+.47*Math.sin(j*.74))
   let x=j*1.894
   b.clad(skin.rock,x,h-.04,k*2.78,1.914,H,1.407,silt,.894,.958)
   if(j%2!==0||roof)b.prism(x,h+H-.086,k*2.78,1.439,.81,1.444,fawn,1,.871)
   if(j%2===0)b.prism(x,h-2.427,k*3.36,.652,.413,1.168,shadow)
  }
 }
}
function silkWayGate(b){
 const W=11.479,H=14.979,D=6.842,inner=6.296
 for(let k of pair){
  b.clad(skin.rock,k*18.209,-12,0,13.313,27.038,D*2,clay)
  b.clad(skin.wall,k*21.184,-9,0,13.711,30.853,20.118,silt,.964,.754)
  for(let j=0;j<7;j++){
   let y=2+j*2.93
   for(let i=-2;i<=2;i++)b.prism(k*21.241+i*2.251,y,9.079,.363,.364,2.511,wood)
  }
  for(let j=-2;j<=2;j++)for(let v of pair){
   b.clad(skin.wall,k*21.246+2.219*j,21.613,6.981*v,1.643,1.996,1.624,silt)
   b.clad(skin.wall,k*21.246+4.371*v,21.714,2.896*j,1.541,1.701,1.681,silt)
  }
  for(let j=-1;j<=1;j++)b.prism(k*21.128+j*3.099,14.413,8.978,1.021,2.611,.612,shadow)
  b.prism(k*21.206,20.447,8.129,11.936,.366,.416,dusk)
  for(let v of pair){
   b.prism(k*13.1,.21,D*v,2.284,11.623,.812,dusk)
   b.clad(skin.lintel,k*13.1,1.024,7.387,1.856,9.067,.226,jade)
  }
 }
 const ring=(i,d,z)=>[(W+d)*cos(i*PI/32),inner+(6.692+d)*sin(i*PI/32),z]
 for(let j=0;j<32;j++){
  for(let k of pair){
   const z=D*k,a=ring(j,0,z),v=ring(j+1,0,z)
   b.quad(a,v,[v[0],H,z],[a[0],H,z],clay,.89,skin.wall)
   for(let l=0;l<3;l++){
    let d=[0,.48,1.318,1.583],y=z+.177*k
    b.quad(ring(j,d[l],y),ring(j+1,d[l],y),ring(j+1,d[l+1],y),ring(j,d[l+1],y),l===1?fawn:dusk,.792+.171*(j%2),skin.rock)
   }
  }
  b.quad(ring(j,0,-D),ring(j+1,0,-D),ring(j+1,0,D),ring(j,0,D),dusk,.714,skin.rock,[0,0,.341,0,.341,4,0,4])
 }
 b.prism(0,H-.027,0,32.716,.517,D*2+.39,clay)
 for(let k of pair){
  let z=k*(D+.47)
  b.prism(0,H-.207,z,32,.497,.637,dusk)
  for(let i=-7;i<=7;i++){
   let x=i*2.03
   b.clad(skin.wall,x,H+.411,z*.887,1.337,1.712,1.061,fawn,.972,.878)
   b.prism(x,H+2.018,z*.884,1.326,.197,1.157,silt)
  }
 }
 for(let j=-2;j<=2;j++){
  for(let k of pair)b.pole(j*3.051,4.89*k,15.248,5.224,.271,red,.212,8)
 }
 b.prism(0,20.186,0,16.59,.588,11.753,dusk)
 b.clad(skin.lintel,0,19.367,5.26,16.942,.91,.777,jade)
 b.roof(0,20.719,0,21.525,15.479,3.459,'#445346',wood,false,.57)
}
function inn(b,i){
 let w=13.17+i*.776,h=4.619+i*1.761,d=9.182
 b.clad(skin.wall,0,-9,0,w,h+9,d,i?fawn:silt)
 for(let j=-3;j<=3;j++){
  b.prism(j*1.861,h-.478,d*.5,.293,.356,1.25,wood)
  if(j%2!==0)b.prism(1.822*j,h-2.238,d*.5,.888,1.226,.223,shadow)
 }
 b.prism(0,.167,d*.5,2.138,3.33,.531,wood)
 b.prism(0,h-.173,0,w+.426,.473,d+.612,clay)
 for(let k of pair){
  b.clad(skin.wall,k*(w*.5-.148),h+.156,0,.641,1.147,d+.227,fawn)
  b.clad(skin.wall,0,h+.146,d*.5*k,w+.327,.921,.642,silt)
  b.pole(k*5.21,7.973,-6,9.245,.113,wood,.123,6)
  b.pole(k*5.21,4.859,-6,9.985,.152,wood,.098,6)
 }
 let fabric=(u,v)=>[(u-.5)*10.913,4.01-.772*v-.46*sin(PI*v)+.051*sin(u*12.29),4.794+v*3.411]
 relief(b,fabric,11,4,(u,v)=>Math.round(u*11)%3?i?jade:'#943124':white,skin.cloth)
 for(let j=0;j<4;j++){
  let x=-4.294+2.83*j
  b.pole(x,5.886,.167,1.229,.662,j%2?clay:wood,.383,6,skin.wood)
  b.pole(x,5.886,.849,.121,.611,wheat,.521,7)
 }
}
export function postModels(make,p,id){
 if(id!==2)return
 make('sandHead',b=>bastion(b,false))
 make('ancientWatch',b=>bastion(b,true))
 make('rammedWall',b=>outskirts(b,true))
 make('crenelRuin',b=>outskirts(b,false))
 make('amberGate',silkWayGate)
 make('postLow',b=>inn(b,0))
 make('postUpper',b=>inn(b,1))
}

export function westernPass({at,t,clear,terrain}){
 if(t.id!==2)return
 const R=rng(18296)
 const main=3342.25,gate=t.sample(main)
 gate.y+=.157
 at('amberGate',gate,-gate.heading)
 t.shelters.push({s:main,back:7.39,front:7.39,h:10.654,route:0})
 for(let k of pair)for(let j=0;j<=3;j++){
  let p=t.sample(main,k*(38.09+j*19.218))
  if(!clear.rim(p,12.002))continue
  p.y=Math.max(gate.y-.44,terrain.at(p.x,p.z)-.271)
  at(j===2?'ancientWatch':'rammedWall',p,-gate.heading,1,j===2?1.318:1.241,1)
 }
 function sit(name,s,x,lane,k,r,dir=0,drop=0){
  if(!lane&&(s===732||s===1066||s>=795&&s<874))return
  let q=t.sample(s,x,0,{},lane)
  let H=terrain.at(q.x,q.z)
  q.y=H-.183-drop
  if(!clear.rim(q,k*r))return
  at(name,q,-q.heading-(x>0?1:-1)*PI*.5+dir,k)
 }
 for(let [s,k,a] of [[732,-1,1.719],[1066,-1,.839],[1894,1,.958],[2825,-1,1.29],[3068,-1,1.312],[3199,1,1.608],[3630,-1,.867],[3763,1,1.187],[4853,-1,.722],[5221,1,.744],[6149,-1,1.175],[6745,-1,.837],[7445,-1,.873],[7625,1,1.127]]){
  sit(s>2700&&s<3800?'ancientWatch':'sandHead',s,(32+R()*12)*k,0,a,10.43,.257*R(),s===1066?4.45:1.57)
 }
 for(let [s,k,len,dx] of [[795,-1,4,28],[2854,-1,6,34],[3034,1,4,23],[3371,-1,5,27],[3563,1,8,36],[5149,-1,4,42],[6639,-1,6,101],[7495,1,5,32]]){
  for(let j=0;j<len;j++){
   let p=s+19.273*j
   if(j===2&&R()<.337)continue
   sit(j===4&&len>6?'sandHead':p>=3050&&p<3686?'rammedWall':'crenelRuin',p,k*(dx+.728*R()),0,.917+R()*.108,11.733,0,.233+R()*1.486)
  }
 }
 // The caravans pass the shuttered shops, then the view opens onto the
 // roofs below the high road. No props on the vertical crossing itself.
 for(let [s,k,len,x,lane=0] of [[2788,1,7,22],[2864,-1,4,23],[3034,-1,3,23],[3118,1,9,25],[3271,-1,3,26],[3420,1,4,25],[3585,1,6,21],[3625,-1,9,24],[3091,-1,12,19,3],[3140,1,12,18,3],[3276,-1,6,18,3],[3334,1,8,17,3],[7469,-1,8,25]]){
  for(let j=0;j<len;j++){
   let p=s+16.31*j/(t.forks[lane-1]?.scale||1)
   if(j%5===3)continue
   sit(j%3?'postLow':'postUpper',p,k*(x+R()*2.679),lane,.911+R()*.151,10.791,(R()-.5)*.197)
  }
 }
 for(let [s,k,dx,h] of [[3131,1,37,1.212],[3213,-1,29,1.641],[3288,1,31,1.421],[3366,-1,22,1.386],[3404,1,23,1.294]]){
  sit('ancientWatch',s,k*dx,3,h,10.312,.138,1.51)
 }
}

import * as T from 'three'
import {throat} from '../airflow.js'
import {vault,lintel} from '../gates.js'
import {PI,TAU,canvas,texture,basic} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
import {inscription} from './inscribed.js'

const wood='#652e20',pillar='#933827',ebony='#302221',metal='#af7750',bronze='#987243'
const edge='#b4894d',dusk='#41352d',wall='#787b6c',flax='#c9b797',slate='#293330'
const tile='#25322f',gold='#e3bc72',glaze='#225347',shadow='#211d19'
function ridgeTip(b,k,x,y,z,m){
 let point=(dx,dy,w)=>[k*(x+dx*m),y+dy*m,z,m*w]
 carved(b,[point(-2.44,.091,.136),point(-1.24,.22,.154),point(-.46,.556,.237),
  point(-.009,1.12,.221),point(.116,1.73,.14),point(-.462,1.382,.126),point(-.59,1.276,.07)],slate,.16,6,3)
 carved(b,[point(-1.037,.05,.15),point(-.25,.21,.176),point(.307,.707,.147),point(.429,1.486,.032)],edge,.112,5,2)
 for(let j=0;j<4;j++)beam(b,point(-1.035+j*.27,.18,.04),point(-.71+j*.22,.983+j*.21,.04),.056,metal,.029)
 jewel(b,k*(x-.327*m),y+.747*m,z,.415*m,.21*m,.35*m,slate,8,4)
}
function parapet(b,x,y,z,w,h,k){
 let n=Math.ceil(w/1.77)
 for(let i=0;i<=n;i++){
  let X=x-w*.5+i*w/n
  b.prism(X,y,z,.17,h,.176,wood)
  b.pole(X,z,y+h,.07,.145,gold,.07,6)
 }
 for(let i=0;i<2;i++)b.prism(x,y+h*(i?.897:.221),z,w,.076,.126,i?pillar:wood)
 for(let j=0;j<n;j++){
  let x0=x-w*.5+(j+.5)*w/n
  b.clad(skin.rail,x0,y+.193*h,z,w/n-.11,h*.684,.079,k?glaze:bronze)
 }
}
// Flying eaves are raised at the four corners. The load is carried by
// a pair of cantilevers stepping out from each tapered post.
function hall(b,p,base,w,d,h,roof,storey){
 let count=storey===0?8:storey===1?6:4
 let top=base+h,half=w*.5,depth=d*.5
 const deck=1.73-storey*.261
 b.clad(skin.wood,0,base-.41,0,w+deck*2,.456,d+deck*2,wood)
 b.clad(skin.lintel,0,base-.276,0,w+deck*2+.146,.121,d+deck*2+.146,bronze)
 b.clad(skin.wood,0,top-.661,0,w+.346,.612,d+.41,wood)
 b.clad(skin.lintel,0,top-.814,0,w+.267,.318,d+.546,glaze)
 b.prism(0,base+.026,0,w-.74,h-.698,d-.781,shadow)
 for(let k of [-1,1]){
  for(let i=0;i<count;i++){
   let u=w/count,x=(i+.5)*u-half
   const framed=storey===0&&Math.abs(x)<3.88
   b.clad(framed?skin.wood:skin.screen,x,base+.184,k*(depth-.261),u-.261,h-1.133,.145,framed?wood:i%3===0?'#bc834c':'#d3b77e',.887)
   b.clad(skin.wood,x,base+.042,k*(depth-.147),u-.113,h*.223,.092,wood)
   if(!framed)for(let j=-2;j<=2;j++)b.prism(x+u*j*.138,base+.196,k*(depth-.099),.058,h-.893,.05,dusk)
  }
  for(let i=0;i<=count;i++){
   let x=(i/count-.5)*w,z=k*depth,end=Math.abs(x)>half-.07
   const size=storey?.364:.446
   const line=(u,r)=>[x*(1-.011*u),base+(h-.395+(end?.16:0))*u,z*(1-.023*u),size*r]
   chain(b,[line(0,1.05),line(.32,.99),line(.94,.89)],pillar,.421,9,skin.wood)
   b.pole(x,z,base,.364,size*1.214,slate,size*1.033,8,skin.wall)
   b.pole(x,z,base+.354,.111,size*1.048,edge)
   lintel(b,p,x*.989,top-1.016,k*(depth+.098),.782-storey*.089)
   for(let u of [-1,1])beam(b,[x,top-1.394,z],[x+u*.384,top-.156,z+k*(1.464-.124*storey)],.174,storey?wood:glaze,.156,4,skin.wood)
   b.prism(x,top-.311,z+k*1.12,.33,.348,2.024,wood)
   b.prism(x,top-.317,z+k*2.094,.263,.26,.057,edge)
  }
  for(let i=1;i<4;i++){
   let z=(i/4-.5)*d
   b.pole(k*half,z,base,h-.4,.39,pillar,.34,8,skin.wood)
   b.clad(skin.screen,k*(half-.144),base+.6,(i/4-.5)*d,d*.05,h-1.47,d*.22,metal)
   lintel(b,p,k*half,top-.97,z,.664)
  }
  parapet(b,0,base+.011,k*(depth+deck-.213),w+deck*2-.36,.966,storey)
  b.prism(k*(half+deck-.19),base+.192,0,.179,.682,d+deck*2-.392,wood)
  for(let a of [-1,1]){
   let x=a*(half+.078),z=k*(depth+.757)
   b.lantern(x,top-1.91,z,'#ce4224',.791-.122*storey)
   b.prism(x,top-1.666,z,.058,1.55,.058,ebony)
  }
 }
 let W=w+5.847-storey*.514,D=d+5.63-storey*.482,Q=storey===2?.681:.611
 b.roof(0,top,0,W,D,roof,tile,edge,true,Q)
 let y=top+roof
 b.clad(skin.lintel,0,y+.047,0,W*Q,.285,.372,slate)
 for(let a of [-1,1]){
  ridgeTip(b,a,W*Q*.5,y,0,storey===2?1.122:.796)
  for(let k of [-1,1]){
   const tip=(v,dh=0)=>[a*W*mix(1,Q,v)*.5,top+roof*(.49*v+.51*v*v+.32*(1-v)**1.7)+dh,k*D*.5*(1-v)]
   chain(b,Array.from({length:15},(_,j)=>tip(j/14,.115)),slate,.133,6)
   for(let j=0;j<5;j++){
    const v=.032+j*.061,[x,e,z]=tip(v,.137)
    b.pole(x,z,e,.362,.127,edge,.061,7)
    jewel(b,x+a*.058,e+.316,z+k*.087,.112,.168,.157,slate,5,3)
   }
   // The tapered purlins under the corner are visible through the arch.
   for(let j=1;j<6;j++){
    let u=.951-j*.062,delta=roof*.32*u**3
    beam(b,[a*half*u,top-.092,k*depth],[a*W*u*.5,top+delta-.166,k*(D*.5-.176)],.127,wood,.095,5,skin.wood)
   }
  }
 }
}
export function mountainPass(make,p,id){
 if(id!==6)return
 make('shuGate',b=>{
  const depth=15.721
  vault(b,{...p,stone:wall,rim:'#a39673',rock:'#49493c'},25.43,6.61,4.653,14.24,depth,43.68)
  for(let k of [-1,1]){
   b.clad(skin.brick,k*29.613,-19,0,16.4,33.282,depth-.093,wall,.932)
   b.clad(skin.wall,k*29.613,14.228,0,16.673,.483,depth+.367,slate)
   for(let j=0;j<9;j++){
    const x=k*(15.772+j*2.115)
    b.clad(skin.brick,x,14.719,6.895,1.483,1.24,.781,wall)
    b.clad(skin.wall,x,15.921,6.895,1.638,.288,.934,slate)
   }
   b.clad(skin.wood,12.541*k,-1.283,0,.56,8.616,14.126,'#542420')
   for(let j=0;j<10;j++){
    let z=-6.34+1.41*j
    b.prism(12.149*k,-1.4,z,.231,8.873,.123,dusk)
    for(let l=0;l<5;l++)jewel(b,k*12.176,.52+l*1.324,z+.682,.191,.131,.131,edge,6,3)
   }
   for(let j=0;j<4;j++)b.clad(skin.wood,k*12.08,.152+j*2.177,0,.142,.277,14.074,wood)
   for(let a of [-1,1]){
    b.clad(skin.brick,k*17.88,-8,a*(depth*.5+.448),3.88,22.166,1.191,wall)
    b.clad(skin.wall,k*17.88,14.071,a*(depth*.5+.464),4.08,.726,1.7,slate)
    b.lantern(k*14.876,7.231,9.047*a,'#e34924',1.492)
    beam(b,[k*14.876,8.11,9.047*a],[k*14.876,9.66,7.824*a],.104,ebony,.171)
   }
  }
  hall(b,p,15.164,26.599,11.741,4.548,3.17,0)
  hall(b,p,21.482,19.71,9.798,4.119,2.877,1)
  hall(b,p,27.31,14.029,7.636,3.782,4.039,2)
  for(let side of [-1,1]){
   b.clad(skin.wood,0,11.456,side*8.147,10.046,3.071,.767,wood)
   b.prism(0,11.586,side*8.495,9.791,2.835,.285,edge)
  }
 })
}

export function tablet(word){
 const g=canvas(1152,328),R=rng(51114),w=1152,h=328
 let ink=g.createLinearGradient(0,0,52,h)
 ink.addColorStop(0,'#281a15');ink.addColorStop(.19,'#493321');ink.addColorStop(.893,'#221e17');ink.addColorStop(1,'#574327')
 g.fillStyle=ink;g.fillRect(0,0,w,h)
 for(let i=0;i<1284;i++){
  g.fillStyle=R()>.46?'#311d1560':'#fad47913'
  g.fillRect(R()*w,R()*h,R()*411,.7+R()*1.38)
 }
 for(let i of [6,15,25]){
  g.strokeStyle=i===6?'#a58057':'#d0ad66'
  g.lineWidth=i===6?10:2.3;g.strokeRect(i,i,w-i*2,h-i*2)
 }
 g.fillStyle='#ba8541'
 for(let x of [44,w-44])for(let y of [46,h-46]){
  g.beginPath();g.arc(x,y,9,0,TAU);g.fill()
 }
 g.font='248px Brush,serif';g.textAlign='center';g.textBaseline='middle'
 g.shadowColor='#090707';g.shadowBlur=5;g.shadowOffsetY=12
 let paint=g.createLinearGradient(0,11,0,h)
 paint.addColorStop(0,'#c88947');paint.addColorStop(.31,'#fff5c4');paint.addColorStop(.76,'#edd083');paint.addColorStop(1,'#b37335')
 g.fillStyle=paint
 let chars=Array.from(word)
 chars.forEach((c,i)=>g.fillText(c,w*.5+(chars.length*.5-.5-i)*307,h*.5+8))
 g.shadowColor='transparent'
 for(let i=0;i<2136;i++){
  g.fillStyle=R()>.53?'#38211868':'#fff7dc36';g.fillRect(R()*w,R()*h,1+8*R()**3,1.9*R())
 }
 return texture(g.canvas,false,8)
}
function standard({at,pack,raceClock}){
 let g=canvas(448,752),R=rng(658104)
 const tail=new Path2D('M8 7 L438 7 L438 752 L342 665 283 708 221 629 173 704 108 665 8 752Z')
 g.clip(tail)
 g.fillStyle='#7c241d';g.fillRect(0,0,448,752)
 g.strokeStyle='#2a2f25';g.lineWidth=46;g.stroke(tail)
 g.strokeStyle='#dfbb61';g.lineWidth=8;g.stroke(tail)
 for(let i=0;i<1700;i++){
  g.fillStyle=R()<.387?'#dacab229':'#32191136'
  g.fillRect(R()*448,R()*752,R()*276,1.19)
 }
 for(let x of [28,420]){
  g.fillStyle='#efc078';g.fillRect(x-2,0,4,744)
  for(let j=0;j<14;j++){
   g.beginPath();g.arc(x,44+j*43,4,0,TAU);g.fill()
  }
 }
 g.beginPath();g.arc(224,302,148,0,TAU);g.fillStyle='#222f2d';g.fill()
 g.strokeStyle='#fad997';g.lineWidth=6;g.stroke()
 g.font='223px Brush,serif';g.fillStyle='#ffe09c';g.textAlign='center';g.textBaseline='middle';g.fillText('蜀',221,314)
 g.lineWidth=8
 g.stroke(new Path2D('M82 68H366L352 87H158M86 518L224 622L362 518M110 519L224 576L338 519'))
 const mat=basic('#fff',{map:texture(g.canvas,false,6),side:T.DoubleSide,alphaTest:.48,alphaToCoverage:true})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.jianBreeze=raceClock
  sh.vertexShader='attribute vec4 pads;uniform float jianBreeze;varying float stitch;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float s=1.-uv.y;
   float phase=dot(instanceMatrix[3].xz,vec2(.441,.186));
   float surge=.921+.059*sin(2.173*jianBreeze+.044*pads.x)+.02*sin(4.317*jianBreeze+.138*pads.x);
   float updraft=pads.y*surge;
   float gust=s*9.74+uv.x*2.613-(pads.y*5.46+3.538)*jianBreeze+phase;
   float a=sin(gust)+.51*sin(2.14*gust+3.07*uv.x);
   transformed.z+=(.213+.273*updraft)*s*a+.23*s*s+updraft*4.71*(.566*s+.434*s*s);
   transformed.x+=s*(.137*sin(gust*.65)+.256);
   transformed.y+=.166*s*s+.062*s*sin(gust*.879)+updraft*s*s*(2.981+.484*a);
   stitch=.78+.29*cos(gust)+.137*a;
  `)
  sh.fragmentShader='varying float stitch;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=stitch;')
 }
 mat.customProgramCacheKey=()=>'shu_standard'
 let geo=new T.PlaneGeometry(3.73,6.51,13,25)
 geo.translate(0,-3.255,0)
 let banner=pack.asset(geo,mat)
 if(__DEV__)banner.tag='shuBrocade'
 banner.reach=223;banner.contacts=true
 return (q,k=1,m=1,s=0)=>{
  let yaw=-q.heading+.295*k
  at('shuStaff',q,yaw,m)
  const head={x:q.x+.207*m*Math.sin(yaw),y:q.y+9.183*m,z:q.z+.207*m*Math.cos(yaw)}
  at(banner,head,yaw,m)
  banner.data.at(-1).pads=[s,throat(s),0,0]
 }
}
export function staff(make,id){
 if(id!==6)return
 make('shuStaff',b=>{
  b.pole(0,0,-.59,10.51,.165,wood,.104,9)
  beam(b,[-2.17,9.31,0],[2.17,9.31,0],.093,edge,.093,7)
  for(let k of [-1,1]){
   b.pole(k*1.97,0,8.14,1.13,.054,edge,.043,4)
   jewel(b,k*1.97,9.29,0,.143,.126,.13,gold,6,3)
   b.pole(k*1.97,0,7.928,.81,.158,'#a72e14',.027,8)
  }
  b.pole(0,0,9.897,.966,.246,edge,0,5)
  b.pole(0,0,8.931,.59,.212,slate,.139,8)
  b.pole(0,0,-1.3,1.96,.447,wall,.366,8,skin.brick)
 })
}

export function passCourt(o){
 const {t,at,pack,ridge}=o
 let seat=3337,center=t.sample(seat)
 at('shuGate',center,-center.heading)
 t.shelters.push({s:seat,back:8.29,front:8.29,h:10.982,route:0})
 o.flag=standard(o)
 for(let k of [-1,1]){
  let m=pack.asset(new T.PlaneGeometry(9.354,2.648),basic('#fff',{map:tablet(k>0?'剑门关':'天下险')}))
  m.reach=224
  at(m,local(center,0,13.018,k*8.657),-center.heading+(k>0?0:PI))
  for(let j=0;j<2;j++)o.flag({...local(center,k*(17.984+5.281*j),14.975,3.485-j*3.192),heading:center.heading},k,1.022-j*.116,seat)
  for(let j=0;j<3;j++){
   let v=local(center,k*(15.406+5.66*j),14.851,5.861)
   at('resident'+[0,1,2][j],v,-center.heading-k*.51,1.181)
  }
  for(let x of [14.87,-14.87])o.lights.push(local(center,x,7.251,9.124*k))
 }
 for(let a of [
 [3196,30,10,19,3],[3212,38,14,31,1],[3233,33,13,38,0],[3247,47,22,76,1],
 [3241,-32,11,31,3],[3257,-38,16,43,2],[3275,-38,16,65,0],[3294,-41,18,63,0],
 [3266,36,15,67,2],[3279,42,19,86,0],[3293,34,14,63,1],[3307,36,15,49,1],
 [3322,-37,14,56,2],[3338,-38,16,66,1],[3346,36,15,72,0],[3378,42,18,41,2],
 [3408,52,23,37,0]
 ])ridge.ridge(...a,0,4,1.667,.961)
 for(let [s,x,m] of [[3227,-15,1.078],[3257,-14.6,1.132],[3284,-14.4,1.223],[3305,-14.71,1.275],
 [3321,-15,1.33],[3296,16,1.184],[3359,15,1.232],[3375,15,.907],[3398,16,.914],[3424,16,.829]]){
  let q=t.sample(s,x),floor=o.terrain.at(q.x,q.z)
  o.flag({...q,y:floor},Math.sign(x),m,s)
 }
 const cut=t.sample(3203,16.714)
 inscription(o,{...cut,y:o.terrain.at(cut.x,cut.z)-.89},'蜀道',1,5.87,10.713,'#af311c','关',.827,'#929075')
}

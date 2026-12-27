// 晒架塘在下，置坯的木廊在上。青布只垂在架侧，两排干燥的素坯沿坡一级级升起。
// 木板各自保持水平，坡度差由下方杉木柱和斜撑消化。起跳点和落点不放横梁。
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {roof} from './firedBrick.js'
import {throwPot,blue,ebony,gold,pattern,body} from './ceramic.js'
import {porcelainLamp} from './boxWalk.js'
import {clayPond,support} from './dryingPond.js'
import {passages} from './passage.js'
const {sin,cos,max,abs}=Math
const pair=[-1,1],wood='#784334',grain='#ac673d',moss='#726842',pale='#d1b589',amber='#ffc885',night='#382f35'
const white='#e3ddcd',indigo='#183f68',ash='#788799',flax='#b58854',paper='#e7e0bd',gilt='#b17638'
function blank(b,x,y,z,k,i,fine=false){
 const n=i%3
 const color=n===0?'#d6e3e0':n===2?'#e4cdaf':'#dcdad2'
 const p=n===0?[[.38,0,ash],[.43,.087,color],[.848,.345],[1,.781,white],[.796,.917,color],[.551,1,ash],[.449,1,night],[.407,.837]]:
 n===1?[[.436,0,ash],[.51,.076,color],[.811,.24],[1,.446],[.91,.621,color],[.387,.857],[.326,1,white],[.216,1,ash],[.18,.871]]:
 [[.37,0,ash],[.456,.113,color],[.687,.177],[.891,.363,color],[1,.883,white],[.826,1,ash],[.664,.967,night],[.627,.773]]
 for(let row of p)row[2]??=color
 throwPot(b,x,y,z,k,k*[.927,1.894,1.487][n],p,fine?18:14)
}
export function valance(b,x,y,z,w,h,color=paper,mode=0){
 const point=(u,v)=>[x+w*(u-.5),y-h*v*(1-(mode?.037*Math.cos(4*TAU*u):.09*abs(u-.5))),z+.19*sin(u*17.93)+.19*v*v]
 for(let i=0;i<16;i++)for(let j=0;j<6;j++){
  let u=i/16,r=u+.0625,v=j/6,p=(j+1)/6
  b.quad(point(u,v),point(r,v),point(r,p),point(u,p),color,.978+.077*cos(u*17.93),29,[u,v,r,v,r,p,u,p])
 }
}
function drying(b,high){
 // 旧晒架用三角短撑。整列坯放在同一条狭木条板上，板头用草绳缚紧。
 const h=high?6.62:4.236
 for(let x of [-6.831,0,6.831]){
  for(let dir of pair){
   let z=dir*1.233
   b.pole(x,z,-.574,h+.622,.157,wood,.113,8,skin.wood)
   b.pole(x,z,-.69,.614,.263,night,.232,9)
   for(let y of [.726,h-.509])for(let k of [0,.051,.132])b.pole(x,z,y+k,.053,.164,flax,.173,8)
  }
  b.clad(skin.wood,x,h-.343,0,.293,.316,3.572,grain)
  for(let k of pair){
   beam(b,[x,h-1.941,k*1.193],[x,h-.312,-k*.231],.093,grain,.076,6,skin.wood)
   if(abs(x)>3)beam(b,[x,-.27,k*1.228],[x*.617,.889,k*1.228],.108,wood,.093,6,skin.wood)
  }
 }
 b.clad(skin.wood,0,-.553,0,14.416,.411,3.356,wood)
 for(let i=0;i<3;i++)b.clad(skin.wood,0,-.156,i*1.06-1.06,14.192,.153,1.027,grain)
 for(let j=0;j<(high?3:2);j++){
  let y=1.154+1.649*j
  b.clad(skin.wood,0,y-.377,0,14.194,.257,.653,wood)
  b.clad(skin.wood,0,y-.147,0,14.23,.147,1.743,'#c18c60')
  for(let u of pair){
   b.clad(skin.wood,0,y-.24,u*.873,14.133,.227,.124,wood)
   for(let x of [-6.718,6.718,0])beam(b,[x,y-.51,u*1.262],[x,y-.144,u*.493],.064,grain,.051,5)
  }
  const total=high?9:7,scale=high?.637:.738
  for(let i=0;i<total;i++){
   let t=(i+.5)/total
   blank(b,6.831*(t*2-1),y,0,scale,j+(high?0:1),false)
  }
 }
 if(high){
  b.clad(skin.wood,0,h-.239,1.547,14.367,.178,.242,ebony)
  b.clad(skin.wood,0,h-.251,-1.234,14.328,.232,.248,wood)
  for(let i of pair)valance(b,3.37*i,h-.161,1.549,6.59,1.303,i>0?'#396286':'#d6c994',1)
  for(let j=0;j<21;j++){
   const x=.668*j-6.68
   b.pole(x,0,h-.178,.332,.068,wood,.071,6)
   beam(b,[x,h+.127,-1.692],[x,h+.107,1.747],.113,'#ae844e',.094,6,skin.wood)
  }
  for(let i of pair)porcelainLamp(b,6.498*i,h-1.32,1.834,1.324,h-.204)
 }else{
  for(let i of pair){
   beam(b,[-6.824,h-.136,i*1.219],[6.822,h-.136,i*1.219],.092,grain,.083,6)
   for(let j of [-6.83,0,6.83])b.pole(j,i*1.243,h,.211,.129,gilt,.169,7)
  }
 }
}
function liftPost(b,k){
 const h=12.341
 b.clad(skin.wood,0,-.342,0,5.117,.316,4.931,wood)
 for(let v of pair)for(let w of pair){
  let x=1.945*v,z=1.679*w
  b.pole(x,z,-.527,h+.641,.363,wood,.247,10,skin.wood)
  b.clad(skin.wall,x,-1,z,.877,2.278,.868,'#524550')
  for(let j of [1.181,4.32,7.637,10.2,11.713]){
   b.pole(x,z,j,.21,.377,night,.377,9)
   b.pole(x,z,j+.177,.072,.386,flax,.39,10)
   b.pole(x,z,j+.242,.055,.376,gilt,.403,9)
  }
  beam(b,[x,2.296,z],[x*.163,4.988,z],.154,grain,.132,7,skin.wood)
  beam(b,[x,8.96,z],[x,11.721,-.37*z],.182,grain,.153,7,skin.wood)
  b.clad(skin.wood,x,11.815,0,.51,.338,5.458,wood)
 }
 for(let d of pair){
  b.clad(skin.wood,0,11.749,1.639*d,4.759,.438,.357,ebony)
  b.clad(skin.lintel,0,11.243,1.661*d,4.523,.551,.224,indigo)
  b.clad(skin.wood,0,7.493,1.672*d,4.622,.294,.247,wood)
  b.clad(skin.rail,0,7.727,1.65*d,4.633,.478,.279,blue)
  b.clad(skin.wood,0,4.06,1.665*d,4.788,.356,.266,ebony)
  b.clad(skin.wood,1.958*d,7.616,0,.219,.411,4.904,wood)
  valance(b,2.187*d,11.921,2.196,1.069,5.89,k?'#315375':'#c49250')
 }
 b.clad(skin.wood,0,7.373,0,4.851,.283,4.346,grain)
 b.clad(skin.wood,0,4.111,0,4.76,.244,4.173,wood)
 for(let x of pair)blank(b,x*1.078,4.357,0,.911,k+1,true)
 b.clad(skin.wood,0,11.673,2.84,1.124,.297,2.837,wood)
 porcelainLamp(b,0,10.186,2.974,2.271,11.873)
 roof(b,0,h-.264,0,6.713,6.314,2.197,.576,true)
}
export function dryingModels(make){
 for(let i=0;i<2;i++){
  make('ci_dryRack'+i,b=>drying(b,i))
  make('ci_rackPier'+i,b=>liftPost(b,i))
 }
 make('ci_stretch',b=>{
  for(let i of pair){
   b.clad(skin.wood,0,9.762,i*.29,18.429,.346,.177,grain)
   b.clad(skin.wood,0,9.287,i*.253,17.874,.293,.172,night)
   for(let k of pair)beam(b,[8.022*i,7.817,k*.27],[5.866*i,9.71,k*.27],.127,wood,.107,7,skin.wood)
  }
  for(let j=-4;j<=4;j++)b.clad(skin.wood,j*1.794,9.537,0,.142,.237,.842,wood)
  for(let i of pair){
   valance(b,i*4.521,9.611,0,6.818,1.441,'#426b81',1)
   porcelainLamp(b,i*5.644,8.011,.147,1.427,9.69)
  }
 })
}
export function dryingDeck(o){
 const {at}=o,f=passages(o,2),bed=clayPond(o)
 for(let dir of pair){
  for(let [s,d,k] of [[48,47,1],[81,91,0],[102,105,0],[119,117,1],[143,141,1],[170,166,0],[190,184,0],[208,202,0],[225,221,0],
   [306,313,0],[325,331,1],[344,352,1],[368,369,0],[422,411,0],[446,431,0],[469,454,1],[486,472,1],[513,492,0],[533,516,0],[553,543,0]]){
   const m=dir>0?s:d
   const q=f.verge(m,dir,2.748,14.598,3.513,.044)
   if(!q)continue
   // 板架下另有一层三角撑，不把柱子悬在坡外。
   f.reserve(q,14.345,3.614)
   support(o,q,0,bed(q))
   at('ci_dryRack'+k,q,q.theta)
   if(k)for(let v of pair)o.lightAt(q,q.theta,6.498*v,5.3,1.834)
  }
 }
 for(let d of [65,154,245,279,392,565]){
  const section=f.station(d)
  let tally=0
  for(let side of pair){
   const p=f.verge(d,side,4.783,6.613,6.109)
   if(!p)continue
   if(d===245||d===279)p.y=max(p.y,section.y+.261)
   f.reserve(p,5.661,5.674)
   support(o,p,1,bed(p))
   at('ci_rackPier'+Number(d>259),p,p.theta)
   o.lightAt(p,p.theta,0,10.186,2.974)
   tally++
  }
  if(tally===2&&d!==245&&d!==279)at('ci_stretch',section,-section.heading,1,1,1,section.bank)
 }
}

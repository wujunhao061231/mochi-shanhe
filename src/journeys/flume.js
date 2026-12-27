// 高槽引水，木叶兜水，尾水汇到青石槽，再从槽口分丝流到谷底。
// 槽底的最低点比轮缘多留 63 厘米。横撑只穿过轮子两端的空腔。
import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {stream} from '../world/runningWater.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {beside} from './yards.js'
import {roof} from './firedBrick.js'
import {valance} from './dryingDeck.js'
import {trip} from './tripWheel.js'
import {timber} from './ceramicMill.js'
import {lampion,throwPot,ink,body,pattern,ebony,blue,ash,gold} from './ceramic.js'
const deep='#283049',brown='#76452f',lacquer='#a94b2c',clip='#cd8d4d',reed='#d9ac65',pearl='#e6e0c4',wood='#573323',rust='#8d5032',stone='#66636b',edge='#93786b',cool='#529caa',shade='#344553'
const {sin,cos,abs,max,min,round,hypot}=Math,pair=[-1,1]
const {side,rad,axle}=timber,raceZ=trip.pivot
const water=-1.721,lip=-4.265,level=15.903,spill=25.778,back=-28.111
function channel(b){
 const z=(spill+back)/2,L=spill-back
 b.clad(skin.brick,0,-4.106,z,6.153,1.342,L,shade)
 b.prism(0,-2.793,z,5.818,water+2.793,L,cool,1,1,30)
 // 栏板内收，流到末端时留下一道青花瓷分水坎。
 for(let k of pair){
  b.clad(26,2.761*k,-3.516,z,.441,2.594,L,stone)
  b.clad(skin.wood,2.765*k,-1.053,z,.588,.186,L,brown)
  b.prism(2.89*k,-1.562,z,.353,.151,L,reed)
  for(let j=0;j<=15;j++){
   let q=mix(back+.386,spill-.386,j/15)
   b.clad(skin.wood,2.998*k,-4.265,q,.474,3.567,.394,rust)
   b.prism(2.991*k,-.748,q,.571,.158,.451,clip)
   b.prism(2.994*k,-2.841,q,.499,.128,.413,deep)
  }
  for(let j=0;j<5;j++){
   const q=-25.771+j*12.117
   b.clad(skin.wall,k*2.053,-7.391,q,1.624,3.473,3.14,ash)
   b.clad(skin.brick,k*2.053,-7.49,q,1.871,.415,3.384,stone)
   b.clad(skin.wall,k*2.053,-5.253,q,1.952,.733,3.642,stone)
   for(let m of pair)beam(b,[2.161*k,-6.526,q+m*.41],[2.535*k,-4.114,q+4.791*m],.274,brown,.246,6,skin.wood)
  }
 }
 b.clad(skin.wall,0,-3.44,back,5.96,2.328,.398,stone)
 b.clad(skin.wood,0,-2.484,spill,5.71,.587,.366,wood)
 for(let i=-3;i<=3;i++){
  b.clad(skin.wood,i*.731,-1.929,spill-.11,.146,.607,.653,rust)
  b.prism(i*.731,-1.361,spill-.11,.182,.086,.711,clip)
 }
}
function delivery(b){
 const start=back+1.513,island=back-1.51
 const y=z=>level+(lip-z)*.059
 const A=(x,z,h)=>[x,y(z)+h,z]
 // 顺坡架设的渡槽，床板、侧板和水面有同一纵坡。
 for(let j=0;j<6;j++){
  const a=mix(lip,start,j/6),z=mix(lip,start,(j+1)/6)
  for(let [x,h,u,v,col,slot] of [
   [-2.043,-.073,2.043,-.073,cool,30],[-2.17,-.684,2.17,-.684,wood,skin.wood],
   [-2.096,-.688,-2.096,.481,rust,skin.wood],[2.096,-.688,2.096,.481,brown,skin.wood]]){
   b.quad(A(x,a,h),A(u,a,v),A(u,z,v),A(x,z,h),col,1,slot,[0,0,1,0,1,1.33,0,1.33])
  }
  for(let k of pair){
   for(let [x,h,r,c] of [[2.13,.481,.166,clip],[2.156,-.096,.124,wood],[2.036,-.624,.186,brown]]){
    beam(b,A(x*k,a,h),A(x*k,z,h),r,c,r,6,skin.wood)
   }
   b.clad(skin.wood,k*2.197,y(a)-.791,a,.284,1.44,.366,wood)
   b.prism(k*2.197,y(a)+.253,a,.329,.089,.387,reed)
  }
  b.clad(skin.wood,0,y(a)-1.032,a,4.936,.377,.373,brown)
  if(j===0)b.clad(skin.wood,0,y(a)-.688,a,4.238,.489,.213,wood)
  if(j%2===1){
   for(let k of pair){
    const x=2.411*k
    b.pole(x,a,-3.874,y(a)+2.962,.387,wood,.291,8,skin.wood)
    b.pole(x,a,-3.284,4.281,.544,stone,.48,8,skin.wall)
    for(let h of [1,6.16,11.22,y(a)-2.24]){
     b.pole(x,a,h,.326,.41,clip,.411,8)
     for(let i=0;i<3;i++)b.pole(x,a,h+.053+.096*i,.032,.427,ebony,.42,8)
    }
    for(let m of pair)beam(b,[x,y(a)-4.133,a],[k*1.94,y(a)-1.104,a+m*3.52],.185,brown,.177,6,skin.wood)
    for(let h of [1.261,7.328]){
     beam(b,[x,h,a],[k*(-2.282),h+5.768,a],.153,rust,.151,6,skin.wood)
    }
   }
   b.clad(skin.wood,0,y(a)-1.572,a,5.581,.461,.735,rust)
   if(j>1)lampion(b,0,y(a)-2.641,a+.316,1.83)
  }
 }
 // 高处蓄水的小阁，水从开口过筛后沿槽下行。
 b.clad(26,0,-6.572,island,7.436,22.713,7.473,stone,1,.94)
 b.clad(skin.wall,0,15.872,island,7.773,1.106,7.866,ash)
 b.prism(0,16.852,island,7.184,.741,7.294,cool,1,1,30)
 for(let h of [-.641,4.518,10.021,15.638]){
  b.clad(skin.brick,0,h,island,7.628,.513,7.841,edge)
  b.prism(0,h+.438,island,7.857,.149,8.238,wood)
 }
 for(let k of pair){
  b.clad(skin.wood,k*3.673,16.894,island,.426,1.421,7.525,brown)
  b.clad(skin.wood,k*2.991,16.894,island+3.734,1.379,1.421,.321,brown)
  for(let j of pair){
   const x=k*3.363,z=island+j*3.476
   b.pole(x,z,-3.921,25.862,.488,wood,.328,8,skin.wood)
   b.pole(x,z,19.814,.341,.441,reed,.479,8)
   b.clad(skin.wood,x,20.172,z,1.49,.546,1.458,lacquer)
   b.prism(x,20.667,z,1.87,.19,1.873,reed)
   if(j>0){
    b.pole(x,z+1.072,18.793,1.932,.047,wood,.053,5)
    lampion(b,x,18.832,z+1.072,1.66)
   }
   for(let m=0;m<3;m++)beam(b,[k*3.327,1.267+m*5.073,z],[k*3.288,4.27+m*5.073,island],.192,brown,.171,6,skin.wood)
  }
  b.clad(skin.wood,0,20.902,island+3.498*k,8.866,.636,.679,wood)
 }
 b.clad(skin.wood,0,16.894,island-3.682,7.118,1.461,.42,brown)
 for(let j=-5;j<=5;j++)b.pole(.397*j,island+3.517,16.885,1.416,.044,rust,.071,6,skin.wood)
 b.clad(skin.wood,0,18.267,island+3.514,4.461,.183,.324,clip)
 for(let j of [-1,0,1])valance(b,1.823*j,20.891,island+3.854,1.71,1.371,j?body:ink)
 roof(b,0,21.618,island,10.946,10.117,2.745,.92,true)
}
export function waterRace(make){
 make('ci_millRun',channel)
 make('ci_flume',delivery)
}

// 同一束水分成整面水皮、两股较白的急湍、以及沿轮叶飞出的独立小水珠。
// 板叶吃水的那端朝下，尾端提水离槽。以木轴中心为系，所有 z 值朝赛道来向。
export function spillway(o,w){
 const {local,yaw,c}=w,k=c.dir
 const origin=local(side,0,0)
 const at=(x,y,z)=>local(side+x,y,z)
 const P=(x,y,z)=>{let p=at(x,y,z);return [p.x,p.y,p.z]}
 const f=stream(o,811542+c.id*392),{panel,beads,random:R}=f
 o.at('ci_millRun',origin,yaw,1)
 o.at('ci_flume',origin,yaw,1)
 for(let x of pair){
  o.lightAt(origin,yaw,x*3.363,18.832,back+3.038)
  const p=at(x*2.053,-7.321,-25.771)
  o.pad(p,yaw,2.117,4.067,'ci_wall')
 }
 for(let j=1;j<5;j++)for(let x of pair){
  let p=at(x*2.053,-7.321,-25.771+j*12.117)
  o.pad(p,yaw,1.86,3.293,'ci_wall')
 }
 const tower=at(0,-6.441,back-1.51)
 o.pad(tower,yaw,7.389,8.209,'ci_wall')
 for(let z of [-28.991,-19.693,-10.368,-2.392,6.486,14.891,22.639])o.free(at(0,1.476,z),6,true)
 const draw=(t,u,x=0,n=1.931,p=0)=>{
  let a=t*1.18
  return P(x+u*(n+.16*a),level-.072-4.915*a*a+p,lip-.16+3.338*a-.133*abs(u))
 }
 panel(draw,16,31,.882,1.013,'#a6ced1',1)
 for(let j=0;j<11;j++){
  let x=1.813*(2*j/10-1),width=.166+R()*.283
  panel((t,u)=>draw(t,u,x,width,.016+.054*sin(t*4.721+j)),3,24,.483+.366*R(),.771+.461*R(),j%2?'#d5f7e9':'#f2ede4')
 }
 const contact=r=>P(3.31*(r-.5),axle+4.547,raceZ-7.253)
 beads(contact,156,.891,'#ecfbeb',.891)
 beads(contact,18,.938,'#cae9e9',.197,1)
 // 一部分水绕着轮缘向下，依次离开木叶。
 for(let j=0;j<14;j++){
  const start=R()*1.71,shift=R()*3.391-1.632,r=rad+R()*.395
  panel((t,u)=>{
   let a=mix(-1.014,-2.98,t),q=r+.47*t*start
   return P(shift+u*(.327+.211*t),axle+cos(a)*q,raceZ+sin(a)*q)
  },3,17,.47+.256*R(),.424+R()*.243,'#d9ede6')
 }
 for(let dir of pair){
  let lower=r=>P(3.79*(r-.5),water+.036,raceZ+dir*(3.236+.327*sin(13.6*r)))
  beads(lower,73,.978,'#d5eddc',.821)
  beads(lower,12,1.041,'#e2f1ee',.2,1)
 }
 // 回水口通过分梳堰，末端的水流分成几缕落入下方浅池。
 const end=at(0,0,spill+6.392)
 const drop=max(3.42,end.y+water-o.depth(end)-.663)
 const tail=(u,t,x=0,n=2.641)=>P(x+n*u*(1+.093*t),water+.054-drop*t*t,spill-.262+6.71*t-.391*abs(u))
 panel((t,u)=>tail(u,t),13,27,.938,.63,'#b4e0dc',1)
 for(let j=-3;j<=3;j++){
  panel((t,u)=>tail(u,t,j*.74,.351),4,23,.737,.49+R()*.212,'#edfff1')
 }
 const last=r=>tail((r-.5)*1.861,1)
 beads(last,73,1.179,'#d5eded',.733)
 beads(last,24,1.776,'#daeae4',.158,1)
 f.seal()
 w.end=at(0,water-drop,spill+6.392)
}

import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {story,balcony,lintel} from '../gates.js'
import {bannerTex} from '../palette.js'
import {beam,chain,relief,carved,ovalArc,jewel} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
import {piece} from './fabrication.js'
import {gun,post,boatLateral,boatFirst,boatReach,pulse} from '../dragonRace.js'
import {mix,clamp,smooth,rng} from '../data.js'
const {sin,cos,max,min,pow,abs}=Math
const both=[-1,1]
const umber='#463326',rim='#e6aa4a',gold='#ffcf75',light='#ffedbd',lamp='#ff6d18',wine='#793421',rose='#d24725',ruby='#982819',copper='#a86039',green='#115b5a',blue='#12686d',jade='#50846e',night='#2b3036',brick='#887167',cream='#d3b07e',ink='#322224'
const style={rim,roof:'#246263',wood:wine,rock:brick,lantern:lamp}

function lakeDrum(b){
 b.clad(skin.brick,0,-7,0,4.573,7.349,5.056,brick)
 b.clad(skin.wood,0,.349,0,4.933,.481,5.465,wine)
 for(let k of both){
  for(let side of both){
   let x=k*1.462,z=1.532*side
   b.pole(x,z,.731,3.631,.141,green,.112,7)
   b.pole(x,z,3.744,.313,.176,gold,.129,7)
   beam(b,[x,.888,z],[0,2.193,z],.156,copper,.143,6)
   beam(b,[x,1.443,z],[x*1.241,3.588,z*.378],.126,wine,.149,6,skin.wood)
   b.lantern(x*1.373,1.879,1.674*side,lamp,.831)
  }
  b.clad(skin.wood,1.455*k,3.162,0,.398,.36,3.768,wine)
  b.clad(skin.rail,0,1.181,1.738*k,3.429,.444,.148,ruby)
 }
 const y=4.621,at=(u,r,d)=>[r*cos(u*TAU),y+r*sin(u*TAU),d]
 let slices=[[-1.068,2.041],[-.981,2.119],[-.869,2.306],[-.797,2.239],[-.626,2.225],[-.094,2.342],[.064,2.342],[.619,2.241],[.816,2.252],[.866,2.306],[1.004,2.139],[1.097,2.069]]
 for(let j=1;j<slices.length;j++){
  relief(b,(u,v)=>{
   let [d,r]=slices[j-(v<.5?1:0)];return at(u,r,d)
  },36,1,[rim,rim,ink,gold,ink,ruby,rose,ruby,ink,gold,ink,gold][j],skin.wood,u=>.867+.281*sin(u*TAU))
 }
 for(let k of both){
  let d=k>0?1.101:-1.071
  relief(b,(u,r)=>at(u,2.068*r,d),36,2,'#e6bf81',skin.drum)
  ovalArc(b,0,y,d+.011*k,1.811,1.811,wine,.023,0,TAU,43)
  ovalArc(b,0,y,d+.032*k,.566,.566,rose,.063,0,TAU,26)
  ovalArc(b,0,y,d+.031*k,1.649,1.649,copper,.028,0,TAU,36)
  for(let j=0;j<32;j++)jewel(b,...at(j/32,1.951,d+.05*k),.061,.061,.061,ink,5,3)
  for(let j=0;j<6;j++){
   let s=j/6,h=d+.047*k
   const wave=(f,r,w)=>[...at(s+f,r,h),w]
   carved(b,[wave(0,.667,.019),wave(.014,1.217,.109),wave(.033,1.462,.051),wave(.081,1.382,.124),wave(.091,1.127,.079),wave(.068,1.031,.064),wave(.061,1.194,.023)],wine,.083,4,2)
   carved(b,[wave(.063,.682,.064),wave(.13,.866,.112),wave(.142,1.34,.024)],ruby,.061,4,3)
  }
 }
 for(let k of both){
  beam(b,[k*2.369,-2.933,-2.078],[k*2.369,9.777,-2.078],.136,ruby,.112,7)
  for(let z of [1.489,4.412,8.127,9.76])b.pole(k*2.369,-2.078,z,.171,.169,gold,.147,7)
  b.pole(k*2.369,-2.078,9.907,.643,.23,rim,.013,6)
 }
}
function triumph(b,finish){
 // Open between the two drums to keep the second bend visible.
 for(let k of both){
  let x=14.021*k
  b.pole(x,-1.96,-7,19.963,.382,wine,.268,10,skin.wood)
  for(let y of [1.167,6.817,8.94,10.242,11.37,12.319])b.pole(x,-1.96,y,.312,.442,rim,.431,10)
  b.pole(x,-1.96,12.801,1.052,.454,green,.027,8)
  if(!finish)continue
  let X=12.451*k
  b.clad(skin.brick,X,-8,-1.928,1.743,9.423,2.936,brick)
  b.pole(X,-1.928,1.319,12.55,.387,ruby,.32,9)
  for(let y of [1.484,2.248,7.639,10.494,12.073,13.173])b.pole(X,-1.928,y,.163,.459,gold,.444,8)
  beam(b,[X,7.713,-1.932],[X-3.311*k,10.367,-1.932],.21,green,.197,7)
  carved(b,[[X,7.739,-1.174,.497],[X-1.281*k,9.781,-1.184,.291],[X-3.741*k,10.048,-1.214,.089]],rim)
  b.lantern(X-1.013*k,8.223,-.847,lamp,1.841)
  lintel(b,style,X,12.333,-1.921,1.427)
 }
 if(finish){
  b.clad(skin.wood,0,10.263,-1.941,29.32,.429,1.656,wine)
  b.clad(skin.lintel,0,10.672,-1.941,29.412,1.12,1.34,ruby)
  b.clad(skin.wood,0,11.786,-1.941,30.411,.429,1.833,green)
  b.prism(0,12.169,-1.941,30.664,.196,1.85,rim)
  for(let i of [-5,-3,0,3,5])lintel(b,style,i*2,12.343,-1.931,1.241)
  for(let k of both){
   b.clad(skin.wood,5.461*k,11.968,-1.95,.871,1.784,1.14,wine)
   b.roof(10.217*k,13.611,-1.961,11.822,5.563,2.145,green,rim,true,.681)
   b.lantern(k*9.747,9.069,-1.236,lamp,1.311)
   b.lantern(k*8.45,9.197,-1.236,lamp,.916)
   b.lantern(k*7.627,9.43,-1.236,lamp,.732)
  }
  b.roof(0,13.82,-1.959,16.981,6.718,3.337,green,rim,true,.761)
  b.roof(0,15.071,-1.961,15.437,6.203,3.564,'#1b4b4e',rim,true,.61)
  b.clad(skin.wood,0,9.68,-.987,12.947,3.125,.646,ink)
  b.prism(0,9.774,-.639,12.68,2.946,.247,rim)
 }
 // Plaited cords, woven tails and oil lamps on real hooks.
 for(let j=0;j<(finish?1:2);j++){
  const hang=u=>[(u-.5)*28.842,(finish?10.62:12.24)-(finish?2.497:3.623-j*.84)*sin(u*PI),j?-.116:-1.864+.374*sin(u*8.2)]
  chain(b,Array.from({length:61},(_,i)=>hang(i/60)),j?gold:wine,j?.026:.065,5)
  for(let i=1;i<22;i++){
   let u=i/22,[x,y,z]=hang(u)
   if(!j&&i%2){
    let size=i===11?1.757:i%4===1?1.123:.796
    b.pole(x,z,y-.62*size,.62*size,.032,rim,.036,5)
    b.lantern(x,y-.619*size,z,i%4===1?lamp:'#ffbb4a',size)
   }else if(!finish){
    let w=j?.383:.219,l=(i%3?.826:1.217)*(j?.776:1)
    relief(b,(v,f)=>[x+(f-.5)*w+.311*v*v,y-l*v,z+.13*v+.156*sin(v*PI)],4,2,i%3===1?gold:i%3?rose:green,skin.cloth)
   }
  }
 }
}
function passage(o,s,final){
 const p=o.t.sample(s),yaw=-p.heading
 const drum=buildPart(o,'drumCarved',lakeDrum)
 const gate=buildPart(o,'drumLintel'+final,b=>triumph(b,final))
 o.at(gate,p,yaw)
 for(let k of both){
  let at=local(p,k*14.021,0,0)
  o.at(drum,at,yaw-k*.192)
  o.lights.push(local(p,k*14.021,2.091,1.78))
 }
 o.lights.push(local(p,0,final?7.111:7.547,-1.548))
 if(!final)return
 const plaque=o.pack.asset(new T.PlaneGeometry(12.443,2.646),basic('#fff',{map:bannerTex('金明争标',o.P),side:T.DoubleSide}))
 o.at(plaque,local(p,0,11.283,-.474),yaw)
}


// Covered mooring sheds. A full-height stern flag clears the lintels on the
// inside curve, with the bow in the first bay before a stern emerges.
function sheds(o){
 const covered=buildPart(o,'waterShed',b=>{
  for(let k of both){
   b.clad(skin.brick,k*6.148,-6,0,1.167,7,12.11,brick)
   b.clad(skin.wood,k*6.179,.851,0,1.293,.353,12.149,wine)
   b.clad(skin.wood,k*6.074,7.941,0,.376,.861,12.19,ruby)
   for(let z of [-5.487,0,5.487]){
    b.pole(k*6.041,z,1.049,7.953,.258,wine,.237,8,skin.wood)
    b.pole(k*6.041,z,1.092,.278,.391,cream,.329,7)
    b.pole(k*6.041,z,6.644,.134,.302,rim,.306)
    beam(b,[k*5.99,5.791,z],[k*4.206,8.227,z],.161,ruby,.147,5)
    b.lantern(k*6.494,7.121,z,lamp,1.181)
   }
   for(let a of [-1,0,1,2]){
    let z=2.641*a-1.291
    b.clad(skin.lattice,k*6.221,1.739,z,.191,4.294,2.412,green,.79)
   }
   b.clad(skin.plaster,k*6.047,1.123,0,.104,6.31,12.085,wine)
   b.clad(skin.lintel,k*6.061,6.882,0,.434,.897,12.159,green)
   b.prism(0,8.132,k*5.242,13.392,.774,.477,green)
   b.prism(0,8.875,k*5.242,13.297,.096,.502,rim)
  }
  for(let j=0;j<9;j++)b.prism(0,8.946,(j-4)*1.481,14.123,.158,.313,ruby)
  b.prism(0,9.012,0,12.179,.183,11.68,wine)
 })
 for(let k of both)for(let [s0,n] of [[boatFirst-15,7],[boatFirst+boatReach-52,7]]){
  const start=s0-6.021,end=s0+(n-1)*11+6.021
  piece(o,'waterShedRoof'+k+'_'+s0,b=>{
   const roof=(u,f,side,rise=0)=>{
    let tip=abs(u*2-1)
    let d=mix(start-1.016,end+1.016,u)+5.034*f*(1-2*u)
    let v=pow(tip,18)
    let p=o.t.sample(d,k*boatLateral+side*(1-f)*7.971)
    return [p.x,10.203+3.429*f*(.482+.518*f)+.827*v*(1-f)**2+rise,p.z]
   }
   for(let l of both){
    const row=(v,h,c,r)=>chain(b,Array.from({length:67},(_,j)=>roof(j/66,v,l,h)),c,r,6)
    relief(b,(u,f)=>roof(u,f,l),72,9,(u,v)=>v<.193?green:night,skin.tile,(u,v)=>.742+.133*cos(u*14.178),1.137)
    row(0,-.039,rim,.107)
    row(.002,-.197,green,.14)
    row(.014,-.339,ruby,.073)
    row(.33,.04,green,.029)
    for(let i=0;i<=146;i++){
     let u=i/146
     chain(b,Array.from({length:6},(_,j)=>roof(u,j/5,l,.018)),i%3?night:green,i%3?.028:.053,4)
    }
    for(let u of [0,1]){
     chain(b,Array.from({length:11},(_,j)=>roof(u,j/10,l,.07)),green,.199,7)
     chain(b,Array.from({length:11},(_,j)=>roof(u,j/10,l,.216)),rim,.051,5)
     relief(b,(v,a)=>{
      let p=roof(u,v,l)
      let q=roof(u,v,-l)
      return p.map((value,i)=>mix(value,q[i],a*.5))
     },9,14,(v,a)=>v<.21?green:night,skin.tile)
    }
   }
   chain(b,Array.from({length:43},(_,i)=>roof(i/42,1,1,.177)),green,.272,7)
   chain(b,Array.from({length:43},(_,i)=>roof(i/42,1,1,.434)),rim,.054,5)
  })
  for(let i=0;i<n;i++){
   let s=s0+i*11
   let p=o.t.sample(s,k*boatLateral)
   p.y=-2.114
   o.at(covered,p,-p.heading,1,1.351,1.012-k*boatLateral*p.curve)
  }
 }
}
function watching(b,royal){
 let w=royal?29.353:23.711
 const end=w*.5
 const n=royal?8:6
 b.clad(skin.brick,0,-12,-3,w-2.694,12.146,6.871,brick)
 b.clad(skin.wood,0,-.541,0,w-.154,.45,12.73,ink)
 b.clad(skin.wood,0,-.131,0,w+.213,.158,13.114,ruby)
 b.prism(0,-.351,6.293,w+.117,.069,.214,rim)
 for(let i=0;i<=n;i++){
  let x=w*.958*(i/n-.5)
  b.clad(skin.brick,x,-6,5.239,1.14,4.021,1.342,brick)
  b.prism(x,-2.121,5.239,1.247,.236,1.489,cream,.89,.956)
  for(let d of both){
   let t=x+.298*d
   b.pole(t,5.328,-3.391,3.145,.244,wine,.223,8,skin.wood)
   for(let h of [-2.136,-1.833,-.873])b.pole(t,5.328,h,.112,.282,h>-.94?rim:ink,.28,8)
   beam(b,[x,-1.891,5.549],[x+d*1.996,-.426,5.763],.132,copper,.173,6,skin.wood)
  }
  beam(b,[x,-1.926,5.233],[x,-.478,6.459],.213,ruby,.133,6)
  b.prism(x,-.769,4.011,.542,.288,5.461,green)
 }
 if(royal){
  for(let i=0;i<7;i++){
   let z=-1.279+i*.675
   b.clad(skin.wall,end+.833,-4,z,2.371,4.172-i*.497,.691,brick)
   b.prism(end+.833,.121-i*.497,z,2.382,.142,.706,cream)
  }
  b.clad(skin.wood,end+.858,.062,-3.58,2.397,.218,4.261,wine)
  for(let k of both)b.pole(end+.861,-3.76+k*1.739,-6.51,6.837,.262,ink,.23,6)
 }
 b.clad(skin.wood,0,.013,0,w,.213,12.966,wine)
 balcony(b,style,0,.047,6.464,w)
 for(let j=0;j<3;j++){
  b.clad(skin.wood,0,.232+1.228*j,1.381-j*2.129,w-.263,1.233,2.793,wine)
  b.clad(skin.rail,0,.521+1.228*j,2.78-j*2.129,w-.191,.481,.139,j%2?rose:blue)
  b.prism(0,1.298+1.228*j,2.767-j*2.129,w-.053,.184,.347,rim)
 }
 b.clad(skin.wood,0,2.427,-4.985,w,1.482,2.924,wine)
 b.clad(skin.lattice,0,3.853,-5.874,w-.056,3.291,.243,jade)
 b.clad(skin.wood,0,7.131,-5.863,w,.236,.293,ruby)
 for(let i=-3;i<=3;i++){
  let x=(end-.433)*i/3
  b.pole(x,-5.49,.18,7.591,.232,ruby,.216,8,skin.wood)
  if(i===0||i%2===0)continue
  b.pole(x,4.571,.061,7.644,.237,wine,.174,8)
  lintel(b,style,x,6.963,4.57,.742)
  b.lantern(x,5.642,5.262,lamp,1.392)
  b.pole(x,5.282,6.227,1.249,.031,ink,.042,4)
 }
 for(let k of both){
  b.clad(skin.lintel,0,7.041,k*4.763,w,.727,.541,k>0?green:rose)
  b.prism(0,7.749,k*4.763,w+.445,.143,.613,rim)
  b.clad(skin.wood,k*(end-.494),7.624,0,.41,.415,12.921,wine)
 }
 if(royal){
  b.roof(0,7.928,0,w+3.592,16.278,4.05,green,rim,true,.58)
  story(b,style,0,10.471,0,w*.654,7.165,5.67,'dusk')
  for(let k of both)lintel(b,style,k*5.413,15.443,3.544,1.046)
  b.roof(0,16.958,0,w*.786,11.123,4.922,night,rim,true,.57)
 }else{
  // Scalloped linen canopies, the profile carried by ribs at the bays.
  const p=(u,v)=>[(u-.5)*(w+1.327),8.016+3.164*sin(v*PI)-.448*abs(sin(u*9*PI)),14.217*(v-.5)]
  relief(b,p,54,13,(u,v)=>v>.94||v<.084?rim:Math.ceil(u*18)%2?rose:ruby,skin.cloth)
  for(let i=0;i<=9;i++){
   let u=i/9
   chain(b,Array.from({length:13},(_,j)=>p(u,j/12)),i%2?rim:wine,.079,5)
   if(i<9)relief(b,(v,q)=>{
    let [x,y,z]=p((i+v)/9,1)
    return [x,y-q*(.361+.618*sin(v*PI)),z+q*.349]
   },8,2,(u,v)=>v>.71?rim:i%2?ruby:'#e57b2c',skin.cloth)
  }
 }
}
function bankSeats(o){
 const R=rng(553891)
 const tall=buildPart(o,'goldLakeStand',b=>watching(b,true))
 const small=buildPart(o,'goldLakeSpectators',b=>watching(b,false))
 const sets=[
  [-1,8728,38,1],[-1,8809,35,0],[-1,8864,36,0],
  [1,8869,34,1],[1,8905,36,0],[1,8945,39,0],
  [-1,8998,39,0],[1,9175,38,0],[1,9211,35,1],
  [1,9251,38,0],[1,9291,41,0],[-1,9291,43,1],
  [-1,9351,39,0],[-1,9421,41,1],[1,9496,39,0],
  [1,9526,41,0],[-1,9559,33,1],[-1,9597,34,0],
  [-1,9637,36,1],[1,9610,37,1],[1,9649,37,0],
  [1,9686,37,0],[-1,9688,34,0]
 ]
 for(let [k,s,x,high] of sets){
  let p=o.t.sample(s,k*x),yaw=-p.heading-k*PI*.5
  p.y=.643+R()*1.164+(high?.681:0)
  o.at(high?tall:small,p,yaw)
  for(let row=-1;row<3;row++){
   let total=high?16:12
   for(let i=0;i<total;i++){
    if(R()<(row<0?.52:.293))continue
    const off=(i-(total-1)/2)*1.695+(R()-.5)*.77
    if(row===-1&&high&&abs(abs(off)-4.59)<1)continue
    let a=local(p,-k*((row<0?4.191:1.547-row*2.129)+(R()-.5)*.92),.232+1.228*(1+row),k*off)
    let type=R()
    const style=type<.11?2:type<.173?5:[0,1,3,4][i%4]
    o.at('resident'+style,a,yaw+(R()-.5)*.874,.81+.412*R())
   }
  }
 }
}
export function kingfisher(o){
 passage(o,gun,false)
 passage(o,post,true)
 bankSeats(o)
 sheds(o)
}

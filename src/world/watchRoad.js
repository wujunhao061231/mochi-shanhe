import {PI,TAU} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {festivalPole} from './songSilk.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {story,balcony,lintel} from '../gates.js'
import {beam,chain,relief,carved,jewel,ovalArc} from './toolkit.js'
import {songPaint as p,caisson,post,tileLayer,overhead} from './royalTile.js'
import {buildPart,coord} from './movingPart.js'
import {piece} from './fabrication.js'

const {rim,gold,sun,wood,red,teal,mint,roof,blue,ink,rock,stone,stoneLip,paper,lantern,ebony}=p
const {sin,cos,max,min,abs,pow,ceil}=Math
const both=[-1,1],clay='#98776c',grey='#856969',darkTile='#303a46',cinnabar='#9f3020',ashlar='#9f8c7c',white='#d9c1a3'

// Projecting galleries leave a clear vaulted opening below the wall.
// Start the shelf at the outer stone course and thicken its projecting lip.
function rampart(o){
 const {t}=o
 for(let k of both)for(let [start,end] of [[6516,6612],[6612,6690],[6690,6789],[6789,6886]]){
  piece(o,'guardWalk'+k+'_'+start,b=>{
   let n=ceil((end-start)/2.807)
   let vp=(i,w,h)=>{
    let s=mix(start,end,i/n),r=t.sample(s)
    const x=k*(r.width+w)
    return coord(local(r,x,h+k*r.width*r.bank,0))
   }
   for(let i=0;i<n;i++){
    const strip=(u,v,a,c,light=1,slot=skin.brick,repeat=1.21)=>{
     const q=(j,a)=>vp(i+j,...a)
     b.quad(q(u,a[0]),q(v,a[0]),q(v,a[1]),q(u,a[1]),c,light,slot,[0,0,(v-u)*.791,0,(v-u)*.791,repeat,0,repeat])
    }
    strip(0,1,[[-.256,-.092],[3.87,-.092]],stone,.87,skin.wall)
    strip(0,1,[[3.87,-.092],[3.87,-.413]],ashlar)
    strip(0,1,[[3.87,-.413],[.021,-1.647]],grey,.758)
    strip(0,1,[[3.79,.791],[3.79,-.093]],stone)
    strip(0,1,[[3.16,.791],[3.16,-.124]],ashlar,.911)
    strip(0,1,[[3,.739],[3.91,.739]],stoneLip,.938,skin.wall)
    strip(0,1,[[3,.791],[3,.574]],rock)
    strip(0,1,[[3.916,.791],[3.916,.574]],rock)
    for(let [u,v] of [[0,.314],[.433,.706]]){
     strip(u,v,[[3.79,.753],[3.79,1.986]],clay)
     strip(u,v,[[3.16,.749],[3.16,1.986]],i%3===1?stone:ashlar,.93)
     for(let a of [u,v]){
      b.quad(vp(i+a,3.16,.759),vp(i+a,3.79,.759),vp(i+a,3.79,1.986),vp(i+a,3.16,1.986),rock,.903,skin.brick)
     }
    }
    strip(-.018,.727,[[3.064,2.121],[3.914,2.121]],white,1,skin.wall)
    strip(-.018,.727,[[3.064,2.121],[3.064,1.929]],ashlar)
    strip(-.018,.727,[[3.914,2.121],[3.914,1.929]],ashlar)
    for(let a of [-.018,.727]){
     b.quad(vp(i+a,3.064,2.121),vp(i+a,3.914,2.121),vp(i+a,3.914,1.929),vp(i+a,3.064,1.929),stone,.92,skin.brick)
    }
    let q=(u,h)=>vp(i+.381,u,h)
    beam(b,q(.207,-1.681),q(3.896,-.465),.146,ebony,.221,5,skin.wood)
    beam(b,q(3.814,-.48),q(4.133,-.388),.279,rim,.253,6)
    if(i===0||i===n-1){
     const s=i?i+1:0
     b.quad(vp(s,.051,-1.43),vp(s,3.879,-.42),vp(s,3.879,-.082),vp(s,.051,-.082),rock,.9,skin.wall)
    }
   }
  })
 }
}

function citadel(b){
 // A two-tier gatehouse framed by receding rafters. Space below the
 // timber deck belongs to the upper race, space below the stone arch
 // to the low, homeward stretch.
 const w=11.833,h=11.406,depth=7.276
 for(let side of both){
  let x=side*w
  b.clad(skin.brick,side*12.886,-2.133,0,4.893,3.659,16.55,grey)
  b.clad(skin.wall,side*12.93,1.443,0,5.044,.347,16.629,stoneLip)
  for(let j=-2;j<=2;j++){
   let z=depth*j*.5
   post(b,x,z,1.71,h,.582,red)
   b.pole(x+side*2.616,z,1.742,h-1.688,.371,ebony,.33,8,skin.wood)
   for(let d=0;d<2;d++){
    let y=h-1.241+.736*d
    b.clad(skin.wood,x+side*1.05,y,z,7.393,.517,.536,d?teal:red)
    b.prism(x+side*1.15,y+.438,z,7.519,.087,.601,rim)
   }
   if(j>-2&&j<2)continue
   let fx=x+side*2.711,fz=z*1.184
   beam(b,[fx,h+.22,fz],[fx,h-3.315,fz],.063,ebony,.063,5)
   b.lantern(fx,h-3.593,fz,lantern,2.751)
  }
  for(let j=0;j<4;j++){
   let z=(j-1.5)*depth*.5
   let slot=j===1||j===2
   b.clad(skin.lattice,x+.233*side,2.041,z,.204,h-3.462,depth*.5-.34,slot?paper:teal,1.099)
   b.clad(skin.wood,x-.081*side,1.851,z,.41,1.919,depth*.5-.421,wood)
   for(let y of [3.697,8.368,9.235]){
    b.clad(skin.wood,x-.284*side,y,z,.251,.433,depth*.5-.108,teal)
    b.prism(x-.337*side,y+.315,z,.257,.066,depth*.5-.108,gold)
   }
   for(let i=-1;i<=1;i++)b.prism(x-.173*side,3.972,z+i*.79,.261,4.667,.127,red)
  }
  let z=side*(depth+.713)
  b.clad(skin.lintel,0,h-.837,z,31.27,.858,1.758,red,1.148)
  b.prism(0,h-.946,z,31.33,.165,1.942,rim)
  for(let i of [-2,-1,1,2]){
   let x=i*5.264,fz=side*8.765
   beam(b,[x,h,fz],[x,h-2.711,fz],.039,ebony,.041,6)
   b.lantern(x,h-2.323,fz,i%2?lantern:red,i%2?1.441:2.318)
  }
 }
 overhead(b,h,w,depth,4,red)
 caisson(b,h-.471,6.477,teal,12)
 tileLayer(b,0,h+.474,0,36.132,21.792,3.794,darkTile,.667)
 story(b,p,0,h+2.007,0,24.17,12.29,5.788,'dusk',true)
 for(let k of both){
  let z=k*7.717
  balcony(b,p,0,h+1.118,z,29.722,k)
  for(let i=-4;i<=4;i++){
   let x=i*3.134
   post(b,x,z*.891,h+1.101,h+7.824,.299,cinnabar,1)
   lintel(b,p,x,h+6.917,z*.915,.913)
  }
 }
 tileLayer(b,0,h+7.707,0,31.15,18.394,5.433,roof,.58)
}
function sideTurret(b){
 b.clad(skin.brick,0,-27,0,10.47,27.279,10.47,grey,.91,.923)
 for(let [y,d,w,c] of [[-2.116,.66,10.214,rock],[-1.511,.521,10.453,teal],[-1.018,.424,10.172,ashlar],[-.62,.82,10.911,stone],[-.121,.397,11.172,stoneLip]]){
  b.clad(skin.wall,0,y,0,w,d,w,c)
 }
 for(let k of both)for(let j=-1;j<=1;j++){
  post(b,k*3.884,j*3.917,.116,6.544,.294,red)
  if(j===0)post(b,0,k*3.917,.116,6.544,.31,red)
 }
 for(let k of both){
  balcony(b,p,0,.29,k*4.511,9.588,k)
  for(let u of both){
   b.lantern(u*3.466,4.796,k*4.692,lantern,1.518)
   for(let j of [.327,1.029])b.prism(k*4.597,j,u*2.225,.289,.19,4.494,j<1?wood:rim)
  }
 }
 tileLayer(b,0,6.191,0,14.101,14.101,3.902,roof,.331,false)
 story(b,p,0,7.639,0,7.78,6.938,4.028,'dusk',true)
 tileLayer(b,0,11.614,0,11.934,11.517,4.221,darkTile,.307,false)
}
export function watchRoad(o){
 if(o.t.id!==1)return
 const {t,at}=o
 rampart(o)
 const high=buildPart(o,'floodGateUpper',citadel)
 const watch=buildPart(o,'gateTurret',sideTurret)
 const q=t.sample(6704)
 at(high,q,-q.heading)
 t.shelters.push({s:6704,back:8.8,front:8.8,h:9.23,route:0})
 for(let k of both){
  for(let v of [-10.528,-5.264,5.264,10.528])o.lights.push(local(q,v,9.083,k*8.765))
  for(let [s,scale] of (k>0?[[6550,.856],[6652,.921],[6831,1.048]]:[[6550,.856],[6763,1.048],[6861,.804]])){
   let atS=t.sample(s,(t.sample(s).width+(4.84*scale)+1.617)*k)
   at(watch,atS,-atS.heading+k*PI*.5,scale,1,scale)
  }
  for(let [j,s] of [6524,6531,6581,6588,6595,6620,6671,6681,6722,6732,6742,6783,6790,6810,6878].entries()){
   let p=t.sample(s,k*(t.sample(s).width+(s>=6610&&s<6772?4.27:1.842)))
   let wind=PI*.5-p.heading
   festivalPole(o,p,k>0?min(1.981,wind-.117):max(1.981,wind+.117),j<6?0:j<11?1:0,.879+.164*sin(j*1.164)**2)
  }
 }
}


// The garden approach is a thin, open frame against the sky. The three
// bays sit on little stone landings, without walls obscuring the lake.
function scarletFrame(b){
 const span=10.829
 for(let k of both){
  const outer=span+9.311
  const mid=(span+outer)*.5
  b.clad(skin.brick,mid*k,-13.571,0,12.157,13.854,8.169,stone)
  b.clad(skin.wall,mid*k,.174,0,12.262,.274,8.72,stoneLip)
  for(let z of [-3.713,3.713])balcony(b,p,mid*k,.382,z,11.82)
  for(let [index,m] of [span,outer].entries()){
   let x=k*m,h=index?12.023:16.738,r=index?.482:.617
   b.pole(x,0,.317,.974,r*1.952,rock,r*1.646,8,skin.wall)
   b.pole(x,0,1.264,.417,r*1.711,stoneLip,r*1.338,8)
   b.pole(x,0,1.623,h-1.455,r,red,r*.867,14,skin.wood)
   for(let y of [1.689,2.437,4.691,6.861,h-3.576,h-.816]){
    b.pole(x,0,y,.19,r*1.093,ebony,r*1.114,12)
    b.pole(x,0,y+.149,.071,r*1.133,rim,r*1.143,12)
   }
   for(let s of both){
    beam(b,[x,.531,s*2.706],[x,4.685,s*.086],.332,wood,.266,8,skin.wood)
    beam(b,[x,1.427,s*2.104],[x,3.561,s*2.231],.227,teal,.174,8)
    beam(b,[x,3.391,s*2.207],[x,4.121,s*.237],.191,teal,.168,8)
   }
   for(let [y,m,d,c] of [[h-.316,1.492,.471,teal],[h+.048,1.911,.212,gold],[h+.25,1.486,.213,wood]]){
    b.pole(x,0,y,d,r*m,c,r*(m+.197),10)
   }
   jewel(b,x,h+.92,0,r*1.276,.597,r*1.273,rim,11,7)
   b.pole(x,0,h+1.249,.927,.385,gold,.017,9)
  }
  for(let [u,v,h] of [[mid*k,10.074,7.418],[mid*k,9.122,6.668]]){
   b.clad(skin.lintel,u,h,0,v,.597,.631,h>7?teal:red,1.148)
   b.prism(u,h+.584,0,v+.11,.12,.693,rim)
  }
  tileLayer(b,k*mid,8.4,0,12.779,5.477,1.916,blue,.628,false)
  for(let j=-1;j<=1;j++){
   let x=k*mid+j*3.04
   lintel(b,p,x,7.773,0,1)
   b.lantern(x,5.566,0,lantern,2.136)
  }
  for(let j of both){
   let d=k*j
   const a=k*span
   for(let i=0;i<3;i++){
    let t=1-i*.239
    carved(b,[[a,5.647+i*.66,j*.331,.521*t],[a-k*1.591*t,6.521+i*.648,j*.382,.511*t],[a-k*2.178*t,7.946+i*.194,j*.382,.526*t],[a-k*4.232*t,8.603,j*.312,.163]],i===1?gold:teal,.264,9,4)
   }
   for(let i=1;i<=4;i++){
    let x=a+k*(.221+i*.654),y=11.551+.693*sin(i*.586)
    beam(b,[a,y-.976,j*.389],[x,y,j*.429],.198,teal,.091,5)
    jewel(b,x,y+.029,j*.43,.319,.272,.166,rim,6,4)
   }
  }
  b.clad(skin.wood,k*8.291,10.456,0,6.035,.93,1.062,wood)
  for(let j=-1;j<=1;j++){
   let x=k*(7.541+j*1.772)
   b.pole(x,1.139,8.953,.561,.391,red,.281,8)
   jewel(b,x,9.71,1.147,.433,.577,.247,gold,8,6)
  }
 }
 for(let [y,h,w,c,slot] of [[8.426,.517,23.924,teal,skin.lintel],[8.916,.254,24.167,rim,skin.wall],[10.661,.693,23.361,teal,skin.lintel],[11.209,.517,23.071,red,skin.wood]]){
  b.clad(slot,0,y,0,w,h,1.637,c,1.16)
 }
 b.clad(skin.wood,0,8.624,.945,10.517,2.684,1.295,ebony)
 b.prism(0,8.793,1.58,9.921,2.331,.219,rim)
 for(let k of both)for(let j=0;j<3;j++){
  let x=(1.331+3.512*j)*k
  lintel(b,p,x,11.624,0,1.416)
  if(j>0)b.lantern(x,7.462,.252,lantern,1.379)
 }
 tileLayer(b,0,12.759,0,21.016,7.328,3.057,roof,.714)
}
export function orchardGate(o){
 if(o.t.id!==1)return
 const s=o.stations[3],q=o.t.sample(s)
 o.at(buildPart(o,'paintedFrame',scarletFrame),q,-q.heading)
 for(let k of both)for(let x of [4.843,8.355,15.485])o.lights.push(local(q,k*x,x<9?7.462:5.566,.341))
}


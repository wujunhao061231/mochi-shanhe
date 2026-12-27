import * as T from 'three'
import {turntables} from '../petalWheel.js'
import {barnSwallow} from './barnSwallow.js'
import {clearGallery} from './clearGallery.js'
import {springCourt} from './springCourt.js'
import {petalRun} from './petalRun.js'
import {waterEngine} from './waterEngine.js'
import {spinningFace} from './petalFace.js'
export function fiveHalls(o){
 if(o.t.id!==1)return
 springCourt(o)
 waterPalace.forEach((q,i)=>royalHall(o,q,i))
 const curtains=clearGallery(o),birds=barnSwallow(o)
 const faces=turntables.flatMap(w=>[spinningFace(o,w),waterEngine(o,w),petalRun(o,w)])
 return (race,eye,prefs)=>{
  if(!race)return
  let time=race.t
  curtains(time,eye,race)
  birds(time,eye,race)
  for(let f of faces)f(time,eye,race,prefs)
 }
}

import {TAU,PI,basic,canvas,texture} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {rng,clamp,mix,smooth} from '../data.js'
import {story,lintel,balcony} from '../gates.js'
import {beam,chain,relief,jewel,carved,ovalArc} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
import {tileLayer,post,caisson,overhead,songPaint} from './royalTile.js'
import {piece} from './fabrication.js'
import {bannerTex} from '../palette.js'
const {sin,cos,pow,min,max,sqrt,abs}=Math
const {rim,gold,sun,wood,red,teal,mint,roof,blue,ink,rock,stone,stoneLip,paper,lantern,ebony}=songPaint
const both=[-1,1]
const waterPalace=[
 // station, half clear span, half depth, head room, bays, colour
 [7784,16.814,17.871,13.948,5,teal,'莲华水榭'],
 [8028,20.66,29.473,16.917,8,blue,'双鲤朝阳'],
 [8354,14.83,20.917,14.751,6,red,'流霞映水']
]
function plaque(o,p,y,z,name,w=9.13){
 const mat=basic('#fff',{map:bannerTex(name,o.P),side:T.DoubleSide})
 let plate=o.pack.asset(new T.PlaneGeometry(w,w*.213),mat)
 o.at(plate,local(p,0,y,z),-p.heading)
}
function platform(b,x,top,z,w,d,foot=6){
 b.clad(skin.brick,x,-32,z,w*.942,top+31.63,d*.983,rock)
 b.clad(skin.wall,x,top-.694,z,w*.987,.332,d,stone)
 b.prism(x,top-.347,z,w,.369,d+.223,stoneLip)
 for(let j=0;j<=foot;j++){
  let f=(j/foot-.5)*d*.927
  for(let k of both){
   let d=x+k*w*.448
   b.clad(skin.wall,d,top-8.742,z+f,1.061,8.356,1.023,stone)
   b.prism(d,top-1.379,z+f,1.17,.339,1.176,stoneLip)
  }
 }
}
function lanternCluster(b,x,y,z,size,colour=lantern){
 let dir=x>=0?1:-1
 b.clad(skin.wood,x,y,z,.327,.321,2.614,red)
 for(let n=-1;n<=1;n++){
  const a=size*(n?.616:1),m=1.917*a+size*.357
  b.pole(x,z+n*1.125,y-m,m,.028,ink,.029,5)
  b.lantern(x,y-m,z+1.125*n,n?colour:'#ffaa32',a)
  for(let j=-1;j<=1;j++){
   let h=y-m-.624*a
   carved(b,[[x,h,z+1.125*n,.038],[x-.11*dir,h-.431*a,z+1.125*n+.073*j,.043],[x-.229*dir,h-1.164*a,z+1.125*n+.131*j,.012]],j?red:rim,.028,4,2)
  }
 }
}
function royalHall(o,config,index){
 const [s,w,d,h,n,c,label]=config
 const p=o.t.sample(s)
 const width=2*w,length=2*d,range=2*d/n,extra=index===1?8.783:6.419
 const span=w+extra
 const aperture=buildPart(o,'waterPalace'+index,b=>{
  // Main load-bearing frame. Its plinth stays well outside the surveyed
  // wall at both ends of the curved carriageway under the roof.
  for(let k of both){
   platform(b,(w+extra*.467)*k,-.564,0,extra+1.733,length+2.246,n)
   const f=k*w,outer=k*span
   for(let j=0;j<=n;j++){
    let z=range*(j-.5*n)
    post(b,f,z,-.557,h,.671,index===1?'#a3301d':red)
    post(b,outer,z,-.497,h-1.25,.42,wood,1)
    const end=j===0||j===n
    b.clad(skin.wood,f+extra*.53*k,h-1.548,z,extra+4.391,.411,.412,wood)
    if(end||j%2!==0){
     let x=k*(w-1.126)
     lanternCluster(b,x,h-1.016,z,end?1.964:1.626)
    }
    if(j===n)continue
    const m=z+range*.5,across=outer+.269*k
    b.clad(skin.wood,outer,-.376,m,.361,.417,range,wood)
    b.clad(skin.rail,outer,.041,m,.253,1.076,range,c)
    b.prism(outer,1.081,m,.344,.113,range,rim)
    if(index===1&&j!==3&&j!==4||index===0&&j%2===0||index===2&&j%3===0){
     let px=outer-.236*k
     b.clad(skin.wood,outer,1.191,m,.237,h-3.652,range,ebony)
     for(let a=-1;a<=1;a++){
      b.clad(skin.lattice,px,1.578,m+a*range/3,.148,h-5.418,range*.287,a===0?'#ffc681':paper)
      b.prism(px-k*.132,h*.58,m+a*range/3,.131,.239,range*.32,red)
     }
    }
    b.clad(skin.lintel,outer,h-4.016,m,.448,1.25,range,teal)
    b.clad(skin.wood,outer,h-2.843,m,.531,.182,range,red)
    b.prism(outer,h-4.037,m,.51,.137,range,rim)
    b.prism(outer,h-2.652,m,.76,1.741,range,wood)
    b.prism(f,h-1.831,m,.674,.709,range,red)
    b.clad(skin.lintel,f,h-2.119,m,.696,.521,range,teal)
    b.clad(skin.wood,f+extra*.521*k,h-.286,m,extra+.262,.473,range,wood)
   }
   // Paired eave beams curl up into broad prow-like brackets.
   for(let l of both){
    const z=d*l
    const e=(m,up)=>[k*m,h+up,z+l*.534]
    carved(b,[[...e(w,-.361),.178],[...e(w+3.641,.197),.339],[...e(w+extra,1.061),.427],[...e(w+extra+2.524,2.03),.132]],c,.261,7)
    carved(b,[e(w,-.185),e(w+4.419,.576),e(w+extra,1.486),e(w+extra+2.569,2.261)],gold,.086,6)
    for(let j=1;j<=2;j++)b.lantern(k*(span-j*1.917),h-2.447,z+l*1.215,lantern,1.742)
    b.clad(skin.wood,k*(w*.663),h-1.09,z+l*.19,(w-.43)*.611,.22,1.191,teal)
   }
  }
  overhead(b,h,w,d,n,c)
  caisson(b,h-1.079,index===1?9.753:w*.542,c,index===2?10:14)
  for(let l of both){
   b.clad(skin.lintel,0,h-.861,d*l,width+2*extra+1.833,1.453,1.394,teal,1.138)
   for(let j=-4;j<=4;j++)lintel(b,songPaint,j*span/4,h+.273,l*d,1.216)
   b.prism(0,h+.981,d*l,span*2+2.423,.416,1.951,red)
   b.clad(skin.wood,0,h-2.451,(d+1.017)*l,11.839,2.703,.606,ebony)
   b.prism(0,h-2.352,(d+1.319)*l,11.663,2.504,.197,rim)
   for(let j of [-1,1])for(let k=0;k<3;k++){
    let x=(7.161+1.86*k)*j
    if(abs(x)>w-2.863)continue
    b.lantern(x,h-2.386+k*.291,l*(d+.862),lantern,1.611-.19*k)
   }
  }
  let wide=span*2+6.47
  tileLayer(b,0,h+1.557,0,wide,length+6.472,index===1?6.63:5.49,c,index===2?.451:.54)
  if(index===0){
   story(b,songPaint,0,h+4.504,0,width-2.737,length*.564,6.427,'dusk')
   tileLayer(b,0,h+11.779,0,width+3.623,length*.736,5.498,roof,.523,false)
  }else if(index===1){
   story(b,songPaint,0,h+6.553,0,width+1.334,length*.71,7.569,'dusk')
   tileLayer(b,0,h+15.064,0,width+8.474,length*.841,7.334,roof,.282,false)
   story(b,songPaint,0,h+20.188,0,width*.681,length*.394,7.346,'dusk')
   tileLayer(b,0,h+28.412,0,width*.911,length*.511,6.617,teal,.339,false)
   // Two small corner watch rooms lift the skyline on the broad facade.
   for(let k of both)for(let l of both){
    let x=k*(span-2.417),z=l*(d-2.791)
    story(b,songPaint,x,h+3.246,z,6.409,5.471,5.426,'dusk',false)
   }
  }else{
   tileLayer(b,0,h+3.771,0,wide*.921,length+2.149,6.882,roof,.517)
   for(let k of both)story(b,songPaint,0,h+7.013,k*8.21,13.17,12.864,6.769,'dusk')
  }
 })
 o.at(aperture,p,-p.heading)
 plaque(o,p,h-1.112,d+1.432,label,11.467)
 o.t.shelters.push({s,back:d+2.319,front:d+2.319,h:h-4.162})
 for(let k of both){
  for(let j=0;j<=n;j++){
   if(j&&j!==n&&j%2===0)continue
   let z=range*(j-.5*n)
   o.lights.push(local(p,k*(w-1.126),h-4.69,z))
  }
 }
}

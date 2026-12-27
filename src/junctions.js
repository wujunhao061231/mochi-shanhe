import {cutwater,cutwaterKit} from './journeys/cutwaters.js'
import {dividers} from './world/splitter.js'
import {pierReplaced} from './world/stoneBridge.js'
import {skin} from './craft.js'
import {parapet} from './world/banks.js'
import {nearCut} from './crossings.js'
import {PI} from './util.js'
import {beam,jewel} from './world/toolkit.js'
import {prepareWays} from './world/thresholds.js'
const black='#422619',bronze='#ad7840'
export function bridgeModels(make,p,id){
 let wood=id===9?'#7e5426':id===4?'#574b3c':id===3?'#615452':'#923b25'
 make('nose',b=>{
  // Close the two cut rail ends with one narrow, carved splitter.
  const dark=id===3?'#182943':p.roof
  b.clad(skin.wood,0,-.069,-.561,.471,1.143,1.672,dark)
  b.prism(0,1.081,-.54,.491,.083,1.721,p.rim)
  b.prism(0,.082,-.571,.493,.107,1.746,p.stone)
  b.pole(0,0,.842,.731,.21,p.wood,.172,8)
  for(let y of [1.183,1.324,1.49])b.pole(0,0,y,.062,.209,p.rim,.221)
  jewel(b,0,1.649,0,.18,.231,.185,p.line,8,5)
  for(let i of [0,1,2]){
   let y=.367+i*.261
   for(let k of [-1,1])beam(b,[0,y,.314],[k*.196,y-.162,.314],.049,p.rim,.046,5)
  }
 })
 if(id===11)cutwaterKit(make)
 make('shaft',b=>{
  for(let k of [-1,1]){
   b.clad(skin.brick,k*5.83,-1,0,5.512,1,5.21,p.rock,1,.56)
   for(let j of [-.21,-.4,-.59,-.78]){
    let width=3.56-j*2.62
    b.clad(skin.rail,k*5.83,j,0,width,.011,width,p.stone,.91)
   }
  }
  for(let j of [-.19,-.41,-.63,-.85]){
   b.clad(skin.wall,0,j,0,10.28,.032,2.78,p.rock,.953)
  }
 })
 make('bridgePier',b=>{
  for(let k of [-1,1]){
   b.prism(k*6,-1.86,0,3.68,1.65,3.21,p.stone)
   b.prism(k*6,-3.082,0,1.994,1.39,2.42,p.rock,1,1.44)
   b.prism(k*6,-3.175,0,2.87,.484,2.922,p.stone)
   b.prism(k*6,-32.45,0,2.988,29.355,2.955,p.rock,.967,.665)
  }
  b.prism(0,-1.661,0,20.69,.874,2.882,p.rock)
  b.prism(0,-1.22,0,15.35,.918,2.666,p.rock,1,.47)
  b.prism(0,-1.546,0,20.791,.153,2.912,p.stone)
  for(let j=0;j<12;j++){
   let q=(u,side,w=0)=>[5.932*Math.cos(u*PI),-6.09+(4.635-w)*Math.sin(u*PI),side]
   let u=j/12,v=(j+1)/12
   for(let k of [-1,1])b.quad(q(u,k*1.01),q(v,k*1.01),q(v,k*1.01,.658),q(u,k*1.01,.658),p.stone)
   b.quad(q(u,-1,.658),q(v,-1,.658),q(v,1,.658),q(u,1,.658),p.rock)
  }
 })
 make('beam',b=>{
  // Short, repeatable segments can follow curved wood and pontoon bridges.
  for(let k of [-1,1]){
   let x=k*5.814
   b.pole(x,0,-2.033,4.12,.195,wood,.149)
   b.pole(x,0,1.804,.451,.221,p.rim,.01)
   b.prism(x,1.462,0,.397,.273,4.36,wood)
   for(let u of [-1,1]){
    b.quad([x+.041,.441,0],[x+.041,1.627,u*2.19],[x+.041,1.452,u*2.19],[x+.041,.244,0],bronze)
   }
   b.prism(x,-1.16,0,.246,.44,4.321,wood)
  }
  b.prism(0,-.83,0,12.371,.54,.517,black)
 })
}

export function dressRoads({t,scene,pack,at,light,P,markers,lights,terrain,clock,clear}){
 let {id,L,sample}=t
 const room=dividers(t)
 const marks=prepareWays({scene,t,at,pack,P,lights,clock,clear,terrain})
 function pier(p,narrow=false){
  let ground=terrain.at(p.x,p.z),depth=p.y-ground
  if(depth<1.88||terrain.below(p))return
  let dim=Math.min(1.11,Math.min(p.left,p.rightEdge)*.104)
  if(id===11)return cutwater(p,dim,depth,narrow,terrain,at)
  at('bridgePier',p,-p.heading,dim,1,narrow?.72:1)
  if(depth>30){
   let base={...p,y:p.y-3}
   // 梯田两根立柱可能分别落在几级田坎上，取两只柱脚覆盖区域的最低点。
   if(id===9)for(let k of [-1,1])for(let dx of [3.2,5.83,8.6])for(let dz of [-2.5,0,2.5]){
    const x=dim*(p.right*dx*k-p.sin*dz),z=dim*(p.sin*dx*k+p.right*dz)
    depth=Math.max(depth,base.y-terrain.at(p.x+x,p.z+z)+3.42)
   }
   at('shaft',base,-p.heading,dim,depth,dim*.96)
  }
 }
 for(let d=12;d<L;d+=id>=5?63.19:22.26){
  if(nearCut(t,d,0,9.81,12.6)||pierReplaced(t,d))continue
  let p=sample(d,0,-.144)
  if(id!==11)p.y-=Math.max(0,Math.abs(p.bank)*p.width*1.077+1.67*Math.abs(p.pitch)-.255)
  if(id!==3||parapet(t,d).form==='rope')pier(p)
 }
 for(let f of t.forks){
  const k=f.side,offset=f.inset
  let point=(s,x=0,h=0)=>sample(s,x,h,{},f.id)
  let post=(name,p,ratio=1,h=1,d=1)=>at(name,p,-p.heading,ratio,h,d,p.bank,p.pitch)
  marks.dress(f)
  for(let end of [0,1]){
   let s=end?f.e-2.472/f.scale:f.s+2.472/f.scale,k=end?f.exitSide:f.side
   let berth=0
   for(let j=3;j<=Math.min(51,f.n*.21);j++){
    let g=room(f.id,end?f.n-j:j,-k)
    if(!g||g.free>.399){s=end?f.e-j*f.spacing/f.scale:f.s+j*f.spacing/f.scale;berth=.395;break}
   }
   // 两侧几乎相切时栏杆自身已渐合，避免在可行驶范围中再立柱。
   if(t.hairpins&&!berth)continue
   let a=point(s),b=point(s,-k*(a.width+berth))
   at('nose',b,-b.heading+(end?PI:0),1,1,1,b.bank*(end?-1:1),b.pitch*(end?-1:1))
  }
  for(let d=4;d<f.len-2;d+=id>=5?38.66:19.61){
   if(nearCut(t,f.s+d/f.scale,f.id,11,12)||pierReplaced(t,f.s+d/f.scale,f.id))continue
   let a=point(f.s+d/f.scale,0,-.187)
   if(id!==11)a.y-=Math.max(0,Math.abs(a.bank)*a.width*1.094+1.64*Math.abs(a.pitch)-.47)
   if(id!==3||parapet(t,0,f).form==='rope')pier(a,true)
  }
  for(let d=27;d<f.len-21;d+=22.4){
   let s=f.s+d/f.scale,a=point(s)
   if(nearCut(t,s,f.id,11.6,9.4))continue
   for(let side of [-1,1]){
    if(side*f.side<0&&d<23||side*f.exitSide<0&&d>f.len-28)continue
    const b=point(s,side*(a.width+(id===1||id===8?1.211:id===5?.898:.635)))
    if(!clear.rim(b,2.2,f.id))continue
    if(a.wash>.2)continue
    if(f.kind!=='tunnel'&&f.kind!=='market'&&!(id===7&&(f.id===3||f.id===6))){
     if(id===1&&f.id===5&&s>2532&&s<3038)continue
     if(side*a.curve>-.0087)markers.lamp(b,side,Math.floor(d/22.4),.862,true)
    }
    if(side*a.curve<-.0087){
     let q=point(s,side*(a.width+1.041),2.27)
     markers.direct(q,side,.829)
    }
   }
  }
 }
 return marks
}

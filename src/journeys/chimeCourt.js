import * as T from 'three'
import {mix,rng,mod,clamp,smooth} from '../data.js'
import {PI,TAU} from '../util.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {skin} from '../craft.js'
import {beside} from './yards.js'
import {chimes,interval,remembered} from './echoBells.js'
import {upperHeights,lowerHeights} from './porcelainNotes.js'
import {lampion,pattern,ember} from './ceramic.js'
import {resonance} from './noteStroke.js'
const {abs,min,max,sin,cos,sqrt,exp}=Math
const blue='#1c3d68',wood='#64352a',shade='#2f2631',gold='#dfb363',white='#f0f0cc'
function hang(b,p,yaw,h,rise,i){
 // 桥下低梁与来车方向垂直，悬索接在拱肋里。
 const point=(x,y,z=0)=>{
  const q=beside(p,yaw,x,y,z)
  return [q.x,q.y,q.z]
 }
 const c=i===0?wood:blue
 for(let z of [-.44,.44]){
  beam(b,point(-10.803,h+.271,z),point(10.803,h+.271,z),.271,c,.289,8,skin.wood)
  beam(b,point(-11.204,h+.894,z),point(11.204,h+.894,z),.191,c,.18,8)
  for(let k=-3;k<=3;k++){
   let x=k*3.313
   beam(b,point(x,h+.38,z),point(x,h+1.074,z),.122,gold,.139,6,ember)
  }
  for(let dir of [-1,1]){
   let x=dir*7.84
   let top=rise-2.531
   beam(b,point(x,h+.873,z),point(x,top,z),.108,wood,.068,7,skin.wood)
   beam(b,point(x*.51,h+.787,z),point(x,Math.min(top,h+5.189),z),.083,gold,.066,6)
   for(let y=h+1.858;y<top-.151;y+=1.93){
    const q=point(x,y,z)
    jewel(b,...q,.179,.346,.181,gold,6,4)
   }
  }
 }
 for(let d of [-1,1]){
  const x=d*10.537
  const base=point(x,h+.212,.024)
  let tail=point(x,h-2.816,.024)
  beam(b,base,tail,.074,shade,.071,7)
  lampion(b,...tail,1.644)
 }
 for(let j of [-1,0,1]){
  let x=j*interval
  beam(b,point(x,h+.116,-.696),point(x,h+.116,.696),.159,gold,.124,7)
 }
}
function eaves(o,row,i){
 const {t,at,free}=o,p=t.sample(row.above),theta=-p.heading
 const span=Math.max(1,(Math.max(p.left,p.rightEdge)+.462)/10.682)
 at('ci_ear'+i,p,theta,span,1,1)
 for(let k of [-1,1]){
  let foot=beside(p,theta,k*12.066*span,0,0)
  // The cantilevers sit on the upper deck. No column through the lower route.
  at('ci_bracket',foot,theta,k,1,1)
  free(foot,4.352,true)
 }
 t.shelters.push({route:0,s:row.above,front:1.589,back:1.589,h:upperHeights[i]})
 const q=t.sample(row.below),yaw=-q.heading
 piece(o,'ci_bellGantry'+i,b=>hang(b,q,yaw,lowerHeights[i],p.y-q.y,i),o.model.ci_fireHead.mat)
 t.shelters.push({route:0,s:row.below,front:10.82,back:10.82,h:upperHeights[i]})
 return {p,q}
}
export function chimeBrackets(make){
 make('ci_bracket',b=>{
  for(let z of [-1,1]){
   beam(b,[-.6,-5.474,z],[-4.544,-1.292,z],.318,wood,.339,7,skin.wood)
   beam(b,[.736,-5.187,z],[-.921,-5.187,z],.284,gold,.281,6)
   beam(b,[-4.811,-1.618,z],[.863,-1.618,z],.457,wood,.454,6)
   beam(b,[-2.241,-1.671,z],[-2.241,-3.716,z],.213,blue,.213,6)
  }
 })
}
export function soundBridges(o){
 const traces=resonance(o),all=[],rot=new T.Matrix4(),spin=new T.Matrix4()
 const {model,t,at}=o
 function hangAll(i,upper,p,h){
  const yaw=-p.heading,centre=upper?chimes[i].above:chimes[i].below
  const seats=[]
  for(let j of [-1,0,1]){
   let top=beside(p,yaw,interval*j,h,0)
   at('ci_chime'+i,top,yaw)
   const set=model['ci_chime'+i]
   set.animated=true
   let item=set.data.at(-1)
   seats.push({item,base:item.mat.clone(),j})
  }
  at('ci_chimeLit'+i,beside(p,yaw,0,h,0),yaw,.0001)
  const active=model['ci_chimeLit'+i]
  active.animated=true
  all.push({i,upper,centre,seats,cover:active.data.at(-1)})
  traces.place(chimes[i],i,upper)
 }
 for(let [i,d] of chimes.entries()){
  const {p,q}=eaves(o,d,i)
  hangAll(i,true,p,upperHeights[i])
  hangAll(i,false,q,lowerHeights[i])
 }
 return (r,s,prefs)=>{
  const a=r.me,k=a.chime?.lap===Math.floor(a.s/t.L)?a.chime:null
  traces.tick(r,s,k,prefs)
  for(let {i,upper,centre,seats,cover} of all){
   if(abs(s-centre)>263)continue
   const tone=upper?k?.pitch[i]:remembered(k,i)
   const age=k?r.t-k.stamp[i+(upper?0:3)]:100
   const pulse=age>=0&&age<2.428?.377*sin(10.471*age)*exp(-1.496*age):0
   for(let {item,base,j} of seats){
    const live=tone===j
    const drift=(live?.119:.041)*sin(r.t*1.881+j*1.448+i*2.477)
    const swing=drift+(live?pulse:0)
    item.mat.copy(base).multiply(rot.makeRotationZ(swing)).multiply(spin.makeRotationY(.132*sin(r.t*1.115+i)))
    if(live)cover.mat.copy(item.mat)
   }
   if(tone==null)cover.mat.copy(seats[1].base).multiply(rot.makeScale(.0001,.0001,.0001))
  }
 }
}

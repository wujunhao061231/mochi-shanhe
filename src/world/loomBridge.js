import * as T from 'three'
import {rng,mix,clamp,smooth} from '../data.js'
import {basic,PI,TAU,geom} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {edge} from '../forks.js'
import {piece} from './fabrication.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
import {overChasm} from './skyTrestle.js'
import {face} from './mortise.js'

const kPair=[-1,1],{sin,cos,abs,min,max,hypot}=Math
const silk='#d5ad6d',straw='#a47b4f',steel='#40322a',rub='#86421e',red='#ad3821',tea='#2a5047'
const black='#262d2d',jade='#2c695e',rust='#8c5635',oak='#643b24',grey='#696959',ash='#a6a081',moss='#475640'
const a=[7562,7607,7639,7674],z=[7886,7908,7930,7955,7981,8053,8121,8194]
const height=[4.86,13.832,10.637,5.63,6.04,8.814,10.82,12.945,17.349,14.137,9.227,3.413]
const off=(k,d=0)=>k*((k===1?4.876:1.974)+d)
const arr=p=>[p.x,p.y,p.z]
const along=(p,q,u)=>[mix(p[0],q[0],u),mix(p[1],q[1],u),mix(p[2],q[2],u)]
const half=(t,s,k,h=0,d=0)=>t.sample(s,k*edge(t.sample(s),k)+off(k,d),h)

// A chord cuts across a bend. Put the outer bearing further from the
// parapet, then connect the sleepers to the cables vertically. This
// keeps the inside turn legible and stops wires from cutting the road.
function station(b,o,s,index){
 const {t,terrain}=o,road=t.sample(s)
 let p=half(t,s,-1),q=half(t,s,1)
 for(let k of kPair){
  let point=half(t,s,k),here=(x,y,z)=>arr(local(point,x,y,z)),h=height[index]
  let lower=here(-k*3.586,-19.71,0)
  let floor=min(terrain.at(lower[0],lower[2])-12.481,lower[1]-5)
  b.pole(lower[0],lower[2],floor,lower[1]-floor+4.389,3.831,grey,2.428,9,skin.brick)
  for(let [y,r,g,c] of [[-20.114,2.62,.631,moss],[-17.861,2.591,.432,ash],[-15.71,2.731,.66,steel]]){
   b.pole(lower[0],lower[2],point.y+y,g,r,c,r+.078,9,skin.wall)
  }
  for(let v of kPair){
   let dx=v*1.618
   beam(b,here(-k*3.591,-15.371,dx),here(0,-1.38,dx),.613,oak,.463,6,skin.wood)
   beam(b,here(-k*3.591,-15.371,dx),here(-k*9.443,-2.346,dx),.503,rust,.444,6,skin.wood)
   beam(b,here(-k*1.462,-6.534,dx),here(-k*6.149,-7.817,dx),.405,steel,.41)
   beam(b,here(-k*3.711,-15.054,dx),here(-k*3.894,-1.726,10.318*v),.411,oak,.313)
   beam(b,here(0,-1.571,dx),here(0,h,.274*v),.384,index%2?oak:rust,.282,8,skin.wood)
   for(let y of [-1.033,.541,h*.58,h*.839,h-.694]){
    if(y>h-.2)continue
    let zz=mix(1.618,.274,(y+1.57)/(h+1.57))*v,span=y<1?.494:.426
    b.pole(point.x-point.sin*zz,point.z+point.right*zz,point.y+y,.289,span,y<.5?steel:straw,span-.008,8)
   }
   beam(b,here(0,.33,dx),here(0,h*.772,-.421*v),.158,rub,.149)
   beam(b,here(-.319*k,h*.729,v*.762),here(.361*k,h*.729,v*.762),.209,tea)
  }
  beam(b,here(0,h,-1.397),here(0,h,1.397),.401,red,.397,7,skin.wood)
  for(let v of kPair)beam(b,here(0,h,1.206*v),here(0,h,1.316*v),.472,silk,.47,8)
  for(let d of [-9.87,-5.513,-1.481]){
   beam(b,here(k*max(-3,(d+1)*.27),d,-2.133),here(k*max(-3,(d+1)*.27),d,2.133),.497,oak,.484,7,skin.wood)
  }
  for(let d of [1,-1]){
   let up=here(d*.77,h+1.051,0)
   beam(b,here(0,h,0),up,.294,steel,.131,6)
   jewel(b,...up,.171,.221,.213,silk,6,4)
  }
 }
 for(let d of [-1.596,1.596]){
  beam(b,arr(local(p,-1.411,-1.471,d)),arr(local(q,1.243,-1.471,d)),.711,rub,.711,7,skin.wood)
  beam(b,arr(local(p,3.64,-14.036,d)),arr(local(q,-3.64,-14.036,d)),.564,steel,.562,6)
 }
 beam(b,arr(local(p,3.567,-14.83,0)),arr(local(q,-3.631,-1.264,0)),.463,oak)
 beam(b,arr(local(q,-3.627,-14.83,0)),arr(local(p,3.567,-1.264,0)),.463,rust)
}
function hawser(o,b,from,end,index){
 const {t}=o,ds=end-from
 const spans=Math.ceil(ds/3.94)
 const height0=height[index],height1=height[index+1]
 // Equal load at the hangers, so a shallow parabola in world space.
 const sag=max(.962,(height0+height1)*.5-(ds<45?4.018:ds<64?4.553:3.131))
 const poles=kPair.map(k=>{
  let p=arr(half(t,from,k,height0)),q=arr(half(t,end,k,height1))
  let cable=(u,x=0,y=0)=>{
   let d=along(p,q,u)
   // 飞梭出口的弧线在旧弦的外侧。沿栏杆补入水平曲率，保留竖直悬链。
   if(from>=7886&&from<7981){
    const w=half(t,mix(from,end,u),k)
    d[0]=w.x;d[2]=w.z
   }
   d[1]+=y-4*sag*u*(1-u)
   let span=hypot(q[0]-p[0],q[2]-p[2])
   d[0]-=x*(q[2]-p[2])/span
   d[2]+=x*(q[0]-p[0])/span
   return d
  }
  let thread=(u,y)=>{
   let s=mix(from,end,u),p=half(t,s,k,y,-(k<0?1.574:4.437))
   return arr(p)
  }
  for(let i=0;i<spans;i++){
   const u=i/spans,v=(i+1)/spans,p=cable(u),q=cable(v)
   beam(b,p,q,.219,steel,.221,7,skin.wood)
   beam(b,cable(u,k*.154,.087),cable(v,k*.154,.087),.11,straw,.108,5)
   beam(b,cable(u,k*.115,-.244),cable(v,k*.115,-.244),.096,rust,.097,5)
   beam(b,thread(u,-.787),thread(v,-.787),.393,oak,.381,5,skin.wood)
   beam(b,thread(u,-2.744),thread(v,-2.744),.315,steel,.318,6)
   beam(b,thread(u,i%2?-2.744:-.739),thread(v,i%2?-.739:-2.744),.212,rust,.212)
   if(!i)continue
   let low=thread(u,-1.429),anchor=[p[0],low[1],p[2]]
   beam(b,p,anchor,.089,oak,.092,5,skin.wood)
   beam(b,cable(u-.005),cable(u+.005),.355,i%4===2?red:straw,.338,6)
   for(let d of [.452,.758])beam(b,along(p,anchor,.013*d),along(p,anchor,.058*d),.127,straw,.126,7)
   beam(b,low,anchor,.263,rub,.249,6,skin.wood)
   beam(b,thread(u,-2.693),anchor,.176,oak,.169)
   jewel(b,...anchor,.317,.312,.333,tea,6,3)
  }
  return cable
 })
 for(let i=1;i<spans;i++){
  let u=i/spans,s=from+ds*u
  let L=poles[0](u),R=poles[1](u)
  for(let [j,k] of kPair.entries()){
   let p=half(t,s,k,-1.45,-(k<0?1.574:4.437))
   if(!j)L[1]=p.y;else R[1]=p.y
  }
  beam(b,L,R,.301,oak,.301,5)
 }
}
export function cloudBridge(o){
 const {t,ridge}=o
 for(let [list,n] of [[a,0],[z,a.length]]){
  for(let j=0;j<list.length;j+=2){
   piece(o,'sagBridge'+list[j],b=>{
    for(let i=j;i<min(j+2,list.length);i++){
     station(b,o,list[i],i+n)
     if(i<list.length-1)hawser(o,b,list[i],list[i+1],i+n)
    }
   })
  }
 }
 overChasm(o,[7717,7750,7782,7805,7838,7886])
 face(o,7696,7733,1,0,23,7.33)
 face(o,7791,7833,1,0,28,6.82)
}

import * as T from 'three'
import {TAU,PI,basic} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {rng,clamp,mix,smooth} from '../data.js'
import {turntables} from '../petalWheel.js'
import {buckets} from './mill.js'
import {beam,chain,relief,jewel,carved,ovalArc} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
import {songPaint} from './royalTile.js'
const {sin,cos,abs,pow,max,min,sqrt}=Math
const {rim,gold,sun,wood,red,teal,mint,roof,blue,ink,rock,stone,stoneLip,paper,lantern,ebony}=songPaint
const both=[-1,1]
function millHead(b){
 buckets(b)
 const p=(r,th,z)=>[r*cos(th),r*sin(th),z]
 for(let k of both){
  for(let v of [0,1,2])ovalArc(b,0,0,k*1.187,[5.112,5.287,6.201][v],[5.112,5.287,6.201][v],v===1?red:gold,v===1?.099:.052,0,TAU,49)
  for(let j=0;j<12;j++){
   let a=j*TAU/12
   const feather=(u,w)=>p(.731+3.616*u,a+(w-.5)*(.412*sin(PI*u))-.142*u,k*(1.163+.164*sin(PI*u)*sin(PI*w)))
   relief(b,feather,9,4,(u,w)=>w<.313||w>.853?rim:j%2?teal:red,skin.cloth,(u,w)=>.951+.391*sin(PI*u))
   chain(b,Array.from({length:10},(_,j)=>feather(j/9,.5)),gold,.034,4)
   beam(b,p(5.161,a,k*1.17),p(5.637,a,k*1.18),.069,red,.261,4)
  }
  beam(b,p(0,0,0),p(0,0,k*1.574),.763,wood,.671,12)
  beam(b,p(0,0,k*1.461),p(0,0,k*1.673),.689,teal,.713,12)
  beam(b,p(0,0,k*1.684),p(0,0,k*3.138),.277,red,.274,12)
  for(let z of [1.64,1.91,2.614,3.062])beam(b,[0,0,k*z],[0,0,k*(z+.103)],.323,gold,.321,12)
  jewel(b,0,0,k*3.216,.276,.276,.143,teal,10,6)
 }
}
function support(b){
 for(let k of both){
  let z=k*2.147
  b.clad(skin.brick,0,-26,z,12.16,19.76,1.314,rock)
  b.clad(skin.wall,0,-6.651,z,12.366,.528,1.52,stone)
  b.clad(skin.wood,0,-6.149,z,12.092,.531,.916,ebony)
  for(let f of both){
   b.pole(f*4.619,z,-5.839,5.857,.233,wood,.174,8,skin.wood)
   beam(b,[f*4.583,-5.559,z],[0,.372,z],.19,red,.144,6,skin.wood)
   beam(b,[f*2.216,-5.931,z],[0,-.331,z],.136,teal,.104,5)
   beam(b,[f*4.637,-1.107,z],[f*2.847,-4.29,z],.095,wood,.107,5)
   b.pole(f*4.619,z,-.179,.427,.203,rim,.081,7)
  }
  b.clad(skin.wood,0,-3.036,z,9.732,.192,.317,wood)
  b.clad(skin.lintel,0,-.754,z,4.134,.496,.597,teal)
  for(let l of both)b.prism(.597*l,-.446,z,.249,.871,.481,wood)
 }
 for(let m of both){
  b.pole(m*5.927,-2,-26,28.43,.242,red,.146,9,skin.wood)
  b.pole(m*5.927,-2,2.42,.219,.217,gold,.18,8)
  b.pole(m*5.927,-2,2.61,.331,.16,teal,.026,7)
  b.lantern(m*5.932,1.039,-1.456,lantern,1.37)
 }
}
function flume(b){
 b.clad(skin.brick,0,-32,0,2.181,31,15.113,rock)
 for(let k of both){
  for(let j=0;j<5;j++)b.pole(k*1.269,(j-2)*3.369,-24,24.086,.211,wood,.147,7)
  b.clad(skin.wood,k*1.312,.006,0,.154,.673,14.346,red)
  b.prism(k*1.312,.609,0,.182,.114,14.474,rim)
  b.clad(skin.lintel,k*1.339,-.977,0,.176,.731,14.471,teal)
 }
 b.clad(skin.wood,0,-.281,0,2.861,.322,14.273,ebony)
 for(let j of both)b.prism(0,0,7.076*j,2.769,.734,.172,wine)
 b.prism(0,.311,0,2.537,.085,14.161,'#9cb8a6')
}
const wine='#903a25'
function paddleSpray(o){
 const g=new T.BufferGeometry(),R=rng(16776),xyz=[],col=[],tri=[]
 let data=[]
 for(let i=0;i<167;i++){
  let z=R()*1.986-.971,x=R()*1.476-1.129
  const n=i<83?4:2,idx=xyz.length/3,up=R()**2*1.273,reach=.139+R()*.813
  data.push({x,z,k:R()-.5,start:R(),n,reach,up,seed:R()})
  const c=new T.Color(i%2?'#ffe7bb':'#aff1d2')
  for(let j=0;j<=n;j++){
   xyz.push(0,0,0,0,0,0);col.push(c.r,c.g,c.b,c.r*.873,c.g*.97,c.b*.873)
   if(j){
    let a=idx+j*2
    tri.push(a-2,a-1,a,a,a-1,a+1)
   }
  }
 }
 const pos=new T.Float32BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(tri)
 const m=new T.Mesh(g,basic('#fff',{vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.719,depthWrite:false}))
 m.frustumCulled=false;m.userData.noReflection=true
 o.scene.add(m)
 return (p,eye,theta,d,size,yaw)=>{
  m.visible=(eye.x-p.x)**2+(eye.z-p.z)**2<149*149
  if(!m.visible)return
  m.position.copy(p);m.rotation.y=yaw;m.scale.set(d*size,size,size)
  let t=Math.abs(theta)*20/TAU,index=0
  for(let {x,z,k,start,n,reach,up,seed} of data){
   let phase=(t*.746+start)%1,power=.58+.4*cos(phase*TAU+start*3.2)
   for(let j=0;j<=n;j++){
    let age=max(0,phase-j/n*.241)
    const w=(1-abs(j/n-.5)*1.876)*.024*power
    let right=1.876+x+2.035*age*reach
    let y=-5.771+(up+.246)*4.3*age*(1-age)
    let f=z+k*age
    pos.setXYZ(index++,right,y-w,f-w);pos.setXYZ(index++,right,y+w,f+w)
   }
  }
  pos.needsUpdate=true
 }
}
export function waterEngine(o,w){
 const k=Math.sign(w.rate),s=w.s-[37.81,49.196,39.779][w.key]
 const centre=o.t.sample(s),scale=[1.323,1.087,1.56][w.key]
 const x=k*(centre.width+4.816+scale*4.712)
 const p=o.t.sample(s,x),yaw=-p.heading-k*1.069
 p.y=w.key===2?centre.y+.871:-2+scale*5.677
 const wheel=buildPart(o,'palaceWheel',millHead)
 const shaft=buildPart(o,'palaceWheelSupport',support)
 o.at(shaft,p,yaw,scale)
 if(w.key===2){
  const bed=buildPart(o,'palaceWheelFlume',flume)
  o.at(bed,{...p,y:p.y-6.035*scale},yaw+PI*.5,scale)
 }
 const move=articulate(o,wheel,p,yaw,scale)
 const spray=paddleSpray(o)
 return (time,eye)=>{
  let theta=time*w.rate*.374
  move(p,yaw,scale,theta)
  spray(p,eye,theta,k,scale,yaw)
 }
}

import * as T from 'three'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {rng,mix,smooth} from '../data.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {crown} from './skyPavilion.js'
const both=[-1,1],hemp='#996638',straw='#d7994e',bark='#533826',dark='#382427',rust='#9f3d26'
const {sin,cos,floor,abs,max,min}=Math
const to=p=>[p.x,p.y,p.z]
function basket(b,red=false){
 const R=rng(5841+(red?97:0))
 // Springy bamboo ribs, two layers of binding and a lacquered belt.
 const tone=red?rust:teal
 for(let j=0;j<19;j++){
  let y=-6.39+j*.1514,r=1.102+.032*j+.169*sin(j*.211)
  b.pole(0,0,y,.163,r,j===15||j===6?brass:j<=3||j>=12&&j<17?tone:j%2?straw:hemp,r+.052,16,skin.wood)
 }
 for(let i=0;i<16;i++){
  let a=TAU*i/16,c=cos(a),s=sin(a)
  let v=(r,y)=>[r*c,y,r*s]
  chain(b,[v(1.133,-6.411),v(1.549,-5.14),v(1.684,-4.409),v(1.643,-3.541)],i%2?bark:brass,.047,4)
  if(i%4===2)beam(b,v(1.667,-3.751),v(.572,-1.418),.068,hemp,.053)
  if(i%4===0){
   jewel(b,...v(1.622,-4.23),.198,.228,.17,light,4,3)
   let d=v(1.245,-6.329)
   b.pole(d[0],d[2],d[1]-.761,.84,.083,verm,.143,6)
   jewel(b,...v(1.245,-6.869),.134,.107,.134,brass,6,4)
  }
 }
 b.pole(0,0,-6.51,.19,1.2,bark,1.241,16)
 b.pole(0,0,-3.749,.151,1.77,brass,1.75,16)
 b.pole(0,0,-3.612,.181,1.76,bark,1.739,16)
 for(let i=0;i<32;i++){
  let a=i*2.4,r=Math.sqrt(i/32)*1.31
  let color=red?['#e28321','#e66e23','#c6461d']:['#61713e','#90ac50','#5c8872']
  jewel(b,r*cos(a),-2.93-.37*r-R()*.136,r*sin(a),.368,.371,.364,color[floor(R()*3)],7,4)
 }
 b.pole(0,0,-1.527,.311,.666,tone,.611,12)
 b.pole(0,0,-1.258,.729,.141,brass,.171,6)
 for(let k of both){
  let p=[k*.522,-1.391,0]
  beam(b,p,[0,-.381,.119],.075,brass)
  b.clad(skin.wood,.23*k,-.811,0,.169,1.301,1.786,bark)
  for(let j of both){
   let z=.538*j
   beam(b,[-.282,.357,z],[.282,.357,z],.269,brass,.269,13)
   beam(b,[-.37,.357,z],[.372,.357,z],.119,rust,.119,9)
  }
 }
 windBell(b,0,-7.161,0,.887,tone)
}
function yard(b){
 b.clad(skin.brick,0,-2.821,0,14.224,2.472,13.674,slate,1,1.01)
 b.clad(skin.lintel,0,-.48,0,14.823,.54,14.177,teal)
 for(let j=-3;j<=3;j++)b.clad(skin.wood,2.004*j,.06,0,1.974,.192,13.962,oak)
 for(let k of both){
  for(let side of both){
   let x=k*5.168,z=side*4.14
   b.pole(x,z,-.194,13.834,.388,bark,.329,9,skin.wood)
   for(let y of [.26,1.21,8.417,9.16,12.348])b.pole(x,z,y,.323,.478,y>9?brass:rust,.489,8,skin.lintel)
   beam(b,[x,4.163,z],[2.92*k,8.817,z],.229,rust,.273,6,skin.wood)
   beam(b,[x,6.934,z],[x,12.149,-z*.183],.216,oak,.253,6,skin.wood)
   b.clad(skin.lintel,x,11.866,z,2.816,.463,1.002,jade)
   b.lantern(x,9.44,z*1.12,verm,1.19)
  }
  b.clad(skin.lintel,0,9.137,k*4.14,14.286,.614,1.178,teal)
  b.clad(skin.wood,0,12.182,k*4.14,14.973,.736,1.361,rust)
  b.clad(skin.wood,k*5.168,11.889,0,1.129,.517,13.66,oak)
  b.clad(skin.wood,k*3.18,7.94,0,.893,1.293,11.681,rust)
  b.clad(skin.wood,0,7.841,k*4.047,10.916,.647,.942,oak)
  for(let z of [-4.31,-1.52,1.47,4.31]){
   let x=k*3.08
   beam(b,[x-.52,8.491,z],[x+.53,8.491,z],.821,brass,.817,12)
   beam(b,[x-.623,8.491,z],[x+.631,8.491,z],.287,hemp)
  }
 }
 crown(b,12.629,10.532,5.491,8,jade,straw)
}
export function skylineRig(make,id){
 if(id!==7)return
 make('ropeOrange',b=>basket(b,true))
 make('ropeLeaf',b=>basket(b))
 make('ropeYard',yard)
}

// Twin hauling ropes share a shallow hanging parabola between two
// cliff-head stores. Two basket trains counterbalance one another.
export function hoists(o){
 const {t,at,model,summit}=o
 const anchor=(s,x,h)=>({...t.sample(s,x),y:t.sample(s).y+h})
 const A=anchor(1810,-38,15),B=anchor(2244,-42,40)
 const yaw=Math.atan2(A.x-B.x,A.z-B.z)
 const D=Math.hypot(A.x-B.x,A.z-B.z)
 const u={x:cos(yaw),z:-sin(yaw)}
 for(let p of [A,B]){
  let a=summit(p,13.481,p.y-1.092,3,yaw,1.02)
  if(!a){
   const floor=o.terrain.at(p.x,p.z)-10
   at('wuling3',{...p,y:floor},yaw,13.186,p.y-1.092-floor,13.013)
  }
  at('ropeYard',p,yaw)
  for(let k of both){
   const q=local(p,k*12.793,0,-6.473)
   summit(q,6.314,p.y-5.182,2,yaw,.832,1.138,k>0?3:4)
  }
 }
 const node=(s,k,dx=0,h=0)=>{
  let g=3.08*k+dx
  return [mix(A.x,B.x,s)+g*u.x,mix(A.y,B.y,s)+9+h-4*s*(1-s)*11.48,mix(A.z,B.z,s)+g*u.z]
 }
 piece(o,'twine',b=>{
  for(let k of both){
   const main=[],support=[]
   for(let i=0;i<=68;i++){
    let p=i/68
    main.push(node(p,k))
    support.push(node(p,k,.436*k,1.80+.478*sin(PI*p)))
    if(i%8===2||i%8===5){
     let a=support[i],q=node(p,k,.371*k,1.341+.478*sin(PI*p))
     beam(b,a,q,.051,hemp,.051,4)
     jewel(b,...q,.255,.526,.245,i%8===2?verm:brass,6,4)
    }
   }
   chain(b,main,dark,.133,6)
   chain(b,support,hemp,.096)
  }
 })
 const hook=new T.Object3D(),cars=[]
 for(let k of both){
  for(let i=0;i<4;i++){
   let name=(i+(k>0?1:0))%2?'ropeLeaf':'ropeOrange'
   model[name].animated=true
   const m=i%2?.867:1.092
   at(name,A,yaw,m)
   let g=model[name].data.at(-1)
   g.b.radius+=1.424
   cars.push({g,k,i,m})
  }
 }
 const riders=t.baskets=cars.map(()=>({}))
 function tick(r){
  let time=r?.t??0
  const phase=.234*time+.668
  let j=0
  for(let {g,k,i,m} of cars){
   let s=.5-k*.386*cos(phase)+(i-1.5)*.056
   let [x,y,z]=node(s,k)
   const p=riders[j++]
   p.x=x;p.y=y-5*m;p.z=z
   p.speed=.386*.234*D*k*sin(phase)
   hook.position.set(x,y,z)
   hook.scale.setScalar(m)
   const slope=Math.atan2(B.y-A.y-45.92*(1-2*s),D)
   const pitch=.027*sin(time*2.598+i)+.078*k*cos(phase)+.271*slope
   hook.rotation.set(pitch,yaw+sin(time+i)*.067,k*.081*cos(1.698*time+i+1.322*s),'YXZ')
   hook.updateMatrix();g.mat.copy(hook.matrix)
   g.b.center.set(x,p.y+1.212,z)
  }
 }
 tick(null)
 return tick
}

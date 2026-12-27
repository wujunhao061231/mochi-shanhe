import {TAU,PI} from '../util.js'
import {mix,rng} from '../data.js'
import {skin} from '../craft.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {beam,carved,chain,jewel,ovalArc,relief} from './toolkit.js'
import {gilt,cream,pitch,ruyi} from './inkmarks.js'
const {cos,sin,abs,pow}=Math
const green='#244a5d',blue='#338e99',verdigris='#49d0a3',white='#e6fff1',gold='#ffc050',red='#d55b35',pearl='#caffef'
export function shellPost(b){
 b.pole(0,0,-4.88,5.747,1.19,green,.811,9,skin.brick)
 b.pole(0,0,.71,1.975,.818,blue,.496,9,skin.rail)
 for(let y of [1.017,1.282,2.309,2.497])b.pole(0,0,y,.107,.876-.141*y,gold,.876-.141*y,9)
 b.pole(0,0,2.59,.457,.433,green,.898,7)
 b.pole(0,0,3.041,.096,1.035,gold,1.061,11)
 let prof=(u,t)=>{
  let a=(u-.5)*1.846
  let d=sin(1.451*t)
  let width=2.616*(.33+.669*d)
  let y=3.046+4.467*cos(a)*d+.079*sin(u*TAU*13.57)*t
  let z=-.523-.836*sin(PI*t)+.746*d*a*a+.136*cos(u*TAU*14)*t
  return [width*sin(a),y,z]
 }
 relief(b,(t,u)=>prof(u,t),11,84,(t,u)=>t>.924?white:u*14%1<.3?blue:verdigris,skin.sail,(t,u)=>.88+.167*cos(u*TAU*14))
 for(let i=0;i<=14;i++){
  const pts=Array.from({length:14},(_,k)=>{
   let [x,y,z]=prof(i/14,k/13)
   return [x,y,z+.018,.048+.039*k/13]
  })
  chain(b,pts,i%2?white:gold,.051,5)
  jewel(b,...prof(i/14,1),.106,.123,.1,white,7,4)
 }
 for(let k of [-1,1]){
  let arc=[]
  for(let i=0;i<=23;i++){
   let v=i/23,a=(v-.126)*PI*2.255
   let x=k*(1.293+1.183*(1-v)*sin(a))
   arc.push([x,4.317-.956*(1-v)*cos(a),.638-.27*v,.102*(1.34-v)])
  }
  chain(b,arc,gold,.076,5)
 }
 jewel(b,0,4.881,.377,1.117,1.117,1.117,pearl,21,12)
 jewel(b,-.389,5.314,1.258,.224,.242,.167,white)
 ovalArc(b,0,4.881,.221,1.196,1.19,green,.107,0,TAU,32)
 ovalArc(b,0,4.881,.277,1.139,1.132,gold,.041,0,TAU,32)
}
export function pearlFloor(g,w,h){
 const R=rng(87391)
 g.translate(w*.5,h*.5)
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  for(let j=0;j<3;j++){
   let y=16.96*j
   pen(g,[[42,y,4],[141,y-14,9.331],[241,y-8,14],[371,y,.177]],j===1?cream:blue,399+j,9,.952)
   arcPen(g,0,0,78+13.381*j,-1.189,1.146,j===2?gold:pearl,8.946)
  }
  ruyi(g,175,0,1.612,white,.15)
  ruyi(g,264,-47,-.842,gilt,2.74)
  for(let j=0;j<57;j++){
   let x=82+241*R(),y=(R()-.5)*74
   spot(g,x,y,4*R(),j%2?gold:white,.161,.772)
  }
  g.restore()
 }
 spot(g,0,0,63,green,0,1)
 spot(g,0,0,53,pearl,0,1)
 arcPen(g,0,0,41,0,2.615,verdigris,11)
 spot(g,-18,-17,13,white,0,.98)
}

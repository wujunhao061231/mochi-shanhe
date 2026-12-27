import {PI,TAU} from '../util.js'
import {clamp,mix,rng} from '../data.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {beam,chain,carved,ovalArc,jewel,relief} from './toolkit.js'
import {buildPart,articulate,coord} from './movingPart.js'
import {songPaint as p,tileLayer,post} from './royalTile.js'
import {hexRoof,waterWalk} from './springCourt.js'
import {pond} from './lotus.js'
import {piece} from './fabrication.js'
import {festivalPole} from './songSilk.js'
const {sin,cos,abs,min,max,ceil,atan2}=Math
const {stone,stoneLip,wood,teal,roof,red,mint,rim,gold,ink,lantern,sun,rock,ebony}=p
const pair=[-1,1]
const ochre='#da6137',sea='#498789',dove='#ffefd3',fresh='#ebbd63'
function parasol(b,color){
 const n=20
 b.pole(0,0,-.054,3.384,.059,wood,.048,7)
 const pt=(u,v,dy=0)=>{
  const a=v*TAU,R=u*1.841,y=3.214-u*.327-.368*u*u+.051*(abs(sin(v*n*PI))-.5)*u*u
  return [cos(a)*R,y+dy,sin(a)*R]
 }
 relief(b,(u,v)=>pt(u,v),10,60,(u,v)=>u>.977||abs(u-.8)<.026?gold:u<.41?color:Math.floor(v*n)%2===1?dove:color,skin.cloth,(u,v)=>1.322-.151*u+.068*cos(v*n*TAU))
 for(let j=0;j<n;j++){
  let a=j/n
  chain(b,Array.from({length:6},(_,i)=>pt(i*.2,a,.01)),rim,.018,4)
  beam(b,[0,2.111,0],pt(.564,a,-.051),.019,wood,.022,4)
  if(j%2===0){
   let [x,y,z]=pt(1,a)
   b.pole(x,z,y-.371,.386,.022,red,.053,5)
   jewel(b,x,y-.392,z,.083,.113,.083,gold,6,4)
  }
 }
 jewel(b,0,3.331,0,.161,.177,.161,rim,7,4)
 b.pole(0,0,3.411,.21,.069,ink,.039,6)
}
function boardwalk(b){
 b.clad(skin.wood,0,-.58,0,9.617,.507,24.72,wood)
 for(let i=0;i<=32;i++){
  let z=(i-16)*.749
  b.clad(skin.wood,0,-.108,z,9.783,.111,.731,i%3?stone:stoneLip)
 }
 for(let k of pair){
  let x=4.334*k
  for(let n=-3;n<=3;n++){
   let z=n*3.998
   b.pole(x,z,-24,23.866,.386,rock,.347,9,skin.wood)
   b.pole(x,z,-.168,1.337,.118,red,.091,7,skin.wood)
   b.pole(x,z,1.067,.11,.156,rim,.079,7)
   b.pole(x,z,-.933,.436,.478,red,.514,7)
   b.pole(x,z,-1.178,.276,.457,teal,.503,7)
   beam(b,[x,-3.867,z],[x-k*3.417,-.625,z],.187,teal,.191,5)
   if(n===3)continue
   beam(b,[x,-3.46,z],[x,-.691,z+3.87],.141,wood,.191,6)
   for(let h of [.363,.992])beam(b,[x,h,z],[x,h,z+4.067],.051,h>.7?rim:wood,.06,6)
  }
 }
}
function fairTower(b){
 const n=8
 for(let j=0;j<n;j++){
  let a=j*TAU/n,x=4.128*cos(a),z=4.128*sin(a)
  b.pole(x,z,-33.591,33.462,.542,wood,.442,8,skin.wood)
  post(b,x,z,-.06,8.346,.324,red,1)
  let next=(j+1)*TAU/n
  const A=(y,a,d=4.128)=>[d*cos(a),y,d*sin(a)]
  for(let [y,r,c] of [[-16,.351,red],[-9,.473,wood],[-2.141,.414,red],[-.438,.438,teal],[1.223,.117,rim],[7.496,.368,teal],[8.009,.218,rim]]){
   beam(b,A(y,a),A(y,next),r,c,r,6)
  }
  for(let y of [-17,-9])beam(b,A(y,a),A(y+7,next),.298,wood,.328,6)
  beam(b,A(-2.231,a),A(-.391,a,5.947),.268,red,.227,6)
  beam(b,A(5.581,a),A(8.077,a,6.226),.137,teal,.212,5)
  beam(b,A(5.232,a,5.526),A(8.34,a,5.526),.049,wood,.051,5)
  b.lantern(...A(5.351,a,5.526),lantern,1.916)
 }
 b.pole(0,0,-.787,.624,5.342,teal,5.904,8)
 b.pole(0,0,-.167,.19,5.983,stoneLip,5.901,8)
 b.pole(0,0,.061,1.678,1.471,red,1.226,12,skin.lintel)
 b.pole(0,0,1.729,5.964,.363,red,.301,11,skin.wood)
 for(let j=0;j<3;j++){
  let y=8.326+4.422*j,r=7.023-j*1.161
  if(j)b.pole(0,0,y-4.921,4.801,r-2.171,red,r-2.421,8,skin.lattice)
  hexRoof(b,y,r,j<2?3.539:4.962,8,j%2?roof:teal)
 }
}

function birdLantern(b){
 b.pole(0,0,-1.614,2.214,.318,rock,.244,8,skin.wall)
 b.pole(0,0,.586,.219,.341,stoneLip,.244,9)
 b.pole(0,0,.766,3.169,.152,wood,.136,7,skin.wood)
 for(let y of [.916,2.981,3.772])b.pole(0,0,y,.146,.166,rim,.168,8)
 // A flying swallow carries the lantern just outside the parapet.
 carved(b,[[0,3.087,0,.103],[.357,3.649,0,.164],[.988,3.819,0,.113],[1.414,3.792,0,.076],[1.737,4.163,0,.031]],teal,.156,6,3)
 jewel(b,0,4.21,0,.373,.321,.317,ink,9,5)
 jewel(b,.317,4.304,0,.242,.217,.209,teal,8,5)
 beam(b,[.424,4.311,0],[.861,4.313,0],.117,gold,.013,5)
 for(let k of pair){
  carved(b,[[-.147,4.236,0,.102],[-.151,4.519,.473*k,.159],[-.527,4.741,k*.911,.126],[-.982,4.711,1.194*k,.011]],teal,.161,6,3)
  beam(b,[-.227,4.129,.117*k],[-1.224,4.37,k*.411],.118,roof,.014,5)
 }
 b.pole(1.112,0,3.119,.718,.028,rim,.026,6)
 b.lantern(1.111,2.794,0,lantern,1.203)
 b.pole(1.117,0,1.467,.737,.051,red,.047,5)
}
function fairEnds(o){
 const R=rng(422851)
 const awnings=[ochre,sea,fresh].map((c,i)=>buildPart(o,'springUmbrella'+i,b=>parasol(b,c),o.wood,237))
 const bank=buildPart(o,'goldWharf',boardwalk)
 const stands=[[6913,-18,6.745],[6933,19,4.755],[6999,-18.1,3.821],[7023,19,3.817],[7046,-23,3.508],[7076,17,4.955],[7103,17,4.165],[7127,-18,6.134],[7157,18,7.716],[7198,-21,6.43]]
 for(let [i,[s,x,y]] of stands.entries()){
  let p=o.t.sample(s,x),side=Math.sign(x)
  p.y=y
  o.at(bank,p,-p.heading)
  for(let j=0;j<3;j++){
   const z=-7.84+7.21*j+1.618*R()
   let q=local(p,side*2.176,0,z)
   if(j===1&&i%2===0)continue
   o.at(awnings[(i+j)%3],q,-p.heading+R()*TAU,1.11+.194*R())
   for(let u=0;u<3;u++){
    let a=local(p,side*(-3.41+u*1.816+R()*.614),0,z+(R()-.5)*4.673)
    o.at('resident'+Math.floor(R()*6),a,-p.heading-side*(1.174+.511*R()),1+.178*R())
   }
  }
  for(let j=0;j<2;j++){
   let q=local(p,-3.76*side,0,(j?1:-1)*11.543)
   festivalPole(o,q,PI*.5-p.heading-.42*side,i%2?2:1,.731)
  }
 }
 for(let [i,pts] of [
  [[6886,33,2.716],[6915,38,2.716],[6941,36,2.716],[6971,61,2.716],[7004,47,2.716],[7036,48,2.716],[7065,33,2.716]],
  [[6995,-43,3.144],[7027,-35,3.144],[7053,-47,3.144],[7114,-36,3.144],[7163,-57,3.144],[7226,-39,3.144],[7254,-43,3.144]],
  [[7077,44,3.627],[7127,33,3.627],[7188,50,3.627],[7219,46,3.627],[7256,35,3.627],[7307,33,3.627]],
  [[7543,-52,5.114],[7580,-36,5.114],[7612,-47,5.114],[7649,-34,5.114],[7695,-41,5.114]]
 ].entries()){
  waterWalk(o,'honour'+i,pts,i%2===1)
  for(let j=0;j<pts.length;j++){
   let [s,x,y]=pts[j],q=o.t.sample(s,x)
   q.y=y
   if(j%3===1)o.at('paintedHall',q,-q.heading-Math.sign(x)*PI*.5,.873)
   else if(j%3===0||j===pts.length-1)o.at(j%2===0?'greatLotus':'poolLotus',q,-q.heading,1.214)
  }
 }
 for(let k of pair){
  for(let stride of [12.484,27.618])pond(o.at,o.t,o.terrain,o.clear,6920,7149,k*stride,0,.813)
  for(let [i,s] of [6895,6951,7007,7034,7059,7091,7110,7156,7184,7207,7621,7655,7678].entries()){
   let q=o.t.sample(s,(i%2?26:32)*k)
   q.y=-.651+.341*R()
   o.at('songIslet'+i%3,q,-q.heading,1,1,1)
   o.at(i%3===0?'tree_plum':'tree_lotusWillow',q,R()*TAU,1.01,1.308+.272*R(),1.007)
  }
 }
}
export const fairSpires=[
 [7186,19.621,7.368,.904],[7331,19.621,20.152,1.216],[7522,38.61,23.131,.917],[7639,19.621,12.313,1.148],
 [7249,-19.621,14.209,.984],[7376,-32.507,23.367,.844],[7494,-31.621,24.511,1.161],[7584,-19.621,18.64,.957]
]
export function kiteWalk(o){
 if(o.t.id!==1)return
 const tower=buildPart(o,'fairTower',fairTower)
 const perch=buildPart(o,'perch',birdLantern,o.wood,303)
 for(let k of pair){
  for(let [s,x,y,scale] of fairSpires){
   if(Math.sign(x)!==k)continue
   let q=o.t.sample(s,x)
   q.y=y
   o.at(tower,q,-q.heading,scale,1,scale)
   for(let j=0;j<3;j++){
    const a=local(q,k*(2.713-j*1.971),0,j*.874)
    o.at('resident'+((j+(s%4))%6),a,-q.heading-k*2.842,1.281)
   }
  }
  for(let i=0;i<38;i++){
   const s=6897+21.137*i
   if(abs(s-o.stations[3])<11)continue
   let q=o.t.sample(s,(o.t.sample(s).width+.821)*k)
   o.at(perch,q,-q.heading+.5*PI*(k-1),.918)
   o.lights.push(local(q,k*1.017,2.501,0))
  }
 }
 fairEnds(o)
}


import {PI,TAU} from '../util.js'
import {clamp,mix,mod} from '../data.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {pine,apex,link,hang,railX} from '../mapleLift.js'
import {piece} from './fabrication.js'
import {beam,carved,chain,jewel,ovalArc,relief} from './toolkit.js'
import {coord,buildPart} from './movingPart.js'

const {sin,cos,max,abs}=Math
const oak='#66402c',fir='#442c22',bronze='#b96c27',gold='#eba94c',ebony='#30241f',red='#a12519',rind='#571818',bright='#ed6119',paper='#ffdb7b'
function pole(b){
 b.pole(0,0,-2.14,3.617,.748,'#544238',.586,8,skin.brick)
 b.pole(0,0,1.401,16.981,.338,oak,.248,9,skin.wood)
 for(let [y,w,r,c] of [[.866,.262,.772,ebony],[1.346,.254,.651,fir],[1.537,.414,.509,bronze],[1.947,.286,.459,fir],[6.361,.391,.452,rind],[6.638,.092,.472,gold],[8.559,.274,.407,ebony],[10.274,.497,.418,red],[16.867,.599,.393,fir],[17.331,.116,.396,gold]])b.pole(0,0,y,w,r,c,r,9)
 for(let k of [-1,1]){
  beam(b,[0,-1,k*2.812],[0,6.721,0],.224,ebony,.128,7,skin.wood)
  beam(b,[0,5.717,0],[0,7.167,k*1.377],.103,oak,.157,7)
  beam(b,[0,7.121,0],[0,7.121,k*1.833],.164,fir,.146,7)
  b.pole(0,k*1.518,6.094,1.08,.025,ebony)
  jewel(b,0,5.986,k*1.518,.147,.294,.149,bronze)
  b.pole(0,k*1.519,5.187,.613,.081,red,.053)
 }
 jewel(b,0,17.994,0,.361,.432,.361,bronze)
 jewel(b,0,18.437,0,.119,.211,.119,gold)
}
// 松木支架、斜拉索和葫芦轮分开建模，索的中心线与车手判定、走马灯滑轮一致。
export function ridgeRope(o){
 const pin=buildPart(o,'maplePost',pole),t=o.t
 for(let i=0;i<=9;i++){
  let s=pine+i*72,x=railX(s),k=x<0?-1:1
  const road=t.sample(s)
  // 移动的枫灯仍沿天索通行，承重柱要落在外缘，不能落在掉头的内岛上。
  const pinFold=t.hairpins?.find(a=>s>a.enter-34&&s<a.leave+34)
  if(pinFold)k=-pinFold.side
  const setback=(k<0?road.left:road.rightEdge)+1.21
  let p=t.sample(s,k*setback)
  o.at(pin,p,-p.heading)
  const tip=t.sample(s,x,hang(s))
  const X=(a,h,z)=>coord(local(p,k*a,h,z))
  const Y=(a,h,z)=>coord(local(tip,k*a,h,z))
  piece(o,'mapleArm'+i,b=>{
   let n=k*x-setback
   for(let d of [-1,1]){
    beam(b,X(.821,13.968,d*.157),Y(-.466,.791,d*.195),.144,oak,.127,7,skin.wood)
    beam(b,X(0,17.119,d*.083),Y(.573,.831,d*.223),.057,ebony,.053,4)
    beam(b,X(0,17.119,d*.073),Y(-.449,.767,d*.211),.049,bronze,.041,4)
    beam(b,X(0,10.491,d*.116),Y(-n*.61,.673,d*.188),.129,ebony,.122,6)
    beam(b,Y(0,1.031,d*.176),Y(0,.294,d*.186),.085,rind,.062,6)
   }
   beam(b,Y(-.18,.366,0),Y(.18,.366,0),.33,fir,.33,10)
   beam(b,Y(-.23,.366,0),Y(.23,.366,0),.166,gold,.166,11)
  })
  if(i<9)piece(o,'mapleWire'+i,b=>{
   let at=[]
   for(let j=0;j<=36;j++){
    let d=s+j*2
    at.push(coord(t.sample(d,railX(d),hang(d))))
   }
   chain(b,at,ebony,.066,6)
  })
 }
}
export function basketLamp(b){
 // 双耳卡住天索。纸灯外罩六瓣木肋，底下是流苏和铜铃。
 for(let k of [-1,1]){
  b.pole(k*.198,0,-.937,.958,.059,ebony,.05,7)
  beam(b,[0,-.643,0],[.516*k,-2.316,0],.048,bronze,.049,6)
  beam(b,[0,-.728,0],[0,-2.314,k*.516],.048,ebony,.055,6)
 }
 beam(b,[-.245,-.169,0],[.245,-.169,0],.214,fir,.212,12)
 beam(b,[-.278,-.169,0],[.278,-.169,0],.117,gold,.117,10)
 jewel(b,0,-.962,0,.23,.157,.23,bronze)
 b.pole(0,0,-2.231,1.333,.091,red,.114,7)
 const points=[[-2.11,.32,bronze],[-2.248,.462,rind],[-2.317,1.022,bright],[-2.404,1.142,gold],[-2.463,1.093,red],[-2.618,.681,bronze],[-2.67,.812,paper],[-3.21,.954,'#ff9234'],[-3.764,.853,red],[-4.043,.649,rind],[-4.101,.806,gold],[-4.187,.789,red],[-4.239,.389,bronze],[-4.327,.262,ebony]]
 for(let i=0;i<points.length-1;i++){
  let [y,r,c]=points[i],[h,d]=points[i+1]
  b.pole(0,0,h,y-h,d,c,r,12,i===6||i===7?skin.lamp:0)
 }
 for(let i=0;i<6;i++){
  let a=PI/3*i,U=(r,y,z=0)=>[r*cos(a)-z*sin(a),y,r*sin(a)+z*cos(a)]
  chain(b,[U(.391,-2.157),U(.862,-2.29),U(1.236,-2.284),U(1.415,-2.142)],rind,.064,5)
  jewel(b,...U(1.412,-2.133),.077,.112,.077,gold,6,3)
  let rib=points.slice(5,11).map(([y,d])=>U(d+.027,y))
  chain(b,rib,rind,.047,5)
  chain(b,[U(.789,-4.144),U(.823,-4.773)],gold,.016,4)
  jewel(b,...U(.823,-4.789),.049,.087,.049,red,5,4)
  let l=a+PI/6
  let M=(r,y,z)=>[r*cos(l)-z*sin(l),y,r*sin(l)+z*cos(l)]
  for(let k of [-1,1]){
   b.quad(M(.916,-3.52,0),M(.959,-3.147,k*.326),M(.966,-3.299,k*.211),M(.948,-3.417,k*.306),red)
   b.quad(M(.917,-3.514,0),M(.961,-3.249,k*.14),M(.914,-2.923,0),M(.941,-3.339,-k*.091),rind)
  }
 }
 jewel(b,0,-4.366,0,.212,.212,.214,gold)
 b.pole(0,0,-4.997,.432,.097,red,.063,8)
}

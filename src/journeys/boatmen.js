// 江上小队贴水摇，领帆画鲤，后船载竹篾与卵石。船底随波起伏，索具跟随桅杆。
// 近道的两侧不是同一排景物，来船只能走水面上没有桥墩、护坡的空隙。
import {PI,TAU} from '../util.js'
import {mix,rng} from '../data.js'
import {skin} from '../craft.js'
import {skiff} from '../world/boats.js'
import {beam,chain,relief,jewel} from '../world/toolkit.js'
import {articulate} from '../world/movingPart.js'
import {beside} from './yards.js'
import {cane,pebble,grain,tea,red,coal,jade,reed,ochre,rice,fly,pair} from './cobble.js'
const {sin,cos,min,max,hypot,abs,floor}=Math
function craft(b,first){
 const R=rng(first?674:85)
 skiff(b,false,!first)
 const high=first?10.8:8.932,tar='#3e2419'
 function point(u,v,d=0){
  let x=(u-.638)*(7.08-2.161*v**3)+1.637-1.782*v
  const y=2.568+v*high+u*(.671+1.381*v)+.173*sin(PI*u)-.314*cos(PI*u*2)*v**1.6
  let z=-.717+1.328*u+.841*sin(PI*u)+.637*v+.116*cos(2*PI*v)*sin(PI*u)
  return [x,y,z+d]
 }
 const mast=point(.626,1,.143)
 mast[1]+=.614
 beam(b,[1.712,.73,.04],mast,.119,tar,.079,8,skin.wood)
 for(let k of pair){
  const anchor=[k*5.19,1.31,k*.42]
  beam(b,anchor,mast,.029,tea,.026,5,cane)
  beam(b,anchor,point(k<0?0:1,.011),.026,ochre,.021,5,cane)
 }
 const silk=first?'#b64020':'#ce9a55'
 relief(b,point,15,22,(u,v)=>v<.07||v>.958?tar:first?u<.146?'#963622':u>.862?'#d35527':silk:u<.28?'#b68b56':'#ead2a1',skin.sail,(u,v)=>.819+.16*sin(PI*u)+.053*cos(13*PI*v))
 for(let k of [-.039,.037]){
  const accent=first?'#ffdf97':'#215956'
  for(let u of [.101,.922]){
   const line=[]
   for(let t=0;t<=16;t++)line.push(point(u,t/16,k))
   chain(b,line,accent,.034,4)
  }
  // 鲤尾两笔分叉。颜色直接缝在鼓起的帆面上，帆随浪偏转仍不脱开。
  const swash=(a,z,width,offset,pigment)=>{
   relief(b,(u,v)=>{
    let s=mix(a,z,u)
    const center=.463+.132*cos(8.174*s+1.382)
    const arc=center+offset*u*u
    return point(arc+width*(v-.5)*sin(PI*u)**.763,s,k*1.489)
   },16,3,pigment,grain)
  }
  swash(.266,.773,.284,0,accent)
  swash(.364,.181,.119,.167,accent)
  swash(.36,.177,.079,-.166,accent)
  swash(.558,.748,.116,-.008,first?'#c14421':'#c39c67')
 }
 for(let j=0;j<=8;j++){
  const bar=[]
  for(let i=0;i<=10;i++)bar.push(point(i/10,j/8,-.008))
  chain(b,bar,j===8||j===0?tar:tea,j%8?.033:.067,5,cane)
 }
 let x=mast[0],y=mast[1],z=mast[2]
 jewel(b,x,y,z,.143,.244,.143,ochre,7,6)
 for(let j=0;j<3;j++){
  let s=.88+.37*j
  relief(b,(u,v)=>[x-s*2.176*u,y-.481-j*.104-.368*u+u*u*.803+.227*v,z+sin(u*7.073+j*.778)*.317],7,1,j===1?red:reed,fly)
 }
 b.detail=true
 for(let i=0;i<5;i++){
  const c=i%2?'#807550':'#b89661'
  for(let k of pair)beam(b,[2.163,.671+i*.174,k*.68],[4.614,1.082+i*.169,k*.716],.089,c,.074,6,cane)
 }
 b.detail=false
}
export function launchBoat(make){
 make('mj_leader',b=>craft(b,true))
 make('mj_second',b=>craft(b,false))
 make('mj_barge',b=>{
  skiff(b,false,true)
  for(let i=0;i<4;i++){
   beam(b,[1.2,.717+i*.174,-.46],[4.637,1.117+i*.146,-.5],.084,reed,.081,6,cane)
   beam(b,[1.14,.633+i*.174,-.624],[4.437,1.121+i*.199,-.644],.11,ochre,.094,6,cane)
  }
 })
}
export function watermen(o){
 const R=rng(36211),motion=[]
 function buoy(p,yaw,i,scale){
  const margin=8.643*scale
  p.y=-2.108
  if(o.occupied(p,yaw,14.72*scale,5.67*scale,.961)||!o.free(p,margin+.617))return false
  const [low,high]=o.sampleLot(p,yaw,15.21*scale,6.312*scale)
  if(high>-3.151)return false
  const tilt=articulate(o,o.model[i===2?'mj_barge':i===0?'mj_leader':'mj_second'],p,yaw,scale)
  motion.push({p,yaw,i,scale,tilt,phase:R()*TAU,q:{}})
  o.free(p,margin,true)
  return true
 }
 for(let [s,k,d,n,scale,turn,lead,lane=0] of [
  [1684,-1,37,3,.917,-.381,1],[2073,1,38,3,1.173,-.371,0],[2285,-1,34,2,.957,-.233,2],[2632,-1,37,2,1.26,.558,0,2],
  [3141,1,16,3,1.132,-.547,1],[3328,1,26,2,.734,-.642,2],[3689,1,31,3,1.391,-.674,0],
  [3854,-1,25,4,1.247,.289,1],[3998,1,19,2,1.174,.124,0],[4208,1,19,2,1.019,-.742,0,3],
  [4282,-1,31,3,1.321,-.493,0],[4452,1,29,5,1.764,-.32,0],[4642,1,31,2,1.033,.276,1],
  [4895,-1,17,3,1.44,.42,1],[5023,1,29,3,1.293,-.57,0],[5334,-1,28,4,1.03,.273,2],
  [5460,1,34,3,1.287,.381,0],[5588,1,26,3,1.063,-.235,1],[5729,-1,31,3,1.421,-.347,0],
  [8717,1,51,5,1.46,-.427,1],[8953,-1,67,7,1.824,-.672,0],[9226,1,48,4,1.4,-.712,0],
  [9862,-1,27,3,.943,-.357,2],[10067,1,18,3,1.041,-.651,1],[10419,-1,27,2,.768,.61,1]
 ]){
  for(let q=0;q<n;q++){
   const l=scale*(q===0?1:.63+R()*.267)
   let dd=1
   for(let gap of [0,9.631,-9.232,21.344]){
    const far=max(9.012,d+(q%2)*4+gap)
    let p=o.pos(s+q*18.27*scale*dd,k,far,0,lane)
    if(buoy(p,p.theta+turn+R()*.18,q===0?lead:q%3===1?1:2,l))break
    dd=-dd
   }
  }
 }
 return (r,eye)=>{
  const h=r.t
  for(let a of motion){
   const {p,yaw,scale,phase,q}=a
   if(eye&&(abs(p.x-eye.x)>360||abs(p.z-eye.z)>360))continue
   const t=phase+.831*h
   q.x=p.x+cos(yaw)*sin(t*.881)*.616
   q.z=p.z-sin(yaw)*sin(t*.881)*.616
   q.y=p.y+.127*sin(t*1.689)+.082*cos(t*2.435)
   a.tilt(q,yaw+.04*sin(t*.541),scale,.034*cos(t*1.146),.052*sin(1.37*t))
  }
 }
}

import {buildPart} from './movingPart.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {rng} from '../data.js'
const {sin,cos,abs,max,min}=Math
const rust='#aa3924',mahogany='#673426',dark='#203635',teal='#166764',green='#23766d',chalk='#d4c59e',gold='#f0bf63',ivory='#f6d697',charcoal='#1c2f30',blue='#29615f',ash='#bdb49c'
const sides=[-1,1]
// 六角攒尖小亭。飞檐的起翘单独按每坡建造，瓦沟一直收至宝顶。
function hill(b){
 const theta=TAU/6
 const vertex=(i,h,d)=>[cos(theta*i)*d,h,sin(theta*i)*d]
 for(let j=0;j<6;j++){
  const pt=(u,h,d)=>{
   const l=vertex(j,h,d),r=vertex(j+1,h,d)
   return [l[0]+u*(r[0]-l[0]),h,l[2]+u*(r[2]-l[2])]
  }
  const course=(h,k,d,m,c,l=skin.brick)=>{
   const A=pt(0,h,d),B=pt(1,h,d),C=pt(1,k,m),D=pt(0,k,m)
   b.quad(A,B,C,D,c,1-.061*sin(j*theta),l,[0,0,d*.42,0,d*.42,(k-h)*.25,0,(k-h)*.25])
  }
  course(-12,-.96,8.096,6.214,'#587870')
  course(-.96,-.59,6.24,6.92,ash)
  course(-.594,-.254,6.92,6.92,teal,skin.lintel)
  course(-.254,0,7.05,7.05,ash)
  b.quad(pt(0,0,7.05),pt(1,0,7.05),[0,0,0],[0,0,0],chalk,.911)
  const post=(u,d,h,w,y,c,r=w,n=8,l=0)=>{
   let [x,,z]=pt(u,0,d)
   b.pole(x,z,y,h,w,c,r,n,l)
  }
  post(0,5.216,.533,.497,0,ash,.41)
  post(0,5.216,5.734,.294,.481,rust,.259,9,skin.wood)
  for(let y of [.563,.918,5.093,5.59])post(0,5.216,.101,.328,y,gold)
  if(j!==1){
   for(let d of [0,.333,.666])post(d,6.627,1.39,.11,0,rust)
   for(let y of [.219,1.083])beam(b,pt(0,y,6.627),pt(1,y,6.627),.094,rust,.094,6)
   for(let k=0;k<6;k++){
    beam(b,pt(k/6,.221,6.627),pt((k+.5)/6,1.07,6.627),.046,green,.046,5)
    beam(b,pt((k+.5)/6,1.07,6.627),pt((k+1)/6,.221,6.627),.046,green,.046,5)
   }
  }
  for(let [h,w,d,c] of [[5.37,.113,5.53,gold],[5.726,.314,5.56,teal],[6.103,.278,6.118,rust],[6.637,.355,6.776,mahogany]])beam(b,pt(0,h,d),pt(1,h,d),w,c,w,7,skin.wood)
  for(let k of [0,1]){
   chain(b,[pt(k,4.483,5.237),pt(k?.892:.108,5.19,5.43),pt(k?.685:.315,5.519,5.506)],rust,.139,6)
   for(let f=0;f<3;f++)beam(b,pt(k,5.781+f*.309,5.36+f*.383),pt(k?.877:.123,6.158+f*.24,5.87+f*.407),.153,f===1?teal:rust,.142,5)
  }
  const roof=(v,u,h=0)=>{
   let lift=1-v,tip=abs(2*u-1)
   return pt(u,6.714+v*(1.71+3.471*v)+1.671*tip**3.32*lift*lift+h,.231+8.728*lift)
  }
  relief(b,(v,u)=>roof(v,u),10,20,blue,skin.tile,(v,u)=>.826+.251*sin(u*PI*19.5)**2+.118*v,3)
  for(let k=0;k<20;k++){
   const u=k/20
   b.quad(roof(0,u),roof(0,u+.05),roof(0,u+.05,-.295),roof(0,u,-.295),k%2?dark:teal)
   let line=Array.from({length:9},(_,i)=>roof(i/8,u,.043))
   chain(b,line,k===0?teal:charcoal,k===0?.182:.049,4)
  }
  const lip=Array.from({length:19},(_,i)=>roof(0,i/18,-.288))
  chain(b,lip,gold,.066,5)
  const end=roof(0,0)
  chain(b,[roof(.15,0,.143),pt(0,end[1]+.321,9.127),pt(0,end[1]+.791,9.633),pt(0,end[1]+1.446,9.747)],teal,.128,7)
  beam(b,end,pt(0,6.216,8.96),.037,mahogany,.032,5)
  const q=pt(0,6.21,8.96)
  jewel(b,...q,.477,.66,.477,'#e26133',9,5,skin.lamp)
  for(let e of sides)post(0,8.96,.127,.305,6.201+e*.571,gold,.279)
  post(0,8.96,.946,.081,4.687,rust,.034,5)
 }
 b.pole(0,0,11.228,2.41,.206,dark,.04,8)
 for(let j=0;j<4;j++){
  let radius=.654-.13*j
  jewel(b,0,11.619+.484*j,0,radius,.491,radius,j%2?gold:green,9,6)
 }
}
export function island(o){
 const {terrain,t,at}=o,rand=rng(31629),level=(x,z)=>terrain.at(x,z)
 const on=(s,x,d=0)=>{
  let q=t.sample(s,x)
  q.y=level(q.x,q.z)+d
  return q
 }
 const pine=(q,i,n,a=0)=>at('arborPine'+i,q,a,n,n*.962,n*.856)
 function clump(s,x,w,h,i,tree,turn=0){
  let p=on(s,x,-.126*h-(h>17?4.7:0))
  const a=-p.heading+turn
  if(h>16){
   at('spireJiang'+i,p,a,w,h,w*.811)
   if(tree){
    const d=[.103,-.252,-.156,.088][i]*w
    pine({x:p.x+cos(a)*d,y:p.y+h-.59,z:p.z-sin(a)*d},i,tree,a)
   }
  }else{
   at('qStone'+i,p,a,w,h,w*.86)
   if(tree)pine({...p,y:p.y+h*.647},i,tree,a)
  }
 }
 // 低坡的树丛疏密随岩石转折，高处留一段空白露出远山。
 const pavilion=buildPart(o,'fenTing',hill)
 const porch=on(8253,28.24,3.84)
 at(pavilion,porch,-porch.heading+.813,1.08)
 for(let [s,x,w,h,i,k,a] of [
  [7991,22,7,8,1,9],[8027,32,12,17,3,6],[8036,26,8,7,0,4],[8051,23,4,5,0,3],
  [8092,34,7,7,3,10],[8099,43,15,23,2,8],[8108,33,6,9,0,7],[8114,29,4,4,1,0],
  [8123,32,8,6,0,9],[8131,37,10,9,0,4],[8149,41,10,9,3,7],[8156,34,8,8,2,4],
  [8162,30,4,4,1,4],[8174,36,6,8,0,8],[8186,33,8,12,2,7],[8192,42,9,14,0,4],
  [8197,59,27,51,1,12],[8203,49,13,27,3,11],[8215,51,15,19,2,9],[8202,30,5,6,3,7],
  [8212,31,9,8,0,5],[8216,29,5,6,2,5],[8224,38,11,14,2,12],[8235,28,5,6,1,4],
  [8267,42,11,21,0,10],[8268,22,5,5,2,4],[8277,29,8,13,2,8],[8299,21,6,5,0,4],
  [8075,-35,13,23,1,7],[8086,-23,6,10,0,8],[8102,-18,5,8,3,6],[8135,-28,8,12,1,7],
  [8146,-41,17,25,2,12],[8164,-26,11,13,3,8],[8177,-23,9,17,2,7],
  [8181,-19,6,8,0,5],[8196,-19,5,6,2,0],[8231,-15.9,3,5,2,0],[8248,-27,10,18,3,11],
  [8252,-35,15,25,0,9],[8262,-18,4,8,1,5],[8293,-25,7,10,2,8]
 ])clump(s,x,w,h,i,k,a??(rand()-.5)*.946)
 for(let j=0;j<32;j++){
  let s=8037+rand()*251,p=t.sample(s)
  let w=1.157+rand()*2.051
  let q=on(s,p.rightEdge+4.261+rand()*5.735,-.315)
  at('qSlab'+j%4,q,rand()*TAU,w,w*(.933+rand()*.751),w*.781)
 }
}

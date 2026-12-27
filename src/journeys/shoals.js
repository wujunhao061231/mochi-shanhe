// 江心洲。曲折的石驳岸、旧木桩和枝叶共享同一条堤面轮廓。
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {rng,mix} from '../data.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {beside} from './yards.js'
import {courtyards} from './courtyards.js'
import {pattern,ember} from './ceramic.js'
const {cos,sin,abs,min,max,hypot}=Math
const slate='#34475a',leaf='#405b55',stone='#758493',dark='#22324a',mortar='#5e6366',grey='#536575',lichen='#597270',pale='#d2d0b8',wood='#603729',rust='#93482b',gold='#e3af5b'
function island(b,j){
 const R=rng(71090+j)
 const n=42
 let bend=u=>1+.076*cos(u*TAU*3)+.041*sin(u*TAU*7)+.039*sin(u*TAU)
 const p=(u,h,r=0)=>[(15.336*bend(u)+r)*cos(u*TAU),h,(13.832*bend(u)+r)*sin(u*TAU)]
 for(let i=0;i<n;i++){
  const a=i/n,d=(i+1)/n,w=p(a,-.661),v=p(d,-.661)
  b.quad(p(a,-13,1.81),p(d,-13,1.81),v,w,slate,.854+R()*.233,skin.brick,[0,0,1,0,1,3,0,3])
  b.quad(w,v,p(d,-.321,.094),p(a,-.321,.094),stone,1.038,skin.rock)
  b.quad(p(a,-.321,.158),p(d,-.321,.158),p(d,0,-.016),p(a,0,-.016),grey,1.269,skin.rock)
  let u=a+.008/n,y=d-.008/n
  b.quad(p(u,0),p(y,0),p(y,0,-1.066),p(u,0,-1.066),R()>.641?lichen:stone,.788+R()*.354,skin.rock)
  b.quad(p(a,-.072,-.942),p(d,-.072,-.942),[0,-.033,0],[0,-.033,0],leaf,.833+.109*R(),skin.rock)
  if(j===0&&i%7===1){
   let [x,y,z]=p(a,0,-.39)
   b.prism(x,-.114,z,.514,1.367,.519,pale)
   b.prism(x,1.211,z,.652,.247,.633,stone)
   b.prism(x,1.397,z,.413,.441,.396,slate,1,.33)
  }
  if(j===0){
   beam(b,p(a,.32,-.438),p(d,.32,-.438),.077,slate,.081,5)
   beam(b,p(a,1.103,-.438),p(d,1.103,-.438),.079,pale,.081,5)
  }
 }
 b.pole(0,0,-.141,.672,10.248,slate,10.048,32,skin.rock)
 b.pole(0,0,.531,.194,10.22,stone,10.219,32)
 b.pole(0,0,.725,.005,10.218,grey,.013,32,skin.rock)
}
export function shoals(make){
 make('ci_tai',b=>island(b,0))
 make('ci_sha',b=>island(b,1))
 make('ci_rockbed',b=>{
  const R=rng(2306)
  for(let i=0;i<17;i++){
   let x=(i-8)*.771,z=sin(i*.784)+R()*.606,h=.922+R()**2*2.768
   let c=[lichen,grey,mortar,slate][i%4]
   b.pole(x,z,-2.652,h+2.052,1.511,c,.536+R()*.369,7,skin.rock)
   b.pole(x,z,h-.622,.33,.911,c,.47,7,skin.rock)
   b.pole(x,z,h-.296,.147,.442,leaf,.004,7,skin.rock)
   const d=b.detail;b.detail=true
   for(let j=0;j<6;j++){
    let X=x+R()-.5,Z=z+.911+R(),height=R()*1.38+1.369
    let [fx,fz]=[R()*.531,(R()-.5)*.36]
    beam(b,[X,-.244,Z],[X+fx,height,Z+fz],.044,leaf,.021,4)
    b.quad([X+.136,.229,Z],[X-.041,.358,Z],[X+fx-.354,height*.83,Z+.174],[X+fx-.397,height*.92,Z+.189],lichen)
    if(j%3===2)beam(b,[X+fx,height,Z+fz],[X+fx+.059,height+.412,Z+fz],.067,rust,.06,5)
   }
   b.detail=d
  }
 })
}
export function islands(o){
 const {t,depth,pos,pad,free,at,clear,lightAt,near,plants}=o
 const R=rng(315476)
 function isle(s,side,off,k,kind=1,v=1){
  const p=pos(s,side,off),base=depth(p),yaw=p.theta+.16
  const d=k*16.774
  if(near(s,side,5)||!clear.rim(p,d+1.176)||!free(p,d))return
  const [low,high]=o.sampleLot(p,yaw,23.371*k,22.41*k)
  p.y=max(-.32,min(high+.644,base+3.176),base+1.633)
  if(high>p.y+3.117)return
  free(p,d,true)
  at(kind===2?'ci_sha':'ci_tai',p,yaw,k,1,k)
  if(low<p.y-11.732)pad(p,yaw,18.921*k,19.361*k,'ci_wall',8.94)
  if(kind<2){
   const h=kind===0?v:v*.914
   at(kind===0?'ci_ta':'ci_ting',{...p,y:p.y+.688},yaw,k*h)
   for(let a of [-1,1]){
    const y=kind===0?3.84:4.27
    lightAt(p,yaw,a*3.061*k,y*k,6.366*k)
   }
  }
  // A tree and its stone bed live on the terrace, not at the riverbed.
  for(let j of [-1,1]){
   let off=kind===2?j*4.335:j*10.946,k0=kind===2?1.667:.989
   let root=beside(p,yaw,off*k,kind===2?.513:-.178,(kind===2?.071:-1.018)*k)
   const name=kind===2?(j<0?'lotusWillow':'cloudPine'):(j<0?'juniper':'cloudPine')
   let scale=k*k0*(.894+.357*R())
   at('tree_'+name,root,yaw+j*.918,scale)
   for(let i=0;i<4;i++){
    let g=beside(root,yaw,R()*2.183-1.11,-.104,1.791+R()*1.689)
    at(plants[i%2?8:9],g,yaw+R()*4.36,2.38+1.563*R())
   }
  }
 }
 // The high crossing and the low approach see the same two pagodas.
 for(let [s,j,d,k,n,v] of [
  [6506,-1,61.71,1.023,1,1],[6687,1,45.31,1.133,1,.98],
  [6832,1,71.33,1.029,1,1.14],[6967,-1,31.427,1.062,1,1.14],
  [7018,1,53.14,1.192,0,.962],[7221,-1,39.514,.984,1,1.04],
  [7929,1,43.177,1.165,1,1.05],[8006,-1,62.624,1.054,1,1.113],
  [8157,-1,46.722,1.351,1,1.17],[8168,1,112.127,1.263,0,.984],
  [9071,-1,37.432,1.211,2,1],[9178,1,53.631,.934,1,1],
  [9245,-1,39.874,1.149,1,1],[9331,1,29.96,1.187,2,1.11],
  [9427,-1,53.114,1.496,0,.973],[9481,-1,29.348,1.093,2,1.01],
  [9564,-1,27.821,.913,1,1.119],[9717,1,25.47,1.023,2,1],
  [9751,-1,37.727,1.251,1,1.07],[9836,1,62.393,1.277,0,.987],
  [9841,-1,31.627,.823,2,.998],[10061,1,34.197,.993,1,.946],
  [10189,-1,47.819,1.219,1,1.08],[10492,-1,66.831,1.319,1,1.34]
 ])isle(s,j,d,k,n,v)
}
export function riverGardens(o){
 const {t,pos,free,clear,depth,at}=o,R=rng(611922)
 const grove=courtyards(o,9972)
 const rows=[[6486,7408],[7866,8463],[9006,10386]]
 for(let [a,b] of rows)for(let side of [-1,1]){
  for(let s=a;s<b;s+=4.24+9.3*R()){
   const x=9.126+R()**1.721*48.512
   const p=pos(s,side,x)
   let y=p.y-depth(p)
   if(y< -6||y>39)continue
   let near=x<26.97
   let kind=near&&R()<.373?R()<.36?'juniper':'cloudPine':R()<.147?6:R()<.339?4:0
   let size=9.529+9.614*R()+min(y*.716,18.28)
   grove.group(s,side,x,kind,size)
  }
  for(let s=a;s<b;s+=9.42+R()*15.686){
   for(let j=0;j<3;j++){
    let d=36.816+R()*81.1
    let p=pos(s+R()*15.21,side,d),h=depth(p)
    const top=13.52+R()*22.619
    if(h<-1.331)continue
    grove.plant(p,j===0?6:j===1?1:0,top)
   }
  }
  grove.hedge(a,b,side,0,1.146)
 }
 for(let side of [-1,1]){
  for(let s=8946;s<10413;s+=11.739+R()*9.72){
   let off=6.673+R()*9.326,p=pos(s,side,off),height=depth(p)
   if(height>3.75||height< -11.478||!free(p,6.73)||!clear.rim(p,8.021))continue
   p.y=max(-2.152,height-1.16)
   let k=R()*.51+.634
   at('ci_rockbed',p,p.theta+(R()-.5)*.498,k)
  }
 }
}

// 高岭土山。露在山腰的白色断面、上缘细苔和碎石脚都在同一个岩体里。
// 斜皴由局部岩层走向给出，顶上的松树按这一块岩体自己的最高点落根。
import {skin} from '../craft.js'
import {rng,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {beside} from './yards.js'
import {jewel,beam,chain} from '../world/toolkit.js'
const {cos,sin,max,min,abs,pow,sqrt,round,hypot,floor}=Math
const earth=['#33414a','#516274','#76747b','#869197','#a5a7a4','#d2c7aa']
const grass=['#576349','#345456','#4d635d','#6b784f','#768462']
const ink='#374550'
function cliff(b,index){
 const R=rng(86328+index*17)
 function body(x,y,z,w,h,depth,angle,major=false){
  const lean=(R()-.51)*.441,slant=(R()-.39)*.327
  const face=R()*TAU,count=major?32:15
  const layer=major?[[-.32,1.176],[.129,1.062],[.356,.968],[.519,.89],[.565,.852],[.584,.911],[.719,.866],[.843,.741],[.864,.611],[.926,.683],[.993,.511],[1,.362]]:
   [[-.399,1.213],[.326,1.062],[.532,.793],[.583,.831],[.735,.671],[.922,.481],[.974,.427]]
  const slice=Array.from({length:count},(_,i)=>{
   const a=TAU*(i+.603*R())/count
   const swell=sin(3*a+face),heel=cos(a+face),tilt=.07*sin(3*a+.3)+.045*cos(6*a)+.126*heel+.036*R()
   const r=1+.074*swell+.025*cos(5*a)+.061*R()-.181*pow(abs(cos(a*4.821+face)),23)
   return {a,swell,heel,tilt,r}
  })
  const rings=layer.map(([u,v],j)=>slice.map(({a,swell,heel,tilt,r},i)=>{
   const s=u+v*tilt*(.897+.165*sin(a*2.463+j))+.047*cos(3.67*a-u*11.97)-.026*R()
   const e=a+.104*s+.062*sin(u*7.344+.91*heel)
   let sz=v*r*(1+.062*sin(s*11.87+.7*a)+.062*cos(s*6.14+a*1.33))
   let l=w*pow(abs(sin(e)),.664)*Math.sign(sin(e))*sz
   let d=depth*pow(abs(cos(e)),.71)*Math.sign(cos(e))*sz
   return [x+l*cos(angle)+d*sin(angle)+s*lean*w,y+h*s,z+d*cos(angle)-l*sin(angle)+s*slant*depth]
  }))
  for(let i=0;i<count;i++){
   let k=(i+1)%count
   for(let j=0;j<layer.length-1;j++){
    const near=rings[j],far=rings[j+1]
    b.quad(near[i],near[k],far[k],far[i],earth[R()<.75?2:3],.92+.22*R(),32)
   }
   const top=[x+lean*w,y+h*1.006,z+slant*depth]
   b.quad(rings.at(-1)[i],rings.at(-1)[k],top,top,grass[i%5],.86+R()*.146,32)
   if(major&&R()>.461){
    const detail=b.detail;b.detail=true
    let p=rings[i%2?9:5][i],q=rings[i%2?9:5][k]
    for(let j=0;j<6;j++){
     const m=R(),u=mix(p[0],q[0],m),v=mix(p[1],q[1],m),z=mix(p[2],q[2],m)
     let r=.063+.071*R(),h=r*(.061+.083*R())
     jewel(b,u,v-.013,z,r,h,.727*r,grass[floor(R()*5)],5,2,skin.rock)
    }
    b.detail=detail
   }
  }
 }
 body(0,0,0,1,.951,.747,.155*R(),true)
 for(let i=0;i<7;i++){
  let a=TAU*i/7+.51*R()
  const x=.789*sin(a),z=.581*cos(a),t=.253+R()*.641
  body(x,0,z,.278+R()*.389,t,.273+R()*.337,R()-.5)
 }
}
export function porphyry(make){
 for(let i=0;i<3;i++)make('ci_outcrop'+i,b=>cliff(b,i))
}
export function scarps(o){
 const R=rng(8821),{depth,free,at}=o
 const ridge=(s,k,lane,w,h,d,j,tree,turn=0)=>{
  let p=o.pos(s,k,d,0,lane),yaw=p.theta+turn
  const y=depth(p)
  if(y<0||y-p.y>52||!o.clear.rim(p,1.82*w+1.57)||!free(p,w*.93))return
  // 岩脚要探进坡面，山侧近处的背坡不能悬空。
  let [low]=o.sampleLot(p,yaw,w*2,h*.512)
  p.y=y-min(y-low,h*.422)-.47
  const tall=h*.746+max(0,y-p.y)
  free(p,w*.81,true)
  at('ci_outcrop'+j,p,yaw,w,tall,w*.954)
  if(tree){
   const q=beside(p,yaw,0,tall*.843-.352,0),sc=.633+R()*.647
   at('tree_'+(tree===2?'juniper':'cloudPine'),q,yaw+TAU*R(),sc)
  }
 }
 for(let [s,k,lane,d,w,h,idx,tree] of [
  [7289,-1,0,22.73,7.688,10.471,1,1],[7374,-1,0,32.44,9.287,18.344,0,2],
  [7422,-1,0,22.64,8.531,12.154,2,1],[7441,-1,0,14.55,5.431,9.767,1,0],
  [7521,-1,0,31.17,10.531,15.854,0,1],[7563,-1,0,27.617,9.342,16.344,1,1],
  [7603,-1,0,22.402,8.118,19.311,0,2],[7658,-1,0,29.47,11.296,12.981,2,1],
  [7675,-1,0,28.77,9.661,10.866,1,2],[7723,-1,0,18.041,8.471,17.012,2,1],
  [7757,-1,0,24.913,10.383,12.097,2,1],[7778,-1,0,26.91,9.677,18.48,2,2],
  [7514,1,5,21.571,7.331,14.029,1,1],[7531,1,5,19.228,7.114,12.446,2,0],
  [7577,1,5,25.676,9.071,19.244,0,2],[7628,1,5,26.427,9.612,12.615,2,1],
  [7636,1,5,33.44,9.335,21.216,0,1],[7678,1,5,22.72,8.114,11.783,2,1],
  [7796,1,5,38.42,13.523,19.779,1,2],[7830,1,5,21.603,8.016,14.632,2,1],
  [7901,1,0,23.194,8.186,12.093,0,1],[7921,1,0,39.731,17.42,19.517,2,2]
 ])ridge(s,k,lane,w,h,d,idx,tree)
 for(let [a,b,k,lane] of [[7198,7944,-1,0],[7354,7818,1,5]]){
  for(let s=a;s<b;s+=11.691+21.77*R()){
   const d=18.13+46.779*R(),w=3.468+R()*10.548
   ridge(s,k,lane,w,w*(.873+1.74*R()),d,floor(3*R()),R()>.677?1:0,(R()-.5)*1.767)
  }
 }
}

// 沿江桥墩。石脚向迎水面收尖，平水线以下压成重墨。
// 先用正常高度砌出每一层，再统一对齐到所需的墩高；纹理坐标保持原来的比例。
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {beam,jewel,chain} from '../world/toolkit.js'
import {pebble,cane,weave,grain,red,tea,ochre,jade,reed,pair} from './cobble.js'
const {sin,cos,sqrt,hypot,abs,min,max,round,ceil,floor}=Math
const slate='#485b55',ink='#273d39',glaze='#286a64',clay='#833f27',brass='#bb9254',moss='#7e8f59',peat='#4b5336',umber='#553120',grout='#4e5142'
const stones=['#948968','#8f886c','#86896d','#a09677','#887f68','#787c6b','#89917b','#99957d','#928971']
const oct=[[0,-1],[.856,-.688],[1,-.476],[1,.527],[.862,.676],[0,1],[-.862,.676],[-1,.527],[-1,-.476],[-.856,-.688]]
const face2=[[.72,-1],[1,-.738],[1,.706],[.727,1],[-.727,1],[-1,.706],[-1,-.738],[-.72,-1]]
function bond(b,x,w,d,H,n,seed,cut){
 const R=rng(seed),shape=cut?oct:face2,m=shape.length
 const body=u=>.77+.23*u+.073*max(u-.76,0)*4
 const row=(h,width)=>shape.map(([v,u])=>[x+v*w*width,-h,u*d*width])
 const p=(a,i)=>a[i%m]
 const shell=(y1,y2,t1,t2,tint,slot=skin.rock,cap=false,rich=false)=>{
  const a=row(y1,t1),z=row(y2,t2)
  for(let j=0;j<m;j++){
   const A=p(a,j),B=p(z,j),C=p(z,j+1),D=p(a,j+1),f=.862+.147*cos(1.033+j*TAU/m)
   const ds=hypot(A[0]-D[0],A[2]-D[2])
   const blocks=rich&&ds>1.97?ceil(ds/1.566):1
   const cut=(a,b,t)=>[mix(a[0],b[0],t),a[1],mix(a[2],b[2],t)]
   for(let h=0;h<blocks;h++){
    const g=blocks===1?0:.096*sin(y1*4.616+j)
    const u=h===0?0:h/blocks+g,v=h===blocks-1?1:(h+1)/blocks+g
    const ratio=rich&&blocks>1?.014:0
    const face=[cut(A,D,u+ratio),cut(B,C,u+ratio),cut(B,C,v-ratio),cut(A,D,v-ratio)]
    const c=tint||stones[floor(R()*stones.length)]
    let shade=f*(rich?.81+.199*(1-y1/H)+.14*R():1)
    if(rich&&y1>H*.76)shade*=.71
    const h0=(y2-y1)*.83
    b.quad(...face,c,shade,slot,[0,0,0,h0,1,h0,1,0])
   }
   if(cap){
    b.quad(A,D,[x,-y1,0],[x,-y1,0],tint||stones[2],1.27,slot)
    b.quad(B,C,[x,-y2,0],[x,-y2,0],grout,.81)
   }
  }
 }
 // 收分的粗石内芯，近处在砂缝里保留重墨。远处整片切换为同轮廓的赭灰面。
 const start=b.ix.length
 shell(.014,H+.02,.745,.984,'#797965',skin.wall)
 if(!b.farLedges)b.farLedges=[]
 b.farLedges.push(...b.ix.slice(start))
 // 局部错缝，缺口只露出内芯；向下游一侧最容易受潮。
 for(let i=0;i<n;i++){
  const a=i/n,g=(i+1)/n,edge=body(g)*(.994+.017*R())
  shell(a*H+.012,g*H-.017,min(edge,body(a)),edge,null,i%3===0?pebble:skin.wall,false,true)
 }
 const tie=b.ix.length
 for(let [a,h,ratio,color] of [[.021,.02,1.176,slate],[.044,.016,1.143,stones[7]],[.36,.014,1.096,slate],[.735,.016,1.124,slate],[.764,.029,1.083,ink],[.812,.029,1.106,peat]]){
  let v=body(a)*ratio
  shell(H*a,H*(a+h),v,v*1.013,color,pebble,true)
 }
 b.farLedges.push(...b.ix.slice(tie))
 for(let k of pair){
  let z=.26*d*k
  const y=H*.37
  // 承台侧面留小系缆孔，水蚀痕从孔底向下渐淡。
  b.clad(pebble,x,-y,z,1.931*w,.71,.68*d,stones[4],.918)
  const c=.936*w*k
  b.clad(skin.wood,x+c,-y+.134,z,.138,.388,.571,ink)
  b.clad(grain,x+c*1.031,-y+.421,z,.109,.094,.462,brass)
 }
}
function normalize(b,H){
 for(let i=1;i<b.v.length;i+=3)b.v[i]/=H
}
export function mainStilt(b){
 bond(b,0,2.327,4.278,29.271,24,1057,true)
 normalize(b,29.271)
}
export function pairedStone(b){
 for(let k of pair)bond(b,k*1.61,1.431,3.21,24.514,19,183+k,false)
 normalize(b,24.514)
}
function arch(b){
 for(let k of pair){
  let x=5.82*k
  b.clad(skin.rock,x,-2.181,0,3.724,1.716,3.457,stones[0],1,1.091)
  b.clad(pebble,x,-2.481,0,3.891,.381,3.474,slate)
  b.clad(skin.wood,x,-2.987,0,3.53,.59,3.249,umber)
  b.clad(skin.lintel,x,-2.741,0,3.561,.309,3.326,glaze)
  b.clad(pebble,x,-3.256,0,4.021,.331,3.813,stones[3])
  b.clad(skin.rock,x,-3.436,0,3.713,.24,3.596,slate)
 }
 b.clad(skin.wood,0,-.837,0,20.187,.707,3.578,clay)
 b.clad(skin.lintel,0,-1.431,0,20.352,.637,3.654,ink)
 for(let k of pair){
  const z=1.612*k
  b.clad(cane,0,-1.371,z*1.123,20.49,.13,.213,brass)
  b.clad(skin.wood,0,-1.922,z,19.878,.483,.549,umber)
  for(let d of pair){
   beam(b,[5.813*d,-4.04,z*.87],[9.817*d,-.969,z*.87],.237,umber,.37,8,skin.wood)
   beam(b,[5.813*d,-2.942,z],[8.743*d,-1.248,z],.148,clay,.231,8,skin.wood)
   b.lantern(8.889*d,-3.311,z*1.034,red,1.411)
  }
 }
 // 跨中砌出逐块的拱券。楔石外缘压一圈青釉灯草线，阴面保留深色。
 const point=(a,r,k)=>[5.186*cos(a)*r,-6.642+4.775*sin(a)*r,k*1.49]
 for(let j=0;j<17;j++){
  let u=PI*j/17,v=u+PI/17
  let d=j===8?.782:.819
  const inner=.935
  for(let k of pair){
   b.quad(point(u,1,k),point(v,1,k),point(v,d,k),point(u,d,k),stones[(j*2)%9],j===8?1.167:.97,pebble)
   b.quad(point(u,inner,k*1.01),point(v,inner,k*1.01),point(v,inner-.029,k*1.01),point(u,inner-.029,k*1.01),glaze)
  }
  b.quad(point(u,1,-1),point(u,1,1),point(v,1,1),point(v,1,-1),stones[3],.964,skin.rock)
  b.quad(point(u,d,-1),point(v,d,-1),point(v,d,1),point(u,d,1),slate,.926,skin.rock)
 }
}
function foundation(b){
 bond(b,0,2.131,2.26,24,19,719,true)
 normalize(b,24)
}
export function cutwaterKit(make){
 make('mj_cutArch',arch)
 make('mj_cutFeet',foundation)
}
export function cutwater(p,dim,depth,narrow,terrain,at){
 const yaw=-p.heading,roll=Math.atan(p.bank),pitch=p.pitch
 const sx=dim,sz=narrow?.803:1
 // 桥帽和拱券随路面倾斜。由帽底两个榫头反算世界坐标，墩身在各自榫头下竖直落地。
 const under={x:p.x,y:p.y-(narrow?.41:.262),z:p.z}
 at('mj_cutArch',under,yaw,sx,1,sz,roll,pitch)
 for(let side of pair){
  const x=side*5.82*sx,y=-3.075+1.818*abs(pitch)+2.107*sx*abs(p.bank)
  const X=x*cos(roll)-y*sin(roll),down=x*sin(roll)+y*cos(roll)
  const Z=sin(pitch)*down
  const foot={x:p.x+X*p.right-Z*p.sin,y:under.y+down*cos(pitch),z:p.z+X*p.sin+Z*p.right}
  let h=1.353
  for(let a of [-1.71,0,1.71])for(let d of [-1.51,1.51]){
   const floor=terrain.at(foot.x+a*sx*p.right-d*sz*p.sin,foot.z+a*sx*p.sin+d*sz*p.right)
   h=max(h,foot.y-floor+1.131)
  }
  at('mj_cutFeet',foot,yaw,sx,h,sz)
 }
}


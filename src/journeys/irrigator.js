// 桐花渠。并排的两只竹箍用斜向轮辐牵住，轮缘束二十只汲筒。
// 轮与木架分开。转轴固定，绳结和汲筒同轮转，竹槽的挑口固定在轮轴上方。
import {PI,TAU} from '../util.js'
import {rng,mix,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,relief,jewel,chain} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {stream} from '../world/runningWater.js'
import {articulate} from '../world/movingPart.js'
import {beside} from './yards.js'
import {passages} from './passage.js'
import {canals} from './tiller.js'
import {cane,pebble,grain,reed,ochre,rice,tea,coal,red,jade,pair} from './cobble.js'
const {abs,min,max,sin,cos,floor,ceil,sign}=Math
const cedar='#733c20',bronze='#5d3921',lime='#c79e50',palm='#9c6934',green='#27675d',lacquer='#a73b28'
const xyz=p=>[p.x,p.y,p.z]
const spoke=(a,r,z)=>[r*cos(a),r*sin(a),z]
function hoops(b){
 const R=rng(5307)
 const n=20
 let circle=(r,z,c,w,n)=>{
  chain(b,Array.from({length:n+1},(_,i)=>spoke(TAU*i/n,r,z)),c,w,6,cane)
 }
 for(let k of pair){
  circle(6.66,k*.919,tea,.109,60)
  circle(6.873,k*.83,lime,.114,60)
  circle(6.069,k*.802,cedar,.112,60)
  circle(5.71,k*.783,ochre,.052,60)
  circle(2.61,k*.681,cedar,.111,40)
  circle(2.733,k*.683,reed,.041,40)
  circle(1.118,k*.687,lacquer,.135,40)
  beam(b,[0,0,0],[0,0,k*1.196],.619,tea,.603,16,skin.wood)
  circle(.612,k*1.137,ochre,.097,28)
  jewel(b,0,0,k*1.191,.546,.546,.159,cedar,10,6)
 }
 for(let i=0;i<n;i++){
  const a=TAU*i/n
  for(let k of pair){
   const p=spoke(a,.24,k*.717),q=spoke(a+.119,6.841,k*.814)
   beam(b,p,q,.116,i%2?cedar:palm,.086,6,cane)
   beam(b,spoke(a,1.157,k*.669),spoke(a-.201,6.916,k*.859),.058,i%2?reed:ochre,.041,5,cane)
   beam(b,spoke(a,6.111,k*.873),spoke(a+.331,6.816,k*.871),.044,tea,.041,5,cane)
   if(i%2===0){
    let x=spoke(a,2.66,k*.762)
    jewel(b,...x,.17,.17,.081,red,6,4)
   }
  }
  beam(b,spoke(a+.103,6.726,-1.13),spoke(a+.103,6.726,1.13),.093,cedar,.088,6,cane)
  const blade=(x,k)=>spoke(a+.089+.036*x,6.071+x,k*.861)
  b.quad(blade(-.31,-1),blade(1.03,-1),blade(1.03,1),blade(-.31,1),i%3?ochre:jade,.771+.217*R(),cane)
  const pin=(t,ang,r=.227)=>spoke(a-.117+t*.149+.027*cos(ang),6.97+.39*t+r*sin(ang),.522+t*.39+r*cos(ang))
  relief(b,(v,u)=>pin(v,u*TAU),2,10,i%3===1?'#b98540':'#e6bf6c',cane,(v,u)=>.83+.21*sin(TAU*u))
  relief(b,(v,u)=>pin(.941+.059*v,u*TAU,.189),1,10,coal)
  b.detail=true
  for(let v of [.144,.26,.819,.977]){
   chain(b,Array.from({length:11},(_,j)=>pin(v,j*TAU/10,.229)),v>.87?reed:tea,.029,4)
  }
  relief(b,(v,u)=>pin(.974,u*TAU,.201*v),1,10,'#503623')
  b.detail=false
 }
}
function footing(b){
 for(let k of pair){
  let z=k*1.922
  beam(b,[-.317,.011,z],[.321,.007,z],.731,bronze,.665,11,skin.wood)
  for(let l of pair){
   const x=l*2.873
   b.clad(skin.rock,x,-9.219,z,1.192,3.556,1.239,'#76735d',.931,.818)
   beam(b,[x,-6.777,z],[l*.041,.786,z],.264,tea,.192,8,skin.wood)
   beam(b,[x,-7.131,z],[x*.276,-.292,z+.663*k],.212,cedar,.184,7,cane)
   for(let t of [.21,.27,.592,.651]){
    let p=u=>[mix(x,.041*l,u),mix(-6.777,.786,u),z]
    beam(b,p(t),p(t+.028),.285,t<.214||t>.65?ochre:lacquer,.284,8,cane)
   }
   beam(b,[x*.76,-5.013,z],[0,-.575,z],.127,lime,.091,6,cane)
  }
  for(let y of [-4.665,-3.996,-.344,.621]){
   let span=y<-1?2.837:1.167
   b.clad(skin.wood,0,y,z,span*2,.241,.69,y<0?cedar:bronze)
  }
  b.clad(skin.rail,0,.636,z,2.567,.26,.678,green)
  b.clad(skin.wood,0,.886,z,2.731,.132,.741,ochre)
  jewel(b,0,.037,z*1.206,.302,.304,.094,reed,8,4)
 }
 beam(b,[0,0,-2.368],[0,0,2.336],.275,bronze,.272,12,skin.wood)
}
// 把浅池和导槽画进同一套局部坐标。水面在隘口被筒轮拨碎，坡背水不逆流。
function wetBox(o,water,p,scale,k,R,j){
 const yaw=p.theta
 function q(x,y,z){
  return xyz(beside(p,yaw,x*scale,y*scale,z*scale))
 }
 const base=beside(p,yaw,0,-6.896*scale,0)
 o.pad(base,yaw,20.483*scale,8.231*scale,'mj_pad',.213)
 piece(o,'mj_cistern'+j,b=>{
  for(let s of pair){
   const [x,y,z]=q(0,-6.831,3.746*s)
   for(let u=0;u<13;u++){
    const l=u*1.562-10.133,end=l+1.555
    let h=-6.093+R()*.082
    for(let v of [.42,-.42]){
     let t=3.677*s+v
     b.quad(q(l,-8.311,t),q(end,-8.311,t),q(end,h,t),q(l,h,t),'#615e4d',.931+.154*R(),pebble)
    }
    const z=3.677*s
    b.quad(q(l,h,z-.437),q(l,h,z+.437),q(end,h,z+.437),q(end,h,z-.437),'#a39873',.91+R()*.163,pebble)
   }
   const x0=10.112*s
   beam(b,q(x0,-6.421,-3.671),q(x0,-6.421,3.671),.384,bronze,.401,8,cane)
   beam(b,q(x0,-6.022,-3.671),q(x0,-6.022,3.671),.156,tea,.138,7,cane)
  }
  relief(b,(u,v)=>q(19.94*(u-.5),-6.572+.061*cos(v*6.914+u*27.713),6.524*(v-.5)),24,8,'#3b9889',grain,(v,u)=>.837+.166*sin(6.446*u+16.284*v))
 },o.mineral)
 for(let c=0;c<8;c++){
  let z=(R()-.5)*5.426
  water.panel((v,u)=>q(k*(v-.5)*19.941,-6.411+.048*sin(v*12.341),u*.976+z+.136*cos(v*19.741)),3,18,.579,.36+R()*.263,'#87d5cc')
 }
 const hit=(v,r)=>q(k*(2.086+2.594*r()),-6.576,2.393*(v-.5))
 water.beads(hit,137,1.381,rice,.816)
 water.beads(hit,33,1.571,'#c9eee9',.676,1)
}
// 杯口从高处向槽内抛水。窄口的余水落回池边，不挡驾驶舱的前窗。
function empty(water,p,k,scale){
 const R=water.random
 const q=(x,y,z)=>xyz(beside(p,p.theta,x*scale,y*scale,z*scale))
 for(let i=0;i<12;i++){
  let a=R()*.446+.303,off=R()*.849
  let top=6.311+R()*.548
  function toss(v,u){
   let x=-k*(2.431+off+1.674*v+u*a)
   let y=top+.837*v-3.586*v*v+.083*sin(7.517*v+u*1.372)
   let z=.771+v*1.892
   return q(x,y,z)
  }
  water.panel(toss,2,12,.427+.23*R(),1.141+.863*R(),i%3?rice:'#7ac4b8')
  water.beads((u,r)=>toss(.67+r()*.32,u),13,.467,'#e3fcf0',.928)
 }
}
function trellis(o,water,u,p,scale,j){
 const R=water.random,k=u.side,yaw=p.theta
 const q=(x,y,z)=>xyz(beside(p,yaw,x*scale,y*scale,z*scale))
 const span=j===1?23.476/scale:3.979
 const x=-4.666*k,angle=span>12?.042:.12
 const bed=t=>4.017-angle*t
 piece(o,'mj_dipperGate'+j,b=>{
  // 槽身略微倾斜。绞架外的端头和收水口都立支架，横槽只过中间一架。
  let sections=ceil(span/1.84)
  for(let h=0;h<sections;h++){
   const z=1.728+span*h/sections,v=1.728+span*(h+1)/sections
   const frame=(d,t)=>q(x+cos(t)*.986,bed(d)-.931*sin(t),d)
   for(let m=0;m<10;m++){
    let a=m*PI/10,l=(m+1)*PI/10
    b.quad(frame(z,a),frame(v,a),frame(v,l),frame(z,l),m%3?palm:cedar,.837+.167*sin(a),cane)
   }
   const rim=t=>q(x+cos(t)*1.057,bed(z)-1.009*sin(t),z)
   chain(b,Array.from({length:13},(_,i)=>rim(i*PI/12)),h%3===0?red:tea,.081,5,cane)
   for(let v0 of pair)beam(b,q(x+v0,bed(z),z),q(x+v0,bed(v),v),.127,lime,.121,6,cane)
   b.quad(q(x-.836,bed(z)-.24,z),q(x+.836,bed(z)-.24,z),q(x+.836,bed(v)-.24,v),q(x-.836,bed(v)-.24,v),'#498f86',.997,grain)
  }
  const posts=[2.276,span>12?span+.619:span+.813]
  if(span>12)posts.push(5.372)
  for(let z of posts){
   const y=bed(z)-1.218
   for(let l of pair){
    let base=-8.896
    if(z>10){
     const target=beside(p,yaw,scale*(x+l*1.363),0,scale*z)
     base=min(base,(o.depth(target)-p.y-.513)/scale)
     o.free(target,2.811,true)
    }
    let a=q(x+l*1.364,base,z),q0=q(x+l*1.277,y+.552,z)
    beam(b,a,q0,.258*scale,bronze,.206*scale,9,skin.wood)
    beam(b,q(x+l*1.313,y-3.12,z),q(x,y+.138,z),.113,cedar,.12,6,cane)
    for(let d of [0,1,2]){
     const y0=y-.513-d*.124
     beam(b,q(x+l*1.287,y0,z),q(x+l*1.287,y0+.124,z),.243,d===1?lime:red,.243,8,cane)
    }
   }
   const a=q(x-2.158,y,z),end=q(x+2.158,y,z)
   beam(b,a,end,.193,green,.193,8,skin.wood)
   beam(b,q(x-1.848,y-.259,z),q(x+1.848,y-.259,z),.097,ochre,.097,7,cane)
   beam(b,q(x-1.844,y-.618,z),q(x+1.844,y-.618,z),.136,lacquer,.136,7,skin.wood)
   for(let l of pair){
    const d=q(x+l*1.76,y-1.392,z)
    beam(b,q(x+l*1.76,y-.631,z),d,.033,coal)
    jewel(b,...d,.287,.453,.281,red,8,6)
   }
  }
 },o.mineral)
 // 车手只需压上湿痕，位置始终留在本侧轮胎内。
 for(let i=0;i<11;i++){
  const w=.11+R()*.386,d=(R()-.5)*1.24
  const show=j===1&&i>3
  const from=show?span+1.664:5.421
  const h=bed(from)-.33
  const pour=(v,l)=>q(x+d+w*l+.259*sin(11*v+1.317*l),h+.776*v-(h+7.121)*v*v,from+(show?2.633:1.884)*v)
  water.panel(pour,2,21,.547+.291*R(),.633+.377*R(),i%3?'#daf8ec':'#4bb5b2')
  water.beads((t,r)=>pour(.97+.027*r(),r()-.5),18,.808,'#ecffed',.796)
 }
}
export function dipperModels(make){
 make('mj_wheel',hoops)
 make('mj_wheelFoot',footing)
}
export function drawFurrow(o){
 const w=stream(o,53811),R=w.random,F=passages(o,1),gear=[]
 for(let j=0;j<canals.length;j++){
  let u=canals[j],k=u.side,scale=u.span
  const p=o.pos(F.s(u.s-4.41*scale),k,8.641*scale,5.744*scale,1)
  const yaw=p.theta
  gear.push({turn:articulate(o,o.model.mj_wheel,p,yaw,scale),p,yaw,k,scale,phase:u.phase})
  o.at('mj_wheelFoot',p,yaw,scale)
  wetBox(o,w,p,scale,k,R,j)
  empty(w,p,k,scale)
  trellis(o,w,u,p,scale,j)
  for(let v of pair){
   const base=beside(p,yaw,v*5.485*scale,-5.647*scale,0)
   o.free(base,7.374*scale,true)
   for(let i=0;i<8;i++){
    const a=beside(base,yaw,v*(R()-.36)*10.667,0,(i%2?1:-1)*(5.963+R()*1.322))
    if(!o.clear.rim(a,2.34))continue
    a.y=o.depth(a)-.103
    o.at('mj_tuft'+(R()<.48?0:1),a,R()*TAU,.837+R()*.56)
   }
  }
 }
 w.seal()
 return (r,eye)=>{
  for(let g of gear){
   const {p,yaw,turn,scale,k,phase}=g
   if(abs(p.x-eye.x)>410||abs(p.z-eye.z)>410)continue
   turn(p,yaw,scale,k*(r.t*.487/scale+phase))
  }
 }
}

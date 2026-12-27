// 层层淘洗。桥西执壶，桥东承盏。水弧落进大盏，再经倾斜木槽流入下层水碓的蓄水阁。
// 用实地相邻两路的横断面定坡。水只在车道上空通过，不在屏幕前一闪而过。
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {mix,rng} from '../data.js'
import {jewel,beam,chain} from '../world/toolkit.js'
import {stream} from '../world/runningWater.js'
import {beside} from './yards.js'
import {lampion,pattern,ebony,body,ink,blue,gold,throwPot} from './ceramic.js'
import {courtyards} from './courtyards.js'
import {roof} from './firedBrick.js'
const {sin,cos,max,min,abs,atan2,sqrt,hypot,round,floor}=Math
const slate='#384456',mist='#85bfc5',base='#8c6a56',ash='#59616c',reed='#d4ac72',golden='#d79b4c',paper='#e8e6d8',red='#97412a',leaf='#89a2a0',rain='#345972',jade='#1b4d74',wood='#693923',dark='#462821'
const pair=[-1,1]
const put={left:-22.318,right:18.736,deck:3.776,reach:8.936,lip:11.324,landing:6.341}
const {left,right,reach,lip,landing,deck}=put
function ceramicColumn(b){
 const h=14.631
 // 倚山圆墩，层层承托青瓷。瓷腹本身留白比钴料多，两道折枝花带隔开。
 throwPot(b,0,0,0,7.154,deck,[[1,0,slate,26],[.884,.186,ash,26],[.875,.304,base],[.742,.436,ebony],[.666,.561,red],[.632,.695,golden],[.731,.76,red],[.758,.844,dark],[.771,.951,reed],[.751,1,wood],[0,1]],44)
 throwPot(b,0,deck,0,5.113,h,[[.501,0,body],[.504,.023,blue],[.504,.041,body],[.462,.056,body,pattern],[.725,.15,body],[.85,.224],[.945,.314,body,pattern,.014],[.997,.416,body,pattern,.284,.4],[1,.48,body,pattern,.55,.543],[.984,.547,body,pattern,.748,.75],[.921,.608,blue,0,.04,.993],[.904,.621,body],[.777,.692,body],[.666,.726,blue],[.636,.735,body,pattern],[.432,.777,body],[.348,.819,blue],[.333,.831,body],[.343,.914,body,pattern],[.437,.954,body],[.461,.979,blue],[.459,.991,body],[.388,1,ink],[.37,.952]],60,4)
 throwPot(b,0,deck+h,0,2.411,1.836,[[.967,0,blue],[.994,.064,body],[.933,.152,body,pattern],[.721,.291,body],[.304,.408,blue],[.184,.457,body],[.273,.662,body],[.224,.871,blue],[0,1]],48,4)
 // 从壶肩到流口连续构造双层曲面。外缘截面垂直于流口的切线。
 const spine=[[3.544,6.616,1.783],[4.736,6.931,1.596],[5.542,7.423,1.303],[6.087,8.213,1.112],[6.593,9.387,.954],[7.02,10.212,.861],[7.652,10.917,.867],[8.308,11.225,.932],[8.75,11.306,.954],[reach,lip,1.071]]
 function point(i,k,inner=false){
  const [x,y,r]=spine[i],u=spine[max(0,i-1)],v=spine[min(spine.length-1,i+1)]
  let a=atan2(v[1]-u[1],v[0]-u[0])
  const h=r*(inner?.833:1)*cos(k)
  return [x-h*sin(a),deck+y+h*cos(a),r*sin(k)]
 }
 for(let i=0;i<spine.length-1;i++)for(let j=0;j<24;j++){
  let a=j*TAU/24,z=(j+1)*TAU/24,tile=(i===1||i===5||i===7)
  b.quad(point(i,a),point(i+1,a),point(i+1,z),point(i,z),tile?blue:body,.94+.13*cos(a))
  if(i>=7)b.quad(point(i,a,true),point(i+1,a,true),point(i+1,z,true),point(i,z,true),ink)
  if(i===8)b.quad(point(9,a),point(9,a,true),point(9,z,true),point(9,z),body)
 }
 const curve=Array.from({length:34},(_,i)=>{
  const a=i/33
  return [-2.744-5.284*sin(Math.pow(a,.868)*PI),deck+12.393-6.081*a+1.966*sin(5.137*a),.132*cos(a*5),.478+.221*abs(a-.5)*2]
 })
 chain(b,curve,body,.49,12)
 for(let k of pair){
  chain(b,curve.map(([x,y,z,r])=>[x,y,z+k*r*.951,.086]),blue,.083,6)
  for(let j=0;j<5;j++){
   const x=k*(5.17+.391*sin(j*.831))
   jewel(b,x,deck*.474,j*.491-.89,.314,.378,.265,gold,7,4)
  }
 }
}
function tea(b){
 // 花口盏。瓣尖微微起翘，内收的十二瓣在落水处围住一团青影。
 const line=[[.577,0,blue],[.569,.29,paper],[.576,.541,ink],[.557,.63,body],[.622,.833,body,pattern,.03],
  [.769,2.126,body,pattern,.29],[.857,3.512,body,pattern,.63],[.912,4.927,jade],[.966,5.916,body],[1,6.637,blue],[1,6.75,paper],[.965,6.82,gold],[.941,6.789,body,pattern],[.891,5.85,body],[.686,3.146,body],[0,2.431,ash]]
 const p=(i,u)=>{
  const [r,h]=line[i]
  let wave=cos(u*12),fade=h/6.89
  let w=(6.644+.274*wave*fade)*r
  return [w*cos(u),h+.139*wave*fade*fade,w*sin(u)]
 }
 for(let i=0;i<line.length-1;i++)for(let j=0;j<84;j++){
  let a=j*TAU/84,q=a+TAU/84,u=j/14,v=(j+1)/14,l=line[i],y=l[4]||.014,z=line[i+1][4]||.99
  b.quad(p(i,a),p(i,q),p(i+1,q),p(i+1,a),l[2],.929+.12*sin(a+.2),l[3]||0,[u,y,v,y,v,z,u,z])
 }
 b.prism(0,.252,0,5.638,.254,5.38,blue)
 for(let j=0;j<72;j++){
  const water=a=>[6.432*cos(a),landing,6.432*sin(a)]
  const a=TAU*j/72
  b.quad([0,landing,0],water(a),water(a+TAU/72),[0,landing,0],mist,1,30)
 }
}
function frame(b){
 // 由盏腹出水，用阴榫锁住长槽，两边是承重斜撑。
 const y=x=>5.59-.064*(x-24.7)
 const spot=(x,h,z)=>[x,y(x)+h,z]
 const mat=[[.871,-.267,.871,.664,red],[-.871,-.267,-.871,.664,red],[-.871,-.22,.871,-.22,wood],[-.863,.246,.863,.246,mist]]
 for(let j=0;j<7;j++){
  const l=23.618+3*j,r=l+3.01
  for(let [z,a,x,h,c] of mat)b.quad(spot(l,a,z),spot(l,h,x),spot(r,h,x),spot(r,a,z),c,1,c===mist?30:skin.wood,[0,0,1,0,1,1,0,1])
  for(let k of pair){
   for(let [h,col,w] of [[.651,reed,.117],[-.227,dark,.193]])beam(b,spot(l,h,k*.872),spot(r,h,k*.872),w,col,w,6,skin.wood)
   b.clad(skin.wood,l,y(l)-.543,k*.988,.21,1.38,.194,wood)
  }
  b.clad(skin.wood,l,y(l)-.656,0,.32,.281,2.514,red)
  if(j%2===0&&j>0){
   for(let k of pair){
    b.pole(l,k*.992,-5.236,y(l)+4.931,.261,wood,.228,8,skin.wood)
    b.pole(l,k*.992,-4.912,4.789,.43,stone,.331,8,skin.wall)
    for(let m of pair)beam(b,spot(l,-3.239,k*.992),spot(l+2.741*m,-.618,k*.928),.136,wood,.119,6,skin.wood)
    b.pole(l,k*.992,y(l)-1.617,.377,.323,reed,.312,7)
   }
   b.clad(skin.wood,l,y(l)-1.237,0,.612,.571,2.997,brown)
  }
 }
}
function stand(b){
 // 每座台基收成八边形，斜撑之间透出远山。下方的灰青砖砌实，水从中间退走。
 throwPot(b,0,-9.85,0,7.564,9.942,[[.863,0,stone,26],[.839,.158,ash],[.89,.192,wood],[.87,.229,stone],[.848,.289,deep],[.853,.318,ash],[.847,.364]],16)
 for(let j=0;j<12;j++){
  const a=j*TAU/12,x=5.417*cos(a),z=5.417*sin(a)
  b.pole(x,z,-7.921,7.655,.37,dark,.307,8,skin.wood)
  for(let h of [-6.027,-2.309,-1.842])b.pole(x,z,h,.213,.396,reed,.413,9)
  for(let m of pair)beam(b,[x,-4.513,z],[5.751*cos(a+m*.422),-1.219,5.751*sin(a+m*.422)],.192,wood,.161,6,skin.wood)
  b.clad(skin.wood,x,-1.619,z,1.43,.418,.932,red)
  if(j%2===1)lampion(b,6.481*cos(a),-2.362,6.481*sin(a),1.751)
 }
 throwPot(b,0,-1.218,0,7.466,1.268,[[.844,0,wood],[.893,.413,red],[.989,.596,reed],[1,.773,wood],[1,.872,ash],[.981,1,stone,skin.wall],[0,1]],24)
}
const deep='#253349',brown='#63402f',stone='#5a5862'
export function cupModels(make){
 make('ci_aquaEwer',ceramicColumn)
 make('ci_jadeCup',tea)
 make('ci_fill',frame)
 make('ci_cupStand',stand)
}
export function overhead(o,F){
 const point=o.t.sample(7637.58),yaw=-point.heading
 const loc=(x,y,z)=>beside(point,yaw,x,y,z)
 const P=(x,y,z)=>{let p=loc(x,y,z);return [p.x,p.y,p.z]}
 const row=(x,model)=>{
  const near=loc(x,0,0),base=loc(x,-9.743,0)
  o.free(near,9.821,true)
  o.at(model,near,yaw,1)
  o.at('ci_cupStand',near,yaw,1)
  o.at('ci_plinth',base,yaw,6.34,base.y-o.depth(base)+3.15,6.34)
  for(let j=1;j<12;j+=2)o.lightAt(near,yaw,6.481*cos(j*TAU/12),-2.362,6.481*sin(j*TAU/12))
 }
 row(left,'ci_aquaEwer')
 row(right,'ci_jadeCup')
 o.at('ci_fill',point,yaw,1)
 for(let j=0;j<3;j++){
  const p=loc(29.618+j*6,-5.234,0)
  o.pad(p,yaw,2.547,3.878,'ci_wall')
  o.free(p,5.87,true)
 }
 const {beads,seal,panel,random:R}=stream(o,1177)
 const start=left+reach-.257,high=deck+lip
 const arc=(t,u,n=1,z=0,h=0)=>{
  const x=mix(start,right,t)
  let y=mix(high,landing-.436,t*t)+2.68*t*(1-t)
  return P(x,y+h*(1-.521*t)-u*u*.28,mix(.81,.693,t)*u*n+z)
 }
 panel(arc,19,46,.841,.663,'#73b4c7',1)
 for(let j=0;j<13;j++){
  let a=TAU*j/13,h=.739*sin(a),z=.796*cos(a),w=.133+.227*R()
  panel((t,u)=>arc(t,u,w,z,h+.146*sin(t*14.539+j)),4,36,.273+R()*.212,.427+.391*R(),j%3?'#c9f3eb':'#8bc6ce')
 }
 // 飞白与稀疏的分流沿主弧向前，不在车前铺幕。
 for(let j=0;j<7;j++){
  let phase=6.284*R(),u0=.7*R()-.35
  panel((t,u)=>{
   const a=sin(phase+t*8.59)
   return arc(t,u,.05+.13*t,u0+a*t*.476,-.461-(j%4)*.877*t*t+.19*a)
  },2,32,.645,.636+.117*R(),'#d6e7e3')
 }
 for(let j=0;j<4;j++){
  const k=R()-.5,fall=.19+j*.382
  beads(t=>arc(.074+.92*t,k,.414,0,-.62-fall*t*t),83,.217,'#c1ecf1',.761)
 }
 const fall=t=>P(right-.84+.517*cos(t*TAU),landing+.066,1.311*sin(t*TAU))
 beads(fall,367,1.928,'#effffd',.76)
 beads(fall,37,1.511,'#eaf1ed',.241,1)
 for(let j=0;j<22;j++){
  const a=TAU*j/22,w=.473+.661*R(),x=right-.97
  panel((t,u)=>{
   const r=.481+3.818*t,g=a+.221*u
   return P(x+r*cos(g),landing-.14+sin(t*PI)*w,r*sin(g))
  },4,12,.771,.781,'#c5e6de')
 }
 // 槽尾正对水阁右侧的开口，最后一小段落差抛入滤栅内侧。
 panel((t,u)=>P(44.472+2.518*t,4.548-1.214*t*t,.882*u),7,13,.829,1.479,'#b6f7f3',1)
 beads(t=>P(46.94,3.51,(t-.5)*1.67),47,.597,'#e4fdf5',.731)
 seal()
}

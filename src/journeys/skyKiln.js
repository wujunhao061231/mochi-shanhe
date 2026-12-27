import {skin} from '../craft.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {rng,mix,smooth} from '../data.js'
import {PI,TAU} from '../util.js'
import {beside} from './yards.js'
import {courtyards} from './courtyards.js'
import {roof} from './firedBrick.js'
import {lampion,warm,pattern,roofClay,heating,ember,throwPot} from './ceramic.js'
const {cos,sin,min,max,abs,pow,hypot}=Math
const charcoal='#302b38',grey='#605058',old='#794330',brick='#99482f',glow='#fc7924',wood='#70402e'
const azure='#184964',sap='#204055',pearl='#fff5d8',gold='#dc9954',jet='#351c28'
const tints=[['#75252b','#ff7b33','#ffd976'],['#123c5d','#27cebb','#baeee0']]
function band(b,shape,u,v,l,h,col,slot=0,shade=1,n=1,m=1){
 b.quad(shape(u,l),shape(v,l),shape(v,h),shape(u,h),col,shade,slot,
 [n*u,l*m,n*v,l*m,n*v,h*m,n*u,h*m])
}
// 上望如并蒂莲，下望见窑中炉膛。天窗和承重肋骨留在腾跃轨迹以下。
function dome(b){
 const n=64
 const section=[[-12,28.67],[5.22,28.16],[11.43,26.54],[15.91,24.78],[21.71,21.64],[25.57,16.45],[28.773,10.46],[29.419,9.19]]
 const row=(s,k,dr=0,h=0)=>[cos(s*TAU)*(section[k][1]+dr),section[k][0]+h,sin(s*TAU)*(section[k][1]+dr)*1.167]
 for(let i=0;i<n;i++){
  let u=i/n,v=(i+1)/n,flank=cos((u+v)*PI)>0?1:0
  let [base,light,tip]=tints[flank]
  const shade=.883+.193*sin(4*u)
  for(let j=1;j<section.length;j++){
   let f=(a,k)=>row(a,k)
   band(b,f,u,v,j-1,j,j===5?brick:old,26,shade,98,3.71)
  }
  if(i%4===0){
   let sling=section.map((_,k)=>row(u,k,.161,.192))
   chain(b,sling,grey,.422,6)
   chain(b,sling.map(p=>[p[0],p[1]+.32,p[2]]),gold,.181,5)
  }
  let h=.5-.5*cos(i/4*TAU),k=.5-.5*cos((i+1)/4*TAU)
  const petal=(a,w)=>{
   let g=a===u?h:k,f=g**.44
   let y=24.659+9.39*f*(1-w)+5.418*w
   let radius=20.536+3.461*f-(11.316+3.615*f)*w
   return [cos(a*TAU)*radius,y+sin(w*PI)*2.04,1.154*sin(a*TAU)*radius]
  }
  for(let j=0;j<5;j++)band(b,petal,u,v,j/5,(j+1)/5,j===0?tip:j===1?light:base,j===0?ember:j===1&&!flank?heating:skin.rock,shade,8)
  beam(b,petal(u,0),petal(v,0),.128,gold,.128,5,ember)
  if(i%2===0)chain(b,Array.from({length:6},(_,j)=>petal(u,j/5)),i%4===0?charcoal:light,.138,4)
  const rim=(a,h)=>[cos(TAU*a)*(8.921-.173*h),29.113+h,10.376*sin(TAU*a)*(1-h*.014)]
  band(b,rim,u,v,-4.7,3.26,light,flank?ember:heating)
  band(b,rim,u,v,3.26,4.117,tip,ember)
  const throat=(a,w)=>[cos(TAU*a)*8.54*w,24.701+2.356*w,sin(TAU*a)*9.146*w]
  band(b,throat,u,v,.002,1,tip,flank?ember:heating)
 }
}
// 两支宽脚细颈的窑笔立在缺口外，格窗、孔雀羽状的釉饰与两道跳板同色。
function brush(b,j){
 const [base,light,tip]=tints[j],fire=j?ember:heating
 const shaft=[[-18,6.3],[2.94,6.26],[8.65,4.84],[18.13,3.93],[34.617,3.13],[43.212,2.481],[53.341,1.889],[56.97,1.582]]
 function drum(y,r,h,a,c,slot){
  b.pole(0,0,y,h,r,c,a,24,slot)
 }
 for(let i=1;i<shaft.length;i++){
  const [y,r]=shaft[i-1],[h,a]=shaft[i]
  drum(y,r,h-y,a,i===5?base:brick,i===5?skin.rock:26)
  drum(h-.33,a+.32,.33,a+.384,grey,skin.rock)
  drum(h,a+.38,.096,a+.371,gold,ember)
 }
 for(let n of [12,22,32]){
  const r=n===12?4.66:n===22?3.986:3.42
  drum(n,r,.394,r,base)
 }
 for(let n of [33.941,43.471,51.33,56.111]){
  const r=n<40?3.536:n<50?2.873:n<54?2.413:1.977
  drum(n-.64,r-.315,.63,r+.102,charcoal,skin.rock)
  drum(n,r+.107,.149,r+.039,tip,ember)
  drum(n+.149,r,.376,r-.141,base,skin.rock)
 }
 const p=(u,y,dr=0)=>{
  let r=(y<43.211?3.155-(y-34.616)*.078:2.511-.058*(y-43.211))+dr
  return [sin(u)*r,y,cos(u)*r]
 }
 for(let i=0;i<12;i++){
  let u=i*TAU/12,v=(i+1)*TAU/12
  chain(b,[p(u,34.667,.109),p(u,43.381,.108)],gold,.094,5)
  const wing=(u-.017+v)/2
  b.quad(p(wing,34.769,.089),p(u+.067,37.549,.135),p(wing,42.723,.089),p(v-.067,37.549,.135),light,1.199,fire)
  b.quad(p(wing,35.305,.149),p(u+.156,37.737,.197),p(wing,40.397,.219),p(v-.156,37.737,.197),base)
  let [X,Y,Z]=p(wing,37.615,.232)
  jewel(b,X,Y,Z,.255,.553,.255,tip,6,4)
  if(i%2)continue
  let pt=(a,y,r)=>[r*sin(a),y,r*cos(a)]
  let tuft=[pt(u,49.24,2.207),pt(u,52.36,2.734),pt(u,54.195,3.626),pt(u,54.861,4.471),pt(u,54.261,4.841)]
  chain(b,tuft,base,.235,6)
  chain(b,tuft.map(a=>[a[0],a[1]+.177,a[2]]),gold,.099,5,ember)
  for(let k of [-1,1]){
   b.quad(tuft[0],tuft[1],tuft[2],pt(u+k*.35,52.441,2.537),light,1.12,ember)
  }
  let [x,y,z]=tuft.at(-1)
  beam(b,[x,y,z],[x,y-2.297,z],.037,wood)
  jewel(b,x,y-1.011,z,.372,.713,.36,tip,8,5)
  jewel(b,x,y-2.184,z,.191,.454,.185,light,7,4)
 }
 drum(57.069,1.817,.783,1.913,base,skin.rock)
 drum(57.842,1.918,.145,1.905,light,fire)
 drum(57.981,1.918,.018,1.312,charcoal)
 drum(57.981,1.313,-.318,.174,light,fire)
}
// 走廊内侧挂釉色长灯，向后延出的飞檐与下层挑台都用实柱支承。
function parapet(b,j){
 const [base,light,tip]=tints[j],fire=j?ember:heating
 b.clad(skin.brick,0,-1.64,0,12.796,1.637,5.737,grey)
 b.clad(skin.rock,0,-.516,0,13.041,.487,6.132,base)
 b.clad(skin.wood,0,-.116,0,13.113,.248,6.219,wood)
 b.clad(skin.plaster,0,.123,-2.441,12.3,7.321,.392,'#c4b7a6')
 b.clad(skin.wood,0,7.29,.217,12.687,.637,5.693,jet)
 b.clad(skin.wood,0,7.362,2.981,12.84,.312,.19,base)
 roof(b,0,8.17,0,14.779,7.416,2.693,.843,true)
 for(let k of [-1,0,1]){
  let x=k*4.06
  b.clad(skin.wood,x,.38,-2.143,3.419,6.452,.218,charcoal)
  b.clad(skin.lattice,x,.614,-1.984,3.211,5.953,.22,base)
  b.clad(skin.wood,x,6.66,2.476,4.044,.212,.424,wood)
  const R=k===0?1:.61,y=k===0?1.611:2.808
  const h=6.56-y
  beam(b,[x,y+h,2.621],[x,7.32,2.621],.053,grey)
  for(let [a,c,r,q,m,f] of [[-.121,.081,.322,.562,base,0],[0,.066,.599,.672,gold,0],[.066,.14,.612,.874,base,0],[.137,.748,.861,.948,light,fire],[.747,.914,.942,.714,tip,ember],[.911,1,.716,.314,base,0]]){
   b.pole(x,2.59,y+h*a,h*(c-a),R*r,m,R*q,12,f)
  }
  for(let i=0;i<8;i++){
   const a=i*PI*.25
   beam(b,[x+.864*R*cos(a),y+.131*h,2.59+.864*R*sin(a)],[x+.955*R*cos(a),y+.75*h,2.59+.955*R*sin(a)],.041,gold)
  }
  b.pole(x,2.59,y-.638,.591,.037,light,.174,8,ember)
 }
 for(let i of [-3,-1,1,3]){
  let x=i*2.038
  for(let z of [-2.214,2.431]){
   b.pole(x,z,0,8.221,.199,wood,.168,9,skin.wood)
   b.pole(x,z,.16,.44,.345,grey,.299,8,skin.rock)
   b.pole(x,z,6.437,.361,.298,base,.349,9)
   b.pole(x,z,6.781,.117,.344,gold,.346,9,ember)
   b.prism(x,7.593,z,1.664,.502,1.43,wood)
  }
  for(let side of [-1,1]){
   beam(b,[x,5.651,2.426],[x+.924*side,7.142,2.427],.131,base)
  }
 }
}
// 一层木阁和一圈滴水檐。按山坡逐层落地，底部石座不会被拉成整面高墙。
function storey(b){
 b.clad(skin.plaster,0,-7.697,0,11.94,7.73,5.421,'#b8b3a6')
 b.clad(skin.wood,0,-6.984,0,12.016,.752,5.594,wood)
 b.roof(0,-6.524,0,15.441,8.674,2.369,azure,gold)
 for(let z of [-2.814,2.814]){
  for(let x of [-4,0,4]){
   b.clad(skin.lattice,x,-5.316,z,3.352,4.423,.291,charcoal)
   for(let a of [-1,1]){
    b.clad(skin.wood,x+a*1.761,-5.494,z,.187,5.268,.459,wood)
    b.clad(warm,x+a*1.153,-4.829,z+a*.015,.034,3.884,.307,glow)
   }
  }
  b.clad(skin.wood,0,-.746,z,12.71,.736,.598,jet)
 }
 for(let k of [-1,1]){
  b.clad(skin.lattice,k*6.012,-5.561,0,.217,4.613,4.664,old)
  for(let z of [-2.786,2.786]){
   b.clad(skin.wood,k*5.994,-6.911,z,.548,6.991,.478,wood)
   b.clad(skin.wood,k*5.994,-1.661,z,.899,.669,.824,old)
  }
 }
}
// 另一端桥腹的拱券。内外拱用同一椭圆切片，手工分缝。
function headwall(b){
 for(let k of [-1,1]){
  b.clad(26,k*7.87,-44.3,0,3.684,33.441,4.153,brick)
  b.clad(skin.rock,k*7.87,-12.781,0,4.231,1.511,4.681,grey)
  b.clad(skin.rock,k*7.87,-21.236,0,4.238,.637,4.57,grey)
 }
 const n=29
 for(let i=0;i<n;i++){
  let u=i/n,v=(i+1)/n
  const p=(a,r,z)=>[(6.08+r)*cos(PI*a),-11.41+(8.348+r)*sin(PI*a),z]
  const q=(a,z)=>[(6.08+3.619)*cos(PI*a),-1.17,z]
  for(let k of [-1,1]){
   const z=k*2.14
   b.quad(p(u,0,z),p(v,0,z),q(v,z),q(u,z),brick,.917,26,[i*.667,0,i*.667+.667,0,i*.667+.667,2,i*.667,2])
   const c=i%3?grey:old
   let a=u+.00113,g=v-.0012
   b.quad(p(a,0,z*1.021),p(g,0,z*1.021),p(g,1.072,z*1.021),p(a,1.072,z*1.021),c,1.124,skin.brick)
   beam(b,p(u,1.132,z*1.051),p(v,1.132,z*1.051),.112,i===14?pearl:gold,.112,4,ember)
  }
  b.quad(p(u,0,-2.143),p(v,0,-2.143),p(v,0,2.143),p(u,0,2.143),charcoal,.667,26)
 }
 b.clad(skin.rock,0,-2.47,0,19.77,1.46,4.712,azure)
 b.clad(pattern,0,-2.13,0,19.257,.919,4.91,pearl)
 b.clad(skin.rock,0,-1.272,0,19.83,.468,5.153,grey)
}
export function skyModels(make){
 make('ci_pagodaSpan',storey)
 make('ci_hongFoot',headwall)
 make('ci_lotusKiln',dome)
 for(let j of [0,1]){
  make('ci_pheasant'+j,b=>brush(b,j))
  make('ci_canopy'+j,b=>parapet(b,j))
 }
}
export function highCourt(o,town){
 const {at,pos,t,pad,occupied,free,depth,lightAt}=o
 const R=rng(314852),garden=courtyards(o,6112),mid=t.sample(6112),yaw=-mid.heading
 const level=31.11
 const base={x:mid.x,y:level,z:mid.z}
 at('ci_lotusKiln',base,yaw,1)
 for(let [s,dir] of [[6069.714,1],[6154.819,-1]]){
  let p=t.sample(s)
  at('ci_hongFoot',p,-p.heading,(p.width+.21)/9.719,1,1,0,dir*.091)
 }
 free(base,36,true)
 for(let k of [-1,1]){
  const j=k<0?0:1
  for(let [s,x,scale] of [[6090.15,30.07,1.126],[6135.237,36.619,1.217]]){
   let p=t.sample(s,k*x)
   p.y=level
   at('ci_pheasant'+j,p,yaw,scale)
   free(p,6.38*scale,true)
   town.smoke({...p,y:p.y+57.932*scale},1.36*scale)
  }
  // 以各处的真实道路切向摆放廊子，过弯处预留车灯与弧形边栏的净空。
  for(let [s,d,scale] of [[5902,11.251,.934],[5922,9.736,1.086],[5941,9.22,1.021],[5961,8.781,1.088],[5982.37,8.128,.914],[6002,7.872,.968],[6022,8.638,.967],[6059,8.863,1.114],[6164,13.817,1.21],[6193,17.147,1.253],[6241,17.31,.956]]){
   // 对岸三座灯阁依次退台，最小净距按满幅展翼的羽尖来量。
   const offset=s===6164?-7.983:s===6193?-8.819:s===6241?-9.653:-.628
   let p=pos(s,k,d,offset),a=p.theta
   if(occupied(p,a,15*scale,7.6*scale,.657)||!free(p,7.133*scale))continue
   const floor=o.sampleLot(p,a,13.414*scale,6.841*scale)[1]
   const n=min(6,max(0,Math.floor((p.y-floor-2.36)/(7.6*scale))))
   for(let i=0;i<n;i++)at('ci_pagodaSpan',{x:p.x,y:p.y-(1.341+i*7.612)*scale,z:p.z},a,scale)
   pad({...p,y:p.y-(1.138+n*7.611)*scale},a,12.572*scale,5.749*scale,'ci_wall',.013)
   at('ci_canopy'+j,p,a,scale)
   free(p,7.131*scale,true)
   if(k<0)lightAt(p,a,0,4.312*scale,3.471*scale)
  }
  for(let s=5761.42;s<6508;s+=20.3+R()*10){
   if(s>=6049&&s<6165)continue
   let d=s<5901?13.36:24.252
   let h=pos(s,k,d+R()*15)
   let y=depth(h)-h.y
   const z=R()-.5
   let n=s>6184&&s<6339?1.354:1.14
   let bridge=s>6335
   if(!bridge||R()<.318)town.oven(s,k,d+R()*8,1.16+R()*.594,n*z,R()<.49,min(0,y+(bridge?0:R()*13)))
  }
  for(let s=5720;s<6566;s+=6.5+R()*8.08){
   if(s>=6067&&s<6154)continue
   let d=5.11+48*R()**1.447
   let kind=R()<.222?'cloudPine':R()<.228?'juniper':R()<.481?0:6
   let n=(s>5866&&s<6330?17.786:12.617)*(R()*.913+.644)
   garden.group(s,k,d,kind,n)
  }
  for(let s of [6108,6127,6157,6171,6191,6215,6257,6293,6310,6332,6372,6421])garden.group(s,k,16.207+R()*5.3,'cloudPine',22.817+R()*13)
  for(let s=5829;s<6497;s+=4.144+R()*6.382){
   if(s>6070&&s<6154)continue
   garden.group(s,k,41.621+R()**1.619*57.21,R()<.167?6:R()<.263?1:0,13.258+R()*19.923)
  }
  garden.hedge(6332,6555,k,0,1.18)
 }
}

import * as T from 'three'
import {TAU,PI} from '../util.js'
import {skin} from '../craft.js'
import {rng,clamp,smooth,mix,mod} from '../data.js'
import {local} from '../portals.js'
import {buildPart,articulate} from './movingPart.js'
import {beam,chain,carved,relief,jewel} from './toolkit.js'

const {sin,cos,abs,pow,min,max,atan,atan2,hypot,sqrt}=Math
const pair=[-1,1]
const flax='#ecc773',straw='#c29a55',rice='#eddcb0',ivory='#fbe6be',cream='#f9e5b3',pulp='#a9bc9e',river='#85aca2',lime='#d5c394',copper='#c98b43',mud='#937b55',lathe='#825037',rope='#936537',timber='#623c27',vermilion='#983e25',cinnabar='#c0562a',soot='#302d21',ebony='#35261e',slate='#354141',lichen='#687465',moss='#7f8b70',white='#e1d9bf',jade='#28534d',turquoise='#31726b',leaf='#688557',cane='#918955',ink='#363b34'
// In the workshop the joinery refers to centre lines. Builder itself
// measures the same upright boxes from the bottom of the piece.
function slab(b,x,y,z,w,h,d,c,l=1,t=1){b.prism(x,y-.5*h,z,w,h,d,c,l,t)}
function panel(b,m,x,y,z,w,h,d,c,l=1,t=1){b.clad(m,x,y-.5*h,z,w,h,d,c,l,t)}
function post(b,x,z,h,w=.34){
 b.pole(x,z,-.104,.31,w*1.51,slate,w*1.696,10)
 b.pole(x,z,.191,.537,w*1.583,lichen,w*1.04,10,skin.rock)
 b.pole(x,z,.656,h-.721,w,timber,w*.884,10,skin.wood)
 for(let [y,r,t,c] of [[.766,1.32,.107,ebony],[.941,1.145,.064,straw],[1.078,1.045,.073,jade],[h-1.43,1.088,.079,jade],[h-1.17,1.147,.072,flax],[h-1.07,1.182,.245,vermilion],[h-.726,1.235,.461,timber]])b.pole(x,z,y,t,w*r,c,w*r,10)
 panel(b,skin.lintel,x,h-.601,z,1.926,.376,.662,lathe,.895,1.27)
 panel(b,skin.lintel,x,h-.277,z,.756,.347,1.731,jade,1,1.33)
}
function plinth(b){
 panel(b,skin.wood,0,-.387,0,21.65,.563,13.29,timber)
 panel(b,skin.wood,0,-.108,0,21.77,.203,13.36,straw)
 panel(b,skin.wood,0,-.731,5.427,21.609,.263,.658,ebony)
}
function house(b){
 plinth(b)
 for(let j of [-1,1]){
  panel(b,skin.lintel,0,7.665,5.377*j,20.881,.617,.616,vermilion)
  slab(b,0,7.313,5.377*j,20.92,.117,.649,copper)
  panel(b,skin.wood,0,8.133,5.379*j,22.36,.333,.596,timber)
  panel(b,skin.wood,9.493*j,7.834,0,.584,.598,12.566,timber)
  for(let k of pair){
   let x=j*9.493,z=k*5.377
   post(b,x,z,7.698)
   carved(b,[[x,5.947,z],[x-j*.938,6.934,z],[x-j*2.582,7.349,z]],lathe,.149,6,4)
   carved(b,[[x,5.83,z],[x,6.7,z-k*1.414],[x,7.486,z-k*3.173]],timber,.216,5,4)
   let dx=x*1.064,dz=z*1.077
   beam(b,[dx,6.598,dz],[dx,8.471,dz],.033,soot)
   b.lantern(dx,6.237,dz,'#f58a3c',1.351)
   b.pole(dx,dz,4.557,.95,.106,cinnabar,.071,7)
  }
  for(let x of [-3.617,3.617])post(b,x,j*5.377,7.715,.259)
  panel(b,skin.lattice,0,6.96,5.116*j,18.82,.542,.144,timber)
 }
 panel(b,skin.plaster,0,2.71,-4.976,18.581,5.474,.236,white,.839)
 panel(b,skin.wood,0,1.532,-4.741,18.62,3.111,.237,timber)
 for(let x=-7.56;x<=8;x+=2.527){
  panel(b,skin.lattice,x,4.11,-4.742,2.291,3.226,.345,lathe)
  slab(b,x,2.19,-4.492,2.357,.169,.481,ebony)
  panel(b,skin.screen,x,6.01,-4.861,2.328,.791,.23,flax,.82)
 }
 for(let j=0;j<=31;j++){
  let x=-10.63+j*.684
  for(let k of pair)beam(b,[x,8.067,k*7.217],[x,8.756,k*3.1],.085,lathe,.09,5,skin.wood)
 }
 b.roof(0,8.176,0,23.646,14.892,3.756,slate,lathe,false,.755)
 for(let k of pair){
  let z=k*7.36
  for(let m=0;m<2;m++){
   let line=Array.from({length:19},(_,j)=>{
    let x=(j/9-1)
    return [x*11.849,8.113+m*.188+1.23*abs(x)**3,z]
   })
   chain(b,line,m?slate:straw,m?.138:.047,6)
  }
  if(k===1)for(let j of pair){
   let x=8.941*j
   carved(b,[[x-j*1.013,12.032,0],[x,12.077,0],[x+j*.533,12.489,0],[x+j*.448,12.994,0]],slate,.168,7,4)
   jewel(b,x+j*.447,12.951,0,.213,.282,.206,mud)
  }
 }
}
function shade(b,loose=false){
 plinth(b)
 for(let i of pair){
  for(let j of pair){
   let x=i*9.489,z=j*5.375
   post(b,x,z,loose?6.071:7.11,.261)
   panel(b,skin.wood,x,loose?6.004:7.11,0,.319,.398,12.141,timber)
   panel(b,skin.lattice,x,1.616,j*3.896,.121,2.997,2.644,lathe)
   beam(b,[x,4.72,z],[x*1.15,loose?5.41:6.69,z*1.127],.083,cane)
   b.lantern(x*1.087,loose?5.297:6.528,z*1.068,'#ec9833',1.077)
  }
  panel(b,skin.wood,0,loose?6:7.19,i*5.379,22.64,.344,.279,lathe)
  if(!loose){
   post(b,i*5.747,-5.316,7.11,.244)
   panel(b,skin.wood,i*8.277,4.751,-4.974,.248,9.664,.273,timber)
   panel(b,skin.lattice,0,2.079,i*.05-5.312,18.762,3.967,.118,lathe)
  }
 }
 if(loose){
  for(let j=0;j<4;j++){
   let x=-8.435+j*5.621
   const edge=(v,u)=>[x+(u-.5)*5.603,6.26+.561*sin(PI*v)-.391*sin(PI*u)+3.271*(1-v)-.032*j,-6.39+13.383*v+.253*cos(PI*u)]
   relief(b,edge,14,6,j%2?straw:'#b18743',skin.sail,(v,u)=>.86+.316*cos(TAU*u))
   chain(b,Array.from({length:13},(_,i)=>edge(i/12,0)),timber,.097,5)
   relief(b,(u,v)=>{let q=edge(1,u);q[1]-=.76*v+.127*v*sin(PI*u);return q},12,2,j%2?straw:lathe,skin.cloth)
  }
  for(let i of pair)beam(b,[i*9.494,5.934,-5.26],[i*9.494,9.62,-6.397],.175,timber)
  beam(b,[-11.677,9.471,-6.464],[11.708,9.471,-6.465],.148,lathe)
 }else{
  for(let k=0;k<7;k++){
   const x=-9.669+k*3.211
   for(let i of pair){
    let fn=(u,v)=>[x+(u-.5)*3.195,9.851-2.566*v-.637*sin(v*PI)-.316*sin(PI*u)+abs(x)*.086,i*v*6.68]
    relief(b,fn,8,13,k===0||k===6?jade:k%2?'#6b8d75':'#92a37d',skin.sail,(u,v)=>.852+.179*cos(TAU*u))
    chain(b,Array.from({length:11},(_,j)=>fn(0,j*.1)),timber,.074)
    relief(b,(u,v)=>{let q=fn(u,1);q[1]-=v*(1.13+.337*sin(PI*u));return q},8,3,(u,v)=>v<.54?jade:v<.899?flax:turquoise,skin.sail)
   }
  }
  const points=Array.from({length:21},(_,j)=>[1.141*(j-10),9.841+abs(j-10)*.0921,0])
  chain(b,points,lathe,.161,6)
  for(let k of pair){
   beam(b,[k*9.49,6.93,0],[k*9.49,10.642,0],.226,timber)
   panel(b,skin.wood,0,7.081,k*1.777,19.386,.222,.243,timber)
   panel(b,skin.lintel,k*9.488,7.002,0,.38,.36,10.991,timber)
   beam(b,[k*9.49,5.976,5.351],[k*9.49,7.131,3.136],.138,timber)
   beam(b,[k*9.49,5.976,-5.351],[k*9.49,7.131,-3.136],.138,timber)
   beam(b,[k*9.49,6.947,-5.37],[k*9.49,10.483,0],.177,lathe)
   beam(b,[k*9.49,6.934,5.37],[k*9.49,10.483,0],.177,lathe)
  }
 }
}
function rackYard(b){
 plinth(b)
 for(let z of [-5.375,5.375]){
  for(let j=0;j<5;j++){
   let x=-9.49+j*4.745
   let h=z>0?1.36:6.31
   b.pole(x,z,-.211,h+.27,.157,timber,.125,9,skin.wood)
   for(let k of [h-.567,h-.127])b.pole(x,z,k,.082,.156,flax,.169,9)
  }
  for(let y of [.572,1.026])panel(b,skin.wood,0,y,z,19.521,.153,.161,cane)
 }
 for(let k of pair){
  beam(b,[9.443*k,.032,1.432],[9.443*k,6.11,-5.349],.117,rope)
  b.lantern(9.49*k,6.481,-5.376,'#ff9634',1.2)
 }
}
function kiln(b){
 plinth(b)
 for(let j of [-1,1]){
  let z=1.924*j
  panel(b,skin.brick,0,2.831,z,17.611,5.693,.714,mud)
  panel(b,skin.brick,8.596*j,2.464,0,.641,4.948,4.462,lathe)
  panel(b,skin.tile,0,5.736,z,18.848,.278,1.34,slate)
  for(let k=0;k<6;k++){
   let x=-7.09+2.84*k
   for(let i=0;i<2;i++)panel(b,skin.paper,x,2.114+1.94*i,z+j*.375,2.556,1.677,.04,i%2?rice:cream)
   panel(b,skin.rock,x,.553,z+j*.381,1.793,.817,.103,ebony)
   panel(b,skin.lamp,x,.559,z+j*.439,1.528,.662,.061,'#e26a28')
   for(let f of [-1,0,1])slab(b,x+.427*f,.565,z+j*.49,.072,.684,.087,soot)
  }
 }
 for(let j of [-6.3,4.34]){
  let t=j>0?8.613:6.794
  panel(b,skin.brick,j,t/2,0,1.406,t,1.567,mud,.936,.813)
  panel(b,skin.brick,j,t-.237,0,1.544,.457,1.74,lichen)
  // Leave a slot for the smoke inside a stone rain cap.
  for(let u of pair)for(let v of pair){
   slab(b,j+.55*u,t+.233,.59*v,.212,.571,.254,ebony)
  }
  slab(b,j,t+.462,0,2.021,.18,2.134,lathe)
  b.roof(j,t+.477,0,2.18,2.36,.747,ink,timber)
 }
 for(let x of [-9.426,9.426])for(let z of [-5.111,5.111])post(b,x,z,7.323,.196)
 // The two long hoods sit on one trestle. Keep the chimney flues
 // clear along the spine, with visible runners below the raised ends.
 for(let k of pair){
  const x=k*9.426
  panel(b,skin.lintel,x,7.254,0,.389,.465,11.09,lathe)
  panel(b,skin.wood,x,6.944,0,.217,.162,10.531,ebony)
  for(let i of pair){
   beam(b,[x,7.428,i*2.069],[x,8.268,i*2.069],.183,lathe)
   beam(b,[x,6.021,i*5.139],[x,7.283,i*3.664],.134,timber)
   beam(b,[x,7.015,i*4.831],[x,8.169,i*2.179],.148,lathe)
  }
  for(let n=-2;n<=2;n++){
   slab(b,x,7.831,n*.763,.241,.782,.079,timber)
  }
  slab(b,x,8.218,0,.241,.188,4.219,timber)
 }
 for(let z of pair){
  panel(b,skin.wood,0,7.276,z*5.106,19.714,.343,.433,lathe)
  const fn=(u,v)=>[(u-.5)*21.689,8.041-.074*v-.55*v*v+.327*cos(u*TAU),z*(2.016+4.124*v)]
  relief(b,fn,22,7,ink,skin.tile)
  for(let j=0;j<=16;j++){
   let u=(j+.43)/16.86
   let a=fn(u,0),c=fn(u,.572),e=fn(u,1)
   a[1]-=.139;c[1]-=.136;e[1]-=.114
   chain(b,[a,c,e],timber,.137,5)
   let x=a[0]
   if(j%4===0){
    beam(b,[x,5.723,2.133*z],a,.157,lathe)
    beam(b,[x,6.131,2.128*z],[x,7.276,5.026*z],.144,lathe)
   }
   jewel(b,e[0],e[1],e[2],.172,.165,.118,lichen,6,3)
  }
  for(let m of [0,1]){
   const edge=Array.from({length:25},(_,i)=>fn(i/24,m))
   chain(b,edge,ink,.197,7)
   chain(b,edge.map(([x,y,w])=>[x,y-.268,w]),lathe,.101,5)
   for(let i of [0,24])jewel(b,...edge[i],.213,.258,.227,slate,8,5)
  }
  chain(b,Array.from({length:21},(_,j)=>[1.056*(j-10),7.784+.327*cos(TAU*(j/20)),2.044*z]),timber,.186,7)
 }
}
function courseLeg(b){
 b.pole(0,0,-1,1,.652,timber,.541,9,skin.wood)
}
function beams(b){
 for(let k of pair)for(let x of [-9.493,-3.617,3.617,9.493]){
  let z=5.377*k,d=-Math.sign(x)
  if(k>0)panel(b,skin.wood,x,-.731,0,.682,.943,13.34,timber)
  b.pole(x,z,-1.62,.856,.797,lathe,.714,8)
  for(let y of [-1.317,-1.519])b.pole(x,z,y,.106,.812,cane,.799,8)
  beam(b,[x,-3.887,z],[x+d*3.617,-.756,z],.211,lathe,.316,6,skin.wood)
  beam(b,[x,-3.628,z],[x,-.853,z-k*4.657],.233,timber,.225,5,skin.wood)
  if(x>5)panel(b,skin.wood,0,-3.953,z,20.982,.371,.296,ebony)
 }
}
function vat(b){
 for(let k of pair){
  panel(b,skin.wood,0,.999,2.238*k,10.614,1.938,.26,lathe,.893,1.021)
  panel(b,skin.wood,5.157*k,.999,0,.284,1.945,4.6,timber)
  slab(b,0,1.991,2.224*k,10.937,.19,.391,flax)
  slab(b,5.167*k,1.991,0,.381,.193,4.786,straw)
  for(let j=0;j<9;j++)panel(b,skin.wood,-5.102+j*1.279,.827,k*2.396,.194,1.791,.15,j%2?timber:ebony)
  for(let j of pair){
   panel(b,skin.wood,j*4.832,4.51,k*1.765,.273,5.135,.286,straw)
   slab(b,0,6.862,k*1.765,10.566,.272,.283,timber)
   beam(b,[j*4.898,5.034,k*1.762],[j*3.573,6.832,k*1.762],.162,lathe)
  }
 }
 panel(b,skin.paper,0,1.847,0,10.212,.048,4.231,pulp)
}
function screen(b){
 for(let k of pair){
  panel(b,skin.wood,4.034*k,0,0,.214,.211,3.558,straw)
  panel(b,skin.wood,0,0,1.624*k,8.303,.206,.243,cane)
  for(let j of pair)b.pole(k*3.574,j*1.53,-.194,.582,.064,timber,.087,6)
 }
 for(let j=0;j<=56;j++)slab(b,0,-.064,-1.568+j*.056,7.96,.096,.049,j%2?cane:lime)
 for(let j=0;j<11;j++)slab(b,j*.784-3.92,-.134,0,.046,.052,3.224,timber)
 panel(b,skin.paper,0,.052,0,7.53,.021,2.811,rice)
}
function press(b){
 panel(b,skin.rock,0,.315,0,9.835,.612,4.275,lichen)
 panel(b,skin.wood,0,.801,0,9.533,.389,4.156,ebony)
 for(let j=0;j<21;j++)panel(b,skin.paper,.024*cos(j*1.677),1.01+j*.042,0,6.982,.041,3.624+.051*sin(j),j%4===0?rice:ivory,.861+j%4*.038)
 for(let k of pair){
  for(let j of pair)panel(b,skin.wood,4.177*k,3.064,1.676*j,.441,6.241,.521,lathe)
  panel(b,skin.wood,0,6.254,1.676*k,9.744,.532,.557,timber)
  panel(b,skin.wood,4.177*k,5.737,0,.597,.362,4.743,straw)
  for(let a of [-.59,.59])slab(b,4.169*k,4.186,a,1.177,3.846,.358,timber)
 }
 panel(b,skin.wood,0,6.481,0,2.313,.527,4.771,ebony)
}
function weight(b){
 panel(b,skin.wood,0,0,0,7.068,.426,4.332,timber)
 panel(b,skin.rock,0,.616,0,6.371,.794,3.121,lichen)
 panel(b,skin.wood,0,1.29,0,6.871,.573,3.059,lathe)
 for(let j of [-2.136,2.136]){
  panel(b,skin.wood,j,1.519,0,.761,.337,3.83,straw)
  b.pole(j,0,1.597,2.541,.224,timber,.28,8,skin.wood)
  for(let k=0;k<6;k++)b.pole(j,0,1.737+k*.276,.105,.277,flax,.281,9)
 }
}
function rack(b){
 for(let k of pair){
  panel(b,skin.wood,k*5.47,3.432,-.487,.197,6.906,.234,lathe)
  for(let j of pair){
   beam(b,[k*5.47,.06,1.292*j],[k*5.47,2.852,-.47],.107,straw)
   slab(b,k*5.47,.06,j*1.182,.437,.252,.814,soot)
  }
 }
 for(let j of [0,1]){
  let h=3.581+3.024*j
  beam(b,[-5.942,h,-.288],[5.942,h,-.288],.123,cane,.106,8,skin.wood)
  for(let i=0;i<5;i++){
   let x=-4.231+2.121*i
   slab(b,x,h-.02,-.288,.487,.301,.292,timber)
  }
 }
}
function fibre(b){
 let R=rng(18733)
 for(let i=0;i<3;i++){
  b.pole(0,0,.027+.937*i,.793,.719,i%2?rice:ivory,.735,16,skin.paper)
  b.pole(0,0,.522+.937*i,.087,.743,mud,.743,16)
  b.pole(0,0,.827+.937*i,.117,.684,straw,.684,16)
 }
 for(let j=0;j<10;j++){
  let x=R()-.5,z=R()-.5
  beam(b,[x,2.316,z],[x*1.42,2.782+R()*.73,z*1.22],.135,j%2?cane:leaf,.118,6,skin.wood)
 }
}


// The four cords are cut to the instantaneous distance between a fixed
// upper beam and the corners of the tilted screen. Drips follow the
// moving low point, while the reservoir is level.
function swingTray(o,global,rot,origin,part,cord){
 const shift=articulate(o,part,origin(0,2,0),rot)
 const spin=new T.Euler(0,rot,0,'YXZ')
 const spot=new T.Vector3(),handle=new T.Vector3()
 const strings=[]
 for(let i of pair)for(let j of pair){
  let top=origin(3.574*i,6.831,1.765*j)
  strings.push({i,j,top,move:articulate(o,cord,top)})
 }
 let drips={}
 for(let k of pair)drips[k]=global.drip(14)
 return time=>{
  let age=time*1.876
  const up=1.83+1.852*smooth(sin(age),-.618,.786)
  let a=.136*cos(age*2.)*smooth(up,1.82,2.68)
  let z=.214*sin(age+.73),x=.317*cos(age-.571)
  let rock=.041*sin(age)*smooth(up,1.916,2.631)
  let site=origin(x,up,z)
  shift(site,rot,1,rock,a)
  spin.set(a,rot,rock,'YXZ')
  for(let {i,j,top,move} of strings){
   spot.set(i*3.574,.268,j*1.53).applyEuler(spin).add(site)
   let dx=top.x-spot.x,dy=top.y-spot.y,dz=top.z-spot.z
   move(spot,atan2(dx,dz),[1,hypot(dx,dy,dz),1],0,atan2(hypot(dx,dz),dy))
  }
  for(let k of pair){
   for(let i=0;i<14;i++){
    let f=mod(time*3.911+i*.31391+k*.541,1)
    handle.set(-3.719+7.413*(i/13),-.051,k*1.631).applyEuler(spin).add(site)
    drips[k](i,handle.x,handle.y-f*f*2.222,handle.z+.107*f*sin(i+age),max(0,min(1,(up-2.27)*3)))
   }
  }
 }
}
function runOff(o){
 let paths=[],p=[],ix=[],tint=[]
 let n=0
 function drip(count){
  let offset=n
  for(let i=0;i<count;i++){
   let k=n*4
   ix.push(k,k+1,k+2,k+2,k+3,k)
   for(let j=0;j<4;j++){
    p.push(0,0,0)
    tint.push(.723,.948,.941)
   }
   n++
  }
  return (i,x,y,z,alpha)=>{
   const pos=paths.pos,off=4*(offset+i)
   let d=.0241*alpha,h=.277*alpha
   pos.setXYZ(off,x-d,y,z-d)
   pos.setXYZ(off+1,x+d,y,z+d)
   pos.setXYZ(off+2,x+d*.53,y+h,z+d*.53)
   pos.setXYZ(off+3,x-d*.53,y+h,z-d*.53)
  }
 }
 let cloth
 function build(){
  let g=new T.BufferGeometry()
  paths.pos=new T.Float32BufferAttribute(p,3).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',paths.pos)
  g.setAttribute('color',new T.Float32BufferAttribute(tint,3))
  g.setIndex(ix)
  cloth=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.532,depthWrite:false,forceSinglePass:true}))
  cloth.frustumCulled=false;cloth.visible=false
  o.scene.add(cloth)
 }
 return {drip,build,flush(on){cloth.visible=on;if(on)paths.pos.needsUpdate=true}}
}
function flutter(o){
 // Individual sheets attached to the drying rails. The top does not move.
 const p=[],ix=[],uv=[],ink=[],rows=[]
 const R=rng(190861),n=6,m=5
 function hang(origin,s){
  let phase=R()*TAU
  for(let j=0;j<2;j++)for(let k=0;k<5;k++){
   let cx=-4.231+2.121*k,cy=3.554+3.024*j,rz=R()*.21
   let size=2.431+R()*.224,jitter=R()*TAU
   let base=p.length/3
   for(let a=0;a<=n;a++)for(let b=0;b<=m;b++){
    let f=a/n,g=b/m
    let x=cx+(g-.5)*(1.711+.176*rz)
    let y=cy-f*size
    let z=-.212+f*(.042+.044*rz)
    let v=origin(x,y,z)
    let hue=1-.057*R()+.043*sin(f*4.316-g*6+phase)
    const q=origin(x,y,z+1.)
    p.push(v.x,v.y,v.z);uv.push(g,1-f)
    ink.push(hue*.869,hue*.767,hue*.511)
    if(a&&b){
     let i=base+(m+1)*a+b
     ix.push(i-m-2,i-m-1,i,i-m-2,i,i-1)
    }
    if(f>.01)rows.push({v,f,g,s,k,phase,jitter,dx:q.x-v.x,dz:q.z-v.z,i:p.length-3})
   }
  }
 }
 let mesh,pos
 function build(){
  let g=new T.BufferGeometry()
  pos=new T.Float32BufferAttribute(p,3).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(ink,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix)
  let mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
  mat.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec2 leaf;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nleaf=uv;')
   sh.fragmentShader='varying vec2 leaf;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float d=.5+.5*cos(41.*leaf.x+36.*leaf.y);
   diffuseColor.rgb*=.867+.11*d+.069*leaf.y;
   diffuseColor.rgb+=.057*abs(normalize(cross(dFdx(vPrint),dFdy(vPrint))).y);
   `)
   sh.vertexShader='varying vec3 vPrint;\n'+sh.vertexShader.replace('leaf=uv;','leaf=uv;vPrint=position;')
   sh.fragmentShader='varying vec3 vPrint;\n'+sh.fragmentShader
  }
  mesh=new T.Mesh(g,mat);mesh.visible=false;mesh.frustumCulled=false
  o.scene.add(mesh)
 }
 function flush(on,time,r){
  mesh.visible=on
  if(!on)return
  const s=mod(r.me.s,o.t.L)
  for(let {v,f,g,phase,jitter,s:k,dx,dz,i} of rows){
   let wake=1-smooth(abs(s-k-5),0,31)
   const a=time*2.17+phase+g*.41-f*3.16
   const slack=f*f*(.268+.147*cos(a*1.741+jitter)+.216*cos(a)+wake*.917)+f*.029*cos(g*12.39+a*2.136)
   pos.array[i]=v.x+dx*slack
   pos.array[i+1]=v.y+slack*slack*.247
   pos.array[i+2]=v.z+dz*slack
  }
  pos.needsUpdate=true
 }
 return {hang,build,flush}
}
export function paperStudio(o){
 let {t,mark,at,lights}=o
 let parts={}
 for(let [name,draw] of Object.entries({house,shade,sloping:b=>shade(b,true),kiln,rackYard,beams,vat,screen,press,weight,rack,fibre,courseLeg,cord:b=>b.pole(0,0,0,1,.043,rope,.043,5)})){
  parts[name]=buildPart(o,'fuStudio_'+name,draw,o.wood,name==='house'?437:281)
 }
 const water=runOff(o),sheets=flutter(o),animations=[]
 let list=[[4878,1,'reed'],[4941,-1,'vat'],[4993,1,'vat'],[5058,-1,'press'],[5113,1,'paper'],[5165,-1,'kiln'],[5213,1,'yard']]
 for(let [index,[s,k,type]] of list.entries()){
  let foot=t.sample(s),h=foot.y-.342+foot.bank*k*10.2
  let z0=19.53
  const on=(x,y,z)=>local(foot,k*(z0-z),h+y-foot.y,x*k)
  const turn=-foot.heading-k*PI*.5
  let p=on(0,0,0)
  mark(p,12.73,'paperStudio')
  // A high pair belongs to the soaking loft. Its uprights reach the
  // riverbed, not the carried roadway.
  let styled={reed:'sloping',vat:'shade',kiln:'kiln',yard:'rackYard'}[type]||'house'
  at(parts[styled],p,turn)
  at(parts.beams,p,turn)
  for(let x of [-9.493,-3.617,3.617,9.493])for(let z of [-5.377,5.377])at(parts.courseLeg,on(x,0,z),turn,1,h+11.96,1)
  if(styled!=='kiln'&&styled!=='rackYard')for(let z of pair)lights.push(on(z*9.998,styled==='sloping'?5.29:6.161,5.743))
  for(let z of pair){
   at(parts.fibre,on(7.587*z,0,4.334),turn,.767)
   if(type!=='paper'&&type!=='kiln'&&type!=='yard')at(parts.fibre,on(6.677*z,0,3.131),turn,1.22)
  }
  const origin=(x,y,z)=>on(x,y,z+1.994)
  let q=origin(0,0,0)
  if(type==='vat'){
   at(parts.vat,q,turn)
   const roll=swingTray(o,water,turn,origin,parts.screen,parts.cord)
   animations.push(time=>roll(time+3.72*index))
  }else if(type==='press'){
   at(parts.press,q,turn)
   let lift=articulate(o,parts.weight,origin(0,2.173,0),turn)
   animations.push(time=>lift(origin(0,2.121+.958*smooth(sin(time*1.95),-.17,.812),0),turn))
  }else if(type==='paper'||type==='yard'){
   for(let d of type==='paper'?[3.751]:[-4.883,-.541,3.831]){
    let point=(x,y,z)=>on(x,y,z+d)
    at(parts.rack,point(0,0,0),turn)
    sheets.hang(point,s)
   }
  }else if(type==='reed'){
   for(let i=-2;i<=2;i++)for(let j=0;j<=2;j++)at(parts.fibre,on(i*1.954,0,j*1.97-1.082),turn,1.132+.275*cos(i*5.635+j))
  }
 }
 water.build();sheets.build()
 return r=>{
  let s=mod(r.me.s,t.L)
  let live=s>4491&&s<5676
  if(live)for(let f of animations)f(r.t)
  water.flush(live);sheets.flush(live,r.t,r)
 }
}


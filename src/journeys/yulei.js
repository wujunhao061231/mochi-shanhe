// 玉垒关。参照山脊上的城垣与松茂古道做意写，拱券按六车比赛的通行截面放大。
// 山路从正门下斜穿而过。外侧暗门只在城墙外，骑手从门洞能先看见白色弯标。
import * as T from 'three'
import {basic,PI,TAU} from '../util.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {bannerTex} from '../palette.js'
import {chain,beam,relief,jewel,carved} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {articulate,coord} from '../world/movingPart.js'
import {beside} from './yards.js'
import {courtyards} from './courtyards.js'
import {passages} from './passage.js'
import {eastEave} from './cableTowers.js'
import {veranda} from './courts.js'
import {leaf} from './grove.js'
import {pair,grain,cane,weave,thatch,pebble,writing,fly,coal,tea,reed,rice,red,ochre} from './cobble.js'
const {sin,cos,abs,min,max,floor,ceil,hypot}=Math
const gold='#bb8840',jade='#215146',jade2='#3c7563',clay='#773520',timber='#55251e',tile='#313e40',black='#30261e',flint='#58645b',sand='#b5a688',roof='#343938',paper='#efe2bd',light='#f16b29',vermilion='#a83318'
const cut=['#605c51','#736d5d','#746e5e','#706855','#6b6a5b','#595548','#817a69','#796956']
const amber=['#ffbf51','#dd561f','#db311b','#a53d21']
function bond(b,x,y,z,w,h,d,c,m=1){
 b.clad(skin.wall,x,y,z,w,h,d,c,m)
}
// 一段门楼穿枋。主楼、角楼与山中望阁共用柱径，不共用楼层的轮廓。
function level(b,y,w,d,h,floor,bays=5,style=0,rich=false){
 const gaps=w/bays
 const hue=style?timber:vermilion
 b.clad(skin.wood,0,y-.214,0,w+1.53,.467,d+1.301,black)
 b.clad(skin.plaster,0,y,0,w-1.312,h-.137,d-1.861,style?'#d9c39f':jade)
 for(let k of pair){
  for(let j=0;j<=bays;j++){
   let x=w*(j/bays-.5)
   if(j<bays){
    let v=x+.5*gaps
    b.clad(skin.wood,v,y+.29,k*(d*.5-.865),gaps*.961,h-.793,.237,clay)
    b.clad(skin.lattice,v,y+.613,k*(d*.5-.732),gaps*.813,h-1.96,.161,style?tile:'#b17942')
    b.clad(skin.wood,v,y+.524,k*(d*.5-.587),gaps*.893,.228,.367,hue)
    for(let i of pair)b.clad(skin.wood,v+gaps*.141*i,y+.524,k*(d*.5-.643),.113,h-1.921,.138,timber)
   }
   const z=d*.5*k
   b.pole(x,z,y-.07,h+.1,.213,hue,.164,9,skin.wood)
   b.pole(x,z,y,.297,.269,black,.236,9,skin.rock)
   if(j%2||j===bays)for(let s of pair)beam(b,[x,y+h-1.56,z],[x+s*1.017,y+h-.612,z],.119,clay,.143,5,skin.wood)
   // 小斗、横拱和昂由下至上展开。重檐处只留一层灯。
   for(let i=0;i<3;i++){
    let side=i%2===0
    b.clad(skin.lintel,x,y+h-.666+.213*i,z+.246*k,side?1.153:1.831,.251,side?1.54:.664,i===1?jade2:timber)
   }
   if(!floor&&j%2===0)b.lantern(x,y+h-1.66,(d*.5+1.116)*k,light,.88)
  }
  b.clad(skin.lintel,0,y+h-.993,d*.463*k,w+.781,.459,.434,style?jade:jade2)
  b.clad(skin.wood,0,y+h-.364,d*.541*k,w+1.821,.257,1.012,clay)
  b.clad(skin.lintel,0,y+h-.217,d*.56*k,w+1.973,.263,1.262,black)
  if(rich||floor===0)veranda(b,0,y+.183,k*(d*.5+.513),w+.726,1.033,hue,rich)
  for(let j of [-1,0,1]){
   let z=j*(d-2.823)*.336
   b.clad(skin.wood,w*.5*k,y,z,.236,h,.267,clay)
   if(j!==0)b.clad(skin.lattice,(w*.5-.617)*k,y+.751,z,.14,2.06,1.517,style?tile:tea)
  }
 }
 eastEave(b,0,y+h,0,w+4.493,d+4.46,floor?3.077:2.577,style?'#3b4541':tile,style?black:'#8f6c4a',.569,rich)
}

// 挟着泥沙的老砖。榫口和砖缝压成灰线，雨脚深处用青黑，迎光处才留浅赭。
const moss=['#2f4b2b','#415830','#697334','#7d8b3b','#47683b']
function ivy(b,start,n,r,seed){
 const R=rng(seed),[x,y,z]=start
 for(let i=0;i<n;i++){
  let len=(.253+.862*R())*r,w=(R()-.5)*r*.89,t=i*4.37,lean=R()-.57
  let pos=h=>[x+w+.196*sin(6*h+t)+h*lean,y-len*h,z+.124+.111*sin(h*4.61+t)]
  const base=pos(0),tip=pos(1)
  chain(b,[base,pos(.3),pos(.61),pos(.773),[...tip,.01]],'#435430',.026,3)
  let num=6+ceil(len*2.483)
  for(let j=0;j<num;j++){
   const h=j/num,s=(.222+.591*R())*(1-.569*h),a=PI*(.58+R()*.184)+PI*(j%2)
   leaf(b,pos(h),a,s,.339+R()*.167,.819+.38*R(),.732,moss[floor(5*R())],1.086)
   if(j%5===1)leaf(b,pos(h),a+2.03,s,.38,.519,1.08,moss[floor(5*R())],.913)
  }
 }
}
function oldBrick(b,x,y,z,w,h,seed=10){
 const R=rng(seed),n=ceil(h/.47)
 for(let j=0;j<n;j++){
  let left=x-w*.5,t=0
  while(t<w-.078){
   const span=min(w-t,(j%2&&t===0?.643:1.168)+.31*R())
   const color=cut[floor(R()*8)]
   const shade=.918+.137*R()+.128*smooth(j/n,.02,.61)
   const p=t+span*.5,hh=h/n
   const a=left+p
   if(span>.072)b.clad(skin.wall,a,y+j*hh,z+.069*R(),span-.026,hh-.026,.217,color,shade)
   t+=span
  }
 }
}
function waterDoor(b){
 for(let k of pair){
  // 两侧抱鼓和汉白石的包边，旗杆从下层挑出。
  let x=12.147*k
  oldBrick(b,k*13.241,5.303,5.182,9.637,8.787,k+36)
  oldBrick(b,k*13.148,-.042,5.532,10.448,2.077,k+92)
  for(let i=0;i<12;i++){
   let y=2.362+i*.993
   b.clad(skin.wall,k*17.281,y,5.347,1.12+(i%2?0:.477),.97,.472,cut[(i+2)%8],1.028)
  }
  for(let j=0;j<3;j++){
   b.clad(skin.rock,k*13.06,13.834+.206*j,5.281,10.083+.071*j,.238,.387+.149*j,j===1?sand:flint)
  }
  // 石吐水与侧龛
  for(let q of [-1,1]){
   let v=x+q*2.106
   b.clad(skin.rock,v,11.661,5.433,.73,.913,.69,cut[4])
   b.clad(skin.rock,v,11.689,5.996,.611,.379,.672,cut[3])
   b.clad(skin.wood,v,11.775,6.352,.376,.171,.087,black)
  }
  const amber='#eda74e'
  b.clad(skin.wood,x,5.87,5.385,1.657,4.29,.426,black)
  b.clad(skin.lattice,x,6.233,5.631,1.24,3.56,.111,clay)
  for(let i=0;i<4;i++)b.clad(skin.rock,x,5.574+i*1.416,5.637,2.136-i*.097,.221,.496,cut[i+1])
  let z=6.551
  b.clad(skin.wood,x,10.411,z-.426,.314,.278,1.913,tea)
  b.clad(skin.rock,x,10.731,z-.593,2.637,.303,1.335,flint)
  b.roof(x,10.997,5.881,3.176,2.294,.631,tile,timber,false,.349)
  for(let j=0;j<3;j++)b.lantern(x,9.344-j*1.436,z,amber,1.221)
  const t=x+3.276*k
  beam(b,[t,3.486,5.787],[t+.514*k,12.585,6.631],.089,tea,.069,6,cane)
  const v=(u,f)=>[t+.514*k+u*1.651*k-f*.201*k,12.403-f*6.272-.479*f*(.441+.458*sin(u*5.416)),6.663+.527*f+.287*sin(u*3.871+f*5.933)]
  beam(b,v(-.193,0),v(1.203,0),.103,clay,.081,7,cane)
  for(let i=0;i<12;i++)for(let j=0;j<6;j++){
   const m=i/12,f=m+1/12,u=j/6,h=u+1/6
   let c=i===2||i===9||j===0||j===5?ochre:j===2?k>0?red:jade2:k>0?vermilion:shell
   b.quad(v(u,m),v(h,m),v(h,f),v(u,f),c,.843+.237*cos(j*PI/3),fly,[u,m,h,m,h,f,u,f])
  }
  ivy(b,[k*9.671,14.571,5.875],12,k<0?4.829:2.71,k+13)
  ivy(b,[k*16.298,14.913,5.803],16,k>0?4.48:2.37,k+617)
  ivy(b,[k*9.716,5.173,5.664],5,2.618,k+792)
 }
}
const shell='#1d5859'
function arch(b){
 waterDoor(b)
 const R=rng(904771),n=29,W=7.892,Y=4.523,D=5.144,H=14.674
 // 门洞收口。券顶顺曲线凿出锁石，门内在两侧砌薄龛，不放中央立柱。
 for(let k of pair){
  let w=10.213
  bond(b,k*(W+w*.5),-7.703,0,w,H+7.703,D*2,'#827963')
  b.clad(skin.wall,k*(W+w*.5+.347),-6,0,w+1.563,8.217,D*2+.979,flint,.983,.941)
  for(let d of pair){
   b.clad(skin.rock,k*13.072,2.117,d*5.376,10.449,.326,.38,cut[4])
   b.clad(skin.brick,k*13.106,4.169,d*5.253,10.458,1.028,.383,flint)
   for(let i=0;i<8;i++)b.clad(pebble,k*(W+.531),.13+i*.546,d*(D+.124),1.177,.53,.411,cut[floor(8*R())])
  }
  for(let i=0;i<6;i++){
   let z=(i-2.5)*1.637
   for(let j=0;j<7;j++){
    b.clad(pebble,k*(W-.031),j*.749,z,.124,.721,1.604,cut[floor(R()*8)],.93)
   }
  }
  // 两扇打开的朱门贴墙，门钉保留在通行界以外。
  let x=k*(W-.249)
  b.clad(skin.wood,x,0,.024,.326,7.061,6.171,'#802f20')
  b.clad(skin.lintel,x-.184*k,6.682,.024,.232,.457,6.391,timber)
  for(let j=0;j<7;j++){
   let y=.653+.93*j
   b.clad(skin.wood,x-.137*k,y-.137,.025,.247,.276,6.291,'#9b4529')
   for(let v=0;v<7;v++)jewel(b,x-.338*k,y,(v-3)*.864,.106,.113,.114,gold,5,3)
  }
  b.lantern(k*(W-.684),6.672,-3.983,red,1.08)
 }
 const cap=(j,v,z)=>[cos(j*PI/n)*(W+v),Y+sin(j*PI/n)*(6.221+v),z]
 for(let j=0;j<n;j++){
  const u=j+.011,v=j+.989
  for(let k of pair){
   let z=D*k
   const top=x=>[cap(x,0,z)[0],H,z]
   b.quad(cap(j,0,z),cap(j+1,0,z),top(j+1),top(j),'#766f58',1,skin.wall,[j*.371,0,(j+1)*.371,0,(j+1)*.371,1.77,j*.371,1.77])
   // 伸出墙面的楔形券石与两道细边。
   const border=(a,d,depth,c,shade)=>b.quad(cap(u,a,z+k*depth),cap(v,a,z+k*depth),cap(v,d,z+k*depth),cap(u,d,z+k*depth),c,shade,pebble)
   let c=cut[floor(8*R())]
   border(-.11,.039,.561,cut[3],1.056)
   border(.039,.981,.538,c,1.16)
   border(.969,1.221,.416,flint,1.122)
   border(1.21,1.392,.246,sand,1)
   b.quad(cap(u,1.392,z+k*.246),cap(v,1.392,z+k*.246),cap(v,1.392,z),cap(u,1.392,z),cut[2],1.02,skin.rock)
   b.quad(cap(j,-.11,z+.561*k),cap(j+1,-.11,z+.561*k),cap(j+1,0,z),cap(j,0,z),c,.794,skin.rock)
  }
  b.quad(cap(j,0,D),cap(j+1,0,D),cap(j+1,0,-D),cap(j,0,-D),cut[2+j%5],.743,skin.brick,[0,0,.33,0,.33,2.7,0,2.7])
 }
 b.clad(skin.wall,0,H-.316,0,36.417,.472,D*2+.336,flint)
 b.clad(skin.rock,0,H+.143,0,36.832,.398,11.112,'#675d4e')
 for(let k of pair){
  for(let i=-8;i<=8;i++){
   if(abs(i)<=5)continue
   let x=i*2.123
   b.clad(skin.brick,x,H+.416,k*4.857,1.539,1.438,1,flint)
   b.clad(skin.rock,x,H+1.844,k*4.857,1.677,.178,1.174,cut[0])
  }
  const z=5.487*k
  b.clad(skin.rock,0,11.768,z,8.621,2.55,.361,black)
  b.clad(skin.wood,0,11.947,z,8.18,2.137,.544,timber)
 }
 level(b,H+.482,19.571,9.072,4.314,0,5,0,true)
 level(b,H+6.964,13.783,5.511,4.014,1,3,0,true)
}
function beacon(b,n){
 let y=n===2?0:8.176
 if(n!==2){
  b.clad(skin.wall,0,-12,0,13.673,20.32,10.973,cut[1],1,.842)
  for(let k=0;k<3;k++)b.clad(skin.rock,0,7.587+.206*k,0,11.914+.262*k,.241,9.637+.173*k,cut[k+1])
 }
 for(let i=0;i<(n===0?3:n===1?2:1);i++){
  level(b,y,12.41-2.311*i,9.801-i*1.556,4.344-.217*i,i,3,n!==1,i===0)
  y+=6.483-.106*i
 }
}
function ramparts(o,F,k,d,e,start,end,gap,seed){
 const R=rng(seed)
 const height=v=>mix(start,end,smooth(v,0,.965))+.611*sin(v*PI*2)
 const path=(v,x,y)=>{
  const s=mix(d,e,v),w=gap(v)
  return o.pos(F.s(s),k,w+x,y,F.lane)
 }
 const n=ceil((e-d)/2.096)
 piece(o,'mj_parapet'+seed,b=>{
  const ref=(v,x,y)=>coord(path(v,x,y))
  for(let i=0;i<n;i++){
   const v=i/n,u=(i+1)/n,h=height(v),l=height(u)
   const point=(f,x,y)=>ref(f,x,height(f)+y)
   // 青砖斜收，卷檐稍挑，齿顶向内开的射口也留在外墙一侧。
   for(let g of pair){
    let a=g*1.991,x=g*2.561
    b.quad(ref(v,x,-8.44),ref(u,x,-8.44),point(u,a,-.291),point(v,a,-.291),cut[1],1,skin.wall,[0,0,.431,0,.431,(l+8)/2.614,0,(h+8)/2.614])
    b.quad(point(v,a*1.146,-.397),point(u,a*1.146,-.397),point(u,a*1.146,0),point(v,a*1.146,0),flint,1.061,skin.rock)
    b.quad(point(v,a,-.495),point(u,a,-.495),point(u,a*1.146,-.397),point(v,a*1.146,-.397),black,.719)
    // 两道颜色较深的脚线在弯角处相接。让车手不借助箭头也能读到弯的走向。
    if(g===-1){
     let skinAt=(s,at,h)=>ref(s,at,h)
     for(let j=0;j<4;j++){
      let y=-.78+j*.506
      b.quad(skinAt(v,-2.781,y),skinAt(u,-2.781,y),skinAt(u,-2.781,y+.488),skinAt(v,-2.781,y+.488),cut[1+(i+j)%4],.918,pebble)
     }
     b.quad(ref(v,-2.841,1.247),ref(u,-2.841,1.247),ref(u,-2.057,1.252),ref(v,-2.057,1.252),sand,.883,skin.rock)
     b.quad(ref(v,-2.841,1.241),ref(u,-2.841,1.241),ref(u,-2.841,1.112),ref(v,-2.841,1.112),cut[3],.913,skin.wall)
     if(i%8===1||i===n-2){
      const hscale=clamp((h+.441)/7.711,.663,1.38)
      const q=path(v,-2.612,0)
      o.at('mj_courseWall',q,q.theta,.938,hscale,1)
      o.free(q,1.834,true)
     }
    }
    const top=i%3===0?1.759:1.568
    const w=v+(u-v)*.716
    b.quad(point(v,a,0),point(w,a,0),point(w,a,top),point(v,a,top),flint,.927,skin.brick)
    b.quad(point(v,a*.744,0),point(w,a*.744,0),point(w,a*.744,top),point(v,a*.744,top),cut[3],1.018,skin.wall)
    for(let s of [v,w])b.quad(point(s,a,0),point(s,a*.744,0),point(s,a*.744,top),point(s,a,top),cut[i%8],.914,skin.brick)
    b.quad(point(v,a*1.066,top),point(w,a*1.066,top),point(w,a*.69,top),point(v,a*.69,top),sand,1.027,skin.rock)
    if(i%6===1){
     let q=path(v,a*1.07,h)
     b.pole(q.x,q.z,q.y-2.124,3.117,.156,timber,.101,7,skin.wood)
     b.lantern(q.x,q.y-1.521,q.z,red,1.416)
    }
   }
   b.quad(point(v,-2.3,0),point(v,2.3,0),point(u,2.3,0),point(u,-2.3,0),cut[6],1.13,skin.brick)
   for(let side of [-1,1])if(i===(side===-1?0:n-1)){
    let t=side===-1?v:u
    b.quad(ref(t,-2.561,-8.43),ref(t,2.561,-8.43),point(t,2.021,0),point(t,-2.021,0),cut[0],1.1,skin.wall)
   }
   if(i%2===1){
    const p=path(v,-.111,0)
    o.free(p,2.665,true)
    if(R()<.407){
     let q=path(v,-2.671,h+.083)
     o.at('mj_ivy'+(i%3),q,p.theta,.447+R()*.471)
    }
   }
  }
 },o.mineral)
}
// 城墙转角的石垛、兵洞与壁龛。挡住墙体的开口，侧面的细石缝接到背坡。
function buttress(b){
 b.clad(skin.wall,0,-6,0,3.46,13.841,2.329,flint,1,.948)
 for(let i=0;i<12;i++){
  b.clad(skin.brick,0,i*.616-.147,1.147,3.673-(i%2)*.19,.598,.243,cut[1+i%7],1.012+.024*i)
 }
 for(let k of pair){
  b.clad(skin.rock,1.646*k,0,1.341,.191,6.443,.141,cut[6])
 }
 b.clad(skin.rock,0,6.94,0,3.776,.54,2.818,cut[2])
 b.clad(skin.lintel,0,7.436,0,3.931,.317,3.023,jade)
 b.clad(skin.wood,0,7.738,0,3.972,.223,3.119,tea)
 eastEave(b,0,7.911,.16,4.362,3.881,1.34,tile,black,.45,false)
 b.clad(skin.wood,0,3.724,1.283,.952,2.396,.174,black)
 b.clad(skin.lattice,0,3.892,1.383,.713,2.089,.072,jade)
 b.clad(skin.wood,0,3.651,1.484,1.247,.124,.464,tea)
 for(let i=0;i<3;i++)b.clad(skin.rock,0,.19+.418*i,0,4.264-.253*i,.424,3.613-.259*i,cut[1+i])
 b.clad(skin.wood,0,6.299,1.816,.177,.162,1.178,tea)
 b.lantern(0,5.292,2.161,red,1.108)
}
function crates(b){
 const R=rng(118)
 for(let i=0;i<4;i++)for(let h=0;h<(i%3===0?1:2);h++){
  let x=i*1.47-2.3+(R()-.5)*.27,y=h*1.277,z=-.088+R()*.387
  b.clad(weave,x,y,z,1.389,1.267,1.367,i%3===0?tea:ochre)
  for(let k of pair){
   b.clad(cane,x,y+.596+k*.429,z,1.415,.083,1.391,timber)
   b.clad(cane,x+k*.443,y,z,.079,1.281,1.39,timber)
  }
  b.clad(skin.lattice,x,y+.397,z+.708,.631,.438,.073,black)
 }
 for(let j=0;j<3;j++){
  let z=1.421,x=1.137*j-.389
  b.pole(x,z,0,1.041,.592,reed,.423,12,weave)
  b.pole(x,z,.947,.114,.473,clay,.465,12,cane)
  jewel(b,x,1.01,z,.461,.235,.42,tea,9,5,thatch)
 }
}
function awning(b){
 for(let k of pair){
  b.pole(4.937*k,-2.142,0,4.949,.121,tea,.093,8,cane)
  b.pole(4.937*k,2.131,0,4.524,.116,clay,.096,8,cane)
  b.clad(cane,0,4.121,2.11*k,10.581,.159,.228,timber)
  for(let j of pair){
   beam(b,[4.937*k,3.014,2.12*j],[3.755*k,4.113,2.12*j],.098,tea,.077,5,cane)
   b.lantern(4.14*j,3.349,k*2.23,red,.914)
  }
 }
 let p=(u,v)=>[(u-.5)*11.63,4.118+.356*sin(v*PI)+.443*(1-v)-.163*cos(u*16.1)*v,(v-.5)*6.193]
 relief(b,p,29,6,(u,v)=>u<.093||u>.93?ochre:jade,fly)
 for(let j=0;j<18;j++){
  let g=j/18,h=(j+1)/18
  let edge=t=>{let v=p(t,1);v[1]-=.563+.169*sin(t*7.418);return v}
  b.quad(p(g,1),p(h,1),edge(h),edge(g),j%5===0?reed:jade2,1,fly)
 }
}
function parapetKit(make){
 make('mj_courseWall',buttress)
 make('mj_oldTea',crates)
 make('mj_teaTent',awning)
 for(let j=0;j<3;j++)make('mj_ivy'+j,b=>{
  ivy(b,[0,0,0],17,3.427+1.146*j,59521+j)
 })
 make('mj_roadTea',b=>{
  for(let i=0;i<7;i++){
   const x=(i-3)*1.76
   b.clad(pebble,x,-3.491,0,1.741,3.52,5.817,cut[1+i%5])
   for(let j of pair){
    let z=j*2.737
    b.clad(skin.rock,x,-.314,z,1.781,.437,.376,cut[3])
    b.pole(x,z,0,1.024,.092,timber,.071,6,skin.wood)
   }
  }
  for(let k of pair){
   b.clad(skin.wood,0,.911,k*2.737,12.341,.129,.173,tea)
   b.clad(skin.wood,0,.437,k*2.737,12.339,.113,.156,clay)
  }
 })
}
function gallery(o,F){
 ramparts(o,F,1,36,83,3.887,11.287,v=>10.326-v*1.298,57)
 ramparts(o,F,-1,56,82,2.34,11.965,v=>5.42+v*3.984,56)
 ramparts(o,F,-1,91,218,11.643,4.997,v=>9.473+sin(v*PI)*2.751,58)
 ramparts(o,F,1,92,197,12.514,5.792,v=>9.344+sin(v*PI)*8.421+v*2.017,59)
 ramparts(o,F,1,198,265,5.79,2.964,v=>11.366-.813*v,55)
 const R=rng(936285)
 for(let d of [116.372,130.243,144.33,159.621]){
  let q=o.pos(F.s(d),1,5.544,.304,5)
  o.at('mj_roadTea',q,q.theta,1.148,1.54,1.133)
  let camp=d>125&&d<154
  if(camp){
   o.at('mj_teaTent',q,q.theta,1.013)
   o.at('mj_oldTea',beside(q,q.theta,d>138?1.813:-1.681,.087,-.43),q.theta+(R()-.5)*.233,.967)
  }
  for(let i=-1;i<=1;i++){
   if(camp&&i!==(d>138?-1:1)||d<126&&i===1)continue
   const p=beside(q,q.theta,4.12*i,.062,camp?-.39:R()-.372)
   o.at('packHorse'+floor(2*R()),p,q.theta+(d>136?0:PI)-.42+.784*R(),camp?1.13:1.179+.297*R())
  }
  o.free(q,4.27,true)
 }
}
export function ridgeModels(make){
 parapetKit(make)
 make('mj_pass',arch)
 for(let i=0;i<3;i++)make('mj_mountain'+i,b=>beacon(b,i))
}
export function ridgeGate(o){
 const F=passages(o,5),R=rng(89511),trees=courtyards(o,379)
 const d=86.716,p=F.station(d),angle=-p.heading
 o.at('mj_pass',p,angle)
 gallery(o,F)
 const sign=o.pack.asset(new T.PlaneGeometry(7.913,2.046),basic('#fff',{map:bannerTex('川西锁钥',o.P)}))
 o.at(sign,beside(p,angle,0,13.007,5.813),angle)
 for(let k of pair){
  const a=beside(p,angle,k*12.23,0,0)
  o.free(a,8.426,true)
 }
 for(let [d,k,off,type,m,dy] of [
   [54,1,24,0,1,1],[78,-1,21,1,1.037,1],[100,1,21,1,.886,3.561],[123,-1,19,2,.911,1],
   [164,-1,19,0,.903,-2.1],[186,1,35,0,1.421,5.47],[213,1,16,1,.971,-.295],[244,1,29,0,1.33,1]
 ]){
  const a=F.verge(d,k,off,13.89*m,11.812*m,dy)
  if(!a||!o.free(a,5.44*m))continue
  F.lot(a,13.365*m,11.213*m,'mj_pad',.171)
  o.at('mj_mountain'+type,a,a.theta,m)
 }
}

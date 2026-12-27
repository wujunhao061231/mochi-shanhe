import {dressStream} from './flyingSilk.js'
import * as T from 'three'
import {canvas,texture,PI,TAU,basic,geom} from '../util.js'
import {mix,clamp,smooth,rng,mod} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'
import {chain,carved,jewel,beam,ovalArc} from './toolkit.js'
import {brass,light,teal,jade,oak,verm,slate,silver,windBell} from './starGate.js'
const {sin,cos,abs,min,max,ceil,floor,hypot}=Math
const both=[-1,1],tea='#5f3e2d',smoke='#2d2a2e',bamboo='#c08a50',red='#983926',russet='#8e593e',white='#e6d7b9',brick='#aa7557',edge='#81776c',tile='#353841',shadow='#362324',hemp='#b68652'
const coord=p=>[p.x,p.y,p.z]

function benchRail(b,x,y,z,w,dir=0){
 const arr=(s,h)=>[x+(!dir?s:0),y+h,z+(dir?s:0)]
 let n=ceil(w/.741)
 for(let i=0;i<=n;i++)beam(b,arr((i/n-.5)*w,0),arr((i/n-.5)*w,1.248),.061,i%3?tea:russet,.061,5)
 for(let h of [.183,1.145])beam(b,arr(-w*.51,h),arr(w*.51,h),.106,h<1?tea:bamboo,.109,5)
}
function pin(b,x,y,z,k){
 b.clad(skin.wood,x,y,z,.347,.461,1.688,tea)
 b.clad(skin.lintel,x,y+.411,z+.281*k,.526,.309,1.732,russet)
 b.clad(skin.wood,x,y+.711,z+.711*k,.343,.318,1.653,tea)
 beam(b,[x,y-.822,z-.501*k],[x,y+.417,z+.593*k],.138,tea,.112,6)
}
// Houses sit on the long face of the rock. The end bays on the tall
// houses project over the valley, carried by diagonals and their own legs.
function dwelling(b,i){
 const width=[13.22,16.159,11.59,14.165][i],w=width*.5
 const levels=i===2?3:i===0?1:2
 const H=4.374,upper=levels*H
 const wood=i%2?tea:russet,post=i===1?red:tea
 const sides=i<2?3:4
 for(let n=0;n<=sides;n++){
  let x=-w+n*width/sides
  for(let z of [-3.831,2.884,5.461]){
   b.pole(x,z,-12.113,12.778,.294,shadow,.258,8,skin.wood)
   b.pole(x,z,-12.316,2.318,.496,edge,.421,6,skin.brick)
   beam(b,[x,-6.987,z],[x-.014,-.69,z+1.37],.172,tea,.186,6)
   if(n<sides&&z>4)for(let d of both){
    let l=x+width/sides
    beam(b,[x,-4.135+2.816*d,z],[l,-4.135-2.816*d,z],.137,tea,.143,5)
   }
  }
  b.clad(skin.wood,x,-.944,1.137,.517,.634,11.25,tea)
  beam(b,[x,-5.813,2.86],[x,-.416,5.451],.196,wood,.218,6,skin.wood)
  b.pole(x,5.473,0,upper+.37,.216,post,.147,8,skin.wood)
  for(let j=0;j<levels;j++)pin(b,x,(j+1)*H-1.126,5.262,1)
 }
 for(let z of [-3.884,5.389])for(let y of [-.684,-4.914,-8.472])
  b.clad(skin.wood,0,y,z,width+1.36,.426,.468,wood)
 for(let j=0;j<levels;j++){
  const y=j*H,c=i===3||i===1&&j===1?white:wood
  b.clad(c===white?skin.plaster:skin.wood,0,y,-.478,width,H,7.098,c)
  b.clad(skin.wood,0,y-.368,.998,width+1.574,.479,10.647,wood)
  b.clad(skin.lintel,0,y-.271,6.324,width+1.614,.223,.121,j?russet:bamboo)
  for(let n=0;n<sides;n++){
   const r=width/sides,x=-w+(n+.5)*r
   let open=n===sides-1&&!j
   b.clad(skin.wood,x-r*.5,y,3.072,.363,H,.269,tea)
   b.clad(skin.wood,x,y+(open?.043:.981),3.104,r-.8,open?3.552:2.551,.182,shadow)
   if(!open)b.clad(skin.lattice,x,y+1.183,3.218,r-1.128,2.161,.111,j===1?'#e6a65e':'#bb9465')
   if(open)b.clad(skin.wood,x-r*.22,y,3.496,.735,3.56,.801,wood)
   if(!open&&j===levels-1&&n===1)b.lantern(x,y+2.234,5.438,'#cb4427',1.367)
  }
  benchRail(b,0,y,5.791,width+.849)
  for(let d of both){
   b.clad(skin.wood,d*w,y,3.068,.384,H,.438,tea)
   for(let s of [-2.124,.112,1.924])b.clad(skin.lattice,d*(w+.096),y+1.421,s,.219,1.897,1.334,brick)
   benchRail(b,d*(w+.287),y,4.483,2.872,1)
  }
  if(j<levels-1&&i!==3){
   b.roof(0,y+H-.146,5.137,width+2.524,4.387,1.137,tile,edge,false,.672)
  }
 }
 b.roof(0,upper+.065,1.034,width+3.82,13.39,3.036,tile,edge,true,.672)
 for(let k of both){
  const x=(w+1.964)*k
  carved(b,[[x*.629,upper+3.12,1.071],[x*.661,upper+3.276,1.071],[x*.704,upper+3.974,1.071],[x*.767,upper+4.285,1.071]],edge,.17,5,3)
  windBell(b,x*.977,upper-.562,7.29,1.441)
  for(let j=0;j<3;j++)b.pole(x*.51+j*.315,6.132,upper+.1,.611,.198,smoke,.159,6)
 }
 if(i===1){
  b.clad(skin.wood,-w+2.021,0,6.669,4.842,upper-1.531,3.214,russet)
  for(let x of [-w-.116,-w+1.353,-w+2.821,-w+4.291]){
   b.pole(x,8.134,-12.273,upper+11.192,.246,tea,.17,7,skin.wood)
   beam(b,[x,-5.287,5.471],[x,-.729,8.113],.214,tea,.234,5,skin.wood)
   b.clad(skin.lattice,x+.131,H+.67,8.437,1.283,1.534,.226,bamboo)
  }
  b.roof(-w+2.034,upper-1.67,6.958,7.564,6.273,2.019,tile,edge,true,.387)
 }
}
export function loftModels(make,id){
 if(id!==7)return
 for(let i=0;i<4;i++)make('wuHome'+i,b=>dwelling(b,i))
}


// Draw on an integer warp grid. The hooked octagons share one repeat
// period down the selvage so an entire bolt can unroll without a seam.
function embroidery(style){
 const palettes=[
  ['#96172a','#ea3836','#e2603e','#ffbd6a','#94112a','#421723'],
  ['#103c4a','#167578','#9bba93','#f2d783','#156f80','#11232d'],
  ['#d9994c','#f4c67f','#6f4136','#ffe6b6','#166460','#723433']
 ]
 const g=canvas(512,1024),C=palettes[style],R=rng(11691+style)
 const rect=(x,y,w,h,c)=>{g.fillStyle=C[c];g.fillRect(x*4,y*4,w*4,h*4)}
 rect(0,0,128,256,0)
 const mark=(x,y,r,i)=>{
  for(let j=-r;j<=r;j++){
   const w=min(r,floor((r*1.395-abs(j))*.916/2)*2+1)
   rect(x-w,y+j,w*2,1,i)
  }
 }
 for(let col of [0,1])for(let j=0;j<256;j+=32){
  let a=col?114:14
  mark(a,j+15,9,1);mark(a,j+15,6,3);mark(a,j+15,4,5);rect(a-2,j+13,4,5,2)
  for(let k of both)for(let i=0;i<4;i++)rect(a-9+i*4,j+15+k*(9+i),4,2,2)
 }
 for(let j of [32,96,160,224]){
  let a=j===32||j===160
  for(let [size,index] of [[31,5],[29,2],[27,0],[25,3],[23,1],[20,4],[17,0],[14,2],[12,5],[6,1],[3,3]])mark(64,j,size,index)
  for(let k of both)for(let m of both){
   const x=64+k*27,y=j+m*27
   rect(x-4,y-4,8,8,2);rect(x-2,y-2,4,4,0)
   for(let [u,v] of [[7,1],[5,3],[3,5],[1,7]]){
    rect(62+u*k,j-2+m*v,4,4,a?3:2)
    rect(62+(u+5)*k,j-2+m*(v+5),3,3,a?4:0)
   }
   for(let i=0;i<4;i++){
    rect(x-k*i*3-1,y+m*2,3,2,3);rect(x+k*2,y-m*i*3-1,2,3,3)
   }
  }
 }
 for(let i of [1,4,25,28]){
  rect(i,0,1,256,i%2===1?3:1)
  rect(127-i,0,1,256,i%2===1?3:1)
 }
 for(let j=0;j<1024;j+=3){
  g.fillStyle=R()<.5?'#140c134d':'#ffe9932e'
  g.fillRect(0,j,512,.7+R()*.685)
 }
 for(let j=0;j<512;j+=3){
  g.fillStyle=R()<.5?'#1f0f0c38':'#ffdeb522'
  g.fillRect(j,0,1.22,1024)
 }
 return texture(g.canvas,true,8)
}
function textiles(o){
 const {at,pack,clock,light}=o
 const cloth=[0,1,2].map(i=>{
  const mat=basic('#fff',{map:embroidery(i),side:T.DoubleSide})
  mat.onBeforeCompile=sh=>{
   sh.uniforms.townTime=clock
   sh.vertexShader='uniform float townTime;varying float shade;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float fold=uv.x*18.45;
    float v=1.-uv.y;
    float a=instanceMatrix[3].x*.51+townTime*1.47;
    float wind=sin(a+v*6.18+.927*uv.x);
    float wave=sin(fold+a+.844*v+cos(uv.y*5.167));
    transformed.z+=v*(.136*wind+.067*wave+.083);
    transformed.y+=v*(.031*wave+.07+.041*cos(3.14159*uv.x+v*3.2+a));
    transformed.x+=v*(.073*sin(.658*a+v*1.71));
    shade=.85+.142*wave+.113*wind+.116*cos(fold);
   `)
   sh.fragmentShader='varying float shade;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=shade;')
  }
  mat.customProgramCacheKey=()=>'dyedBrocade'
  let geo=new T.PlaneGeometry(1,1,14,17)
  geo.translate(0,-.5,0)
  let item=pack.asset(geo,light.receive(mat))
  item.reach=194
  if(__DEV__)item.tag='loomCloth'+i
  return item
 })
 o.bolts=cloth.map(e=>e.mat.map)
 return (id,p,yaw,w,h)=>at(cloth[id],p,yaw,w,h,w)
}
function settlement(o,hang){
 const {t,at,terrain,clear,model}=o
 let plots=[],joins=[]
 for(let i=0;i<4;i++)model['wuHome'+i].reach=273
 const R=rng(321569)
 function home(s,x,n,m=1,h=0,drift=0){
  let p=t.sample(s,x),g=t.sample(s),k=Math.sign(x)
  const yaw=-p.heading-PI*.5*k+drift
  const radius=[11.143,13.224,10.812,11.193][n]*m
  if(!clear.rim(p,radius+.523)||plots.some(q=>hypot(p.x-q.x,p.z-q.z)<(radius+q.r)*.799))return
  const ground=terrain.at(p.x,p.z),deck=g.y+h
  if(ground>deck+1.36)return
  let base=deck-9.732*m
  if(ground<base){
   const w=12.733*m,d=8.927*m
   let bed=max(-13,ground-7.872)
   if(!clear.rim(p,1.328*w))return
   at('wuling3',{...p,y:bed},yaw,w,base-bed,d)
   at('wuling1',{...local(p,2.917*k,0,3.519),y:bed},yaw+.451,w*.764,base-bed-3.71,d*1.303)
  }
  p.y=deck
  plots.push({...p,r:radius})
  at('wuHome'+n,p,yaw,m)
  const spot=(x,y,z)=>local({...p,right:cos(yaw),sin:-sin(yaw)},x*m,y*m,z*m)
  if(abs(x)<41.31){
   const rail=n===1?3.98:0
   joins.push({s,k,m,a:spot(rail,.154,5.822),b:spot(rail,-4.73,5.387),style:n})
  }
  let j=n===2?2:n===0?0:1,v=4.374*j
  let count=n===1?3:n===2?2:3
  for(let i=0;i<count;i++){
   let x=(i-(count-1)/2)*2.702+(n===1?2.565:0)
   const name=(i+n+floor(R()*3))%3
   hang(name,spot(x,v+1.293,5.987),yaw,(1.89+R()*.409)*m,(1.837+R()*2.111)*m)
  }
  at('resident'+floor(R()*6),spot(n===1?.57:-3.117,v+.091,4.589),yaw+.314,m*1.148)
  if(n)at('resident'+floor(R()*5),spot(2.92,.083,4.673),yaw-.417,m*1.176)
 }
 // Hang clusters at different heights above the stone arch. Several
 // detached houses can be seen from the other lanes across the ravine.
 const close=[
  [3895,-33,0,.919,1.57,.092],[3918,-43,2,1.141,4.467,.21],
  [3950,-29,1,1.02,.619,.16],[3978,-28,0,.911,-1.067,-.092],
  [4003,-33,2,1.214,1.02,.072],[4038,-29,3,.95,.163,.11],
  [4069,-36,1,1.111,-1.612,.254],[4112,-32,3,1.107,1.371,.05],
  [4141,-34,0,1.177,-2.307,.055],[4171,-38,2,1.319,.524,.138],
  [4223,-32,3,1.19,-1.46,.238],[4246,-29,0,1.014,.149,.012],
  [4306,-33,1,1.195,1.327,.14],[4338,-32,3,.991,-1.497,.112],
  [4402,-27,0,.938,-.763,.18],[4427,-37,2,1.247,3.134,.23],
  [3948,28,0,.944,-.796,-.081],[3992,35,3,1.19,1.193,-.221],
  [4049,26,0,.884,.381,.193],[4076,32,2,1.191,2.638,-.135],
  [4125,29,3,1.063,1.151,-.129],[4159,29,1,1.016,.837,-.102],
  [4219,34,2,1.371,-.73,-.17],[4248,36,1,1.363,1.132,-.061],
  [4302,32,0,1.267,-.354,.018],[4334,31,0,1.102,1.317,-.074],
  [4397,29,2,1.186,2.134,-.11],[4423,27,3,.951,.46,.162],
  [4468,28,1,1.053,1.022,.062],[4497,29,0,1.112,2.624,.382],
  [4539,-33,2,1.234,1.432,.179],[4578,-35,3,1.29,.792,.217]
 ]
 for(let row of close)home(...row)
 for(let s=3893,j=0;s<4499;s+=34.57+R()*11,j++){
  let k=j%3===1?1:-1,x=k*(51.477+R()*18.883)
  home(s,x,floor(R()*4),1.089+R()*.433,8.761+R()*11.532,k*(.07-.579*R()))
 }
 verandas(o,joins)
}

export function loftTown(o){
 const hang=textiles(o)
 settlement(o,hang)
 return dressStream(o)
}

// Small inclined walkways give each front door an actual route to the
// public gallery, with low seats for residents on the road side.
function verandas(o,joins){
 const {t,at}=o
 const R=rng(4198)
 const pos=(s,k,d,h=0)=>{
  const p=t.sample(s),w=k<0?p.left:p.rightEdge,q=t.sample(s,(w+d)*k)
  q.y=p.y+k*w*p.bank-.623+h
  return q
 }
 for(let [first,last,sign] of [[3868,3934,-1],[4188,4302,-1],[4308,4497,-1],[4501,4603,-1],[3907,4096,1],[4102,4332,1],[4335,4556,1]]){
  piece(o,'veranda'+first,b=>{
   const loc=(s,d,h)=>coord(pos(s,sign,d,h))
   const n=ceil((last-first)/4.93),step=(last-first)/n
   for(let i=0;i<n;i++){
    const s=first+i*step,f=s+step
    b.quad(loc(s,.067,0),loc(f,.067,0),loc(f,5.946,0),loc(s,5.946,0),i%4===0?bamboo:russet,.919+.343*R(),skin.wood)
    for(let d of [.414,5.571]){
     beam(b,loc(s,d,-.449),loc(f,d,-.449),.363,tea,.36,6,skin.wood)
     b.quad(loc(s,d,-.847),loc(f,d,-.847),loc(f,d,-.104),loc(s,d,-.104),tea,.934,skin.lintel)
    }
    const near=joins.some(a=>a.k===sign&&abs(a.s-(s+f)*.5)<4.332)
    if(!near){
     for(let j=0;j<5;j++){
      let u=mix(s,f,j*.2)
      beam(b,loc(u,5.672,-.167),loc(u,5.672,1.486),.077,tea,.084,5)
     }
     for(let y of [.318,1.283])beam(b,loc(s,5.672,y),loc(f,5.672,y),.119,russet,.105,6)
    }
    if(!(i%2)){
     beam(b,loc(s,-4.412,-4.514),loc(s,4.998,-.794),.304,tea,.209,6,skin.wood)
     beam(b,loc(s,-1.684,-1.143),loc(s,6.357,-1.143),.314,tea,.309,6,skin.wood)
    }
    if(i%4===1&&s>3901){
     let q=pos(s,sign,2.56,.039)
     if(!o.clear.rim(q,2.221))continue
     let alt=i%3===0
     for(let j=0;j<(alt?1:2);j++){
      let p=pos(s+1.968*j,sign,1.989+R(),.012)
      at('resident'+(j?floor(R()*4):alt?5:2),p,-p.heading-sign*(1.049+j*.721),1.056+R()*.206)
     }
    }
   }
   for(let step of joins)if(step.s>=first&&step.s<=last&&step.k===sign){
    let {s,a,b:q}=step
    let p=pos(s,sign,4.917,.026),l=hypot(a.x-p.x,a.z-p.z)
    const d=(a.x-p.x)/l,e=(a.z-p.z)/l
    let walk=(u,l,h)=>[mix(p.x,a.x,u)+e*l,mix(p.y,a.y,u)+h,mix(p.z,a.z,u)-d*l]
    let n=max(2,ceil(l/1.447))
    for(let j=0;j<n;j++){
     const u=j/n,v=(j+1)/n
     b.quad(walk(u,-1.66,0),walk(u,1.66,0),walk(v,1.66,0),walk(v,-1.66,0),j%2?russet:bamboo,.936,skin.wood)
     for(let k of both)beam(b,walk(u,k*1.51,-.297),walk(u,k*1.51,1.29),.068,tea,.091,6)
    }
    for(let k of both){
     for(let [h,r] of [[1.21,.119],[-.247,.183]])beam(b,walk(0,k*1.51,h),walk(1,k*1.51,h),r,h>0?russet:tea,r,6)
     beam(b,coord(q),walk(.465,k*1.51,-.33),.154,tea,.17,6)
    }
   }
  })
 }
}

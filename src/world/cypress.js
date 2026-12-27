import {rng,mix,clamp} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,carved} from './toolkit.js'

const palette=['#362c21','#534132','#5a4832','#786143','#927048']
const green=['#0d2724','#17372a','#265139','#38603a','#5f793f','#8b9343']
export function ancientTrees(make,p,id){
 if(id!==6)return
 for(let kind=0;kind<5;kind++)make('tree_shuCypress'+kind,b=>{
  const R=rng(359117+kind*2827),monument=kind>2
  const H=[12.7,14.1,15.4,17.1,19.5][kind]
  const girth=[.562,.684,.719,1.287,1.739][kind]
  const lean=[.362,.191,.151,.364,.086][kind]
  const x0=[-.193,.948,-.37,-1.557,.877][kind]
  const point=u=>[H*lean*(.27*u+.73*u*u)+x0*Math.sin(u*5.81)*u,H*u,Math.sin(u*(5.39+kind))*u*(monument?1.283:.718)]
  const radius=u=>girth*(1.081-.945*u+.396*Math.exp(-u*22)+.041*Math.sin(u*12.34))
  // The flutes turn together around a leaning axis. A band of pale
  // weathered wood shows where a branch split away from the old trunk.
  function shaft(){
   const seg=monument?25:15
   let row,base=Array.from({length:seg},(_,j)=>[TAU*j/seg,j%3===1?.72:j%4===0?.91:1.071,R()])
   for(let u of [-.224,-.03,.044,.098,.172,.28,.39,.472,.566,.695,.773,.854,.932,1]){
    let [x,y,z]=point(u),r=radius(Math.max(0,u)),s=[]
    for(let [ang,q,j] of base){
     const phi=ang+.267*Math.sin(3.1*u)+u*(.63+kind*.291)
     let d=r*(q+.065*(R()-.5)+.031*Math.sin(ang*4+u*16.7))
     s.push([x+d*Math.cos(phi),y,z+d*Math.sin(phi)])
    }
    if(row)for(let i=0;i<seg;i++){
     let j=(i+1)%seg,k=base[i][1]<.77?0:base[i][2]<.38?1:2
     if(monument&&u>.104&&u<.573&&i>=seg*.132&&i<=seg*.259)k=i%3?3:4
     b.quad(row[i],row[j],s[j],s[i],palette[k],.72+.42*base[i][2]+.16*R(),skin.wood,[0,0,.26,0,.26,.44,0,.44])
    }
    row=s
   }
   for(let i=0;i<(monument?12:6);i++){
    let a=i*2.392,r=girth*(.982+R()*.346)
    let root=(k,h,w)=>[Math.cos(a+.053*k)*k*r,h*girth,Math.sin(a+.053*k)*k*r,w*girth]
    chain(b,[root(.421,1.872,.479),root(1.083,.661,.338),root(1.793,.191,.231),root(2.481,-.498,.174),root(2.74,-2.713,.065)],palette[i%3],.31,6,skin.wood)
   }
  }
  function needles(end,size,tint,a){
   // Each spray has a dark lower edge, round belly and a warm tip.
   let [x,y,z]=end
   for(let i=0;i<7;i++){
    let turn=a+i*2.378,U=Math.cos(turn),V=Math.sin(turn)
    let w=size*(.81+.583*R()),h=size*(1.07+R()*.956)
    let rad=.26+R()*.193,g=rad*size
    let at=(s,t)=>[x+V*w*s+U*g*(1+t),y-h*.187+h*t,z-U*w*s+V*g*(1+t)]
    let c=green[Math.min(5,tint+(i<2?0:i<4?1:2))]
    b.quad(at(-1,0),at(-.57,1),at(.57,1),at(1,0),c,.69+.516*R(),22)
   }
   for(let i=0;i<2;i++){
    let turn=a+i*1.744,W=size*(1.1-.24*i),X=Math.cos(turn)*W,Z=Math.sin(turn)*W
    const pt=(u,v)=>[x+u*X+v*Z,y+size*(.891+.39*v+.266*i),z+u*Z-v*X]
    b.quad(pt(-1,-1),pt(-1,1),pt(1,1),pt(1,-1),green[3+tint%3],.841,22)
   }
  }
  function fork(u,a,size,thick,i){
   let p=point(u),dx=Math.cos(a)*size,dz=Math.sin(a)*size
   let pt=(v,y,t,w)=>[p[0]+v*dx+t*dz,p[1]+size*y,p[2]+v*dz-t*dx,thick*w]
   let high=(u-.24)*1.074+R()*.537
   let out=pt(.85,high,.14,.105)
   const elbow=pt(.226,.176,-.193,.786)
   const mid=pt(.637,.229+high*.23,-.05,.491)
   chain(b,[[...p,thick],elbow,mid,pt(.81,high*.789,.072,.352),out],palette[i%2+1],.306,monument?7:5,skin.wood)
   needles(out,size*(.329+R()*.336),i%5===0?2:1,a)
   if(i%4===1)return
   for(let k of [-1,1]){
    let q=pt(.75+R()*.287,.437+high*.553,k*.372+R()*.22,.048)
    chain(b,[mid,pt(.771,.246+high*.433,k*.29,.253),q],palette[1],.116,4)
    needles(q,size*(.287+R()*.247),u>.629?2:0,a+k*.546)
   }
  }
  shaft()
  let n=monument?18:11
  for(let i=0;i<n;i++){
   let u=.388+.584*i/n,angle=i*2.379+kind*1.1
   if(monument&&i===0)u=.338
   let L=H*(.258+.167*R())*(1-.473*u)
   fork(u,angle,L,radius(u)*(.451+.167*R()),i)
  }
  needles(point(.977),H*.117,3,.231)
  // In the tree avenue the lower limbs were pruned above the carts.
  for(let j=0;j<b.v.length;j+=3){
   let x=b.v[j],y=b.v[j+1],z=b.v[j+2]
   let r=Math.hypot(x,z),safe=monument?4.46:3.13
   let amount=clamp((y-6.891)/6.127)
   let lim=safe+amount*amount*(3-2*amount)*12
   if(r>lim){b.v[j]*=lim/r;b.v[j+2]*=lim/r}
  }
 })
}

import {edge} from '../forks.js'
import {inscription} from './inscribed.js'

export function cypressAvenue(o){
 const {t,terrain,clear,at,reserved}=o
 const R=rng(807633),sites=[]
 function take(p,r){
  const y=terrain.at(p.x,p.z)
  if(y<p.y-5.7||y>p.y+8.73||!clear.rim(p,r))return false
  if(reserved.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<q.radius+r*.74))return false
  if(sites.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<q.r+r*.483))return false
  sites.push({x:p.x,z:p.z,r:r*.579})
  p.y=y-.08
  return true
 }
 function cypress(s,k,f,d,type,z=1){
  let lane=t.sample(s,0,0,{},f)
  let w=edge(lane,k)
  if(w>lane.width+.617)return
  let u=t.sample(s,k*(w+d),0,{},f)
  const narrow=f&&k===-1
  let yaw=-u.heading+(k>0?PI:0)+(R()-.5)*(type>2?1.921:3.917)
  if(s>1784&&s<2016&&d<10.591){
   d+=2.72;u=t.sample(s,k*(w+d),0,{},f)
  }
  let low=u.y-terrain.at(u.x,u.z)
  if(!take(u,Math.max(type>2?5.241:3.937,(s>1783&&s<2011?9.899:0),low>1.39?5.51:0)*z))return
  let m=type>2?1.13:(.938+.167*R())
  at('tree_shuCypress'+type,u,yaw,z,z*m,z*(.974+.169*R()))
  if(d<8.61&&R()<.728){
   let p=t.sample(s+(R()-.5)*4.8,k*(w+d-1.251),0,{},f)
   p.y=terrain.at(p.x,p.z)-.323
   let size=1.62+.72*R()
   if(clear.rim(p,2.23))at('jianCliff4',{...p,y:p.y-2.53},yaw+R(),size,3.61+.449*R(),size*.724)
  }
 }
 for(let [s,x,f] of [[1251,-16.58,0],[1631,11.84,2]]){
  let q=t.sample(s,x,0,{},f)
  if(!clear.rim(q,4.939))continue
  q.y=terrain.at(q.x,q.z)-.453
  inscription(o,q,f?'古柏道':'翠云廊',Math.sign(x),f?3.9:5.073,f?6.97:9.231,'#a0271d','蜀',.728,'#8a8268')
 }
 for(let [s,k,f,d,type,size] of [[1172,1,0,6.7,3,1.1],[1223,-1,0,6.867,4,1.37],[1293,-1,0,6.693,3,1.359],[1385,1,0,7.177,3,1.299],
  [1409,-1,0,6.714,4,1.12],[1484,-1,0,6.793,3,1.114],[1567,1,0,6.132,3,1],[1601,1,2,6.452,4,1.051],[1675,1,2,7.314,3,1.268],
  [1711,-1,2,6.365,3,1.112],[1752,1,2,6.718,4,1.136],[1844,1,2,6.692,3,1.18],[1895,1,2,6.673,4,1.106],[1956,1,2,6.179,3,1.015],
  [1583,-1,0,6.681,3,1.089],[1723,-1,0,6.244,4,1.026],[1828,-1,0,6.749,3,1.173],[1978,-1,0,7.726,4,1.2]])cypress(s,k,f,d,type,size)
 for(let [start,end,k,f,step] of [[1058,1193,-1,0,12.61],[1103,1193,1,0,14.52],[1183,1542,-1,0,9.481],[1169,1545,1,0,11.44],[1541,1990,-1,0,10.41],[1636,1930,1,0,11.54],[1579,1978,1,2,8.174],[1614,1946,-1,2,9.111],[1985,2084,-1,0,15.43],[1983,2042,1,0,21.14]]){
  for(let s=start;s<end;s+=step*(.471+.96*R())){
   let scale=.864+R()*.483
   cypress(s,k,f,4.361+2.548*R(),Math.floor(R()*3),scale)
   if(!f||k===1)cypress(s+step*.54,k,f,9.76+R()*5.481,Math.floor(R()*3),scale*(.873+R()*.31))
  }
 }
 const woods=(start,end,k,step,sz,kind,f=0)=>{
  let R=rng(813619+start*73+k*43+f)
  let scale=t.forks[f-1]?.scale||1
  for(let s=start;s<end;s+=step*(.726+.567*R())/scale){
   let p=t.sample(s,0,0,{},f),w=edge(p,k)
   if(w>p.width+.82)continue
   let d=R()*12+7.2,q=t.sample(s,k*(w+d),0,{},f),y=terrain.at(q.x,q.z)
   let m=(.742+.596*R())*sz
   if(y<p.y-12||y>p.y+26||y<-1.3||!clear.rim(q,m*(kind===1?6.58:kind===3&&y<p.y-1.249?9.741:5.996)))continue
   if(reserved.some(u=>Math.hypot(q.x-u.x,q.z-u.z)<u.radius+4.657))continue
   let yaw=-q.heading+(k>0?PI:0)+R()-.5
   if(kind===2)at('bambooInk'+(R()>.673?2:R()<.491?1:0),{...q,y:y-.117},yaw+PI,m,m*.914,m)
   else at(kind===1?'tree_cloudPine':kind===3?'tree_shuCypress'+Math.floor(R()*3):'tree_juniper',{...q,y:y-.17},yaw,m,m*(.919+.18*R()),m)
  }
 }
 for(let a of [
 [57,221,1,13,1.063,0],[1051,1334,-1,14.9,1.54,1],[1565,1980,-1,14.2,1.21,0],
 [2007,2253,1,10.93,1.071,3],[2256,2443,1,13.698,1.673,1],[2571,2960,-1,15.1,1.512,1],
 [2919,3107,1,6.941,1.19,2],[2902,3047,-1,6.216,1.08,2],[2992,3172,-1,8.6,1.19,2],
 [3043,3172,1,11.71,1.019,2],[3194,3266,-1,15.37,1.1,3],[3280,3322,-1,14,.813,3],
 [3153,3188,1,14.376,1.271,0],[3208,3308,1,13.34,1.26,0],[3353,3423,1,13.733,1.438,1],
 [3347,3423,-1,14.948,1.34,1],[3891,4162,-1,10.986,1.321,0],[4109,4297,-1,14.23,1.27,3],
 [4487,4795,-1,14.87,1.266,1],[4774,4912,1,23.12,1.518,1],[4792,5025,-1,19.631,1.482,0],
 [5153,5227,1,11.792,1.363,0],[5517,5733,1,19.41,1.443,1],[5735,5783,1,15.626,1.317,3],
 [6737,7013,-1,15.522,1.414,3],[7015,7212,-1,16.12,1.822,1],[7298,7577,-1,16.367,1.934,1],
 [8177,8358,1,8.901,1.169,2],[8351,8412,1,15,1.32,0],[9101,9153,1,5.89,.994,2],
 [9220,9557,1,17.778,1.54,1],[9454,9667,-1,18.471,1.692,1],[10221,10386,-1,19.43,1.12,3],
 [10541,10623,-1,13.198,1.51,1],[10318,10448,1,18.27,1.02,0]
 ])woods(...a)
}

// Narrow cross-grain scratches on the wood dissolve into moss at the
// base. World-space colour breaks up the separate fans of each crown.
export function cypressInk(m){
 const base=m.onBeforeCompile
 m.onBeforeCompile=sh=>{
  base(sh)
  sh.vertexShader='varying vec3 trunk; varying vec3 twig;\n'+sh.vertexShader.replace('#include <project_vertex>',`
   twig=position;trunk=(instanceMatrix*vec4(transformed,1.)).xyz;
   #include <project_vertex>
  `)
  sh.fragmentShader='varying vec3 trunk; varying vec3 twig;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 whorl=vec2(trunk.x+.644*trunk.z+.056*trunk.y,trunk.y);
   vec3 sprout=texture2D(bark,whorl*vec2(.067,.079)).rgb;
   float grain=texture2D(bark,whorl*vec2(.186,.026)+sprout.g*.051).g;
   if(leafUV.z>20.5){
    float last=smoothstep(.36,.728,(sprout.g+.174*grain)*.887);
    float crown=smoothstep(4.,19.,twig.y)+.45*last;
    diffuseColor.rgb*=vec3(.793,.803,.61)+vec3(.676,.437,.382)*crown;
    diffuseColor.rgb+=vec3(.017,.019,.004)*last;
    diffuseColor.a*=.694+.354*smoothstep(.06,.742,sprout.r+.19*grain);
   }else{
    vec3 root=texture2D(bark,vec2(whorl.x*.771,whorl.y*.148)+.032*grain).rgb;
    vec3 chip=texture2D(bark,whorl*vec2(1.373,.826)+sprout.r*.061).rgb;
    float fleck=smoothstep(.13,.77,sprout.g*.37+.34*chip.r+.46*root.g+.211*grain);
    float ridge=smoothstep(.11,.774,grain*.67+root.r*.33);
    float fray=smoothstep(.083,.401,root.g+.12*fleck);
    float low=1.-smoothstep(.11,3.194,twig.y);
    vec3 barkInk=mix(vec3(.014,.013,.011),vec3(.191,.134,.093),.491*ridge+.101*fray+.157*fleck);
    float moss=smoothstep(.572,.944,.548*fleck+.493*sprout.g+.33*low);
    barkInk=mix(barkInk,vec3(.131,.139,.062)*(.24+1.3*fleck),moss);
    diffuseColor.rgb=mix(.792*diffuseColor.rgb,barkInk,.493);
    diffuseColor.rgb*=.571+.231*fray+.297*root.g-.169*low;
   }
  `)
 }
 m.customProgramCacheKey=()=>'cypressNeedles'
}

import {wellOfLight} from './sunbeams.js'

export function fernForms(make,id){
 if(id!==6)return
 for(let kind=0;kind<3;kind++)make('tree_bracken'+kind,b=>{
  const R=rng(361779+kind)
  let leaves=kind===0?32:13
  for(let j=0;j<leaves;j++){
   let a=j*2.3945,r=.392+R()*1.17,H=.457+R()*.96,k=j%3?1:-1
   const pos=(u,v)=>[(.13+u*r)*Math.cos(a)+v*Math.sin(a),-.272+H*(1.92*u-1.341*u*u)+v*.22, (.13+u*r)*Math.sin(a)-v*Math.cos(a)]
   if(kind===0){
    let w=.116+.129*R()
    b.quad(pos(0,0),pos(.64,w),pos(.66,0),pos(.314,-w*.642),green[j%3+1],.697)
    b.quad(pos(.309,-w*.642),pos(.64,w),pos(1.27,0),pos(.719,-w*.44),green[j%4+2],1.024)
   }else{
    let w=.211+.238*R()
    let color=j%4===2&&kind===2?'#bd7742':green[2+j%4]
    b.quad(pos(0,-w*.21),pos(.61,-w),pos(.631,w),pos(0,w*.21),color,.783,22)
    b.quad(pos(.633,-w),pos(1.24,-w*.61),pos(1.29,w*.34),pos(.612,w),color,.913,21)
   }
  }
 })
}
export function roadside(o){
 let {t,at,terrain,clear,reserved}=o,R=rng(778331)
 const bed=(l,r,k,f,step,size)=>{
  let scale=t.forks[f-1]?.scale||1
  for(let s=l;s<r;s+=step*(.36+R()*1.122)/scale){
   let p=t.sample(s,0,0,{},f),w=edge(p,k)
   if(w>p.width+.67)continue
   let d=1.84+5.711*R(),q=t.sample(s,k*(w+d),0,{},f),g=terrain.at(q.x,q.z)
   let m=size*(.64+R()*.86),yaw=-q.heading+R()*TAU
   if(g<-1.78||g<q.y-3.9||g>q.y+5.8||!clear.rim(q,1.965*m))continue
   if(reserved.some(r=>Math.hypot(r.x-q.x,r.z-q.z)<r.radius+.93))continue
   let z=R()
   if(z<.76)at('tree_bracken'+(z<.31?0:z>.624?2:1),{...q,y:g+.118},yaw,m,m*(.78+R()*.944),m)
   else{
    at('jianCliff4',{...q,y:g-2.85*m},yaw,1.06*m,(3.24+R()*1.18)*m,m*1.145)
    let d=t.sample(s+1.291,k*(w+3.346),0,{},f)
    if(clear.rim(d,1.784*m)&&Math.abs(terrain.at(d.x,d.z)-g)<1.931)at('tree_bracken1',{...d,y:terrain.at(d.x,d.z)+.126},yaw+1.2,m*.866,m*1.133,m*.883)
   }
  }
 }
 for(let k of [-1,1]){
  for(let p of [[36,233,0,5.38,1.44],[1027,1568,0,2.94,1.33],[1568,2122,0,3.872,1.52],
   [1581,1981,2,2.616,1.387],[2151,2557,0,5.441,1.474],[2621,2883,0,7.33,1.491],
   [2928,3192,0,3.77,1.618],[3183,3402,0,3.181,1.269],[3819,4248,0,4.331,1.771],
   [4409,5239,0,5.18,1.57],[5277,5739,0,7.411,1.377],[6866,7552,0,4.876,1.47],
   [7201,7441,5,4.173,1.209],[8225,9499,0,4.662,1.613],[10196,10561,0,4.373,1.49],
   [10529,10878,0,5.615,1.636],[9933,10361,6,4.64,1.206]])bed(p[0],p[1],k,p[2],p[3],p[4])
 }
 const rays=[]
 for(let [s,k,f] of [[1167,1],[1211,1],[1302,-1],[1391,1],[1493,1],[1649,-1],[1693,-1],[1775,-1],[1877,-1],[1664,-1,2],[1707,-1,2],[1761,1,2],[1890,-1,2],[1957,1,2],[3038,1],[3159,1],[3272,-1],[3411,-1]]){
  let q=t.sample(s,0,0,{},f||0),d=q.width
  let x=d*k*(.431+.417*R()),h=13.26+R()*6.52
  rays.push([q,x,0,h,2.162+R()*2.88,3.711,-.846*x,2+R()*5])
  rays.push([q,x+R()*4,-5,h*.877,1.132,2.782,-.937*x,2+R()*5])
 }
 wellOfLight(o,rays,'#ffebb2',.074)
}

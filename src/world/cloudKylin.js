import * as T from 'three'
import {PI,TAU,basic,texture,canvas,imgs,geom} from '../util.js'
import {rng,smooth,clamp,mix,mod} from '../data.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
import {buildPart} from './movingPart.js'
import {carved,jewel,chain,beam} from './toolkit.js'
import {icicle} from './hoarfrost.js'
import {lintel,story} from '../gates.js'
const {sin,cos,abs,sqrt}=Math
const ink='#1e2c3a',jet='#182132',old='#535349',slate='#344864',rock='#445269'
const fog='#718292',ice='#b3cddc',pale='#dae6ec',azure='#2a626c',lamp='#ffa949',moon='#ffffe4'
const honey='#f2b35d',brass='#b78241',red='#a02e24',wine='#5f211d'
const both=[-1,1],wide=26,tall=20.8,floor=1.627
function podium(b){
 // Recessed waist, two courses of ogee and reversed lotus leaves.
 b.clad(skin.brick,0,-76,-2.517,29.12,74.51,7.032,rock,.873,.918)
 let y=-2.29
 for(let [w,d,h,c,m] of [[30.814,7.69,.79,ink,1],[30.47,7.39,.32,fog,.986],[29.87,6.675,.38,slate,.961],[28.738,6,.283,fog,.984],[28.31,5.961,.166,honey,1],[28.04,5.433,.848,rock,1],[28.38,5.894,.249,slate,1],[28.721,6.186,.36,fog,1.022],[29.647,6.65,.471,slate,1.019],[30.32,7.174,.379,ice,1]]){
  b.clad(skin.wall,0,y,-2.417,w,h+.012,d,c,1,m);y+=h
 }
 for(let i=-18;i<=18;i++){
  let x=i*.742
  for(let k of both){
   let p=(u,v)=>[x+.361*u,-.407+k*(.281+.239*v),.29+.376*v+.121*(1-u*u)]
   const tone=(i%2?ice:fog)
   b.quad(p(-.99,.943),p(-.77,.281),p(0,.018),p(0,1),tone,.93)
   b.quad(p(.99,.943),p(.77,.281),p(0,.018),p(0,1),tone,.752)
  }
 }
 b.clad(skin.brick,0,1.424,-2.32,28.774,22.56,4.611,slate)
 for(let side of both){
  const x=side*(.5*wide+.618)
  b.clad(skin.wall,x,1.4,.197,1.177,21.694,.684,rock)
  for(let [off,r,z,c] of [[-.578,.091,.38,honey],[-.457,.11,.46,ink],[-.32,.157,.54,ice],[-.154,.15,.553,azure],[.247,.389,.668,slate],[.571,.14,.681,ice],[.724,.149,.71,ink]]){
   b.clad(skin.wall,x+side*off,1.331,z,r,21.922,.296,c)
  }
  for(let j=0;j<23;j++){
   let p=2.3+j*.886
   const X=x+.183*side,y=.841
   b.quad([X-.176,p,y],[X,p+.331,y],[X+.176,p,y],[X,p-.33,y],j%2===0?brass:ice)
  }
  for(let i=0;i<6;i++){
   let h=.386+i*3.731
   b.clad(skin.brick,side*14.73,h,-.726,.882,3.712,2.679,slate,.907+.053*(i%2))
   b.clad(skin.wall,side*14.73,h,.288,1.139,.234,1.137,fog)
  }
 }
 for(let [y,c] of [[1.436,jet],[1.563,brass],[22.56,honey],[22.79,ice],[23.03,ink]]){
  b.clad(skin.wall,0,y,.24,28.9,.161,.623,c)
 }
}
function crest(b,P){
 const R=rng(103913)
 for(let [y,w,d,c] of [[23.149,30.67,5.67,slate],[23.54,31.28,6.165,azure],[23.81,31.56,6.474,fog],[24.36,32.19,7.22,slate],[24.592,33.02,7.819,ice]]){
  b.clad(skin.wood,0,y,-1.387,w,.336,d,c)
 }
 for(let i=-10;i<=10;i++)lintel(b,P,i*1.497,23.641,1.74,.713)
 b.roof(0,24.887,-1.341,35.871,9.689,2.961,ice,brass,true,.804)
 for(let k of both){
  let x=k*14.371
  carved(b,[[x,27.94,-1.38,.233],[x+.884*k,28.241,-1.38,.451],[x+1.326*k,29.12,-1.39,.417],[x+1.268*k,30.033,-1.39,.164],[x+.941*k,30.56,-1.39,.029]],slate,.327)
  jewel(b,x+k*.986,28.62,-.98,.284,.226,.181,honey)
  jewel(b,x+k*.986,28.62,-.844,.148,.132,.116,ink)
  for(let j=0;j<5;j++)beam(b,[x+.156*k*j,27.816-.113*j,-1.36],[x+(1.186+.113*j)*k,27.936+.278*j,-1.36],.336,fog,.219)
 }
 for(let i=-42;i<=42;i++){
  const u=i/42,x=u*17.897,y=24.931+.943*abs(u)**3
  beam(b,[x,y,3.61],[x,y+.023,3.197],.184,i%3?slate:azure,.169,8)
  beam(b,[x,y,3.68],[x,y,3.64],.082,i%3?ice:brass,.082,7)
  if(R()<.72)icicle(b,x,y-.072,3.39,.04+R()*.123,.282+R()**3*1.169,.042,.078,true,true)
 }
 b.clad(skin.tile,0,27.874,-1.338,29.3,.341,.564,slate)
 b.prism(0,28.183,-1.338,29.47,.135,.536,pale,1,.872)
 for(let k of both){
  const x=k*14.472
  for(let i=0;i<3;i++){
   let y=21.61-2.47*i
   b.lantern(x,y,2.6,i%2?lamp:red,2.44)
   beam(b,[x,y+1.013,2.6],[x,y+2.821,2.6],.063,wine)
   beam(b,[x,y-1.096,2.6],[x,y-2.371,2.6],.046,honey)
  }
 }
}
function relief(o,art,xy,turn){
 const img=imgs.kirinStone,W=img.width,H=img.height
 const g=canvas(W,H)
 g.drawImage(img,0,0)
 const ch=g.getImageData(0,0,W,H).data
 const depth=(x,y)=>ch[(Math.min(H-1,Math.round(y*H))*W+Math.min(W-1,Math.round(x*W)))*4+1]/255
 const vs=[],ix=[],uv=[]
 // Fifteen separate bricks, recessed arrises and a real height field.
 // Keep the expensive hairline curls of the whiskers in the chisel wash.
 const a=43,m=58
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){
  let d=vs.length/3
  for(let k=0;k<=a;k++)for(let l=0;l<=m;l++){
   const u=(i+.0022+.9956*k/a)/5,v=(j+.0021+.9958*l/m)/3
   const bevel=k===0||l===0||k===a||l===m
   vs.push((u-.5)*wide,floor+tall*(1-v),.122+.712*depth(u,v)-(bevel?.084:0))
   uv.push(u,1-v)
   if(k&&l){
    let z=d+k*(m+1)+l,b=z-m-1
    ix.push(b-1,b,z,b-1,z,z-1)
   }
  }
 }
 const geo=geom(vs,ix,uv),mosaic=texture(img,false,8)
 mosaic.colorSpace=T.NoColorSpace
 const material=basic('#fff',{map:mosaic,side:T.DoubleSide})
 material.onBeforeCompile=sh=>{
  sh.uniforms.goldPath=art
  sh.uniforms.mortar={value:o.paper}
  sh.fragmentShader='uniform vec4 goldPath;uniform sampler2D mortar;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 q=vMapUv;
   vec3 h=texture2D(map,q).rgb;
   vec2 block=q*vec2(5.,3.);
   vec2 seam=abs(fract(block)-.5);
   float mixStone=fract(sin(dot(floor(block),vec2(1.347,43.15)))*731.36);
   float grit=texture2D(mortar,q*vec2(3.334,3.41)).g;
   float grain=texture2D(mortar,vec2(7.13*q.x+.21*grit,19.1*q.y-.067*grit)).r;
   float ash=texture2D(mortar,vec2(18.2*q.x+.23*grit,5.6*q.y)).g;
   float weight=.63+.481*grit+.284*grain+.128*ash+.073*mixStone;
   float polish=smoothstep(.031,.812,h.r);
   vec3 worn=mix(vec3(.017,.034,.063),vec3(.264,.375,.397),polish);
   worn+=vec3(.266,.299,.321)*smoothstep(.383,.974,h.r)*h.g;
   float lamp=exp(-4.*abs(q.y-.794))*pow(abs(q.x-.5)*2.,4.);
   worn=mix(worn,vec3(.329,.213,.094)*(.423+h.r),lamp*.847);
   float d=dot(q,vec2(.613,.482))-.397+.097*sin(4.72*q.x+1.81*q.y);
   float turn=goldPath.x;
   float beam=1.-smoothstep(.012,.238,abs(d-.022-turn));
   float live=smoothstep(.133,.22,turn)*(1.-smoothstep(.46,.899,turn));
   float gaze=length((q-vec2(.532,.744))*vec2(1.23,1.));
   float eye=exp(-83.*gaze)*goldPath.z;
   float raised=smoothstep(.167,.743,h.g);
   float ridge=smoothstep(.071,.68,h.b+.123*grain);
   float rim=1.-smoothstep(.488,.499,max(seam.x,seam.y));
   vec3 gilt=mix(vec3(.237,.096,.013),vec3(1.253,.729,.161),h.r+.18*grit);
   worn=mix(worn,gilt,ridge*(.39+.62*live));
   worn+=vec3(1.277,.593,.103)*((.61*ridge+.093*raised)*(.48*live+1.531*beam)*goldPath.y+eye);
   worn+=vec3(1.21,.856,.398)*eye*eye;
   diffuseColor.rgb=worn*weight*(.359+.641*rim);
  `)
 }
 material.customProgramCacheKey=()=>'cloud-ink-kirin'
 const item=o.model.turnedKirin=o.pack.asset(geo,material)
 if(__DEV__)item.tag='turnedKirin'
 item.covered=true
 item.reach=267
 o.at(item,xy,turn)
}
export function westPass(o){
 const {at,t,P,lights}=o
 const s=8610.61,p=t.sample(s,-29.4)
 p.y=t.sample(s).y+.037
 let turn=PI*.5-p.heading-.797
 const courser=buildPart(o,'westKylin',b=>{podium(b);crest(b,P)})
 at(courser,p,turn)
 const local=(x,y,z)=>({x:p.x+x*cos(turn)+z*sin(turn),y:p.y+y,z:p.z-x*sin(turn)+z*cos(turn)})
 for(let k of both)for(let j=0;j<3;j++)lights.push(local(k*14.472,21.61-2.47*j,2.6))
 const art={value:new T.Vector4(-1,0,0,0)}
 relief(o,art,p,turn)
 compound(o,p,turn,local)
 const petals=plums(o,local)
 return (r,prefs)=>{
  const j=mod(r.me.s,t.L)
  const fire=r.t-(r.me.lightEye??-10)
  const awake=r.me.eyeLap===Math.floor(r.me.s/t.L)&&j>8448&&j<8736&&fire>=0
  petals(r,j,prefs,awake)
  const k=awake?.242*smooth(fire,.049,1.657)+.758*smooth(j,8463,8609):smooth(j,8469,8607)
  const spark=smooth(k, .574,.711)*(1-smooth(k,.873,1))
  art.value.set(mix(-.517,.643,k),.341+(awake?1.228:0),spark*(awake?2.17:.79),r.t)
 }
}

// A watchman's courtyard at the bend. The battered foundation follows
// the parapet. Brick joints stay level as the wall climbs into the pass.
function compound(o,xy,turn,local){
 const {t,P,at,lights}=o,R=rng(76135)
 const wing=buildPart(o,'eaveWing',b=>{
  b.clad(skin.brick,0,-8,-1.03,13.49,18.37,4.42,slate,.867,.939)
  for(let i=0;i<9;i++){
   let x=(i-4)*1.348
   b.clad(skin.wall,x,10.18,.011,1.333,.633,2.226,rock,1.07)
   b.clad(skin.wall,x,10.791,.411,1.331,.112,1.54,ice,1)
  }
  b.clad(skin.brick,0,.816,-.517,12.89,9.077,2.934,rock)
  for(let k of both){
   b.clad(skin.wall,k*6.418,.738,-.382,.717,9.216,3.727,fog)
   b.prism(k*6.418,9.827,-.379,.966,.261,4.181,brass)
   b.lantern(k*5.571,8.91,1.77,red,1.831)
  }
  let ring=[]
  for(let i=0;i<=41;i++){
   let a=i*TAU/41,r=2.216+.379*cos(6*a)
   ring.push([r*cos(a),5.383+r*sin(a),1.135])
  }
  chain(b,ring,ice,.13,6,skin.wall)
  for(let i=0;i<6;i++){
   let a=i*PI/3
   const u=k=>[k*cos(a),5.383+k*sin(a),1.104]
   beam(b,u(.48),u(2.414),.073,brass,.12,5)
   jewel(b,...u(1.672),.239,.229,.254,ice)
  }
  jewel(b,0,5.383,1.182,.586,.586,.266,brass,12,8)
  b.roof(0,10.706,-.41,14.73,5.871,1.755,ice,rock,true,.851)
  for(let i=-6;i<=6;i++)icicle(b,i*.997,10.864,2.486,.079+.043*R(),.437+R()*.617,.032,.04,true,true)
 })
 const room=buildPart(o,'snowKiosk',b=>{
  b.clad(skin.brick,0,-27,0,14.51,28.117,12.433,rock,.86,.931)
  b.clad(skin.wall,0,.77,0,13.827,.477,11.924,fog)
  story(b,P,0,1.348,0,11.287,8.416,4.374,'night')
  for(let k of both){
   for(let i=-2;i<=2;i++)lintel(b,P,i*2.431,4.921,4.433*k,.716)
   b.prism(5.933*k,1.117,4.954,.176,4.69,.176,wine)
  }
  for(let i=-6;i<=6;i++)icicle(b,i*.891,5.68,5.764,.149,.153+1.068*R(),0,0,true,true)
  b.clad(skin.wood,0,9.033,0,10.184,.461,.711,slate)
  b.prism(0,9.421,0,10.314,.179,.711,pale,.926,.771)
 })
 // Side galleries splay away from the picture. Keep the right return
 // short of the bend's turning envelope, including its snow cornice.
 at(wing,local(-21.283,0,-1.874),turn+.217)
 at(wing,local(19.718,-.214,-5.571),turn-1.13,.971)
 const R1=rng(99011)
 const pier=buildPart(o,'snowGalleryBase',b=>{
  b.clad(skin.brick,0,-64,0,18.11,64.081,16.87,slate,.887,.857)
  b.clad(skin.wall,0,-.312,0,16.177,.561,15.264,fog)
  b.prism(0,.211,0,16.211,.192,15.341,pale)
 })
 const shelter=(s,x,h,scale,dir)=>{
  const q=t.sample(s,x),a=-q.heading+(x>0?-PI/2:PI/2)+dir
  q.y=t.sample(s).y+h
  at(pier,q,a,scale)
  at(room,q,a,scale)
  for(let k of both){
   let dx=4.05*k*scale,d=5.37*scale
   lights.push({x:q.x+cos(a)*dx+sin(a)*d,z:q.z-sin(a)*dx+cos(a)*d,y:q.y+4.212*scale})
  }
 }
 shelter(8540,23.41,1.083,1.34,.08)
 shelter(8583,23.21,1.739,1.451,-.086)
 shelter(8664,-26.31,-.724,1.327,.6)
 shelter(8494,-26.73,-1.861,1.317,-.524)
 const corner=(p,k,x,y)=>[p.x+p.right*x*k,y,p.z+p.sin*x*k]
 for(let k of both){
  let n=95
  const line=(j,d=0,h=0)=>{
   let s=8464+2.29*j,p=t.sample(s)
   const form=smooth(s,8516,8582)*(1-smooth(s,8634,8683))
   const y=mix(p.y-.441,xy.y+.074,.81*form)+h
   return corner(p,k,p.width+.74+(k<0?21.64+31.91*form:17.86+4.424*form)+d,y)
  }
  const cut=(j,d=0,h=0)=>{
   const p=t.sample(8464+2.29*j)
   return corner(p,k,p.width+.233+d,p.y-.32+h)
  }
  piece(o,'KylinTerrace'+k,b=>{
   for(let j=0;j<n;j++){
    const w=j+1,A=cut(j),B=cut(w),C=line(w),D=line(j)
    b.quad(A,B,C,D,ice,.811+.123*R1(),skin.rock,[0,0,.411,0,.411,6,0,6])
    const a=line(j,0,-67),e=line(w,0,-67)
    b.quad(D,C,e,a,rock,.92,skin.brick,[0,0,.493,0,.493,13.37,0,13.37])
    b.quad(D,C,line(w,-.117,4.191),line(j,-.117,4.191),slate,.94,skin.brick,[0,0,.67,0,.67,1,0,1])
    b.quad(line(j,-.117,4.191),line(w,-.117,4.191),line(w,-.946,4.191),line(j,-.946,4.191),pale)
    if(j%2===0){
     b.quad(line(j,-.331,4.1),line(w,-.331,4.1),line(w,-.338,5.656),line(j,-.338,5.656),rock,.831,skin.brick)
     b.quad(line(j,-.331,5.656),line(w,-.331,5.656),line(w,-1.171,5.656),line(j,-1.171,5.656),ice)
    }
   }
   for(let i of [0,n]){
    b.quad(cut(i),line(i),line(i,0,-55),cut(i,0,-55),slate,.836,skin.brick,[0,0,5,0,5,11,0,11])
   }
  })
  for(let j=3;j<94;j+=2+R1()*2){
   let s=8464+j*2.29
   if(k<0&&(s>8574&&s<8636||abs(s-8494)<11||abs(s-8664)<12)||k>0&&(abs(s-8540)<14||abs(s-8583)<15))continue
   const scale=.69+R1()**2*.63
   let f=.261+.496*R1(),a=line(j),c=cut(j)
   const x=mix(c[0],a[0],f),z=mix(c[2],a[2],f)
   const y=mix(c[1],a[1],f)
   at(R1()<.46?'tree_plum':'tree_snowPine',{x,y:y-.284,z},R1()*TAU,scale)
  }
 }
}

// The eye's glint runs out along the antlers and sheds five folded
// petals. A falling blossom arcs across the bend to the next pearls.
function plums(o,local){
 const {t}=o,blossoms=foil(o,867,['#ffc54b','#ffec98','#ff7561','#f8c8a1','#a4142d','#ffd0bf','#faf9f1','#be2939'])
 const light=filament(o,36)
 const P=local(.842,17.134,1.013),Q=local(10.161,21.883,2.733),C=t.sample(8624,7.27,9.113),D=t.sample(8636,4,1.479)
 const path=(k,f)=>{
  const v=clamp(f),u=1-v
  let a=TAU*(k*.382+v*.83),r=sin(v*PI)
  const part=field=>u*u*u*P[field]+3*u*u*v*Q[field]+3*v*v*u*C[field]+v*v*v*D[field]
  return {x:part('x')+r*(k*.341-1.741)*cos(a),y:part('y')+r*sin(a)*2.377,z:part('z')+r*cos(a)*1.747,right:1,sin:0}
 }
 const R=rng(2026)
 const gust=Array.from({length:384},(_,i)=>{
  let k=i%4<1?-1:1,s=R()<.691?8471+159*R():8625+54*R()
  const p=t.sample(s,k*(t.sample(s).width+1.71+4.114*R()),.076)
  return {p,k,seed:101*R(),tone:2+Math.floor(6*R()),r:.046+.137*R(),s}
 })
 let hidden=true
 return (r,s,prefs,active)=>{
  if(s<8231||s>9628||!prefs?.fx){
   if(!hidden){blossoms.flush();light.end();hidden=true}
   return
  }
  hidden=false
  let age=r.t
  for(let j=0;j<(prefs.quality===0?159:gust.length);j++){
   const {p,k,seed,tone,r:size,s:m}=gust[j]
   if(m-s>145||s-m>37)continue
   const u=mod(.192*age+seed,1),h=sin(u*PI)*.876
   let v=age*2.427+seed
   const lift=1-smooth(abs(m-s-.457*r.me.v),0,29)
   const x=-k*(u*8.267+lift*1.977)+1.227*sin(v*.549)
   blossoms.leaf(p,x,(1-u)*9.136+cos(v)*.424+1.497*lift,-5.01*u+sin(v),size,size*.884,v,1.721*v,tone,h)
  }
  if(active){
   let turn=(s-8530)/88
   if(turn>0&&turn<1.531){
    for(let j=0;j<9;j++){
     let u=turn-.029*j,opacity=smooth(u,0,.104)*(1-smooth(u,1.02,1.213))
     light.brush(v=>path(j,u-v*.297),.915,.38,j%2?0:2,j?.062:.276,opacity*(j?.681:.42),age*3.427+j,.27)
     for(let i=0;i<31;i++){
      let k=i/30,v=u-.28*k
      if(v<0||v>1.13)continue
      const p=path(j,v),f=age*6.3+4.274*i+1.73*j,l=.038+.184*(1-k)
      blossoms.leaf(p,k*1.67*sin(f),.716*sin(f+j)-k,(k+.322)*cos(f),l,l*1.343,f,.923*f,(i+j)%2,(1-k)*opacity)
     }
    }
    for(let i=0;i<103;i++){
     let u=turn-.786-.244*fract(i*.629)
     if(u<0||u>.731)continue
     const a=i*2.46,l=sin(u*PI/.731)
     const radius=l*(1.22+2.136*fract(i*.341))
     const size=.143+.086*sin(2.815*i)
     blossoms.leaf(D,radius*cos(a),radius*(1+sin(a))-.163,radius*sin(2.361*a),size,size,4.21*u+i,a+u,1+(i%3),l)
    }
   }
  }
  for(let a of r.actors){
   if(a.out||a.done||a.scatter||a.route||a.s-r.me.s>87||a.s-r.me.s< -11)continue
   let near=a===r.me,warm=1-smooth(r.t-(a.melt??-3),.021,.403)
   const life=r.t-(a.stepAt??-9)
   const caught=1-smooth(life,.038,.791)
   if(!(a.cloudSteps>0)&&!warm&&!caught)continue
   const stride=.163+.717*warm+.413*caught
   const flicker=sin(r.t*12.137+3.14*a.x)
   for(let side of both){
    const tail=(v,d=0)=>{
     const at=1.42+v*(1.221+2.331*warm+2.731*caught)
     const u=v*PI*2
     const off=side*(.8971+.13*sin(u)+.222*warm*v+.618*caught*sin(PI*v)+d)
     const x=a.x-at*sin(a.velAngle)+off*cos(a.yaw)
     const s=a.s-at*cos(a.velAngle)-off*sin(a.yaw)
     const y=warm*.273*sin(v*PI)+.062+.143*sin(PI*v)+.19*caught*sin(u*1.22)+v*.212+.064*flicker+.269*d
     return t.sample(s,x,a.h+y)
    }
    const p=tail(0)
    light.brush(u=>tail(u),p.right,p.sin,0,.13+.12*warm,stride,r.t*6.27,.347)
    light.brush(u=>tail(u,.147),p.right,p.sin,2,.031+.026*warm,.35+.397*warm,r.t*6.27,.13)
    const n=near?22:8
    for(let j=0;j<n;j++){
     const u=fract(r.t*2.179+j*.7141)
     let phi=j*41.79+r.t*13.71
     let q=tail(u,.161*sin(phi*.191))
     const k=(.018+.061*sin(phi)**2)*(.481+.64*warm+.437*caught)
     blossoms.leaf(q,.29*sin(phi)*u*stride,u*(.317+.741*warm)*(.516+.379*cos(phi)),.293*cos(phi*1.381),k,k*2.37,phi,u*3.51,j%3===2?2:1,(1-u)*(.271+.817*stride))
    }
   }
  }
  blossoms.flush();light.end()
 }
}
const fract=u=>u-Math.floor(u)

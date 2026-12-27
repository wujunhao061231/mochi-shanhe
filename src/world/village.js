import * as T from 'three'
import {PI,TAU,basic,canvas,texture} from '../util.js'
import {skin} from '../craft.js'
import {rng,clamp,mix,smooth} from '../data.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'
const {sin,cos,abs}=Math
const walnut='#6d4028',cedar='#8b5630',core='#452c24',ash='#42352a',rope='#b58346',corn='#efbd64',ivory='#ffedbe'
const ember='#eb7729',roof='#343c42',edge='#76786e',jade='#30574e',dye='#253958',scarlet='#a3351c',basalt='#897258'
function braces(b,x,y,z,k,size=1){
 for(let j=0;j<3;j++){
  let f=size*(1+.467*j)
  b.clad(skin.wood,x-k*j*.141,y+j*.375,z,1.115*f,.209*size,.336*size,j%2?rope:core)
  b.clad(skin.wood,x-k*j*.137,y+.174+j*.375,z,.252*size,.223*size,1.413*f,j%2?walnut:cedar)
  for(let h of [-1,1])b.prism(x-k*j*.137,y+.221+j*.375,z+h*f*.571,.289,.194,.271,j%2?corn:cedar)
 }
}
function hipped(b,y,w,d,h){
 const r=Math.min(w,d)*.04
 b.roof(0,y,0,w,d,h,roof,edge,false,Math.min(.634,r/w+.141))
 for(let k of [-1,1])for(let s of [-1,1]){
  let x=k*w*.5,z=s*d*.5
  let pts=Array.from({length:9},(_,i)=>{
   let f=i/8
   return [x*(1-.821*f),y+.321*h*(1-f)**1.7+h*(f*.49+.51*f**2)+.107,z*(1-f),.145-.052*f]
  })
  chain(b,pts,edge,.153,4)
  beam(b,pts[0],[x*1.038,y+h*.478,z*1.036],.136,edge,.05,5)
 }
}
function peak(b,y,w,h){
 b.pole(0,0,y,h*.56,w*.147,roof,w*.031,8)
 for(let j=0;j<5;j++){
  b.pole(0,0,y+h*(.34+.112*j),h*.158,w*(.121-j*.021),j%2?rope:ash,w*(.051-j*.012),8)
 }
 jewel(b,0,y+h*.904,0,w*.032,w*.037,w*.032,corn,7,4)
}

function shelterBay(b,sideTower=false){
 for(let k of [-1,1]){
  let x=k*6.074
  b.clad(skin.wood,x,-.632,0,1.68,.617,8.51,core)
  b.clad(skin.wood,x,.152,0,1.168,.169,8.521,walnut)
  b.clad(skin.wood,x+.269*k,6.35,0,.573,.444,8.865,cedar)
  b.clad(skin.lintel,x+.275*k,6.832,0,.662,.965,8.783,walnut)
  b.clad(skin.wood,x+.127*k,7.735,0,1.113,.476,8.827,core)
  for(let z of [-2.086,2.086]){
   b.pole(x,z,-3.89,11.337,.233,walnut,.197,7,skin.wood)
   b.pole(x,z,.478,.644,.283,basalt,.292)
   for(let y of [1.074,5.628,6.287])b.pole(x,z,y,.081,.267,rope,.267,7)
   for(let j of [-1,1])beam(b,[x,4.69,z],[x,6.459,z+j*1.8],.104,cedar,.117,4)
   beam(b,[x,5.521,z],[x-k*1.955,7.967,z],.14,rope,.141,5)
   b.clad(skin.wood,x,7.793,z,2.478,.237,.318,walnut)
   if(sideTower)braces(b,x,6.71,z,k,.776)
  }
  // Open seats between the lower longitudinal ties.
  b.clad(skin.wood,x+.366*k,1.022,0,.486,.224,8.735,rope)
  b.clad(skin.wood,x+.416*k,1.685,0,.152,.162,8.697,cedar)
  for(let j=-3;j<4;j++)beam(b,[x+.346*k,1.142,j*1.209],[x+.373*k,1.711,j*1.209+.496],.061,ash,.063,4)
  if(sideTower)b.lantern(x-k*.589,6.696,.014,ember,1.411)
 }
 // A tied triangular truss spans the entire carriageway. Short bays can
 // rotate and incline with the centreline while their ridge tiles overlap.
 b.clad(skin.wood,0,7.717,0,13.566,.42,.445,walnut)
 b.clad(skin.wood,0,8.115,0,13.593,.106,.49,rope)
 b.clad(skin.wood,0,10.581,0,.516,.592,8.917,core)
 b.pole(0,0,8.137,2.512,.131,cedar)
 for(let k of [-1,1]){
  let t=(u,z)=>[k*7.494*(1-u),8.012+2.876*(.459*u+.541*u*u),z]
  for(let j=0;j<4;j++){
   let u=j/4,v=u+.25
   b.quad(t(u,-4.533),t(u,4.533),t(v,4.533),t(v,-4.533),roof,.744+.19*u,skin.tile,[0,u,2.713,u,2.713,v,0,v])
   b.prism(k*7.494*(1-u),t(u,0)[1]-.186,0,.196,.236,8.94,walnut)
  }
  for(let z of [-4.14,-2.086,0,2.086,4.14]){
   for(let j=0;j<3;j++){
    let p=t(j/3,z),q=t((j+1)/3,z)
    p[1]-=.071;q[1]-=.071
    beam(b,p,q,.115,ash,.114,4)
   }
  }
  beam(b,[0,8.21,0],[k*2.044,9.558,0],.116,cedar,.116,4)
 }
 if(sideTower){
  b.clad(skin.wood,0,9.32,0,8.637,3.921,6.832,cedar)
  b.clad(skin.screen,0,11.844,0,8.783,1.029,6.976,walnut)
  hipped(b,11.022,15.26,10.607,1.984)
  hipped(b,13.192,11.964,9.71,2.569)
  peak(b,15.598,6.846,3.06)
 }
}
export function gateOfCedar(b){
 for(let side of [-1,1]){
  let x=10.701*side
  b.clad(skin.brick,x,-5.61,0,2.331,7.627,4.748,basalt)
  for(let z of [-1.29,1.29]){
   b.pole(x,z,1.417,7.924,.521,walnut,.397,9,skin.wood)
   b.pole(x,z,1.883,.74,.673,core,.491)
   b.pole(x,z,2.491,.146,.634,corn)
   braces(b,x,7.221,z,side,1.181)
   beam(b,[x,5.361,z],[x-2.722*side,8.246,z],.214,cedar,.197,6)
  }
  b.clad(skin.lattice,x+2.672*side,1.994,0,4.512,4.626,2.647,walnut)
  b.clad(skin.wood,x+2.786*side,-4,0,4.949,6.143,2.697,core)
  b.roof(x+2.614*side,6.324,0,7.542,4.793,1.894,roof,edge)
  b.lantern(x-1.641*side,6.975,2.02,ember,1.722)
  for(let q of [-1,1])b.pole(12.989*side+q*1.878,1.428,1.171,5.516,.261,cedar,.236,7)
 }
 b.clad(skin.wood,0,7.117,0,22.766,.439,4.147,core)
 b.clad(skin.lintel,0,7.531,0,24.188,1.563,4.286,cedar)
 b.clad(skin.wood,0,9.111,0,24.792,.732,4.326,walnut)
 b.prism(0,7.259,0,9.882,2.568,4.891,rope)
 b.clad(skin.wood,0,7.374,0,9.624,2.281,5.006,dye)
 b.roof(0,9.733,0,26.342,7.83,3.122,roof,edge,false,.689)
 for(let j=-6;j<=6;j++)b.prism(j*1.773,9.422,0,.495,.323,6.147,rope)
 for(let h=0;h<3;h++){
  let y=11.784+h*2.49,w=13.371-2.111*h
  b.clad(skin.wood,0,y,0,w-4.072,1.661,w-5.061,cedar)
  b.clad(skin.lattice,0,y+.232,0,w-3.764,1.072,w-4.959,ash)
  hipped(b,y+1.367,w,w*.792,2.317)
 }
 peak(b,20.211,7.234,3.69)
}

export function villageModels(make,p,id){
 if(id!==9)return
 for(let j=0;j<3;j++)make('timberHouse'+j,b=>standHouse(b,j))
 make('cedarTower',tower);make('dyeRack',rack)
 make('rainBay',b=>shelterBay(b))
 make('drumBay',b=>shelterBay(b,true))
}
export function highlands({t,at,lights,terrain,clear,pack,clock}){
 if(t.id!==9)return
 function bridge(lane,s,n,features){
  const f=t.forks[lane-1],scale=f?.scale||1
  let end=s+8.312*n/scale
  t.shelters.push({s:(s+end)/2,route:lane,front:(end-s)/2,back:(end-s)/2,h:7.624})
  for(let j=0;j<n;j++){
   let d=s+(j+.5)*8.312/scale
   let a=t.sample(d,0,0,{},lane)
   let size=(Math.max(a.rightEdge,a.left)+1.349)/6.074
   let crown=features.includes(j)
   at(crown?'drumBay':'rainBay',a,-a.heading,size,1,1,a.bank,a.pitch)
   if(crown)for(let k of [-1,1])lights.push(t.sample(d,k*5.528*size,6.67,{},lane))
  }
 }
 hamlets({t,at,lights,terrain,clear,pack,clock})
 bridge(0,64,9,[0,5,8])
 bridge(0,946,21,[0,6,10,14,20])
 bridge(6,10332,12,[0,6,11])
 bridge(6,10532,17,[0,8,16])
}

// The downhill side of a house stands on crossed cedar posts. The level
// floor, hearth, gallery and drying rails sit above the slope.
function standHouse(b,kind){
 let tall=kind===1,shed=kind===2
 let w=shed?7.743:11.571,d=shed?6.251:8.363,half=w*.5
 let h=tall?8.137:shed?3.82:5.076
 for(let z of [-d*.477,d*.063,d*.477])for(let j of [-1,0,1]){
  let x=half*j*.916
  b.pole(x,z,-25.411,27.836,.287,core,.209,6,skin.wood)
  b.pole(x,z,-8.139,.546,.381,basalt,.361,7)
  b.clad(skin.wood,x,-1.571,z,.393,2.436,.396,walnut)
  if(j!==1)for(let k of [-1,1]){
   let x1=x+half*.458*(1-k),x2=x+half*.458*(1+k)
   beam(b,[x1,-6.313,z],[x2,-1.196,z],.142,cedar,.142,4)
  }
 }
 b.clad(skin.wood,0,-.631,.546,w+.618,.671,d+1.132,ash)
 for(let j=-2;j<=2;j++)b.clad(skin.wood,half*.47*j,-.804,.611,.34,.374,d+1.423,walnut)
 let wall=tall?walnut:shed?'#866439':'#a26537'
 b.clad(skin.wood,0,-.066,-.682,w,h+.066,d-1.248,wall)
 for(let j=-2;j<=2;j++)b.clad(skin.wood,half*j*.492,0,d*.5-1.238,.267,h+.31,.261,core)
 for(let s of [-1,1]){
  for(let j=0;j<(tall?2:1);j++){
   let h1=tall?3.744*j:0
   b.clad(skin.lattice,.507*s*half,1.183+h1,d*.5-1.221,w*.314,1.821,.277,cedar)
   b.clad(skin.wood,.507*s*half,.977+h1,d*.5-1.068,w*.39,.241,.396,walnut)
  }
  for(let z of [1.434,-2.671])b.clad(skin.screen,half*s,1.531,z,.15,1.346,1.691,core)
  let x=s*(half-.292)
  b.pole(x,d*.5+.817,-.436,h+.811,.166,cedar,.129,6)
  b.lantern(x,h-1.266,d*.5+.939,ember,.819)
  if(s>0)b.prism(0,1.022,d*.5+1.041,w+.486,.158,.263,rope)
  if(tall&&s>0)b.prism(0,3.766,0,w+.246,.231,d+.884,core)
 }
 for(let j=0;j<12;j++){
  let x=(j/11-.5)*w
  b.pole(x,d*.5+1.04,-.036,1.133,.081,walnut,.081,4)
 }
 b.clad(skin.wood,0,h-.678,.266,w+1.642,.766,d+1.883,core)
 for(let j=-4;j<=4;j++)b.prism(j*w*.129,h-.387,.416,.228,.246,d+2.624,rope)
 b.roof(0,h,.271,w+2.31,d+2.949,h*.134+1.756,roof,edge,false,.683)
 if(tall)b.roof(0,3.896,1.136,w+1.162,d+1.328,1.831,roof,cedar,false,.624)
 if(shed){
  for(let i=-1;i<=1;i++){
   let x=i*1.128
   b.pole(x,d*.5,.088,1.222,.472,rope,.526,9,skin.wood)
   b.pole(x,d*.5,1.30,.256,.521,corn,.331,8)
  }
 }
}

function tower(b){
 b.pole(0,0,-25.319,25.614,9.49,basalt,8.819,8,skin.brick)
 b.pole(0,0,.283,.587,9.126,ash,8.837,8,skin.rail)
 b.pole(0,0,.858,.094,8.863,basalt,0,8)
 for(let j=0;j<8;j++){
  let a=TAU*j/8+PI*.125
  let x=cos(a)*6.814,z=sin(a)*6.814
  b.pole(x,z,.321,7.311,.399,walnut,.296,8,skin.wood)
  b.pole(x,z,.634,.991,.498,basalt,.442,8)
  b.pole(x,z,5.921,.632,.426,rope,.387,8)
  beam(b,[x,4.564,z],[x*.655,7.228,z*.655],.131,cedar,.157,4)
  b.lantern(x*1.04,5.873,z*1.04,ember,1.238)
 }
 for(let i of [-1,1]){
  b.pole(2.368*i,0,.612,6.051,.331,walnut)
  beam(b,[2.368*i,4.616,0],[.951*i,4.471,0],.122,core)
  beam(b,[0,3.966,.898*i],[0,3.966,1.296*i],1.74,scarlet,1.631,24)
  beam(b,[0,3.966,1.294*i],[0,3.966,1.317*i],1.577,corn,.006,24)
 }
 beam(b,[0,3.966,-.897],[0,3.966,.897],1.744,walnut,1.744,24)
 for(let i=0;i<7;i++){
  let y=6.627+i*2.772,w=16.277-i*1.53,d=w-3.411,rise=2.428
  let x=(w*.5-1.413)*.727
  b.pole(0,0,y-.683,3.352,w*.433,cedar,w*.38,8,skin.wood)
  b.pole(0,0,y-.371,.634,w*.475,core,w*.491,8,skin.lintel)
  hipped(b,y,w,w,rise)
  for(let j=0;j<8;j++){
   let a=TAU*j/8+.384
   b.pole(x*cos(a),x*sin(a),y+1.09,1.81,.183,core,.135,6)
  }
 }
 hipped(b,26.016,6.61,6.609,3.297)
 peak(b,29.208,7.353,4.413)
}
function rack(b){
 for(let x of [-4.497,4.497]){
  b.pole(x,0,-7.183,12.31,.132,walnut,.099,6,skin.wood)
  b.pole(x,0,.166,.887,.256,basalt,.228,6)
  b.pole(x,0,4.341,.171,.199,rope,.199)
  for(let k of [-1,1])beam(b,[x,3.426,0],[x,.037,k*1.149],.067,cedar,.091)
 }
 beam(b,[-5.116,4.64,0],[5.116,4.64,0],.119,cedar,.123,6)
}
function batik(pack,clock){
 let g=canvas(896,512)
 const cream='#ede9cb',sky='#90babc'
 const ring=(x,y,r,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()}
 const poly=(p,w,c)=>{g.beginPath();for(let [x,y] of p)g.lineTo(x,y);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 let R=rng(1918)
 for(let i=0;i<4;i++){
  g.save();g.translate(i*224,0)
  g.fillStyle=['#203953','#355976','#193050','#2d5867'][i];g.fillRect(4,0,214,475+Math.round(32*R()))
  for(let d of [11,18,22,201,205,212])poly([[d,9],[d,474]],d%2?2:1,cream)
  for(let j=0;j<4;j++)for(let k=0;k<7;k++){
   let y=13+j*126,x=k*26+21
   poly([[x,y],[x+13,y+11],[x+26,y]],3,sky)
  }
  for(let j=0;j<3;j++){
   let x=112,y=78+j*126
   if(i%2===0){
    for(let r of [39,49,56])ring(x,y,r,1.842,cream)
    for(let k=0;k<8;k++){
     g.save();g.translate(x,y);g.rotate(k*PI/4)
     g.fillStyle=sky;let p=new Path2D('M 0 -8Q-17 -21 0 -39 Q17 -21 0 -8');g.fill(p)
     g.strokeStyle=cream;g.lineWidth=1.751;g.stroke(p);g.restore()
    }
   }else{
    for(let r of [15,28,49,56])poly([[x,y-r],[x+r*1.29,y],[x,y+r],[x-r*1.29,y],[x,y-r]],3,cream)
    for(let k of [-1,1])for(let l of [-1,1])poly([[x+57*k,y+38*l],[x+76*k,y+38*l],[x+76*k,y+19*l],[x+65*k,y+19*l],[x+65*k,y+29*l]],3,sky)
   }
  }
  for(let a=0;a<3;a++)for(let k=0;k<10;k++){
   let y=412+a*19,x=k*17+26
   poly([[x,y],[x+8,y-8],[x+17,y]],3,cream)
  }
  for(let j=0;j<3306;j++){
   g.fillStyle=R()<.5?'#aecbd035':'#18244554'
   g.fillRect(5+208*R(),R()*474,1+2*R(),1.47)
  }
  g.restore()
 }
 const m=basic('#fff',{map:texture(g.canvas),side:T.DoubleSide,alphaTest:.48})
 m.onBeforeCompile=sh=>{
  sh.uniforms.dyeTime=clock
  sh.vertexShader='uniform float dyeTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    vec3 transformed=position;
    float d=1.-uv.y,wave=dyeTime*1.986-instanceMatrix[3].x*.327-5.386*uv.x;
    transformed.z+=d*(.296*sin(wave+d*2.783)+.174*sin(14.83*position.x+.536*wave));
    transformed.y+=d*.068*cos(wave*1.143+uv.x*8.);
  `)
 }
 m.customProgramCacheKey=()=>'batik'
 let g2=new T.PlaneGeometry(8.181,3.715,58,6)
 g2.translate(0,2.789,.083)
 const cloth=pack.asset(g2,m)
 cloth.tag='wax-resist';cloth.reach=139
 return cloth
}

function hamlets({t,at,lights,terrain,clear,pack,clock}){
 const R=rng(68173),cloth=batik(pack,clock),filled=[]
 function reserve(p,r){
  for(let [x,z,w] of filled)if((x-p.x)**2+(z-p.z)**2<(r+w)**2)return false
  filled.push([p.x,p.z,r])
  return true
 }
 function hamlet(a,b,k,f=0,layer=0){
  const scale=f?t.forks[f-1].scale:1
  for(let s=a+R()*7,n=0;s<b;s+=(14.327+R()*2.88)/scale,n++){
   let road=t.sample(s,0,0,{},f),w=k>0?road.rightEdge:road.left
   let x=w+10.049+R()*4.456+layer*(13.184+R()*4.43)
   let p=t.sample(s,x*k,0,{},f)
   let h=terrain.at(p.x,p.z),tall=n%4===1||R()>.687
   if(h>road.y+14||h<road.y-28)continue
   let style=tall?1:R()<.286?2:0
   let y=Math.max(h+.839*R(),road.y-(f===5?.515:2.916)+3.06*layer)
   if(y-h>22.38||!clear.rim(p,8.682)||!reserve(p,7.716))continue
   p.y=y
   at('timberHouse'+style,p,-p.heading-k*PI*.5+(R()-.5)*.216,.972+R()*.162,.926+R()*.426,.964+R()*.191)
   if(!layer&&n%3===1){
    let q=t.sample(s+1.343,(w+3.232)*k,0,{},f)
    let r=terrain.at(q.x,q.z)
    if(r+6.422<q.y||!clear.rim(q,2.891))continue
    q.y=Math.max(q.y-.655,r-.279)
    let a=-q.heading-k*1.382
    at('dyeRack',q,a);at(cloth,q,a)
   }
  }
 }
 for(let [s,k,d,route,size] of [[174,1,32,0,1.381],[397,-1,43,0,1.06],[1175,-1,37,0,1.396],[3033,1,39,0,1.529],[6707,-1,41,0,1.21],[8317,1,26,0,.954],[9127,-1,34,0,1.157],[9460,1,22,5,1.177],[9739,-1,26,0,1.247],[10427,1,33,6,.947],[11533,-1,28,0,1.316]]){
  let p=t.sample(s,d*k,0,{},route)
  let h=terrain.at(p.x,p.z)
  p.y=Math.max(p.y-5.293,h-.43)
  if(h<p.y-23||!clear.rim(p,13.541*size)||!reserve(p,10.412*size))continue
  at('cedarTower',p,-p.heading-.272,size)
  lights.push({...p,y:p.y+5.463*size})
 }
 for(let k of [-1,1]){
  for(let [a,b] of [[108,316],[391,544],[1428,1644],[3638,3811],[6711,6862],[8137,8411],[8944,9281],[9314,9861],[10222,10431],[11381,11569]])hamlet(a,b,k)
  hamlet(9304,9648,k,5)
  for(let [a,b] of [[108,446],[1412,1654],[3584,3820],[8931,9876],[11371,11575]])hamlet(a,b,k,0,1)
  hamlet(9357,9648,k,5,1)
 }
}

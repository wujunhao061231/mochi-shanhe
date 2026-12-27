import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {rng,clamp,mix} from '../data.js'
import {edge} from '../forks.js'
import {beam,chain,carved,jewel,ovalArc} from './toolkit.js'
import {walkHeight} from './frontage.js'
const green='#354443',dark='#2b2f2e',tar='#292825',base='#858881',lime='#eeefde',pale='#cbcfc1',red='#77422e',wood='#503729'
const pair=[-1,1]
const {sin,cos}=Math

// A real hole in both faces of the plaster wall. In motion the farther
// branches are seen sliding through it and cast a shadow onto its rim.
export function moonWall(b,door,type=0){
 const bottom=door?.073:1.092,top=4.817,r=(top-bottom)*.5-.211,y=bottom+r+.132
 let w=3.344
 b.clad(skin.brick,0,-12,0,w*2,12.084,.778,'#656760')
 if(!door){
  b.clad(skin.wall,0,.076,0,w*2,.814,.816,base)
  b.prism(0,.826,0,w*2,.091,.856,green)
  b.clad(skin.plaster,0,.917,0,w*2,.196,.666,lime)
 }
 for(let q of pair){
  b.clad(skin.plaster,q*(w+r)*.5,bottom,0,w-r+.002,top-bottom,.666,lime)
  if(door){
   b.prism(q*(w+r)*.5,.061,0,w-r,.122,.81,base)
   b.lantern(q*2.91,3.041,.614,'#b5502f',.652)
  }
 }
 for(let i=0;i<24;i++){
  let u=i/24*PI,v=(i+1)/24*PI
  for(let q of pair){
   let X=(a,d,z)=>[cos(a)*d,y+q*d*sin(a),z]
   let H=q>0?top:bottom
   for(let k of pair){
    let z=k*.333
    b.quad(X(u,r,z),X(v,r,z),[cos(v)*r,H,z],[cos(u)*r,H,z],lime)
    b.quad(X(u,r-.104,z*1.228),X(v,r-.104,z*1.228),X(v,r+.035,z*1.228),X(u,r+.035,z*1.228),i%6===0?green:base)
    b.quad(X(u,r-.137,z*1.148),X(v,r-.137,z*1.148),X(v,r-.116,z*1.148),X(u,r-.116,z*1.148),dark)
    b.quad(X(u,r-.137,z*1.179),X(v,r-.137,z*1.179),X(v,r-.111,z*1.228),X(u,r-.111,z*1.228),green)
   }
   b.quad(X(u,r-.137,.395),X(v,r-.137,.395),X(v,r-.137,-.395),X(u,r-.137,-.395),green)
  }
 }
 if(!door){
  let d=r-.134
  ovalArc(b,0,y,.05,d*.416,d*.416,wood,.047,0,TAU,22)
  for(let i=0;i<8;i++){
   let a=TAU*i/8,c=cos(a),s=sin(a)
   if(type===0){
    let p=(x,w=0)=>[x*c-w*s,y+x*s+w*c,.053]
    chain(b,[p(d*.416),p(d*.642),p(d*.72,.252),p(d*.923,.252),p(d*.923),p(d)],red,.035,4)
   }else{
    let a2=a+.125*TAU
    chain(b,[[c*d*.42,y+s*d*.42,0],[cos(a+.3927)*d,y+sin(a+.3927)*d,0],[cos(a2)*d*.42,y+sin(a2)*d*.42,0]],red,.038,5)
   }
  }
 }
 b.prism(0,4.744,0,w*2,.15,.783,green)
 for(let k of pair){
  let A=k*.715
  b.quad([-w,5.273,0],[w,5.273,0],[w,4.925,A],[-w,4.925,A],green,1,skin.tile)
  b.quad([-w,4.848,A],[w,4.848,A],[w,4.925,A],[-w,4.925,A],dark)
  for(let i=0;i<23;i++)beam(b,[-w+.292*i,5.26,0],[-w+.292*i,4.943,A],.051,green,.063,4)
 }
 b.prism(0,5.224,0,w*2,.147,.154,tar)
 b.prism(-w+.05,0,0,.21,4.851,.754,pale)
}
export function gardenModels(make,p,id){
 if(id!==4)return
 for(let i of [0,1,2])make('moonWindow'+i,b=>moonWall(b,i===2,i))
 make('gardenPrint',b=>{
  b.clad(skin.brick,0,-12,0,6.69,12.74,.778,'#676c69')
  b.clad(skin.plaster,0,.673,0,6.693,4.156,.661,lime)
  b.prism(0,.773,0,6.711,.097,.783,green)
  b.prism(0,4.74,0,6.689,.176,.849,green)
  b.prism(0,4.927,0,6.724,.24,1.129,dark)
  b.prism(0,5.121,0,6.721,.161,.55,green)
  for(let q of pair){
   b.prism(q*2.751,1.252,.367,.092,3.207,.114,green)
   b.prism(0,2.817+q*1.568,.367,5.54,.079,.114,green)
  }
  b.prism(-3.285,0,0,.196,4.851,.729,pale)
 })
 make('gardenPot',b=>{
  let glaze='#587675'
  b.pole(0,0,-.293,.66,.443,glaze,.672,9)
  b.pole(0,0,.334,.426,.658,glaze,.617,9,skin.paper)
  for(let [y,r] of [[.078,.53],[.719,.667],[.832,.596]])b.pole(0,0,y,.078,r,green,r,9)
  b.pole(0,0,.794,.078,.547,wood,.553,11)
  const R=rng(418)
  for(let i=0;i<21;i++){
   let a=i*2.4,r=R()*.864+.166,h=R()*.976+.611
   let pt=(u,w)=>[r*cos(a)*u-w*sin(a),.76+h*sin(u*2.243),r*sin(a)*u+w*cos(a)]
   for(let j=0;j<6;j++)b.quad(pt(j/6,-.093),pt(j/6,.093),pt((j+1)/6,.092-j*.016),pt((j+1)/6,-.092+j*.016),i%3?'#426040':'#7d8f50')
   if(i%3)continue
   let [x,y,z]=pt(1,0)
   for(let j=0;j<5;j++){
    let k=TAU*j/5
    jewel(b,x+.122*cos(k),y+.013*sin(a+k),z+.122*sin(k),.095,.109,.094,'#ca4f41',5,3)
   }
   jewel(b,x,y+.081,z,.102,.078,.092,'#ffe29d',5,3)
  }
 })
 make('gardenRock',b=>{
  b.pole(0,0,-2.7,3.477,1.967,'#646d61',1.114,7,skin.rock)
  const R=rng(1519)
  for(let j=0;j<11;j++){
   let a=2.39*j,q=.23+j*.157
   let h=R()*4.2+.992
   let p=(u,r)=>[q*cos(a)+.432*sin(u*3.6+a),.048+h*u,q*sin(a)+.33*cos(4.18*u),r]
   carved(b,[p(0,.571),p(.34,.622),p(.674,.387),p(.938,.436),p(1,.11)],j%2?'#56615b':'#7b8477',.368,6,2,skin.rock)
  }
 })
}
function courts(o){
 const {t,at,near,mark,clear,assign,terrain}=o,R=rng(151871)
 function row(s,k,n,offset,sz=1,f=0,door=-1){
  let scale=f?t.forks[f-1].scale:1
  let prev=null,sequence=24+Math.floor((s+17*k)*.673)
  for(let i=0;i<n;i++){
   let a=t.sample(s,0,0,{},f),dx=k*(edge(a,k)+offset)
   let step=6.621*sz/(Math.max(.614,1-a.curve*dx)*scale)
   let p=t.sample(s,dx,0,{},f),next=t.sample(s+step,dx,0,{},f)
   let w=6.764*sz
   if(prev)w=Math.hypot(p.x-prev.x,p.z-prev.z)+.14
   prev=p
   s+=step
   if(!clear.rim(p,3.67*sz)||near(p,w*.463))continue
   p.y=walkHeight(a,k,offset)-.031
   let type=i===door?2:(i%3===2?1:0)
   let args=[p,-p.heading-k*PI*.5,w/6.688,sz,sz,Math.atan2((next.y-p.y)*-k,w)]
   if(type!==2&&(i+sequence)%3!==0){
    at('gardenPrint',...args)
    at('paperPanel'+((i+sequence)%4),...args)
   }else at('moonWindow'+type,...args)
   mark(p,2.337*sz)
   if(type!==2&&(i+sequence)%5===1&&offset>5){
    let z=t.sample(s-.942*step,dx-1.478*k,0,{},f)
    z.y=walkHeight(a,k,offset-1.47)-.034
    if(clear.rim(z,1.67))at('gardenPot',z,R()*TAU,.789+.077*R())
   }
   // A rock or plum several metres behind the screen.
   let q=t.sample(s-.941*step,dx+k*(6+R()*2),0,{},f)
   q.y=terrain.at(q.x,q.z)
   if(q.y<-1.868||q.y>p.y+4||!clear.rim(q,6.147)||near(q,1.481))continue
   if(i%3===2)assign('gardenRock',q,R()*TAU,1.158,1.952)
   else assign('tree_'+(i%3===0?'plum':'lotusWillow'),q,R()*TAU,.95+R()*.346,2.673)
  }
 }
 row(7,-1,9,5.98,.957,0,4)
 row(18,1,10,6.428,1.151,0,5)
 row(119,1,10,7.051,1.094)
 row(146,-1,10,6.266,.954,0,2)
 row(1331,1,8,6.343,.877,0,5)
 row(2286,-1,9,8.487,.932,0,3)
 row(3857,-1,12,7.331,1.031)
 row(4361,-1,13,7.274,.973,0,8)
 row(5836,-1,8,7.539,1.092,0,3)
 row(6137,-1,10,8.477,1.02,0,4)
 row(6697,1,17,6.391,.901,5,5)
 row(6754,-1,8,6.274,.901,5,4)
 row(6872,1,7,6.338,.9,5)
 row(6942,-1,10,6.17,.931,5,3)
 row(6995,1,8,6.236,.897,5)
 row(7218,1,8,6.47,.993)
 row(7355,-1,9,6.477,1.023,0,2)
}

export function inkIslets(o){
 const {t,at,terrain,clear,mark,near,assign}=o
 const R=rng(473776)
 courts(o)
 const tower='waterTower',room='cloudRoom',rest='landing'
 for(let [s,dx,name,scale,a,f=0] of [
  [216,-31,tower,1.029,.772],[253,36,room,1.281,.164],
  [566,-37,room,.823,-.031,1],[605,55,tower,1.065,.725,1],
  [863,-35,room,.92,-.773],[1019,-27,tower,1.37,.559],[1153,43,room,1.12,1.928],
  [1956,29,room,1.373,1.77],[1979,29,room,1.256,1.761],[2014,26,room,.984,1.817],
  [2327,-31,tower,.967,.793],[2775,-31,room,1.143,.079],
  [3004,-19,room,1.212,.216],[3141,22,room,.966,.344],
  [3259,29,tower,.974,.667],[3416,-31,room,1.186,.461],[3562,22,room,1.189,.431],
  [3621,-25,tower,1.179,.526],[3957,24,room,.922,.133,3],[4176,-34,tower,1.246,.793,3],
  [4806,31,room,1.444,1.347],[4901,49,tower,1.642,.818],
  [5089,-29,room,.931,.612,4],[5191,-31,room,1.033,.607,4],[5234,-39,tower,1.129,1.087,4],
  [5522,-24,tower,1.192,1.065],[5673,24,room,1.685,.271],[5764,-18,room,.945,1.211],
  [6440,-26,room,1.068,1.644],[6687,-19,tower,.944,.473],[7024,-24,room,1.317,-.252],
  [7161,31,tower,1.362,.249]
 ]){
  let p=t.sample(s,dx,0,{},f),floor=terrain.at(p.x,p.z)
  if(floor>p.y+4.871)continue
  if(name===room&&floor<-12*scale)continue
  p.y=Math.max(floor-.048,-.978+.568*R())
  assign(name,p,-p.heading+a,scale,8.77*scale)
 }
 for(let [s,x,scale,f=0] of [[249,-23,1.016],[397,26,.901,1],[569,-26,1.067,1],[1091,26,1.085],[1184,-27,1.123],[2124,43,.972],[3282,-19,1.263],[3604,28,1.377],[5283,-28,1.074,4],[5521,23,.986],[6567,-26,.997]]){
  let p=t.sample(s,x,0,{},f)
  let floor=terrain.at(p.x,p.z)
  if(floor>-.679)continue
  p.y=-1.433
  if(!assign(rest,p,-p.heading-PI*.5,scale,7.4*scale))continue
  let q=t.sample(s,x+Math.sign(x)*3.35,0,{},f)
  q.y=p.y+.263*scale
  at('resident2',q,-p.heading+.337,.931*scale)
 }
}
export function riverGrove(o){
 const {t,at,terrain,clear,mark,near}=o
 const R=rng(316873)
 const willow='lotusWillow',pine='cloudPine',plum='plum'
 function mound(p,species,k){
  let h=terrain.at(p.x,p.z),slope=Math.abs(h-terrain.at(p.x+2.1,p.z-1.7))
  if(h<-1.691||slope>3.84||near(p,2.077*k)||!clear.rim(p,(species===pine?9.53:7.59)*k))return
  p.y=h-.097
  let w=k*(.78+R()*.291)
  at('tree_'+species,p,R()*TAU,w,k*(.872+R()*.346),w)
  mark(p,2.127*k)
  return 1
 }
 // Small groups of willows on undulating sandbars, leaving the long
 // stretches of open water around the sailboats quiet.
 for(let [x,z,d,n] of [[-78,-591,29,18],[38,-426,47,19],[31,-505,31,12],[-166,-469,46,22],[-160,-369,33,13],[-166,-654,38,14],
  [-76,-801,54,16],[69,-661,47,24],[166,-621,51,15],[402,-467,67,19],[617,-69,54,23],[668,148,49,21],
  [966,113,51,16],[904,136,49,17],[990,336,41,14],[846,278,38,14]]){
  for(let i=0;i<n;i++){
   let a=i*2.4,r=d*Math.sqrt((i+.11)/n)
   mound({x:x+cos(a)*r,z:z+sin(a)*r},i%7===0?plum:i%4===3?pine:willow,.826+.844*R())
  }
 }
 for(let [s0,end,k,offset,h,other,f=0,step=16] of [
  [0,259,-1,18,1.114,plum],[0,243,1,20,1.243,plum],[143,243,1,32,1.294,pine],
  [1043,1661,-1,22,1.107,pine],[1131,1571,1,25,1.131,plum],
  [1442,1602,1,37,1.623,pine],[1544,2163,-1,25,.926,plum],[1803,2149,1,19,.924,plum],
  [1911,2092,1,14,1.14,pine,0,8],[2213,2421,1,21,1.249,pine],[2251,2331,-1,19,1.436,plum],
  [2351,2445,-1,22,1.26,pine],[2751,2874,-1,28,1.115,pine],[2802,3044,1,26,1.158,pine],[2801,3056,-1,22,1.419,pine],
  [2960,3211,1,18,1.178,plum],[3073,3563,-1,24,1.019,pine,2,22],[3122,3424,1,23,1.244,pine,2,26],
  [3612,3977,-1,22,1.148,plum],[3707,3928,1,18,.893,pine],
  [3824,4234,1,17,1.146,plum,3,9],[3893,4121,-1,17,1.099,plum,3,11],
  [4123,4434,1,25,1.291,pine,3,13],[3982,4634,-1,25,1.289,pine],[4063,4427,1,17,1.193,plum],
  [4294,4677,1,17,1.064,plum],[5644,6086,-1,19,.99,pine],[5711,6072,1,27,1.227,plum],
  [5878,6454,-1,23,1.31,pine],[6123,6533,1,21,1.309,pine],[6462,6651,1,14,1.175,plum],
  [6663,7116,-1,18,1.139,plum,5,12],[6651,7100,1,22,1.031,pine,5,12],
  [7023,7373,1,18,.953,plum],[7047,7411,-1,22,1.14,pine]]){
   for(let s=s0;s<end;s+=step*(.573+R()*.843)){
    for(let v=0;v<4;v++){
     let x=k*(offset+(v%3)*7.744+R()*6.15)
     let p=t.sample(s+R()*10,x,0,{},f)
     let scale=h*(.621+.581*R())
     let sp=R()<(other===pine?.681:.349)?other:willow
     if(mound(p,sp,scale)&&R()<.416)break
    }
   }
  }
}

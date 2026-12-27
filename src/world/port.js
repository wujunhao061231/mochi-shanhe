import * as T from 'three'
import {skin} from '../craft.js'
import {rng,clamp,mix,smooth} from '../data.js'
import {PI,TAU,basic,canvas,texture} from '../util.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'
import {local} from '../portals.js'
const {sin,cos,abs}=Math
const scarlet='#bb4329',clay='#ad492e',roof='#c95331',ash='#524134',stone='#988b7b',slate='#535b57',green='#176058',blue='#295261'
const dark='#382422',cream='#efe1bd',white='#fff0cf',red='#a43219',nut='#7e4027',gilt='#f6b958',coral='#f54c28',grain='#d9aa66',ink='#2d3736'
// The ridge curves up and opens into two tapered, differently coloured tails.
// The roof surface, drip edge and ceramic ribs share identical end heights.
export function swallow(b,x,y,z,w,d,h,high=true){
 let u=w*.5
 const curve=t=>abs(t)**4*h*.492
 for(let side of [-1,1]){
  const pt=(t,v,offset=0)=>[x+t*u,y+h*v*(.604+.396*v)+curve(t)*(.681+.319*v)+offset,z+side*d*.5*(1-v)]
  let steps=high?20:12
  for(let i=0;i<steps;i++){
   let a=2*i/steps-1,e=a+2/steps
   b.quad(pt(a,0),pt(e,0),pt(e,0,-.239),pt(a,0,-.239),white,.951)
   b.quad(pt(a,0,-.239),pt(e,0,-.239),pt(e,0,-.446),pt(a,0,-.446),green,.886,skin.lintel)
   for(let j=0;j<4;j++){
    let r=j/4,v=r+.25
    b.quad(pt(a,r),pt(e,r),pt(e,v),pt(a,v),roof,.791+.171*v+(i%2)*.088,skin.tile,[0,r,1,r,1,v,0,v])
   }
  }
  for(let a of [-1,1]){
   let spine=[]
   for(let j=0;j<=8;j++)spine.push(pt(a,j/8,.061))
   chain(b,spine,white,.157,5)
   const edge=pt(a,0,-.447)
   b.quad(edge,[edge[0],y-.52,edge[2]],[edge[0],y-.52,z],pt(a,1),clay,1,skin.brick)
  }
 }
 for(let side of [-1,1]){
  let Y=y+h
  let p=(t,dy=0,dz=0)=>[x+side*t*u,Y+curve(t)+dy,z+dz]
  for(let j=0;j<16;j++){
   let a=j/16,v=(j+1)/16
   b.quad(p(a,-.11),p(v,-.11),p(v,.52),p(a,.52),scarlet,.93,skin.rail)
   beam(b,p(a,.55),p(v,.55),.112,white,.112,4)
   beam(b,p(a,.036,.012),p(v,.036,.012),.089,green,.089,4)
  }
  let L=1.068+.277*h
  for(let k of [-1,1]){
   let tail=[]
   for(let i=0;i<=11;i++){
    let a=i/11
    tail.push([x+side*(u+L*a*(k>0?.571:.941)),Y+curve(1)+.2+k*.174+a*(1.531+.413*k)*h*.477+.543*a*a*a,z+.125*sin(a*PI),.267*(1-a)+.024])
   }
   chain(b,tail,k>0?white:green,.137,6)
  }
  if(high){
   for(let j=0;j<4;j++){
    let t=.71+.071*j
    let q=p(t,.733,.018)
    jewel(b,...q,.113,.161,.144,j%2?green:gilt,6,3)
   }
  }
 }
}
function motif(b,x,y,z,s){
 for(let i=0;i<8;i++){
  let a=TAU*i/8
  let q=(u,v)=>[x+s*(u*sin(a)+v*cos(a)),y+s*(u*cos(a)-v*sin(a)),z]
  b.quad(q(.141,0),q(.649,.222),q(1,0),q(.649,-.222),i%2===0?cream:gilt)
 }
 jewel(b,x,y,z,.24*s,.24*s,.147*s,vermilion,8,3)
}
const vermilion='#dc442c'
export function portGate(b){
 for(let k of [-1,1]){
  let x=k*10.611
  b.clad(skin.brick,x,-4.11,0,2.427,5.914,4.599,stone,1,.788)
  for(let z of [-1.423,1.423]){
   b.pole(x,z,1.204,8.16,.521,scarlet,.468,9,skin.wood)
   b.pole(x,z,1.741,.648,.68,slate,.536)
   for(let y of [2.293,7.961,9.326])b.pole(x,z,y,.195,.553,gilt)
  }
  const u=15.132*k
  b.clad(skin.brick,u,-7.871,0,7.91,13.364,3.843,clay)
  b.clad(skin.plaster,u,3.111,0,8.163,2.338,3.92,cream)
  for(let i=-2;i<=2;i++)b.prism(u+i*1.485,3.033,2,.886,2.117,.34,blue)
  b.clad(skin.lintel,u,5.307,0,8.837,.711,4.137,red)
  swallow(b,u,6.201,0,9.91,5.93,1.583,false)
  b.prism(x,7.176,0,4.456,.273,4.17,green)
  b.clad(skin.lintel,x,7.423,0,5.134,1.796,4.331,nut)
  b.lantern(8.794*k,6.751,1.81,coral,1.536)
  b.lantern(12.227*k,6.715,1.799,coral,1.413)
 }
 b.clad(skin.wood,0,7.184,0,23.83,2.785,4.164,scarlet)
 b.clad(skin.lintel,0,7.063,0,23.967,.462,4.332,nut)
 b.clad(skin.lintel,0,9.438,0,25.786,.812,4.529,green)
 for(let j=-9;j<=9;j++){
  b.prism(j*1.261,9.775,0,.324,.707,5.341,j%2?grain:green)
  if(abs(j)>=5)motif(b,j*1.261,8.516,2.205,.581)
 }
 b.prism(0,7.294,0,10.29,2.48,4.858,gilt)
 b.clad(skin.wood,0,7.417,0,9.971,2.22,5.012,green)
 swallow(b,0,10.573,0,26.99,6.792,2.781,true)
}

function dwelling(b,style){
 let stoneShop=style===1,portico=style===2
 let h=style===0?5.28:style===3?6.201:9.172
 const c=stoneShop?'#bc9277':style===3?'#dfa76e':clay,wall=stoneShop?skin.rock:skin.brick
 b.clad(skin.brick,0,-16.81,0,11.8,17.01,9.713,stone,.965)
 b.clad(skin.wall,0,.136,0,11.765,.552,9.613,slate)
 b.clad(wall,0,.553,-.62,11.392,h-.611,7.247,c,1.295)
 b.clad(skin.wall,0,.216,3.931,12.16,.431,4.019,stone)
 b.clad(skin.wood,0,.585,3.017,9.981,3.339,.42,dark)
 for(let j=-1;j<=1;j++){
  let x=j*3.17
  if(j!==0||style===3)b.clad(skin.lattice,x,1.31,3.27,2.838,2.271,.17,nut)
  else b.clad(skin.wood,x,.669,3.27,2.741,2.911,.146,red)
  b.clad(skin.wood,x,.904,3.358,2.961,.567,.282,nut)
  for(let k of [-1,1])b.prism(x+1.462*k,.624,3.578,.164,3.181,.255,red)
  if(h>7){
   b.clad(skin.plaster,x,5.248,3.088,3.081,3.3,.412,cream)
   if(stoneShop){
    b.prism(x,5.75,3.317,2.341,1.393,.136,ink)
    ovalArc(b,x,7.144,3.391,1.188,1.146,stone,.154,0,PI,14)
    for(let k=-4;k<=4;k++){
     let len=Math.sqrt(1.294-(k*.23)**2)
     b.prism(x+k*.23,5.82,3.36,.204,len+1.232,.147,k%2===0?green:blue)
    }
   }else b.clad(skin.lattice,x,5.892,3.328,2.492,2.278,.127,nut)
  }
 }
 for(let k of [-1,1]){
  b.clad(skin.brick,k*5.478,.481,3.519,1.033,h-.286,1.586,c)
  b.clad(skin.plaster,k*5.488,1.563,4.39,.827,2.317,.27,cream)
  for(let j=0;j<2;j++){
   let x=k*(j?5.259:1.567)
   b.pole(x,4.862,.47,3.614,.173,red,.164)
   b.pole(x,4.862,.523,.537,.241,slate,.209)
   b.pole(x,4.862,3.561,.294,.239,gilt,.294)
  }
  if(h>7&&k===1)b.clad(skin.lintel,0,4.127,0,12.144,.561,10.28,red)
  if(!stoneShop)b.lantern(k*4.296,3.516,5.212,coral,1.041)
 }
 b.prism(0,3.941,0,12.29,.362,10.388,red)
 b.clad(skin.lintel,0,h-.657,0,12.038,.769,9.765,green)
 for(let j=-6;j<=6;j++){
  b.prism(j*.916,h-.198,0,.272,.444,10.817,j%2?cream:green)
 }
 if(portico||style===0)swallow(b,0,h+.311,0,12.736,11.818,2.684,false)
 else b.roof(0,h+.317,0,12.309,11.606,2.144,style===3?slate:clay,cream,false,.894)
 if(portico||style===1){
  // Cutwork balustrades and a second arcade at the shop fronts.
  b.clad(skin.rail,0,4.69,4.841,11.394,.966,.299,red)
  for(let k of [-5,-1.58,1.58,5])b.pole(k,4.791,4.64,4.62,.167,red,.14)
  for(let j=0;j<6;j++){
   let x=-5.411+j*1.798
   b.quad([x,4.571,4.766],[x+1.798,4.571,4.766],[x+1.799,3.861,6.451],[x,3.861,6.451],j%2===0?(portico?red:green):cream,1,skin.cloth)
   b.quad([x,3.861,6.451],[x+1.798,3.861,6.451],[x+1.798,3.568,6.451],[x,3.568,6.451],j%2===0?(portico?red:green):cream,.72)
  }
 }
 if(style===3){
  for(let j=-1;j<=1;j++){
   b.pole(3.13*j,5.173,1.25,.576,.526,j===0?blue:ink,.764)
   b.pole(3.13*j,5.173,.659,.673,.357,slate,.526)
   b.pole(3.13*j,5.173,1.76,.316,.731,j===0?green:slate,.314)
   b.pole(3.13*j,5.173,2.069,.266,.318,stone,.419)
  }
 }
}

function stonePagoda(b,sister=false){
 const tint=sister?'#928578':'#9a9887',cap=sister?'#71685b':'#696c63'
 const edge=sister?'#b0967b':'#b0a185'
 b.pole(0,0,-52,53.33,12.294,tint,9.613,8,skin.brick)
 for(let j=0;j<4;j++)b.pole(0,0,1.332+j*.511,.516,9.98-j*.429,j%2===0?edge:cap,9.782-j*.427,8,skin.wall)
 for(let i=0;i<5;i++){
  let r=7.341-.524*i,y=3.336+6.428*i,H=4.764
  const q=(j,u,v,R=r)=>{
   let t=(j+.5)*PI*.25,side=(u-.5)*2*sin(PI*.125)*R,along=cos(PI*.125)*R
   return [sin(t)*along+cos(t)*side,y+v,cos(t)*along-sin(t)*side]
  }
  for(let j=0;j<8;j++){
   let p=(...a)=>q(j,...a)
   b.quad(p(0,0),p(0,H),p(1,H),p(1,0),tint,.708+.359*cos(PI*.25*j+.27),skin.brick)
   let door=(i+j+(sister?0:1))%2===0
   let d=door?.312:.356,h=door?.517:1.251
   b.quad(p(d,h,r+.02),p(d,3.644,r+.02),p(1-d,3.644,r+.02),p(1-d,h,r+.02),door?dark:cap,.632,door?skin.screen:skin.rock)
   for(let a of [d,1-d])beam(b,p(a,h,r+.087),p(a,3.711,r+.087),.087,edge,.087,4)
   beam(b,p(d-.047,3.711,r+.087),p(1.047-d,3.711,r+.087),.14,edge,.14,4)
   if(!door){
    // Small stone relief in each alternating niche.
    jewel(b,...p(.5,2.736,r+.21),.247,.325,.237,edge,6,4)
    jewel(b,...p(.5,2.053,r+.146),.496,.654,.468,edge,7,4)
   }
   beam(b,p(0,0),p(0,H),.278,edge,.24,6)
   for(let u of [.11,.49,.9])beam(b,p(u,4.126),p(u,4.849,r+1.31),.213,cap,.32,4)
   if(i>0){
    let x=r+1.21
    for(let a of [0,.25,.5,.75])beam(b,p(a,-.05,x),p(a,.741,x),.089,edge,.088,4)
    beam(b,p(0,.708,x),p(1,.708,x),.124,cap,.116,5)
   }
   let lip=(u,v)=>p(u,H+.143+1.427*v+(2*u-1)**4*(1-v)*.612,r+2.141-2.659*v)
   for(let k=0;k<8;k++){
    let a=k/8,f=(k+1)/8
    for(let m=0;m<2;m++)b.quad(lip(a,.5*m),lip(a,.5*m+.5),lip(f,.5*m+.5),lip(f,.5*m),cap,(1+.19*cos(.79*j))*(k%2?.96:1.056),skin.tile)
    let p0=lip(a,0),p1=lip(f,0)
    b.quad(p0,p1,[p1[0],p1[1]-.351,p1[2]],[p0[0],p0[1]-.351,p0[2]],edge,.888)
    b.quad(p(a,4.623),p(f,4.623),[p1[0],p1[1]-.351,p1[2]],[p0[0],p0[1]-.351,p0[2]],cap,.63)
   }
   beam(b,lip(0,0),lip(0,1),.169,edge,.158,5)
   if(i===4)beam(b,lip(0,0),[0,40,0],.113,dark,.081)
  }
  b.pole(0,0,y-.063,.411,r+1.343,tint,r+1.26,8,skin.rail)
  b.pole(0,0,y+3.938,.677,r+.246,cap,r+.657,8,skin.rail)
  b.pole(0,0,y+5.976,.471,r+.397,tint,r+.641,8,skin.wall)
 }
 b.pole(0,0,35.24,2.314,5.93,cap,1.244,8,skin.tile)
 b.pole(0,0,37.342,6.157,.779,ash,.147,12)
 for(let i=0;i<7;i++){
  b.pole(0,0,37.784+.654*i,.285,1.623-i*.16,i%2?cap:edge,.91-.081*i,12)
 }
 jewel(b,0,43.24,0,.455,.638,.456,gilt,9,5)
}
function wharf(b){
 b.clad(skin.brick,0,-16.512,0,15.916,16.57,9.547,stone)
 b.clad(skin.wood,0,-.541,0,16.723,.668,10.156,nut)
 for(let s of [-1,1]){
  for(let x of [-7,-3.5,0,3.5,7]){
   b.pole(x,s*4.821,-2.137,3.633,.241,ash,.237,7)
   b.pole(x,s*4.821,.84,.214,.253,grain,.253,7)
  }
 }
 for(let i=0;i<3;i++){
  let x=2.062*i-1.853,h=.147
  for(let k=0;k<1+(i%2);k++){
   b.clad(skin.wood,x,h,.67,1.974,1.263,2.535,i%2?nut:grain)
   for(let j of [-1,1])b.prism(x+j*.514,h,.67,.15,1.282,2.597,ink)
   h+=1.276
  }
 }
 for(let i=0;i<6;i++){
  let x=4.477+i%3*1.127,z=.387+Math.floor(i/3)*1.157
  b.pole(x,z,.134,1.236,.521,grain,.542,8,skin.wood)
  for(let h of [.22,1.151])b.pole(x,z,h,.123,.566,dark,.566,8)
  b.pole(x,z,1.354,.143,.545,nut,.01,8)
 }
}

export function portModels(make,p,id){
 if(id!==8)return
 for(let i=0;i<4;i++)make('cuo'+i,b=>dwelling(b,i))
 make('eastTower',b=>stonePagoda(b))
 make('westTower',b=>stonePagoda(b,true))
 make('wharf',wharf)
 make('gardenWall',wall)
 make('ciTong',blossom)
 make('seaBeacon',b=>{
  b.pole(0,0,-10,15.216,5.88,stone,3.514,8,skin.brick)
  b.pole(0,0,5.203,.57,3.949,slate,3.596,8,skin.rail)
  b.pole(0,0,5.747,8.662,2.915,cream,1.812,8,skin.brick)
  for(let [y,r] of [[6.115,2.946],[9.711,2.516],[11.61,2.271],[14.198,2.243]])b.pole(0,0,y,.351,r,red,r+.137,8)
  b.pole(0,0,14.472,.711,2.71,ash,2.942,8)
  b.pole(0,0,15.114,.111,2.963,stone,0,8)
  for(let i=0;i<8;i++){
   let t=TAU*i/8
   b.pole(1.859*cos(t),1.859*sin(t),15.048,3.501,.126,red,.122)
  }
  b.lantern(0,16.598,0,'#ff9132',2.945)
  b.roof(0,18.31,0,5.69,5.67,2.693,green,gilt,false,.04)
  b.pole(0,0,20.921,1.798,.17,gilt,.016)
 })
}
function sign(pack,token,tone){
 const g=canvas(156,511),R=rng(2331)
 g.fillStyle=tone;g.fillRect(0,0,156,511)
 g.strokeStyle='#f1c17a';g.lineWidth=5;g.strokeRect(6,6,144,499)
 g.font='99px Brush,serif';g.textAlign='center';g.textBaseline='middle'
 g.fillStyle=cream
 token.split('').forEach((letter,i)=>g.fillText(letter,78,98+i*106))
 for(let i=0;i<3200;i++){
  g.fillStyle=R()<.5?'#553d2981':'#eff0cd28'
  g.fillRect(R()*156,R()*511,1+R()*2.3,1+R()*1.34)
 }
 return pack.asset(new T.PlaneGeometry(1.271,4.18),basic(0xffffff,{map:texture(g.canvas),side:T.DoubleSide}))
}
export function portTown({t,at,pack,lights,terrain,clear}){
 if(t.id!==8)return
 const R=rng(18275)
 const flags=['德化白瓷','安溪清茗','蕉纱绸缎','刺桐香铺'].map((txt,i)=>sign(pack,txt,[green,red,blue,nut][i]))
 let reserved=[]
 const free=(p,r)=>{
  if(reserved.some(([x,z,w])=>(p.x-x)**2+(p.z-z)**2<(w+r)**2))return false
  reserved.push([p.x,p.z,r]);return true
 }
 const stand=(s,x,lane=0)=>{
  let q=t.sample(s,x,0,{},lane)
  q.y-=q.bank*x
  return q
 }
 for(let [s,k,lane,dist,i,dy] of [[7684,1,0,26.817,1,-9.937],[7729,-1,6,25.44,0,-12.932]]){
  let p=stand(s,k*dist,lane)
  if(!clear(p,22.8)||!free(p,17))continue
  let y=Math.max(p.y+dy,terrain.at(p.x,p.z)-3.741)
  at(i?'westTower':'eastTower',{...p,y},-p.heading+(i?.393:0),1.244)
 }
 for(let [s,k,dist] of [[1211,-1,33],[1988,1,41],[2992,-1,30],[3131,1,25.51],[5791,-1,32],[5919,1,32],[6464,-1,27],[7091,1,24],[9191,-1,22]]){
  let p=stand(s,k*dist)
  if(!clear(p,19.71)||!free(p,8.18))continue
  let y=Math.max(-2,Math.min(terrain.at(p.x,p.z)-.732,p.y-3.14))
  at('seaBeacon',{...p,y},-p.heading,.953)
  lights.push({...p,y:y+15.844})
 }
 const street=(s,e,k,lane=0,layer=0)=>{
  let scale=lane?t.forks[lane-1].scale:1
  for(let j=0;s<e;s+=(13.912+2.497*R())/scale,j++){
   let a=t.sample(s,0,0,{},lane)
   let w=k===1?a.rightEdge:a.left
   let x=w+9.121+R()*1.786+layer*16.55,sz=.958+R()*.112
   let p=stand(s,k*x,lane)
   if(Math.abs(a.curve)>.018)continue
   let g=terrain.at(p.x,p.z)
   let dy=Math.max(p.y-1.034+layer*3.171,g-.188)
   if(dy-g>15.692)continue
   if(!clear.rim(p,8.84*sz)||!free(p,6.798*sz))continue
   p.y=dy
   let yaw=-p.heading-k*PI*.5
   let style=j%4===2?2:Math.floor(R()*4)
   let sclY=sz*(.962+R()*.296)
   at('cuo'+style,p,yaw,sz,sclY,sz)
   if(!layer&&j%3===1){
    let q=local(p,-k*6.521*sz,5.639*sclY,2.745*k*sz)
    at(flags[(j+lane+style)%4],q,-a.heading-.409*k,sz)
   }
   if(!layer&&j%2===0)lights.push(local(p,-k*5.212*sz,3.615*sclY,4.292*k*sz))
  }
 }
 for(let [a,b] of [[23,312],[377,545],[831,1066],[1653,1823],[7353,7428],[7921,8033],[9506,9834]]){
  street(a,b,-1);street(a+6.027,b,1)
 }
 for(let k of [-1,1]){
  street(1368,1711,k,1)
  cloister({t,k,at,stand,terrain,clear,free,lights})
  for(let [s,e] of [[59,331],[744,1022],[7285,7445],[8650,8891],[9510,9813]])street(s+R()*23,e,k,0,1)
 }
 for(let [s,e,k,f=0] of [[1125,1554,1],[1322,1517,-1],[1817,2116,-1],[2138,2297,-1,2],[2813,3038,1],[5877,6022,-1],[6252,6540,1],[7147,7322,1],[8762,9133,-1,7],[9133,9442,1]]){
  let factor=f?t.forks[f-1].scale:1
  for(let j=0;s<e;s+=(18.51+R()*2.3)/factor,j++){
   let a=t.sample(s,0,0,{},f),x=(k>0?a.rightEdge:a.left)+6.792
   let p=stand(s,k*x,f)
   if(p.y>11.72||!clear(p,x-2)||!free(p,7.192))continue
   p.y-=.534+.485*R()
   at('wharf',p,-p.heading-k*PI*.5,1)
   if(j%2===0)for(let n=0;n<3;n++){
    let q=local(p,-k*.726,.152,-k*(5.14+n*1.224))
    at('jar',q,0,1.139)
   }
  }
 }
}

function wall(b){
 b.clad(skin.brick,0,-6,0,8.64,6.92,1.214,stone)
 b.clad(skin.plaster,0,.84,0,8.64,2.576,.942,'#dca36b')
 b.prism(0,.812,0,8.685,.194,1.389,ash)
 b.prism(0,3.292,0,8.694,.214,1.43,scarlet)
 for(let d of [-1,1]){
  b.quad([-4.338,3.426,d*.794],[4.338,3.426,d*.794],[4.338,3.932,0],[-4.338,3.932,0],red,1.137,skin.tile,[0,0,5,0,5,1,0,1])
  b.prism(4.064*d,.72,0,.624,2.633,1.124,cream)
 }
 for(let x of [-2.143,2.143]){
  jewel(b,x,2.177,.51,.87,.864,.081,blue,10,4)
  ovalArc(b,x,2.177,.614,.872,.872,cream,.091,0,TAU,16)
  motif(b,x,2.177,.629,.729)
 }
}
function blossom(b){
 const R=rng(14661)
 const stem='#523427'
 chain(b,[[0,-2.415,0,.694],[.111,1.927,-.127,.536],[-.715,3.813,.192,.431],[-.419,5.177,.379,.31],[.94,6.12,.91,.189],[1.725,6.771,1.464,.037]],stem,.261,7,skin.wood)
 for(let i=0;i<9;i++){
  const a=i*2.4221
  let x=-.36+(2.211+R()*2.561)*cos(a),z=sin(a)*3.242
  let y=5.374+(i*.341)+R()*.91
  chain(b,[[-.459,3.62,0,.259],[.49*x-.481,4.4+.257*i,z*.631,.197],[.852*x-.36,y-.39,z*.926,.112],[x,y,z,.029]],stem,.14,5)
  for(let j=0;j<5;j++){
   let u=x+R()*2.671-1.373,h=y+R()*1.27-.415,v=z+R()*1.482-.74
   beam(b,[x*.844,y-.497,z*.922],[u,h,v],.066,stem,.021,3)
   let green=j%3!==1
   jewel(b,u,h,v,.443+.682*R(),.286+.211*R(),.844,green?(R()<.5?'#355b46':'#617236'):red,5,3)
   for(let m=0;m<3;m++){
    let p=[u+R()*1.26-.663,h+.146,v+R()*.977-.464]
    beam(b,p,[p[0]+R()*.55-.25,p[1]+.326+R()*.548,p[2]-.032],.197,m===0?'#fc802d':'#ec3620',.017,3)
   }
  }
 }
}

function cloister({t,k,at,stand,terrain,clear,free,lights}){
 for(let lane of [0,6]){
  const f=t.forks[5]
  let sc=lane?f.scale:1
  for(let s=lane?f.s+23:7440,j=0;s<(lane?f.e-21:7920);s+=8.12/sc,j++){
   let a=t.sample(s,0,0,{},lane)
   const w=k>0?a.rightEdge:a.left
   if(w>a.width+.343||lane===0&&k===-1&&(abs(s-f.s)<43||abs(s-f.e)<43))continue
   let q=stand(s,k*(w+3.296),lane)
   let bank=terrain.at(q.x,q.z)
   if(!clear.rim(q,2.416))continue
   q.y=Math.max(bank-.836,q.y-.976)
   at('gardenWall',q,-a.heading-k*PI*.5,1,1,1,0,0)
   if(j%3===1){
    let v=stand(s,k*(w+1.311),lane)
    at('stoneLamp',v,-a.heading,.894)
    lights.push({...v,y:v.y+2.336})
   }
   if(j%4===3){
    let h=stand(s+3,k*(w+8.418),lane)
    if(clear.rim(h,6.783)&&free(h,4.76)){
     h.y=terrain.at(h.x,h.z)-.5
     at('ciTong',h,s*.86,.944+.143*cos(s))
    }
   }
  }
 }
 let R=rng(11174+k)
 for(let s of [11,348,615,688,744,1113,1848,5972,6098,6194,7201,8124,8181,8296,8326,8441,8508,9421,9488,9529,9826]){
  let x=20.439+R()*5.376
  let p=stand(s+k*13.51,x*k)
  const y=terrain.at(p.x,p.z)
  if(y<-1.254||!clear.rim(p,9.836)||!free(p,4.1))continue
  p.y=y-.588
  at('ciTong',p,s*.612,1.162+R()*.627)
 }
}

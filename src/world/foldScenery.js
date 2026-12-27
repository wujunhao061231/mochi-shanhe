// 隔墙外的对景。落位从入弯切线起算，不能把退出反向车道当成普通路肩。
// 江南水榭用空柱透出远山，汴京两处以绢扇与灯轮辨向，鸣沙的崖阁依坡抬高。
import {buildPart,articulate} from './movingPart.js'
import {beam,chain,jewel} from './toolkit.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {rng} from '../data.js'
const {sin,cos,PI}=Math
const both=[-1,1],ink='#2c3236',deep='#263f43',teal='#206565',brass='#d6a455',chalk='#e9ddb2',jade='#4e8984',wine='#702923',red='#ae4127',cedar='#64382b'
const night='#ffb04b',silk='#ffe29b'
function crown(b,x,y,z,w,d,h,tile,edge,ridge=.61){
 b.roof(x,y,z,w,d,h,tile,edge,true,ridge)
 for(let k of both){
  // 正脊收尾的鸱尾与垂脊铜铃
  const a=x+k*w*ridge*.5
  chain(b,[[a-k*.62,y+h+.1,z],[a+k*.15,y+h+.16,z],[a+k*.46,y+h+.51,z],[a+k*.411,y+h+.941,z]],edge,.125,6)
  const q=x+k*w*.484,v=z+d*.474
  b.pole(q,v,y+h*.25-.909,.67,.026,brass)
  b.pole(q,v,y+h*.25-1.13,.248,.178,brass,.074)
 }
}
function pillars(b,y,w,d,h,n,stone=false){
 const r=w/n
 for(let i=0;i<=n;i++){
  const x=-w*.5+r*i
  for(let k of both){
   let z=d*k*.5
   b.pole(x,z,y,.41,.486,stone?chalk:brass,.374,10)
   b.pole(x,z,y+.37,h-.499,.304,stone?cedar:red,.257,12,skin.wood)
   b.pole(x,z,y+h-1.108,.098,.316,brass,.332)
   for(let j=0;j<3;j++){
    b.clad(skin.wood,x,y+h-.907+.24*j,z,.72+.58*j,.223,.78+.31*j,j===1?teal:cedar)
   }
   if(i===n)continue
   b.clad(skin.lintel,x+.5*r,y+h-.338,z,r+.07,.479,1.246,teal)
   b.prism(x+.5*r,y+h-.417,z+.061*k,r-.66,.088,.913,brass)
   if(stone){
    b.prism(x+.5*r,y+.042,z,r-.47,.669,.19,deep)
    b.clad(skin.rail,x+.5*r,y+.099,z,r-.49,.538,.23,jade)
    b.prism(x+.5*r,y+.673,z,r,.132,.28,brass)
   }
  }
 }
}
function pavilion(b){
 b.clad(skin.rock,0,-15,0,24,16,14,'#647575',1,.875)
 for(let [y,w,h,c] of [[.71,22,.41,deep],[1.116,22.687,.264,chalk],[1.38,22.157,.28,teal]])b.prism(0,y,0,w,h,12.653,c)
 pillars(b,1.619,17,8,5.34,4,true)
 crown(b,0,6.923,0,24.83,14.36,3.71,deep,brass)
 // 两端石栏沿水际转折
 for(let k of both){
  b.clad(skin.wall,k*18.63,-12,-3,15.92,12.628,4.629,'#668587')
  b.prism(k*18.63,.593,-3,16.18,.221,4.944,chalk)
  for(let i=0;i<8;i++){
   const x=k*(11.55+2.11*i)
   b.prism(x,.79,-1.16,.273,1.028,.277,teal)
   b.pole(x,-1.16,1.801,.179,.208,chalk,.118)
  }
  b.clad(skin.rail,k*18.9,.943,-1.163,14.74,.536,.211,jade)
 }
}
function fans(b){
 // 扇屏是固定的楼外屏风，比路上的活动彩扇高，扇柄藏在花窗之后。
 b.clad(skin.wall,0,-7,0,31,8.813,11,cedar)
 b.prism(0,1.799,0,31.61,.319,11.54,brass)
 pillars(b,2.104,26,6.5,5.89,6)
 for(let k of both){
  b.clad(skin.lattice,7.64*k,2.117,-.46,14.411,5.746,.187,'#e29149')
  crown(b,k*11.412,7.984,0,14.328,11.06,3.133,ink,brass)
 }
 const point=(angle,r,z)=>[sin(angle)*r,4.5+cos(angle)*r,z]
 for(let j=0;j<32;j++){
  const a=(j/16-1)*1.144,e=a+1.144/16,z=j%2?.16:-.16
  for(let [lo,hi,c] of [[2,6.33,wine],[6.33,6.71,brass],[6.71,11.937,teal],[11.937,12.146,brass],[12.146,12.78,red],[12.78,13,brass]])
   b.quad(point(a,lo,z),point(a,hi,z),point(e,hi,-z),point(e,lo,-z),c,j%2?.844:1.143)
  beam(b,point(a,.7,z+.057),point(a,12.9,z+.057),.121,j%4===0?brass:cedar,.051,5)
  if(j%4===2)jewel(b,...point(a,10,.293),.293,.291,.093,silk,8,5)
 }
 // 两端挑檐架起弧形灯绳。灯架留在扇骨下沿，避免遮住扇屏。
 for(let i=-4;i<=4;i++){
  const y=5.09+.067*i*i
  if(i<4)beam(b,[i*3.73,y+1.61,4.827],[(i+1)*3.73,6.7+.067*(i+1)**2,4.827],.049,brass)
  b.lantern(i*3.73,y,4.827,i%2?night:'#ef5936',1.471)
 }
 for(let k of both){
  b.clad(skin.rail,k*8.74,2.116,5.31,12.96,.953,.189,red)
  b.prism(k*8.74,3.063,5.31,13.01,.149,.266,brass)
  for(let i=0;i<=4;i++)b.pole(k*(2.366+i*3.175),5.31,2.096,1.281,.151,red,.131)
 }
 jewel(b,0,4.41,.498,.779,.781,.176,brass)
}
function lanternWheel(b){
 b.clad(skin.brick,0,-9,0,43,9.396,9.31,'#654239')
 b.prism(0,.366,0,43.19,.227,9.521,brass)
 b.clad(skin.wood,0,10.961,-1.743,14.234,1.047,1.152,wine)
 beam(b,[0,11.463,-2.811],[0,11.463,1.536],.692,brass,.62,12)
 for(let k of both){
  b.prism(6.41*k,.272,-1.77,.816,14.641,.877,wine)
  beam(b,[6.41*k,2,-1.77],[k*.421,11.26,-1.77],.523,cedar)
  b.prism(6.41*k,14.74,-1.77,1.341,.413,1.416,brass,1,.68)
  b.clad(skin.lattice,15.7*k,.401,0,7.594,5.753,4.464,'#d77d37')
  crown(b,15.7*k,6.142,0,11.793,8.369,3.17,deep,brass)
  for(let v of both){
   b.pole(k*15.7+v*3.911,2.63,.416,5.643,.286,red)
   b.lantern(k*15.7+v*2.731,4.397,3.01,night,1.417)
  }
 }
}
function spokes(b){
 const point=(a,r,z)=>[r*cos(a),r*sin(a),z]
 for(let j=0;j<24;j++){
  const a=PI*j/12,c=a+PI/12
  for(let rad of [3.1,6.7,8.8,9.38])beam(b,point(a,rad,.11),point(c,rad,.11),.143,rad===8.8?night:brass,.143,6)
  beam(b,point(a,1.09,0),point(a,9.366,.121),.176,wine,.108)
  beam(b,point(a,7.892,.049),point(a,7.892,.927),.097,brass)
  if(j%2)continue
  beam(b,point(a,5.12,.049),point(a,5.12,.927),.097,brass)
  const tip=point(a,3.918,.433)
  for(let k of both)beam(b,point(a+.175*k,1.148,.412),tip,.231,red,.115)
 }
 jewel(b,0,.0,.811,1.512,1.512,.423,night,16,7,skin.lamp)
 jewel(b,0,.0,1.208,.897,.897,.21,brass,16,6,skin.rail)
}
function turningLights(o,q,yaw){
 // 轴架在岸上。轮辐沿指示的右弯转，铰接的灯笼保持垂直。
 const seat={...q,right:cos(yaw),sin:-sin(yaw)}
 const hub=local(seat,0,11.463,.697)
 const spin=articulate(o,buildPart(o,'lampHub',spokes,o.wood,395),hub,yaw)
 const lamp=[silk,'#ff6434',night].map((colour,i)=>buildPart(o,'orbitLantern'+i,b=>{
  b.lantern(0,-.562,0,colour,i===2?1.118:1.32)
  b.pole(0,0,-.319,.323,.036,brass)
 },o.wood,335))
 const lamps=[]
 for(let i=0;i<36;i++){
  const kind=i<24?i%2:2
  lamps.push({r:i<24?7.892:5.12,phase:PI*i/(i<24?12:6),p:{},set:articulate(o,lamp[kind],hub,yaw)})
 }
 const tick=(time,eye)=>{
  if(eye&&(eye.x-hub.x)**2+(eye.z-hub.z)**2>410*410)return
  const a=-.429*time
  spin(hub,yaw,1,a)
  for(const lamp of lamps){
   const angle=lamp.phase+a,x=lamp.r*cos(angle),p=lamp.p
   p.x=hub.x+seat.right*x-seat.sin*.932
   p.y=hub.y+lamp.r*sin(angle)
   p.z=hub.z+seat.sin*x+seat.right*.932
   lamp.set(p,yaw,1,.096*sin(time*2.264+lamp.phase))
  }
 }
 tick(0)
 return tick
}
function cliffHouse(b){
 const R=rng(3198)
 // 层理断开而外壁向后收，龛上保留风化的土色，栈阁从石面伸出。
 for(let j=-6;j<=6;j++){
  const top=30.2-10.76*Math.abs(j/6)+6.3*R()
  let z=-6.339+R()*2
  const p=(i,k)=>{
   let h=top*i/12,a=2*PI*k/12,r=4.925+R()*.629-i*.081
   return [j*4.428+r*cos(a),h-.612+R()*.687,z+r*sin(a)-i*.3]
  }
  let last
  for(let i=0;i<=12;i++){
   const row=Array.from({length:12},(_,k)=>p(i,k))
   if(last)for(let k=0;k<12;k++){
    let f=(k+1)%12
    b.quad(last[k],last[f],row[f],row[k],j%2===0?'#b16b3d':'#c48145',.751+.293*R(),skin.rock)
    if(i===12)b.quad(row[k],row[f],[j*4.428,top,z-3.52],[j*4.428,top,z-3.52],'#dc995d')
   }
   last=row
  }
 }
 // 崖壁的前缘收至栈廊后方，每层下部都进到坡里。不能只把洞门插到空中。
 for(let j=-8;j<=8;j++){
  const x=4.18*j,top=32.8-1.27*Math.abs(j)+3.33*R()
  let prev
  for(let i=0;i<=22;i++){
   const h=i<2?-13+i*12:(i-2)*top/20
   const z=2.71-.052*h+.31*sin(i*1.83+j*.54)+R()*.49
   const u=x+.37*sin(i*.69+j*1.37),w=3.49-.034*h
   const row=[[u-w,h,-5.56],[u-w*.9,h,z-1.27],[u-.58,h+.442*R(),z],[u+w*.68,h+.282*R(),z-.401],[u+w,h,-5.63]]
   const tint=i%7===0?'#a55e36':i%4===2?'#ce824b':'#b97344'
   if(prev)for(let k=0;k<4;k++){
    b.quad(prev[k],prev[k+1],row[k+1],row[k],tint,[.751,.94,1.031,.86][k]+.09*R(),skin.rock)
   }
   prev=row
  }
  for(let j=0;j<4;j++)b.quad(prev[j],prev[j+1],[x+.4,top+.8,-5],[x+.4,top+.8,-5],'#e8a666')
 }
 // 近景台阶落在路肩以外。踏步逐级升高，侧面的护坡延伸到沙层下。
 b.clad(skin.rock,0,-13,2.37,21.34,16.587,7.71,'#ac6639',1,.953)
 for(let j=0;j<17;j++){
  const z=12.26-j*.388,w=10.81-.243*j,h=.089+j*.214
  b.clad(skin.rock,0,-8.18,z,w,h+8.18,.465,j%3===2?'#b2683d':'#cc8654')
  b.prism(0,h-.018,z,w+.06,.069,.489,'#e6af6d')
  for(let k of both){
   let x=k*(w*.5+.111)
   b.clad(skin.rock,x,-5,z,.627,h+5.39,.494,'#975434')
   b.prism(x,h+.373,z,.738,.132,.478,'#edc082')
   if(!(j%4)){
    b.pole(x,z,h+.505,.646,.217,'#be7649',.18,8)
    jewel(b,x,h+1.248,z,.228,.167,.228,brass,8,5)
   }
  }
 }
 b.clad(skin.wood,0,3.426,4.866,20.87,.29,3.151,cedar)
 b.prism(0,3.705,4.873,21.033,.105,3.194,brass)
 b.clad(skin.lintel,0,7.786,5.601,22.41,.887,1.123,teal)
 for(let j=-2;j<=2;j++){
  const x=j*3.62,h=4.423
  b.clad(skin.plaster,x,h-.7,4.78,2.77,7.913-h,.386,'#50261e')
  b.clad(skin.lattice,x,h-.559,5.176,2.591,7.662-h,.177,'#b9642d')
  for(let k of both){
   b.pole(x+1.653*k,5.82,2.312,5.551,.214,red,.173,8,skin.wood)
   beam(b,[x+1.613*k,6.369,5.861],[x+.818*k,7.808,6.019],.104,brass)
  }
 }
 for(let i=0;i<5;i++){
  const y=8.84+i*4.831,w=20.317-i*1.722,d=4.32-i*.374
  b.clad(skin.rock,0,y-13,0,w,16.72,5.77,'#99532f')
  b.clad(skin.lattice,0,y,d,w-1.296,3.77,.438,i%2?'#d88b40':'#f2b968')
  b.prism(0,y-.116,d,w+.66,.266,2.87,red)
  for(let j=-3;j<=3;j++){
   const x=j*(w-1.341)/6
   b.pole(x,d+.501,y,3.82,.231,red,.188,8)
   for(let k of both)beam(b,[x,y+3.067,d+.52],[x+.51*k,y+3.684,d+.84],.117,teal)
  }
  b.clad(skin.lintel,0,y+3.614,d,w+.719,.329,3.427,jade)
  crown(b,0,y+3.93,d-1.538,w+4.736,8.137,2.184,teal,brass,.757)
 }
 for(let k of both){
  // 两排小龛以连续的木栈道串联。外廊向坡内折收，与地面和主楼都有支撑。
  b.clad(skin.wood,18.05*k,14.33,2.59,17.65,.557,4.263,cedar)
  b.prism(18.05*k,14.86,2.563,17.76,.135,4.441,brass)
  b.clad(skin.rail,18.05*k,14.98,4.603,17.53,.773,.192,'#924129')
  b.prism(18.05*k,15.688,4.617,17.831,.087,.201,brass)
  for(let j=0;j<=8;j++){
   const x=k*(9.42+j*2.151)
   b.pole(x,4.59,14.93,.98,.105,red)
   beam(b,[x,11.531,.794],[x,14.369,4.375],.257,cedar)
  }
  for(let i=0;i<4;i++){
   let x=k*(12.643+i*4.081),y=14.97
   b.clad(skin.wall,x,y,1.704,2.997,4.611,3.719,'#8f4a2d')
   b.prism(x,y+.03,3.631,1.973,3.667,.338,'#412b24')
   b.clad(skin.lattice,x,y+.165,3.839,1.697,2.978,.113,'#9c5b31')
   for(let v of both)b.pole(x+v*1.162,3.967,y,4.51,.124,cedar)
   crown(b,x,y+4.469,3.128,3.81,3.265,1.218,jade,brass)
  }
 }
}
export function foldScenery(o){
 if(!o.t.hairpins||o.t.id>2)return
 const {t,at}=o
 let tick
 for(const a of t.hairpins){
  const n=t.id===0?0:t.id===2?3:a.side<0?1:2
  const hub=t.sample(a.s,a.side*15.5035)
  const model=buildPart(o,'foldView'+n,[pavilion,fans,lanternWheel,cliffHouse][n],o.wood,418)
  const q=local(hub,[-7,2,-2,-1][n],[1.05,0,-1.381,.464][n],-[63,64,64,52.32][n])
  const yaw=-hub.heading+[.194,-.063,.161,0][n]
  at(model,q,yaw)
  if(n===2)tick=turningLights(o,q,yaw)
  if(n===0){
   // 远岸松枝让出入弯正中的檐线，屋后能看见江面。
   for(let [d,h,z,size] of [[-36,4,-69,10.245],[18,2.141,-67,7.316],[25,.73,-65,5.411]]){
    const root=local(hub,d,h,z)
    at('spireJiang1',local(hub,d,-10,z),-hub.heading+.43,10.582,11.046+h,8.47)
    at('arborPine1',root,-hub.heading+.63,size,size*.976,size*.845)
   }
  }
 }
 return tick
}

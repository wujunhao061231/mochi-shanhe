// 开堰前的水鼓。彩鱼悬在鼓架的挑梁上，尾鳍迎风。横梁与鼓面各有一套
// 实体模型，鼓槌绕梁外的铜轴转动。远处只保留鼓身与鱼的轮廓。
import {PI,TAU} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,jewel,chain,carved,relief} from '../world/toolkit.js'
import {articulate} from '../world/movingPart.js'
import {pair,cane,fly,grain,weave,tea,rice,ochre,reed,red,pebble,jade} from './cobble.js'
import {beside} from './yards.js'
import {beatMark,sideBeat,hitTime} from './clapper.js'
const {cos,sin,min,max,sqrt,hypot,abs,exp}=Math
const cedar='#633322',lacquer='#a42d1a',timber='#542715',shell='#dd9d47',celadon='#297771',night='#213838',ink='#253333',pale='#e2d497',glow='#eca244',lilac='#9e5549',paper='#ecc487',deep='#193b39'
const H=5.441,bar=8.415,pull=3.27,depth=3.1
const pivot=.443,at=(v,u,z)=>[v*cos(u),H+v*sin(u),z]
function soundingBoard(b){
 // 加厚的鼓皮边、齐头鼓钉和五瓣水纹。
 const bevel=[[-1.279,2.259],[-1.153,2.421],[-.841,2.407],[-.72,2.437],[0,2.532],[.739,2.431],[.842,2.396],[1.13,2.371],[1.219,2.191]]
 for(let j=1;j<bevel.length;j++){
  const q=(i,k)=>at(bevel[i][1],k*TAU,bevel[i][0])
  const c=[night,ochre,deep,pale,cedar,lacquer,reed,deep,ochre][j]
  relief(b,(v,u)=>q(v===0?j-1:j,u),1,32,c,skin.wood,(v,u)=>.89+.21*sin(u*TAU+.07))
 }
 for(let k of pair){
  const z=k<0?-1.291:1.223
  relief(b,(v,u)=>at(v*2.226,u*TAU,z),1,34,paper,skin.drum)
  for(let i=0;i<2;i++){
   let u=.442+i*1.497
   relief(b,(v,t)=>at(u+v*.084,TAU*t,z+k*.011),1,38,i?red:lacquer,grain)
  }
  b.detail=true
  for(let i=0;i<29;i++)jewel(b,...at(2.107,TAU*i/29,z+.019*k),.064,.064,.069,timber,5,3,grain)
  for(let i=0;i<5;i++){
   const a=TAU*i/5
   const q=(t,u)=>at(.633+t*1.131+.137*cos(PI*t+1.7),a+.111+1.013*t+.237*sin(TAU*t)+u*(.084+.156*sin(t*PI)),z+.023*k)
   relief(b,q,14,1,red,grain)
   chain(b,Array.from({length:15},(_,j)=>q(j/14,.085)),cedar,.02,4,grain)
  }
  b.detail=false
 }
 for(let k of pair){
  b.clad(skin.wood,3.213*k,-.193,0,.454,8.941,.652,timber)
  b.pole(3.213*k,0,7.561,2.016,.188,red,.161,8,cane)
  b.pole(3.213*k,0,9.386,.681,.33,shell,.021,7,grain)
  for(let y of [.148,.784,2.337,7.114,7.936])b.clad(cane,3.213*k,y,0,.492,.158,.689,y<1?ochre:reed)
  for(let l of pair){
   const y=H+1.267*l
   beam(b,[2.038*k,y,0],[3.169*k,y+.738*l,0],.112,tea,.104,7,cane)
   beam(b,[3.211*k,.227,1.778*l],[3.211*k,3.411,.016*l],.14,cedar,.17,7,skin.wood)
   beam(b,[3.218*k,6.852,0],[1.938*k,bar-.021,3.181],.113,cedar,.128,7,skin.wood)
  }
  b.clad(skin.wood,3.213*k,-.07,0,.719,.451,4.625,cedar)
  b.lantern(3.714*k,7.242,.186,red,1.319)
  b.clad(skin.wood,k*1.94,bar-.18,1.475,.413,.374,3.547,cedar)
 }
 b.clad(skin.wood,0,bar-.239,0,8.166,.441,1.017,cedar)
 b.clad(skin.lintel,0,bar+.152,0,8.245,.331,1.181,deep)
 b.clad(cane,0,bar+.41,0,8.47,.131,1.162,reed)
 beam(b,[-2.389,bar,depth],[2.389,bar,depth],.118,ink,.118,9,grain)
 b.clad(skin.wood,0,-.491,0,8.716,.496,5.349,timber)
 b.clad(skin.lintel,0,-.871,0,8.387,.441,5.258,celadon)
 for(let k of pair)b.clad(cane,0,-.612,k*2.617,8.681,.111,.196,ochre)
}
// 鱼首就是槌心。由支轴向下约三米，槌尖走一段圆弧，回弹时两条飘曳尾鳍外展。
function hammer(b,k){
 const x=v=>k*(2.66*v-.052),y=v=>-pull+.511*sin(v*PI*.814),size=v=>.425+.253*sin(v*1.69*PI)-.128*v
 const q=(v,t)=>{
  const a=t*TAU,h=size(v)
  return [x(v),y(v)+h*sin(a),.061+h*.623*cos(a)]
 }
 for(let l of pair){
  const x0=l*.317
  b.pole(x0,.011,-pull,3.278,.099,cedar,.086,8,cane)
  b.pole(x0,.011,-.194,.227,.167,ochre,.181,8,grain)
  for(let j=1;j<=4;j++){
   let v=-j*.553
   b.pole(x0,.011,v,.147,.116,j%2===0?reed:jade,.116,7,cane)
  }
 }
 relief(b,q,13,14,(v,t)=>v>.896?ochre:t>.511?reed:v<.274?red:lacquer,grain,(v,t)=>.843+.244*sin(t*TAU+.59))
 jewel(b,-k*.125,-pull,-.004,.714,.648,.451,lacquer,12,8,grain)
 jewel(b,0,-pull,-.361,.293,.261,.137,timber,9,6,weave)
 for(let s of pair){
  jewel(b,-k*.333,.138-pull,.406*s,.202,.207,.081,pale,9,5,grain)
  jewel(b,-k*.383,.143-pull,.476*s,.092,.133,.041,night,9,5,grain)
  chain(b,Array.from({length:10},(_,i)=>[x(.219)-k*.164*sin(i*PI/9),y(.219)+.581*cos(i*PI/9),.472*s*sin(i*PI/9)]),glow,.057,5,grain)
  const fn=(v,u)=>[k*(2.416+v*1.958+sin(3.18*v)*u*.513),y(.994)+s*((.116+.61*v)*u+1.413*v-.357*sin(4.347*v)),.081+.318*sin(v*5+u*.441)]
  relief(b,fn,12,5,(v,t)=>t===0||t>.91?reed:s===1?jade:red,fly)
  chain(b,Array.from({length:13},(_,j)=>fn(j/12,.316)),shell,.035,5,cane)
 }
 b.detail=true
 for(let j=0;j<6;j++){
  for(let i=0;i<5;i++){
   const v=.247+j*.098,t=.814+.101*i
   const shell=(h,r)=>q(v+h*.039-.079*sin(PI*r),t+r*.117+.043*(j%2)).map((n,l)=>l===2?n+.036:n)
   relief(b,shell,1,6,paper,grain)
  }
 }
 b.detail=false
}
function pulse(b,k){
 for(let j=0;j<6;j++){
  const a=.304+TAU*j/6
  const p=(v,u)=>{
   let t=a+.684*v+.093*sin(2.4*v)
   let r=1.08+.27*v+.167*u*sin(PI*v)
   return [r*cos(t),r*sin(t),.119*u-.317*v*v]
  }
  relief(b,p,12,2,k?reed:'#97ede1',grain)
  chain(b,Array.from({length:12},(_,j)=>p(j/12,.071)),paper,.016,4)
  jewel(b,...p(1,.81),.033,.039,.047,pale,6,4,grain)
 }
}
export function beatsKit(make){
 make('mj_drum',soundingBoard)
 make('mj_cantilever',b=>{
  b.clad(skin.wood,0,-.482,0,5.119,.492,9.808,cedar)
  for(let k of pair){
   b.clad(skin.wood,k*2.276,-.639,.447,.472,.654,10.604,timber)
   b.clad(skin.lintel,k*2.276,-.491,.136,.486,.241,9.738,jade)
   beam(b,[k*2.276,-.552,-3.677],[k*2.276,-3.981,3.819],.181,cedar,.267,6,skin.wood)
   b.clad(skin.wood,k*2.276,-4.42,3.79,.521,4.301,.533,timber)
   b.lantern(k*2.265,-1.71,-4.231,red,.889)
  }
 })
 for(let k of pair){
  make('mj_hammer'+k,b=>hammer(b,k))
  make('mj_glint'+k,b=>pulse(b,k>0))
 }
}
export function bridgeBeat(o){
 const drums=[],{t}=o
 for(let item of t.items){
  const n=beatMark(item)
  if(n<0)continue
  const pad=n===3
  for(let k of pad?pair:[sideBeat[n]]){
   const s=item.s+(pad?51.3:n%4===0?32.587:n%4===1?45.386:58.641)
   const sc=pad?1.136:n%4===0?.731:n%4===1?.886:1.012
   const p=o.pos(s,k,4.51*sc+1.962,.357),a=-p.road.heading-k*.412
   o.at('mj_drum',p,a,sc)
   const q=beside(p,a,0,bar*sc,depth*sc)
   const center=beside(p,a,0,H*sc,1.634*sc)
   const turn=articulate(o,o.model['mj_hammer'+k],q,a,sc)
   const flash=articulate(o,o.model['mj_glint'+k],center,a,.0001)
   drums.push({n,k,q,sc,a,center,turn,flash})
   o.free(p,4.436*sc,true)
   // 以桥侧挑梁承托鼓架，三角斜撑锚入主梁，留出下层的江面空间。
   const curb=o.pos(s,k,4.153*sc,-.51)
   o.at('mj_cantilever',curb,curb.theta,sc,sc,sc)
  }
 }
 return (r,eye)=>{
  if(hypot(eye.x-137,eye.z+1023)>631)return
  const notes=r.works?.reedNotes
  for(const {n,k,q,sc,a,center,turn,flash} of drums){
   const age=r.t-(notes?.[n]??-21)-hitTime
   let attack=age<0?smooth(age,-hitTime,0):cos(age*19.413)*exp(-age*7.483)
   const swing=.064*sin(3.421*r.t+n*2.672)
   turn(q,a,sc,0,mix(swing,pivot,attack))
   // 鼓缘的飞白在半秒内退到鼓背。转轴到鼓面和弧长共用同一击点。
   let t=clamp(age/.561)
   let reach=(.473+2.391*sqrt(t))*(1-smooth(t,.83,1))
   let pt=beside(center,a,0,0,clamp(t*9)*sc*.291-1.671*smooth(t,.71,.964)*sc)
   flash(pt,a,age>=0&&t<1?max(.0001,sc*reach):.0001,k*t*1.041,0)
  }
 }
}


import {inscription} from './inscribed.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {clamp,mix,rng,smooth} from '../data.js'
import {curtains} from '../fallShade.js'
import {beam,chain,jewel,carved,relief} from './toolkit.js'
import {piece} from './fabrication.js'
import {stream} from './runningWater.js'
import {vaultedRoad} from './jadeSpan.js'

const {cos,sin,abs,min,max,pow}=Math
const jade='#1c5954',blue='#2a7d82',ochre='#b68e57',sage='#8eac72',moss='#647945',gold='#f1c364',stone='#bdcdc0',light='#8fd2a6',ink='#1f353a',white='#e6efe6'
const pt=p=>[p.x,p.y,p.z]
const lane=(t,s,x,h=0)=>t.sample(s,x,h,{},3)
const locate=(t,s,x,h)=>pt(lane(t,s,x,h))
const rim=s=>8.65+sin(.15*s)*.536+.711*cos(s*.081)
const drape=s=>10.466+1.126*sin(s*.077)+.656*cos(s*.226)
const fall=s=>-6.593-.661*cos(.079*s)-.376*sin(.181*s)
const lightwell=s=>smooth(13.76-abs(s-3465),0,13.76)
const shoulder=s=>smooth(min(s-3348,3622-s),0,64)

// The cross section rises behind the racing line, doubles back over it,
// and ends in a wet lip above the outer rail. Perspective from the opposite
// bank sees the face of the cliff and the open ends of the gallery.
function brink(o){
 const {t,at,wetStone}=o
 const R=rng(642315)
 let before=3343,after=3627
 const profile=s=>{
  let ga=shoulder(s),well=lightwell(s),turn=1.373*sin(.226*s)+.57*cos(.324*s)
  let deep=pow(1-ga,1.776)*28.316
  const x=rim(s)+deep,h=drape(s),w=fall(s)+deep*1.179
  const cap=16.427+3.513*sin(s*.081)+1.916*cos(s*.187)
  const top=cap+10.32+turn
  // x y colour ground, texture frequency and longitudinal variation
  return [
   [x+1.43,-21,ink,.68],[x-1.9,-7.74,blue,.7],[x-2.12,-4.171,jade,.976],
   [x-2.34,-.629,'#457071',1],[x-2.163,-.238,blue,.91],[x-1.47,-.188,sage,1.011],
   [x-1.22,1.03,blue,.959],[x-1.519,1.362,jade,.96],[x-1.28,1.67,blue,1.11],[x-.123,1.763,moss,.902],
   [x+.194,3.311,'#3e7772',.826],[x-.182,4.762,'#388581',.941],
   [x-1.037,5.421,jade,.803],[x-1.3,6.174,blue,1],
   [x-1.171,6.673,stone,.756],[x-1.981,6.827,ink,.819],
   [x-2.847,7.366,jade,.849],[x-3.011,7.767,blue,1.01],
   [x-4.26,7.986,ink,.83],
   [2.34+deep,8.522+.438*turn,jade,.85],
   [1.724+deep,8.049+.451*turn,blue,.838],
   [.361+deep,8.326+.451*turn,light,.726],
   [-1.987+deep+well*3.116,8.126+.121*turn,ink,.939],
   [w+3.186+well*6,h-2.61,blue,.783],[w+2.96+well*8,h-1.443,jade,.842],
   [w+1.472+well*9,h-1.773,ink,.823],
   [w+.832+well*10,h-.641,jade,.871],
   [w+.415+well*10,h-.543,blue,1.018],
   [w+.612+well*10,h-.04,'#5d9892',1],
   [w+4.16+well*10,h+.107,sage,1.121],
   [w+5.241+well*10,h+1.39,blue,.813],
   [w+7.472+well*9,h+2.822,jade,.928],
   [w+9.118+well*9,cap,'#55a28b',1.056],
   [w+12.773+well*8,cap+.357,sage,1.102],
   [w+14.611+well*8,top-4.77,blue,.961],
   [w+18.667+well*7,top-3.316,'#388c88',.949],
   [w+21.776+well*6,top+turn,'#6bafa1',1.01],
   [w+23.71+well*7,top+.164+turn,sage,1.17],
   [w+27.674+well*8,top-3.673,blue,.966],
   [w+34.717+well*7,cap,jade,.913],[w+44.941+well*7,-24.77,blue,.744]
  ]
 }
 const rows=[]
 const n=294
 for(let i=0;i<=n;i++){
  let s=mix(before,after,i/n)
  let m=profile(s),line=[]
  for(let [j,[x,y,c,g]] of m.entries()){
   let layer=1.117*sin(.142*s+.438*j)+.474*cos(.493*s+.242*j)+.286*sin(1.236*s+j*.3)
   let speck=.354*(R()-.5)+.174*sin(.815*s+1.814*j)
   let wave=(layer*.633+speck*.821)
   let root=j<17,scale=j>31?1.836:j>=26&&j<=29?.128:.747
   if(root&&j>=3&&j<=16)x=max(lane(t,s,0).width+1.45,x+wave*scale)
   else x+=wave*scale
   if(y>0)y+=scale*(.524*sin(.174*s+.981*j)+.24*sin(.738*s+1.29*j)+.455*speck)
   let u=s+scale*(.425*(R()-.5)+.437*sin(.12*s+j*.681))
   let p=lane(t,u,x,y)
   line.push({a:pt(p),c,g:g*(.926+.1*R()+.099*sin(.252*s+1.49*j))})
   if(s<3356||s>3613)continue
   let turn=R()
   if((j===5||j===9)&&turn>.594&&i%2===0){
    let size=.938+.565*R()
    at('arborFern'+(j+i)%3,{...p,y:p.y-.123},-p.heading+TAU*turn,size,size*.88,size*.791)
   }
   if((j===14||j===26)&&turn>.763&&i%2){
    let size=j===14?.854:1.31
    at('cliffIvy'+(j+i)%3,p,-p.heading,size*(j===14?1:-1),size*(.787+R()*1.017),1.073)
   }
   if((j===33||j===37)&&turn>.673&&i%6===0){
    const span=4.182+R()*4.527
    at('arborPine'+(i+j)%4,{...p,y:p.y-.638},-p.heading+R()*2.46,span,.92*span,span)
   }
  }
  rows.push(line)
 }
 for(let i=0;i<n;i+=59){
  piece(o,'brocadeWall'+i,b=>{
   for(let j=i;j<min(i+59,n);j++){
    let a=rows[j],z=rows[j+1]
    for(let k=1;k<a.length;k++){
     let v=a[k],x=z[k]
     b.quad(a[k-1].a,z[k-1].a,x.a,v.a,v.c,v.g,skin.rock)
    }
   }
   // End stones recede into the hillside.
   for(let j of [i===0?0:-1,i+59>=n?n:-1])if(j>=0){
    let q=rows[j]
    for(let k=1;k<q.length;k++)b.quad(q[k-1].a,q[k].a,q[q.length-1].a,q[q.length-1].a,jade)
   }
  },wetStone)
 }
 for(let [s,x,w,h,d,variant] of [
  [3305,33,19,22,19,0],[3350,29,18,38,17,2],[3373,34,24,47,24,1],[3406,47,29,41,26,0],
  [3457,32,21,52,23,1],[3479,29,17,37,18,2],[3524,44,28,47,26,1],[3578,42,26,41,26,0],
  [3612,31,19,34,22,2],[3639,47,29,27,32,1],[3652,25,14,23,16,2],[3686,19,11,17,12,0]
 ]){
  let q=lane(t,s,x);q.y=-5.1;let turn=-q.heading+.86*R()
  at('spireJiang'+variant,q,turn,w,h+7,d)
 }
 t.shelters.push({s:3422,route:3,back:41,front:34,h:6.32},{s:3523,route:3,back:46,front:57,h:6.32})
}

function waterfall(o,a,z,order){
 const {t}=o
 const {panel,beads,seal,random:R}=stream(o,113482+order)
 const row=(s,u,dx=0,dy=0)=>{
  const h=drape(s),x=fall(s)
  const width=sin(5.43*s+.314*order)
  const v=max(0,(u-.144)/.856),travel=v*v*.571+v*.429
  const dx1=2.717*(1-smooth(u,0,.147))-3.719*travel+.197*sin(.249*s+7.481*u)*u
  return locate(t,s+(.423*width+.336*sin(.34*s))*u,x+dx1+dx,h+.336+dy-travel*(h+13.316))
 }
 // Two translucent sheets and many broken white filaments. Water starts
 // on top of the lip, gathers speed, then trails out to the river.
 for(let j=0;j<2;j++){
  const x=j?.193:-.141
  panel((u,v)=>row(mix(a,z,.5+.5*v),u,x),65,19,j?.341:.446,.371+j*.071,j?'#67bbaa':'#c0edd9',0)
 }
 for(let j=0;j<68;j++){
  let s=mix(a,z,.071+.842*R()),width=(.07+R()**1.417*1.47)*(j%8===0?2.114:1)
  const surge=.576+.435*sin(.631*s+.634*cos(s*.36))
  let lead=(.241+R()*.711)*surge,shift=R()*1.31-.241
  panel((u,v)=>row(s+v*width,u,.37+shift*(u+.281),.081),4,17,lead,.304+.39*R(),j%3===0?white:'#e6ede2',j%4===3?1:0)
  if(j%2===1)panel((u,v)=>row(s+v*width*.187,u,.773+shift*(u+.166),.077),3,17,lead,.391+.17*R(),white,1)
 }
 // Fine spray is lit at the shoulder only. Open sight through the road
 // centre even when two cars enter the fall together.
 for(let i=0;i<11;i++){
  let d=(z-a)*.091,s=a+d*(i+.481)
  beads((u,r)=>locate(t,s+(u-.5)*d,-5.775-r()*1.613,.347+1.124*r()),16,.654,'#cefffa',.84)
  beads((u,r)=>locate(t,s+(u-.5)*d,-4.311-r()*.864,1.323*r()),13,1.778,'#cff3e8',.914,1)
  if(i%3===1){
   let h=3.36+R()
   panel((u,v)=>locate(t,s+v*7.317,-4.731+u*1.232+v*.38,u*h-.574),18,6,.231,.083,'#d8fff5',2)
  }
 }
 seal()
}

export function silkWater(o){
 const {t}=o
 vaultedRoad(o,3,3298,3377,3,5.626,1)
 vaultedRoad(o,3,3377,3494,4,5.147,1)
 vaultedRoad(o,3,3494,3591,4,4.166,1)
 vaultedRoad(o,3,3591,3717,5,2.728,1)
 brink(o)
 decorate(o)
 for(let q of curtains)waterfall(o,...q)
}


function decorate(o){
 const {t,at}=o
 const R=rng(63938),tea='#8a512c',iron='#243833',gold='#d8984d',vermilion='#aa301d'
 // A line of bamboo flutes of unequal length is laid across pegs under
 // the rock. Water falling into the mouths runs through to the far side.
 const feed=stream(o,671046)
 const tubes=(b,station,n,rate,transpose)=>{
  const lip=(s,x,h)=>locate(t,s,x,h)
  const a=station-2.203,l=station+2.203
  for(let h of [2.477,4.672]){
   for(let x of [6.138,6.624])beam(b,lip(a,x,h),lip(l,x,h),.107,tea,.107,8,skin.wood)
   for(let d of [a+.087,l-.087]){
    beam(b,lip(d,5.841,h),lip(d,8.46,h+.456),.093,ink,.123,7)
    beam(b,lip(d,6.073,h-.201),lip(d,7.82,h-1.249),.076,tea,.104,6,skin.wood)
    beam(b,lip(d,5.912,h-.316),lip(d,6.698,h+.918),.078,vermilion,.067,7,skin.wood)
   }
  }
  for(let i=0;i<n;i++){
   let s=station+rate*(i-(n-1)*.5)
   const d=6.381,tip=4.958+.244*sin(i*1.476)
   const root=1.02+1.226*abs(sin((i+transpose)*.352))
   const shaft=h=>lip(s,d,h)
   const hslab=i%3===2?'#ab8740':i%3===1?'#939245':'#c39853'
   beam(b,shaft(root),shaft(tip),.149,hslab,.124,9,skin.wood)
   for(let h=root+.084;h<tip-.078;h+=.819){
    beam(b,shaft(h),shaft(h+.049),.159,'#504729',.159,10)
    beam(b,shaft(h+.046),shaft(h+.104),.157,'#deae6b',.151,8)
   }
   for(let h of [4.683,2.393])beam(b,shaft(h-.105),shaft(h+.086),.167,vermilion,.168,8)
   for(let h=tip-.26;h>root+.38;h-=.362){
    const eye=lip(s,6.232,h)
    jewel(b,...eye,.032,.051,.049,iron,6,4)
   }
   if((n===5?i===2:i%4===1)){
    const arc=(u,v)=>lip(s+v*.137,d-u*.93,root+.024-(root+.014)*u*u)
    feed.panel(arc,6,12,.731,1.276,'#e7f8cc',1)
    feed.beads((u,r)=>arc(1,u*2-1),27,.413)
    feed.panel((u,v)=>lip(s+.147*v,d+.34*(1-u),7.351+u*(tip-7.351)),5,12,.67,.893,'#e9e4d0',0)
   }
  }
  for(let d of [a,l]){
   const pos=lane(t,d,5.99,4.832)
   b.pole(pos.x,pos.z,pos.y-.781,.762,.017,tea,.023,6)
   b.lantern(pos.x,pos.y-1.12,pos.z,'#ffc657',.776)
  }
 }
 // Brackets and pipes occupy a dedicated dry recess, clear of the racing
 // line and of the nearest barrier lighting at both ends.
 piece(o,'springPipes',b=>{
  tubes(b,3405.16,5,.615,1)
  tubes(b,3497.35,9,.426,2)
  tubes(b,3557.44,7,.517,7)
 })
 feed.seal()
 const q=lane(t,3382.83,6.998,-.087)
 inscription(o,q,'听泉',1,3.641,5.779,'#eec880','泉',.844,'#546960')
 const z=lane(t,3582.217,7.012,-.537)
 inscription(o,z,'飞白',1,3.163,5.048,'#eed5aa','山',.981,'#34524c')
 // Slender mineral pendants and moss behind the falls. Only the tops
 // touch the ceiling; undersides stay above the tallest aerial trail.
 piece(o,'shellPoints',b=>{
  for(let s=3387;s<3578;s+=.567+R()*3.927){
   if(s>3454&&s<3481)continue
   let x=2.684+R()*2.641
   for(let i=0;i<6;i++){
    let k=R()-.5,y=6.147+1.276*R(),h=s+k*2.231
    const q=locate(t,h,x+k,y)
    const pivot=locate(t,h+.217,x-.317,7.851)
    let w=.107+R()*.417
    const c=i%4===0?'#475540':i%4===1?'#6a8765':i%4===2?'#446466':'#31565a'
    beam(b,locate(t,h+.31,x-.06,9.527),pivot,w*1.864,c,w,6,skin.rock)
    beam(b,pivot,q,w,c,.009,6,skin.rock)
   }
  }
 },o.wetStone)
}


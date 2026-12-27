// 青螺铜眼与白浪。实线只覆盖压舱处，流向由开舱后沿板缝游走的双鱼提示。
import {PI,TAU} from '../util.js'
import {rng,smooth,mix} from '../data.js'
import {hatches,tide,crestAlive,wetTime} from '../paths/hold.js'
import {leaf,groundInk,path} from './inkmarks.js'
import {spot,arcPen,pen} from '../wash/nib.js'
const {sin,cos,min}=Math
const sea='#28566b',ink='#052531',salt='#fffde1',bronze='#c57a22',gilt='#ffcf64',milk='#fff5bf',ivory='#ddffff',lime='#6fefd5',night='#053f4d'
const sides=[-1,1]
function fish(g,x,y,r,a,col,tip){
 g.save()
 g.translate(x,y);g.rotate(a);g.scale(r,r)
 const arm=(points,c=col,alpha=1)=>pen(g,points,c,930,6,alpha,.982)
 arm([[14,-64,1],[-5,-45,33],[-13,-5,64],[4,34,29],[6,65,8],[43,100,.11]],ink)
 arm([[11,-61,.1],[-2,-48,28],[-10,-8,54],[3,31,22],[5,66,6],[44,102,.3]])
 arm([[6,58,9],[-3,53,9],[-39,87,25],[-68,89,.061]],col,.94)
 arm([[6,58,8],[14,82,21],[39,96,.1]],tip,.841)
 arm([[6,-48,3],[14,-19,8],[4,10,5],[7,34,.03]],tip)
 arm([[8,-24,7],[37,-1,16],[49,19,.07]],col)
 arm([[-22,-28,14],[-40,-11,7],[-60,-9,.08]],tip)
 spot(g,3,-40,7.687,ink,0,1)
 spot(g,4,-42,2.641,salt)
 for(let i=0;i<4;i++)arcPen(g,-8,-23+9*i,14,.223,2.824,tip,1.73,.719)
 g.restore()
}
function latch(charged){
 return leaf(g=>{
  const tone=charged?lime:gilt,shine=charged?ivory:milk
  const R=rng(1264)
  g.translate(320,496)
  let fade=g.createRadialGradient(0,0,0,0,0,310)
  fade.addColorStop(0,charged?'#0dcabbec':'#8a551eee')
  fade.addColorStop(.7,charged?'#052e45eb':'#153034ee');fade.addColorStop(1,'#11333500')
  g.fillStyle=fade;g.fillRect(-339,-339,678,678)
  g.save();g.scale(.925,1.123)
  for(let [r,c,w,from] of [[265,ink,35,-2.6],[259,tone,21,-.88],[247,shine,7,-3.67],[211,ink,18,.3],[204,shine,7,1.45],[83,tone,11,1.04],[69,shine,4,4.43]])arcPen(g,0,0,r,from,from+TAU,c,w)
  for(let j=0;j<12;j++){
   const u=TAU*j/12
   g.save();g.rotate(u)
   spot(g,0,227,10,night,0,1)
   spot(g,0,226,7,bronze,0,1)
   spot(g,-3,223,3.61,shine,0,1)
   for(let k of [0,1,2])pen(g,[[16+k*7,221,1],[32+k*7,226,5],[49+k*7,217,.61]],tone,24+j,1,.81)
   g.restore()
  }
  for(let d of [0,1]){
   g.save()
   g.rotate(d*PI+.363)
   fish(g,139,-6,1.114,.114,d?shine:tone,d?gilt:salt)
   pen(g,[[-109,-92,1],[-52,-176,21],[63,-173,12],[91,-144,.16]],d?shine:tone,1268+d,8,.85)
   arcPen(g,-6,3,125,-2.44,-1.33,shine,6)
   g.restore()
  }
  let a=23
  g.save();g.rotate(-.03)
  g.strokeStyle=tone;g.lineWidth=11;g.strokeRect(-a,-a,2*a,2*a)
  g.fillStyle=ink;g.fillRect(-17,-17,34,34)
  g.restore();g.restore()
  for(let k of sides){
   g.save();g.scale(k,1)
   const fan=[[30,327,2],[132,372,18],[203,357,22],[257,301,4],[289,208,1]]
   pen(g,fan,ink,188,7,.81);pen(g,fan.map(([x,y,w])=>[x,y-3,w*.611]),shine,198,6,.98)
   pen(g,[[0,-307,.2],[72,-371,27],[129,-391,12],[181,-383,.3]],tone,120,11,.91)
   for(let j=0;j<67;j++)spot(g,161+R()*120,(R()>.5?-1:1)*(180+R()*189),1.245+3.832*R(),R()>.61?tone:salt,1.2)
   g.restore()
  }
 },640,1024)
}
// 部分古船船眼，若隐若现地留在木板和护漆上。
function linemark(g){
 let R=rng(6437)
 g.save();g.translate(512,128)
 pen(g,[[-507,0,.33],[-233,3,40],[121,-7,64],[397,-1,36],[508,8,.07]],ink,23,23,.894)
 for(let n=0;n<3;n++)pen(g,[[-506,-17+n*16,.1],[-210,-16+n*19,n?6:18],[48,-16+n*19,12],[253,-14+n*18,n?13:19],[505,n*16-16,.16]],n===1?ivory:gilt,n*822,5,.96)
 for(let side of sides){
  for(let j=0;j<4;j++){
   const x=(j*96+76)*side
   arcPen(g,x,-13,43,-PI,0,gilt,6,.796)
   arcPen(g,x,-11,39,-PI,0,milk,5,.552)
   arcPen(g,x,18,40,-PI,0,sea,7,.706)
  }
  fish(g,392*side,-42,.612,side*.781,gilt,salt)
 }
 for(let i=0;i<137;i++)spot(g,998*R()-499,-49+73*R(),R()*3+.631,salt)
 g.restore()
}
// 一对翻过的浅色月牙给出收舵区间。两笔之间留出高速横越的余地。
function moon(g){
 g.save();g.translate(512,184)
 for(let k of sides){
  g.save();g.scale(k,1)
  for(let i=0;i<2;i++){
   let y=i*72-26
   const m=[[14,y+44,1.3],[146,y+46,14],[254,y+29,29],[372,y-22,15],[478,y-135,.21]]
   pen(g,m.map(([x,y,w])=>[x,y+4,w*1.63]),ink,165,12,.871)
   pen(g,m,i?gilt:ivory,62,11,1)
   pen(g,m.map(([x,y,w])=>[x,y-6,w*.372]),salt,186,5,.982)
  }
  arcPen(g,297,-26,49,-3.31,1.165,gilt,9)
  arcPen(g,311,-22,25,1.07,5.26,ivory,6)
  g.restore()
 }
 spot(g,0,28,19,ink,0,1)
 spot(g,0,28,13,milk,0,1)
 g.restore()
}
function tail(g){
 const R=rng(88335)
 g.save();g.translate(256,0)
 for(let j=0;j<25;j++){
  let f=(R()-.5)*332
  const q=[]
  for(let i=0;i<=21;i++){
   const t=i/21
   q.push([f+54*sin(t*TAU+j*.148)+22*sin(t*TAU*3+j*.254),i*48.76,1+sin(PI*t)**.391*(1+R()*15)])
  }
  pen(g,q,j%2?ivory:j%3?lime:sea,361+j,5,.28+R()*.49)
 }
 for(let i=0;i<128;i++){
  let x=R()*428-214,y=R()*1024
  spot(g,x,y,.55+6.4*R(),R()>.543?milk:ivory)
 }
 g.restore()
}
export function keelSigns(o){
 let bronze=latch(false),blue=latch(true)
 let disks=hatches.map(({s,x,r},i)=>{
  const a=path(o,bronze,s,x,r*2.72,16.447,.066,0,5)
  const b=path(o,blue,s,x,r*2.72,16.447,.073,0,6)
  a.material.fog=b.material.fog=false
  return {a,b,s,x}
 })
 let paint=leaf(linemark,1024,256)
 for(let [s,x,w] of [[4731,-3.17,16.48],[4858,3.7,16.334]]){
  const m=path(o,paint,s,x,w,9.861,.063,0,3)
  m.material.fog=false
 }
 const crescent=leaf(moon,1024,384)
 for(let [s,x] of [[4776,5.341],[4895,-3.91]]){
  let note=path(o,crescent,s,x,12.53,9.76,.064,0,5)
  note.material.fog=false
 }
 const thread=leaf(tail,512,1024)
 const flow=[0,1].map(i=>{
  const src=hatches[i],dst=hatches[i+1],span=dst.s-src.s
  const d=src.x<0?1:-1
  const flip=i===0?4727:4854
  const mat=groundInk(thread)
  const head={value:-2},power={value:0}
  mat.forceSinglePass=true
  const water=path(o,mat,(src.s+dst.s)*.5,v=>mix(src.x,dst.x,smooth(src.s+span*v,flip-5,dst.s-12))+.738*d*sin(v*PI*3.421),v=>6.31+.981*sin(PI*v),span,.052,0,1)
  mat.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,{head,flowClock:o.clock,flowPower:power})
   sh.fragmentShader='uniform float head,flowClock,flowPower;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    vec2 q=vMapUv;
    float e=head-q.y;
    if(e<0.)discard;
    float crest=exp(-17.*e);
    float flow=.5+.5*sin((q.y*173.63-2.8*flowClock)+q.x*7.5);
    vec4 water=texture2D(map,vec2(q.x,fract(7.3*q.y-.672*flowClock)));
    float gate=smoothstep(.02,.08,q.y)*(1.-smoothstep(.923,1.,q.y));
    float foam=1.-smoothstep(.26,.51,abs(q.x-.5));
    vec3 col=mix(vec3(.038,.43,.57),water.rgb,.271+.68*water.a);
    col+=vec3(.845,.873,.331)*crest;
    diffuseColor*=vec4(col,gate*flowPower*foam*min(1.,.161+.863*water.a+.317*crest+.056*flow));
   `)
  }
  mat.customProgramCacheKey=()=>'hull-wash'
  let fishMap=leaf(g=>{fish(g,119,204,1.864,-.153,gilt,ivory);fish(g,259,327,1.371,.043,ivory,sea)},384,512)
  // 不转向的余地始终留在中线。细尾墨鱼提示前段起漂时机，金环才是借力落点。
  const pool=path(o,fishMap,flip-13,src.x,5.164,19.84,.068,0,5)
  return (r,s,fx)=>{
   const t=r.t-waveStart(r,i)-tide.wait,age=wetTime(r.works.bilge,i,r.t)
   const on=fx&&s<src.s+span+20&&s>src.s-131&&age<tide.stay+.25&&t>0
   water.visible=on
   pool.visible=s<flip+34&&s>flip-129
   if(on){
    head.value=min(2.,t*tide.rate/span)
    power.value=.973*(1-smooth(age,tide.stay-.174,tide.stay+.25))
   }
  }
 })
 return (r,s,fx)=>{
  const u=r.works.bilge
  for(let j=0;j<3;j++){
   const {a,b}=disks[j]
   const alive=j>0&&crestAlive(u,j-1,r.t)
   const eye=alive?b:a
   b.visible=alive;a.visible=!alive
   eye.material.opacity=(j===2&&!alive?.516:1)*(.92+.08*cos(3*r.t))
   eye.material.color.setScalar(alive?1.346:j===2?1.07:1.127)
   eye.visible=s>disks[j].s-182&&s<disks[j].s+34
  }
  for(let animate of flow)animate(r,s,fx)
 }
}
function waveStart(r,i){return r.works.bilge?.[i]?.t??1e7}

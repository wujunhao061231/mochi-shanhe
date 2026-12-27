// 三兔共耳。落在地上的窄金线只提示换向时机，沿线并无吸附或指定车道。
// 一道金钩、一道青钩、一道朱钩顺次收锋。双白弧之后留出整段花窗投影。
import * as T from 'three'
import {followSilks} from './hareSilks.js'
import {PI,TAU} from '../util.js'
import {leaf,groundInk,path,ruyi,press} from './inkmarks.js'
import {pen,spot} from '../wash/nib.js'
import {mix,smooth,rng,mod,clamp} from '../data.js'
const {sin,cos,min,max,abs}=Math
const milk='#fffada',ink='#29202a',gold='#ffd16c',lake='#17434a'
const dyes=[
 ['#713216','#fca818','#fff28c'],
 ['#11403b','#10ac93','#afffda'],
 ['#7d1727','#e8391e','#ffc590']
]
const pair=[-1,1]
function turn(g,dye,side,i){
 const [clay,paint,honey]=dye
 const R=rng(321+i)
 g.save();g.translate(512,216);g.scale(side,1)
 // 金箔钩边，铺一笔石青或赭红，笔腹里画出两只细耳。
 const line=[[-496,105,.12],[-324,86,19],[-91,41,58],[117,-14,89],[315,-68,67],[473,-112,.31]]
 press(g,line,clay,49+i,3.07)
 pen(g,line.map(([x,y,r])=>[x,y,r*.813]),paint,27+i,13,.97)
 for(let z of pair){
  const m=line.map(([x,y,r])=>[x,y+.41*r*z,max(.2,r*.127)])
  pen(g,m,milk,168+i+z,11,.954)
 }
 for(let z of [0,1]){
  const k=z===1?.85:1
  g.save();g.translate(390-181*z,-72+43*z);g.scale(k,k)
  let p=[[-195,-95,.22],[-147,-82,27],[-75,-58,39],[-2,-22,50],[33,-16,41],[-6,38,45],[-75,115,32],[-156,150,.09]]
  press(g,p,clay,113+z,1.69)
  pen(g,p.map(([x,y,w])=>[x,y,w*.827]),honey,471,10,.99)
  pen(g,p.map(([x,y,w])=>[x+3,y-2,w*.56]),milk,989,10,.93)
  g.restore()
 }
 g.translate(-83,36)
 let p=[[93,-29,.01],[-45,20,19],[-134,26,18],[-238,18,.32]]
 for(let j of [0,1]){
  g.save();g.rotate(j?-.171:.368)
  press(g,p,j?gold:honey,14+j,1.292)
  pen(g,p.map(([x,y,w])=>[x,y,w*.537]),milk,176+j,7,.97)
  g.restore()
 }
 for(let j=0;j<8;j++){g.rotate(PI*.25);spot(g,0,-41,21,gold,PI*.5,.331)}
 spot(g,0,0,32,ink,0,1);spot(g,0,0,25,milk,0,1);spot(g,0,0,17,paint,0,1)
 for(let j=0;j<91;j++){
  const x=R()*619-282,y=-x*.241+R()*152-73
  spot(g,x,y,R()**2*5+.57,j%3?milk:honey,-.71,.417)
 }
 g.restore()
}
function rest(g,w,h){
 g.translate(w*.5,h*.5)
 for(let side of pair){
  g.save();g.scale(side,1)
  for(let k=0;k<2;k++){
   const y=49-88*k
   const a=[[5,y+29,1],[120,y+18,26],[263,y-29,36],[399,y-61,24],[498,y-107,.1]]
   press(g,a,k?lake:ink,802+k,2.486)
   pen(g,a.map(([x,y,r])=>[x,y,r*.862]),milk,913+k,13,1)
   pen(g,a.map(([x,y,r])=>[x,y+.71*r,r*.309]),gold,721+k,11,.97)
  }
  ruyi(g,138,28,1.141,lake,-.199)
  ruyi(g,142,25,1.042,milk,-.199)
  g.restore()
 }
}
function vein(g,i){
 const R=rng(8164+i),[shade,flesh,honey]=dyes[i]
 const node=(f,j)=>[128+12*sin(11.35*f)+j*(36+28*cos(f*9)),f*1536,(j?11:31)*sin(PI*f)**.78+.2]
 for(let j of [-1,1,0]){
  const line=Array.from({length:27},(_,k)=>node(k/26,j))
  pen(g,line.map(([x,y,r])=>[x,y,r*2.13]),shade,299-j,11,j?.53:.87,5.31)
  pen(g,line,j?honey:flesh,217+j,13,.972)
  pen(g,line.map(([x,y,r])=>[x+8,y,r*.32]),milk,157+j,7,.98)
 }
 // 三个不同的莲瓣结，笔隙间留出石路原纹。
 for(let n=0;n<3;n++){
  g.save()
  g.translate(122,349+n*387)
  for(let k=0;k<8;k++){
   g.rotate(PI*.25)
   spot(g,0,-43,29,shade,PI*.5,.366);spot(g,0,-43,21,honey,PI*.5,.29)
  }
  spot(g,0,0,25,flesh,0,1);spot(g,0,0,14,milk,0,1)
  g.restore()
 }
 for(let j=0;j<193;j++){
  const f=R()
  spot(g,128+(R()-.5)*235,f*1496+20,.3+R()**3*11*sin(PI*f),j%3?milk:honey,.52*PI,.4+R()*.378)
 }
}
function leadInk(o,row,i){
 const [s,end,x,y,side]=row
 const hook=path(o,leaf(g=>turn(g,dyes[i],side,i),1024,384),s,x,13.661,16.134,.048,0,5)
 const mat=groundInk(leaf(g=>vein(g,i),256,1536),.72)
 mat.fog=false
 const held=new T.Vector4(0,0,0,0)
 mat.onBeforeCompile=sh=>{
  sh.uniforms.inkPulse={value:held}
  sh.fragmentShader='uniform vec4 inkPulse;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   vec4 tone=texture2D(map,p);
   float f=fract(p.y*2.41-inkPulse.x*.928+sin(22.*p.y+p.x*7.)*.026);
   float light=pow(max(0.,1.-f),8.)*.431*inkPulse.y;
   float wash=(1.-smoothstep(.01,.253,abs(p.y-inkPulse.z)))*inkPulse.w;
   tone.rgb+=vec3(1.,.765,.507)*(light+wash);
   tone.a*=.788+.209*inkPulse.y;
   diffuseColor*=tone;
  `)
 }
 mat.customProgramCacheKey=()=> 'threeHaresVein'
 const ax=f=>mix(x,y,f+.147*(f*f*(3-2*f)-f))
 const road=path(o,mat,(s+end)*.5,ax,4.107,end-s,.04,0,3)
 hook.material.fog=false
 return (r,at,soft,b)=>{
  const fresh=b?.marks[i],d=s-at
  const lit=smooth(d,-25,6)*(1-smooth(d,35,97)),fade=b?.missed?.44:1
  const z=fresh?r.t-fresh.t:7,blink=fresh?1-smooth(z,.19,.68):0
  const a=soft?0:lit
  hook.material.opacity=(.901+lit*.099)*fade
  hook.material.color.setRGB(1+.284*a,1+.241*a,1+.173*a)
  held.set(soft?0:r.t,soft?0:fade,(at-s+(fresh?z*38:0))/(end-s),soft?0:blink)
  mat.opacity=fade*(.712+.246*lit)
  road.visible=hook.visible=d<291&&at<end+34
 }
}
const row=[[9067,9121,4.821,-7.48,-1],[9121,9176,-7.48,6.71,1],[9176,9224,6.71,-4.92,-1]]
export function lotusChase(o){
 const run=followSilks(o)
 const lines=row.map((q,i)=>leadInk(o,q,i))
 const bow=leaf(rest,1024,384)
 const exit=path(o,bow,9224,-3.67,15.374,11.61,.051,0,7)
 const nib=path(o,leaf(g=>turn(g,dyes[1],-1,0),1024,384),9373,1.926,11.741,10.77,.051,0,6)
 const fore=path(o,bow,9414,-5.03,12.482,8.617,.051,0,6)
 nib.material.opacity=.704;fore.material.opacity=.743
 return (r,eye,prefs)=>{
  if(!r)return
  const a=r.me,s=mod(a.s,o.t.L),log=a.roadArt
  const b=log?.lap===Math.floor(a.s/o.t.L)?log.chase:null,soft=prefs?.fx===false
  run(r,s,b,prefs?.camera>=2,!soft)
  for(const line of lines)line(r,s,soft,b)
  const bright=b?.count===3&&!soft?1-smooth(r.t-b.t,.084,.852):0
  exit.material.color.setRGB(1+bright*.41,1+bright*.414,1+bright*.297)
  exit.visible=s>9023&&s<9268;nib.visible=fore.visible=s>9221&&s<9471
 }
}

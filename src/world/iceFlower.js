import * as T from 'three'
import {PI,TAU} from '../util.js'
import {mod,smooth,rng} from '../data.js'
import {fissure,floes,span,grace} from '../glassPass.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {path,groundInk,leaf,gilt,cream,press,wake} from './inkmarks.js'
import {skin} from '../craft.js'
import {buildPart} from './movingPart.js'
import {beam,jewel} from './toolkit.js'
const {min,max,abs,sin,cos}=Math
const cyan='#95e0eb',black='#10283b',blue='#2c7488',white='#edfffe'

function bud(g){
 g.save()
 for(let i=0;i<6;i++){
  g.rotate(PI/3)
  let rib=[[0,-2,30],[0,-101,21],[0,-182,.32]]
  press(g,rib,white,47,1.31)
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   for(let y of [68,108])pen(g,[[1,-y+5,25],[26,-y-21,15],[44,-y-53,2]],y<100?cyan:white,43,5,1)
   pen(g,[[0,-67,1],[15,-52,11],[45,-48,13],[49,-26,5]],cream,23,5,1)
   pen(g,[[0,-157,.3],[15,-151,8],[24,-166,.5]],gilt,53,4,1)
   g.restore()
  }
  pen(g,[[0,-32,11],[0,-94,6],[0,-144,.1]],cream,404,7,.94)
  spot(g,0,-188,10,white,-PI/2,.557)
  arcPen(g,0,0,186,-1.52,-.691,cream,5.7)
  arcPen(g,0,0,197,-1.313,-.54,cyan,3.567)
 }
 g.restore()
 spot(g,0,0,39,blue,0,1)
 spot(g,0,0,32,gilt,0,1)
 spot(g,0,0,26,cream,0,1)
}
function hoarfrost(crack){
 return leaf((g,w,h)=>{
  const R=rng(crack?4354:8271)
  g.translate(w*.5,h*.5);g.scale(1,1.42)
  g.beginPath()
  for(let i=0;i<10;i++){
   let t=i*PI*.2
   g.lineTo(217*cos(.314+t),240*sin(.314+t))
  }
  g.closePath()
  const glass=g.createRadialGradient(0,-36,0,0,0,226)
  glass.addColorStop(0,crack?'#142239f3':'#076378ea')
  glass.addColorStop(.716,crack?'#254056f1':'#2299a9ca')
  glass.addColorStop(1,crack?'#93a5bb89':'#afe8f4a1')
  g.fillStyle=glass;g.fill()
  g.strokeStyle=cyan;g.lineWidth=2;g.stroke()
  for(let j=0;j<215;j++){
   const x=404*R()-202,y=(R()-.5)*446
   g.globalAlpha=.082+.23*R()
   pen(g,[[x-34,y,.23],[x-5,y-13,12*R()],[x+31,y-27,.8]],white,j+1,0,.72,7)
  }
  g.globalAlpha=1
  for(let k of [-1,1]){
   g.save();g.scale(k,k)
   pen(g,[[213,261,.14],[224,143,5],[217,22,8],[220,-106,.81]],crack?cyan:white,121,10,.92)
   pen(g,[[-201,237,.12],[-39,261,7],[158,234,.81]],crack?cyan:gilt,31,5,.88)
   for(let j=0;j<63;j++){
    let x=(R()-.5)*417,y=R()*87+191
    pen(g,[[x,y,3.41*R()+.56],[x-3,y+44*R(),.1]],white,43+j,2,.433)
   }
   g.restore()
  }
  if(!crack){bud(g);return}
  // 枝杈有内壁、透光的斜面和受光的上沿。三者共用同一组断点。
  function cleave(x,y,r,t,m,depth){
   let a=[[x,y,r]]
   for(let i=1;i<=m;i++){
    let dir=t+(R()-.5)*1.69
    let d=11+R()*22
    x+=cos(dir)*d;y+=sin(dir)*d
    a.push([x,y,r*(1-i/m)**.75+.31])
    if(depth&&i%3===2)cleave(x,y,r*.46,t+(R()>.5?-1:1)*(.775+R()),4+R()*3|0,depth-1)
    if(abs(x)>221||abs(y)>244)break
   }
   for(let [dx,dy,k,col] of [[-1,-1,1.68,'#90bdcd'],[2.1,3.6,1.41,'#edfbff'],[0,0,1,'#071323']]){
    g.beginPath()
    for(let d of [-1,1]){
     for(let j=0;j<a.length;j++){
      let [X,Y,W]=a[d>0?j:a.length-j-1]
      g.lineTo(X+dx+d*k*W*sin(t)*.55,Y+dy-d*k*W*cos(t)*.55)
     }
    }
    g.fillStyle=col;g.fill()
   }
  }
  for(let i=0;i<8;i++)cleave(-21,7,14+R()*19,PI*.25*i+.113*R(),14,2)
  for(let i=0;i<88;i++)spot(g,246*(R()-.5),224*(R()-.5),R()*6.71,white,PI*R(),.4)
 },464,864)
}
// 烽台两侧的六棱石灯。雪盖、铜斗、冰挂分层建造。
function sentry(b){
 b.pole(0,0,-1.678,2.679,.827,black,.511,6,skin.brick)
 for(let [y,h,r,d,c] of [[.69,.27,.598,.714,blue],[.957,.18,.716,.407,cyan],[1.12,.988,.376,.308,black],[1.281,.096,.411,.411,gilt],[1.932,.144,.41,.439,gilt],[2.061,.211,.419,.744,black],[2.268,.072,.73,.631,gilt],[2.298,.848,.463,.461,cyan],[3.13,.179,.673,.811,black],[3.294,.451,.853,.267,white],[3.73,.096,.311,.271,gilt]])b.pole(0,0,y,h,r,c,d,6)
 jewel(b,0,3.977,0,.17,.192,.17,white)
 let R=rng(439)
 for(let j=0;j<6;j++){
  let x=sin(j*PI/3),z=cos(j*PI/3)
  b.pole(x*.519,z*.519,2.272,.931,.054,black,.062,6)
  for(let k of [-1,1]){
   let u=.764*x+.118*k*z,v=.764*z-.118*k*x
   beam(b,[u,3.244,v],[u,3.113-R()*.487,v],.063,cyan,.005,5)
  }
  let u=sin((j+.5)*PI/3)*.422,v=cos((j+.5)*PI/3)*.422
  jewel(b,u,2.729,v,.048,.189,.053,cream,5,3)
 }
}
function pane(o,images,p,i,j){
 let x=span*(j-1)
 const shader=groundInk(images[0])
 let mat={value:0},strike={value:0}
 shader.forceSinglePass=true
 shader.onBeforeCompile=g=>{
  g.uniforms.scar={value:images[1]}
  g.uniforms.cool=mat
  g.uniforms.rings=strike
  g.fragmentShader='uniform float cool;uniform float rings;uniform sampler2D scar;\n'+g.fragmentShader.replace('#include <map_fragment>',`
   vec4 a=texture2D(map,vMapUv);
   vec4 b=texture2D(scar,vMapUv);
   float r=length(vMapUv-.5);
   float pulse=1.-smoothstep(.0,.16,abs(r-rings));
   float spread=1.-smoothstep(rings-.11,rings+.11,r);
   vec4 f=mix(a,b,cool*spread);
   f.rgb+=vec3(.53,.74,.95)*pulse;
   diffuseColor*=f;
  `)
 }
 let plate=path(o,shader,p,x,span,26.71,.059)
 return (r,show)=>{
  plate.visible=show
  if(!show)return
  let pool=r.works.frost
  let age=r.t-(pool?.[i*3+j]??-19)
  mat.value=fissure(pool,r.t+max(0,grace+.09-age),i,j)
  strike.value=min(1.21,age*1.59)
  if(fissure(null,0,i,j)===1)strike.value=1.21
 }
}
export function snowMirrors(o){
 const images=[hoarfrost(0),hoarfrost(1)],update=[]
 let tower=buildPart(o,'iceWatch',sentry)
 for(let [i,s] of floes.entries()){
  for(let j=0;j<3;j++)update.push(pane(o,images,s,i,j))
  for(let k of [-1,1]){
   let p=o.t.sample(s+3.991,k*(o.t.sample(s+3.991).width+1.104),.013)
   o.at(tower,p,-p.heading,1)
  }
 }
 let snow=wake(o,white,84),ice=wake(o,cyan,62)
 return r=>{
  let s=mod(r.me.s,o.t.L)
  let near=s>2149&&s<2856
  for(let fn of update)fn(r,near)
  const msg=r.me.roadArt?.signal,d=msg?.key==='frost'?r.t-msg.t:14
  snow(r,d,msg?.stage==='crunch'?.493:msg?.stage==='clear'?1.06:.731)
  ice(r,msg?.stage==='star'?14:d,.86)
 }
}

import * as T from 'three'
import {PI,TAU,geom,basic,canvas,texture} from '../util.js'
import {rng} from '../data.js'
import {skin} from '../craft.js'
import {buildPart} from './movingPart.js'
import {songPaint as p} from './royalTile.js'
import {beam,carved,jewel} from './toolkit.js'
const {sin,cos,max,min,pow,abs}=Math
const {wood,red,rim,mint,sun,ink,ebony,gold}=p

function goldenCloth(variant){
 const c=canvas(768,448),R=rng(2466+variant)
 const base=['#8e160f','#0f4c52','#b94814'][variant]
 const wash=['#d33f1c','#167c78','#f89331'][variant]
 let a=c.createLinearGradient(51,0,452,481)
 a.addColorStop(0,base);a.addColorStop(.597,wash);a.addColorStop(1,base)
 c.fillStyle=a;c.fillRect(0,0,768,448)
 for(let side of [-1,1]){
  c.save();c.translate(0,side>0?448:0);c.scale(1,-side)
  c.fillStyle=base;c.fillRect(0,0,768,59)
  for(let d of [5,12,54,63]){
   c.fillStyle=d<9?'#672316':rim
   c.fillRect(0,d,768,d===54?6:3)
  }
  c.beginPath()
  for(let x=0;x<=766;x+=52){
   c.moveTo(x,35);c.lineTo(x+25,19);c.lineTo(x+50,35);c.lineTo(x+25,49);c.closePath()
   c.moveTo(x+25,21);c.lineTo(x+25,49)
  }
  c.strokeStyle=gold;c.lineWidth=2.711;c.stroke()
  c.restore()
 }
 for(let i=0;i<2;i++){
  let k=i?1:-1
  c.save();c.translate(235,224);c.scale(k,k)
  for(let j=0;j<8;j++){
   c.rotate(PI/8)
   c.beginPath()
   c.moveTo(0,-22);c.bezierCurveTo(-15,-52,-31,-82,0,-122)
   c.bezierCurveTo(24,-91,25,-56,0,-22);c.closePath()
   c.fillStyle=j%2?'#fcda73':'#e9a544';c.fill()
   c.beginPath();c.moveTo(0,-41);c.quadraticCurveTo(-11,-71,0,-101);c.quadraticCurveTo(9,-71,0,-41)
   c.fillStyle=base;c.fill()
  }
  c.restore()
 }
 for(let [x,y,r] of [[235,224,18],[235,224,131],[235,224,139]]){
  c.beginPath();c.arc(x,y,r,0,TAU)
  if(r===18){c.fillStyle=sun;c.fill()}else{c.strokeStyle=gold;c.lineWidth=r>132?3:6;c.stroke()}
 }
 for(let k of [1,-1]){
  c.save();c.translate(370,227);c.scale(1,k)
  c.beginPath();c.moveTo(-8,-54);c.bezierCurveTo(187,12,158,-161,328,-102)
  c.bezierCurveTo(129,-128,150,60,-8,-54);c.fillStyle=gold;c.fill()
  c.beginPath();c.moveTo(61,-78);c.bezierCurveTo(97,-166,21,-154,11,-129)
  c.bezierCurveTo(0,-104,39,-89,36,-116)
  c.bezierCurveTo(18,-110,38,-137,52,-117);c.bezierCurveTo(67,-95,31,-72,0,-71)
  c.bezierCurveTo(9,-62,47,-63,61,-78);c.fill()
  c.restore()
 }
 for(let j=0;j<8861;j++){
  c.fillStyle=j%2?'#ffe1c417':'#62130215'
  c.fillRect(R()*768,R()*448,R()*14,R()*2)
 }
 return texture(c.canvas)
}
function silkTriad(o,variant){
 const key='guardPennant'+variant
 if(o.model[key])return o.model[key]
 let xyz=[],uv=[],indices=[]
 for(let group=0;group<3;group++){
  const stream=group>0,n=stream?29:34,m=stream?3:16
  let start=xyz.length/3
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   const u=i/n,v=j/m
   let k=group===1?1:-1
   let left=1-pow(1-abs(2*v-1),.8)
   let d=stream?8.32-(k+1)*.349:4.812+2.043*left*left
   let y=stream?1.757*k+.241*(v-.5):3.047*(v-.5)
   let L=d*u
   xyz.push(.081+L,y,0)
   uv.push(stream?u*.68:u,stream?.021+v*.12:v)
   if(i*j){
    let r=start+i*(m+1)+j
    indices.push(r-m-2,r-1,r,r-m-2,r,r-m-1)
   }
  }
 }
 const material=basic('#fff',{side:T.DoubleSide,map:goldenCloth(variant)})
 material.onBeforeCompile=shader=>{
  shader.uniforms.evening=o.clock
  shader.vertexShader='uniform float evening;varying float thread;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 root=instanceMatrix[3].xyz;
   float offset=dot(root.xz,vec2(.0573,.088));
   float d=max(.0,position.x-.106);
   float tip=smoothstep(.0,6.27,d);
   float phase=offset+evening*3.941-d*1.655-.172*position.y;
   float crosswind=.721*sin(evening*.791+offset*.611);
   float flap=sin(phase+.468*sin(d*3.76+offset-evening*5.31));
   float stress=smoothstep(.0,1.49,d);
   transformed.x-=stress*(.1*d+.106*sin(phase));
   transformed.z+=stress*(.083*d+.23)*flap+.07*crosswind*d;
   transformed.y+=tip*(.318*sin(phase*.617)-.551)+.071*d*crosswind;
   thread=.819+.137*cos(phase-1.293)+.142*sin(phase*2.029)+.027*cos(43.*position.y);
  `)
  shader.fragmentShader='varying float thread;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   diffuseColor.rgb*=thread;
  `)
 }
 material.customProgramCacheKey=()=>'gate_silk'
 const part=o.pack.asset(geom(xyz,indices,uv),material)
 part.geo.boundingSphere.radius+=1.169
 if(__DEV__)part.tag=key
 return o.model[key]=part
}
function vane(b){
 b.clad(skin.wall,0,-.396,0,.984,.986,1.048,p.stone)
 b.prism(0,.517,0,1.143,.106,1.116,p.stoneLip)
 b.pole(0,0,.61,.419,.469,p.rock,.283,8)
 b.pole(0,0,.811,7.453,.181,wood,.107,10,skin.wood)
 for(let y of [1.163,1.39,4.119,4.302,7.736,8.072]){
  b.pole(0,0,y,.144,.173,y>7?red:ebony,.178,8)
  b.pole(0,0,y+.131,.034,.192,gold,.194,9)
 }
 jewel(b,0,8.217,0,.241,.279,.244,rim,9,5)
 b.pole(0,0,8.467,.617,.117,gold,.011,8)
 for(let k of [1,-1]){
  carved(b,[[0,7.989,0,.033],[.366*k,8.263,0,.076],[.257*k,8.636,0,.026]],rim,.058,5,3)
 }
}
export function festivalPole(o,pole,wind,variant=0,scale=1){
 let mast=buildPart(o,'vane',vane)
 o.at(mast,pole,wind,scale)
 const q={...pole,y:pole.y+scale*6.027}
 o.at(silkTriad(o,variant),q,wind,scale)
}


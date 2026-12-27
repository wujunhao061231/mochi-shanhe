import * as T from 'three'
import {canvas,texture,basic,TAU,PI} from '../util.js'
import {rng,mix} from '../data.js'
import {piece} from './fabrication.js'
import {beam,chain} from './toolkit.js'
const {sin,cos}=Math
const ink='#281e1c',verm='#b72d19',gold='#f4bd5d',tan='#9c5226',paper='#f4d39b',night='#173333'
function birdSilk(blue){
 const c=canvas(1280,640),R=rng(634527)
 const brush=(d,color,w=0)=>{
  let p=new Path2D(d)
  if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke(p)}
  else{c.fillStyle=color;c.fill(p)}
 }
 const el=(x,y,a,b,fill,r=0)=>{
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fill()
 }
 const vermilion=blue?'#116156':'#b83217'
 const coal=blue?'#0b2b31':ink
 const flame=blue?'#58a087':'#e26727'
 const jade=blue?'#a63e1d':'#13635b'
 const cheek=blue?'#ffb141':'#e4b862'
 c.save();c.translate(640,0)
 c.lineJoin='round';c.lineCap='round'
 // The feather roots follow a pair of concentric arcs. A narrow ink
 // edge and the transverse vein are left intact under the paper wash.
 for(let k of [-1,1]){
  c.save();c.scale(k,1)
  let feathers=[
   [17,383,116,598,31,-.37],[46,348,151,563,30,-.388],[56,327,191,543,32,-.45],
   [74,316,254,521,37,-.566],[79,298,316,497,41,-.581],[106,282,387,464,42,-.684],
   [138,257,455,419,43,-.714],[181,236,519,366,41,-.759],[212,221,565,302,39,-.992],
   [271,199,606,234,38,-.924],[301,183,629,156,41,-1.09],[296,181,622,76,42,-1.151],
   [242,191,581,9,46,-1.272]
  ]
  for(let i=0;i<feathers.length;i++){
   let [x,y,X,Y,w]=feathers[i],len=Math.hypot(X-x,Y-y)
   c.save();c.translate(x,y);c.rotate(Math.atan2(Y-y,X-x))
   c.scale(len/200,w/27)
   let outer='M0 -17 Q86 -38 174 -13 L200 0 Q177 16 152 19 Q42 36 0 16 Z'
   brush(outer,coal);brush(outer,ink,3.8)
   brush('M6 -14 Q89 -28 181 -4 Q131 4 18 11Z',i%3===0?cheek:flame)
   brush('M13 14 Q134 17 166 5 Q90 32 13 14',paper)
   brush('M11 2 Q89 -2 195 .4',gold,1.84)
   brush('M121 -1 Q150 -19 167 -5 Q146 12 121 -1',coal)
   el(144,-3,9,6,i%2===0?jade:gold);el(145,-4,3,2,paper)
   c.restore()
  }
  const cap='M41 174 C138 108 238 80 343 88 Q451 91 574 16 Q553 123 426 179 Q337 235 292 331 Q251 388 176 378 L67 438 Q38 366 41 174Z'
  brush(cap,vermilion);brush(cap,coal,13)
  brush('M66 186 C204 89 292 123 380 113 Q488 96 552 43 Q528 115 415 146 Q241 184 173 309 Q145 338 94 341Z',coal)
  brush('M47 176 C155 93 278 96 361 100 Q490 91 566 28',gold,6)
  for(let i=0;i<7;i++){
   let x=125+i*41.4,y=160-i*6.3+17*cos(.623*i)
   c.save();c.translate(x,y);c.rotate(-i*.069)
   brush('M0 0Q31 -31 81 -26 Q63 -3 13 2Z',i%2===0?paper:flame)
   c.restore()
  }
  brush('M78 323 Q157 334 195 271 Q271 185 339 178 Q245 215 236 291 Q219 373 160 352 Q124 342 91 378',paper)
  brush('M96 342 C165 328 196 286 203 259 C214 214 142 219 154 265 C161 288 188 273 174 253',gold,10)
  brush('M233 333 Q314 276 367 173 Q356 238 327 285 Q300 322 233 333',jade)
  brush('M238 341 Q309 323 342 264',gold,5)
  for(let j=0;j<6;j++)el(122+j*32,365-44*sin(PI*j/5),6,6,paper)
  let tail='M0 355 Q121 453 141 603 Q112 604 77 574 Q78 607 36 620 L0 631Z'
  brush(tail,coal);brush(tail,ink,6)
  brush('M14 392 Q112 500 127 586 Q38 518 14 392',flame)
  brush('M12 452 Q74 544 58 589 Q22 576 12 452',gold)
  c.restore()
 }
 el(0,321,101,187,ink);el(0,325,84,161,vermilion)
 for(let i=0;i<6;i++){
  c.save();c.translate(0,287+i*25);c.scale(1-i*.106,1)
  brush('M-81 7 Q0 82 81 7 Q21 41 0 20 Q-19 43 -81 7',i%2?paper:gold)
  c.restore()
 }
 el(0,197,94,111,ink);el(0,195,81,93,flame)
 for(let k of [-1,1]){
  c.save();c.scale(k,1)
  brush('M8 203 C17 120 117 115 124 36 Q145 156 85 209 Q66 247 26 240Z',coal)
  brush('M21 175 Q35 137 89 114 Q120 92 126 69 Q114 137 21 175',gold)
  el(53,182,33,31,paper);el(53,182,26,26,jade);el(48,188,19,20,ink);el(41,181,6,6,'#fff2bd')
  brush('M25 224 Q56 257 102 203 Q95 270 36 251Z',paper)
  c.restore()
 }
 brush('M0 188 Q40 211 18 260 L0 297 L-17 260 Q-38 221 0 188Z',gold)
 brush('M0 194 Q-24 204 -23 236 L0 282Z',tan)
 c.restore()
 c.globalCompositeOperation='source-atop'
 for(let i=0;i<31029;i++){
  c.fillStyle=R()<.439?'#51192124':'#ffe49624'
  c.fillRect(R()*1280,R()*640,.24+R()**4*19,.227+R()*2.16)
 }
 return texture(c.canvas,false,8)
}

function silk(o,blue){
 let mat=basic('#fff',{map:birdSilk(blue),side:T.DoubleSide,alphaTest:.51,alphaToCoverage:true})
 let geo=new T.PlaneGeometry(30,15,48,24)
 let item=o.pack.asset(geo,mat)
 if(__DEV__)item.tag='soaringBird'
 mat.onBeforeCompile=sh=>{
  sh.uniforms.epoch=o.raceClock
  sh.vertexShader='uniform float epoch; varying float folds;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float u=position.x/15.,v=position.y/7.5;
   float gust=epoch*1.79+instanceMatrix[3].y*.31;
   float wing=u*u,corner=wing*(1.4-.41*v);
   float ripple=sin(gust*2.74-abs(u)*6.0+v*2.67);
   transformed.z+=-wing*(2.8-.92*sin(gust+u*4.77))+.014*position.y*position.y-.578*abs(u);
   transformed.y+=corner*(1.26+.93*sin(gust+u))+.27*wing*ripple;
   transformed.x+=u*(.413*sin(gust*.744)-.366*v);
   transformed.z+=.114*sin(5.3*v+3.771*u)*sin(1.5*gust+.28*position.x);
   folds=.921+.17*cos(abs(u)*5.6+1.41*v)+.12*wing*ripple-.095*v;
  `)
  sh.fragmentShader='varying float folds;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=folds;')
 }
 mat.customProgramCacheKey=()=>'montane_fabric'
 item.reach=326
 return item
}
function streamer(o){
 let g=new T.PlaneGeometry(.976,11,4,38)
 g.translate(0,-5.5,0)
 let mat=basic('#bf3826',{side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.epoch=o.raceClock
  sh.vertexShader='uniform float epoch; varying float fold; varying vec2 stripe;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    stripe=uv;
    float k=-position.y/11.;
    float t=1.74*epoch+instanceMatrix[3].x*1.15;
    float a=11.41*k-2.86*t;
    float c=10.51*k-1.223*t;
    transformed.x+=k*(1.376*sin(c)+2.061*sin(t*.419));
    transformed.z+=k*(5.412+1.272*cos(a)+2.728*k);
    transformed.y+=k*(3.741+1.13*sin(a+.52)+.963*k);
    transformed.z+=position.x*sin(a*.739);
    fold=.78+.39*cos(a);
  `)
  sh.fragmentShader='varying float fold; varying vec2 stripe;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if (abs(stripe.x-.5)>.411 || abs(stripe.y-.071)<.027) diffuseColor.rgb=vec3(.91,.51,.134);
   diffuseColor.rgb*=fold;
  `)
 }
 mat.customProgramCacheKey=()=>'ribbon_tether'
 let set=o.pack.asset(g,mat)
 if(__DEV__)set.tag='kiteTail'
 set.reach=225
 return set
}
export function paperBirds(o){
 const {at,t}=o,wide=silk(o,true),small=silk(o,false),tails=streamer(o)
 function hang(s,x,h,m,turn,tilt,roll,to,blue=false){
  let p=t.sample(s,x)
  p.y=t.sample(s).y+h
  let rot=-p.heading+turn
  let letter=blue?wide:small
  at(letter,p,rot,m,m,m,roll,tilt)
  const mat=letter.data.at(-1).mat
  const l=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(mat)
  for(let k of [-1,1]){
   let b=l(k*2.096,-4.264,.111)
   at(tails,b,rot,m*.836,m*(blue?.443:.673),m*.934,roll+k*(blue?.547:.311),blue?.077:.21)
  }
  // A V-shaped bridle keeps the tractive point well above the car's
  // ballistic path. The main line only drops outside the rail.
  let [u,d,y]=to
  let end=t.sample(u,d)
  end.y=t.sample(u).y+y
  let joint=l(0,-2.14,2.134)
  piece(o,'string'+s,b=>{
   for(let k of [-1,1])beam(b,l(k*3.887,1.725,.11).toArray(),joint.toArray(),.022*m,ink,.026*m,4)
   let rope=Array.from({length:17},(_,i)=>{
    let f=i/16
    return [mix(joint.x,end.x,f)+.531*sin(f*PI),mix(joint.y,end.y,f)-.791*sin(f*PI),mix(joint.z,end.z,f)]
   })
   chain(b,rope,'#4d3b25',.029*m,4)
   b.pole(end.x,end.z,o.terrain.at(end.x,end.z)-.712,end.y-o.terrain.at(end.x,end.z)+1.014,.103,tan,.093,6)
   b.pole(end.x,end.z,end.y-.216,.443,.136,gold,.114,7)
  })
 }
 hang(4432,27,22.7,.541,-.34,.44,.32,[4418,14.841,5.323])
 hang(4563,2.22,24.394,1.246,-.019,.29,-.094,[4564,17.784,11.118],true)
 hang(4631,39,33.64,.867,-.28,.529,.31,[4611,14.346,7.574])
 hang(4661,-26.71,38.41,.694,.13,.316,-.147,[4649,-15.541,8.191])
}

import * as T from 'three'
import {PI,TAU,geom,texture,canvas,basic} from '../util.js'
import {rng,mod,mix,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,carved,jewel,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'
import {light,brass,teal,jade,oak,shadow,slate,verm,silver,windBell} from './starGate.js'
const {abs,sin,cos,max,min,floor,ceil}=Math
const red='#a63924',lacquer='#642532',tile='#184647',chestnut='#5e3829',wood='#422b29',ink='#212932',metal='#825545',pale='#d1c5aa',silk='#fcc164',grass='#36806e'
const pair=[-1,1]
const corner=(a,r,h)=>[r*cos(a),h,r*sin(a)]
const point=(i,r,h)=>corner((i+.5)*PI*.25,r,h)
const pt=p=>[p.x,p.y,p.z]

// Four separate paper cuts wrap continuously around the inside shade.
// Leg and tail profiles intentionally differ as on a hand-cut reel.
export function papercut(){
 const g=canvas(2048,512),R=rng(478187)
 g.lineCap='round';g.lineJoin='round'
 const ink='#591312',shadow='#842211',cut='#f5bc67',gold='#da6617'
 function d(path,c,w=0){
  const p=new Path2D(path)
  if(w){
   g.strokeStyle=c;g.lineWidth=w;g.stroke(p)
  }else{g.fillStyle=c;g.fill(p)}
 }
 function seed(x,y,r,c){
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
 }
 for(let i=0;i<4;i++){
  g.save();g.translate(i*512+1,-9+(i%2?9:0))
  // Cloud curls leave small clear apertures between galloping figures.
  d('M41 187Q69 154 97 164C113 139 139 151 134 163Q183 141 200 127Q180 150 156 159Q181 156 184 155Q158 172 125 176Q109 188 97 174Q87 171 41 187Z',gold)
  d('M109 166Q122 151 125 163Q128 169 120 169',cut,4)
  // Far limbs first. The near pair occludes the upper joints under the belly.
  let j=i%2
  d(j?'M150 294Q142 333 179 349L159 398L172 409L187 397L179 392L207 349L179 303Z':'M142 281Q121 323 102 342L47 354L31 376L62 373L66 367L123 366L174 305Z',shadow)
  d(j?'M309 272L361 301L335 376L357 391L360 364L382 319Q390 285 321 253Z':'M296 276Q302 322 345 321L407 360L433 359L414 339L402 342L359 302L334 269Z',shadow)
  d(j?'M172 250C109 193 94 284 23 232C33 254 66 269 91 259Q66 280 24 258Q70 300 115 265Q87 309 43 294C111 335 135 254 173 271Z':'M174 252C119 213 78 264 44 218Q59 245 91 240Q73 249 22 225Q55 262 95 251Q69 266 30 260Q78 298 109 275Q132 253 176 274Z',ink)
  d('M106 259Q136 233 161 255',gold,4)
  // Withers, the curve of the neck, and raised ears.
  d('M116 276C131 226 173 228 219 238Q270 250 303 225C327 201 341 164 368 155L367 133L388 149L405 128L403 158Q432 164 445 196L479 213L470 237L447 236L424 222L398 220Q375 240 371 267C370 307 345 322 316 323C289 326 246 302 210 309C167 341 103 320 116 276Z',ink)
  d('M379 154C351 118 336 170 301 145Q318 168 338 159Q320 185 302 166Q305 187 324 184Q293 201 286 178Q289 217 322 198Q310 213 292 209L300 233L339 212Z',shadow)
  d('M401 173Q432 195 425 208Q418 186 397 185Z M445 215L455 213L465 216L456 221Z M418 214Q392 218 390 195Q391 223 403 223Z',cut)
  seed(415,182,5,cut);seed(416,181,2,ink)
  d('M373 160Q384 193 403 215Q322 262 279 196',cut,4)
  d('M350 206C311 229 334 266 272 255Q309 264 329 257C345 236 339 218 350 206Z M175 251Q124 246 128 301Q144 256 175 251Z',gold)
  d(j?'M173 305Q142 354 107 352L37 401L13 404L28 380L44 383L92 332L136 294Z':'M185 288Q189 333 212 361L161 390L129 390L146 374L161 375L184 355L141 313Z',ink)
  d(j?'M322 302Q351 316 389 294L449 274L467 259L489 277L467 287L456 284L398 314L336 336L294 318Z':'M295 299Q329 303 378 258Q400 255 418 285L442 309L433 334L419 310L384 284L336 327L302 321Z',ink)
  d('M183 232L201 302Q238 322 272 291L286 232Z',shadow)
  d('M195 242L210 291Q245 308 263 284L276 238 M214 245L223 276L246 276L254 243',cut,4)
  for(let k=0;k<5;k++)seed(209+k*15,305-1.5*(k-2)**2,3,cut)
  if(i!==1){
   d('M245 159L233 117L247 100L267 107L273 123L264 147L282 180L333 202L316 210L275 202L260 186L255 215L277 228Q271 267 289 286L275 291L252 266L242 241L191 231L210 194Z',ink)
   d('M217 172Q184 155 160 178Q200 125 233 143L253 152Q226 203 176 212L133 205Q189 196 217 172Z',shadow)
   d('M220 118L231 107Q250 74 276 106L290 123Q244 113 220 118Z',ink)
   d('M220 125Q173 113 149 93Q207 107 233 105M241 164L195 194Q218 171 241 164Z',gold)
   d('M298 71L338 260',ink,6)
   d('M298 73Q271 52 224 72L121 54Q151 81 218 85L169 95Q257 112 300 91Z',shadow)
   d('M244 78L263 65L281 77L264 90Z',cut)
  }else{
   d('M223 221Q205 214 212 191Q225 211 245 202L278 193L277 220Q244 236 223 221Z',shadow)
   d('M244 205Q180 169 114 214Q185 191 229 221Z',ink)
  }
  for(let k=0;k<8;k++){
   let x=R()*291+53,y=377+R()*42
   d('M'+x+' '+y+'l'+(-R()*52-11)+' 6',gold,1.2+R()*2.7)
  }
  g.restore()
 }
 const map=texture(g.canvas,true,8)
 return map
}
function film(o,cool=false){
 const g=new T.CylinderGeometry(4.831,4.831,6.787,48,1,true)
 g.translate(0,5.52,0)
 const m=basic('#fff',{map:cool?hare():papercut(),side:T.DoubleSide})
 m.onBeforeCompile=s=>{
  s.uniforms.minute=o.clock
  s.vertexShader='varying float offset;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    offset=dot(instanceMatrix[3].xz,vec2(.2713,.104));
   `)
  s.fragmentShader='uniform float minute; varying float offset;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   float frame=p.y;
   float x=p.x+offset;
   float speed=.086+.014*cos(offset);
   vec4 cut=texture2D(map,vec2(x-minute*speed+.009*cos(minute+.971*offset),frame));
   float shine=clamp(1.-abs(frame-.457)*1.83,0.,1.);
   float glow=.88+.077*cos(31.415927*x+minute*.416)+.104*sin(minute*1.343+offset);
   vec3 silk=mix(vec3(.727,.104,.022),vec3(1.417,1.026,.398),pow(shine,.696));
   ${cool?'silk=mix(vec3(.1,.285,.411),vec3(.772,1.106,.781),pow(shine,.73));':''}
   float fibre=.951+.034*sin(p.x*1213.+.317*sin(p.y*13.));
   vec3 dye=mix(silk,cut.rgb,cut.a*.881);
   diffuseColor.rgb=dye*fibre*glow;
  `)
 }
 m.customProgramCacheKey=()=>cool?'moonWindow':'horseShade'
 let a=o.pack.asset(g,m)
 if(__DEV__)a.tag='paintedCylinder'
 a.reach=212
 return {map:m.map,set:a,cool}
}

function lamp(b){
 for(let [y,r,d,h,c,n] of [[-21,7.61,5.312,20.637,slate,12],[-1.13,5.481,5.742,.637,ink,16],[-.575,5.91,6.25,.597,pale,16],[0,5.979,6.11,.379,red,16],[.3,5.936,5.742,.231,brass,16],[.5,5.78,5.23,.823,lacquer,16],[1.31,5.317,5.879,.467,tile,16],[1.727,5.91,5.89,.19,silk,32],[1.9,5.83,5.19,.38,red,16],[8.818,5.28,5.907,.311,red,16],[9.1,5.831,5.899,.167,silk,16],[9.228,5.767,5.71,.542,teal,16],[9.696,5.688,5.28,.507,chestnut,8]]){
  b.pole(0,0,y,h,r,c,d,n,y<0?skin.brick:n===32?0:skin.lintel)
 }
 for(let j=0;j<8;j++){
  let [x,,z]=point(j,5.204,0)
  b.pole(x,z,2.047,6.921,.178,lacquer,.161,8,skin.wood)
  b.pole(x*1.031,z*1.031,2.167,6.828,.063,brass,.061,6)
  for(let k of pair)for(let n of pair){
   let y=k>0?2.268:8.829
   let P=(u,t)=>point(j+u*n,5.365,y+k*t)
   let shape=[[.004,1.511],[.097,1.196],[.084,.673],[.236,.816],[.25,.479],[.151,.414],[.182,.596],[.312,.24],[.445,0]]
   chain(b,shape.map(([u,v])=>P(u,v)),brass,.074,4)
  }
  const [u,,v]=point(j,6.861,0)
  beam(b,point(j,4.872,9.441),point(j,7.391,10.12),.242,chestnut,.227,5,skin.wood)
  beam(b,point(j,7.191,10.039),point(j+1,7.191,10.039),.28,oak,.273,6,skin.lintel)
  const face=(s,f)=>{
   let a=point(j,1,0),d=point(j+1,1,0)
   let r=mix(7.414,.592,f)
   return [r*mix(a[0],d[0],s),10.116+1.918*f+.628*(1-f)**3*(2*s-1)**4,r*mix(a[2],d[2],s)]
  }
  for(let i=0;i<8;i++){
   let a=i*.125,t=a+.125
   for(let k=0;k<4;k++){
    let q=k*.25,w=q+.25
    b.quad(face(a,q),face(t,q),face(t,w),face(a,w),i%2===0?tile:grass,.89+.136*cos(PI*.25*j),skin.tile)
   }
   beam(b,face(a,0),face(t,0),.133,silk,.142,6)
  }
  chain(b,[0,.25,.5,.75,1].map(n=>face(0,n)),jade,.144,6)
  windBell(b,u,9.244,v,1.189)
 }
 b.pole(0,0,11.92,.299,.711,verm,.817,8)
 b.pole(0,0,12.191,1.61,.223,tile,.063,7)
 jewel(b,0,12.601,0,.397,.483,.397,brass,8,5)
 jewel(b,0,13.301,0,.184,.246,.184,silk,7,4)
}
export function carouselModels(make,id){
 if(id===7)make('horseLight',lamp)
}
function land(o,v,h,r,yaw){
 let floor=min(v.y-26,o.terrain.at(v.x,v.z)-13)
 let bottom=max(-16,floor)
 // Fracture the tall shaft to keep the roughness scale plausible.
 let n=max(1,ceil((h-bottom)/(r*11.361)))
 for(let j=0;j<n;j++){
  let l=mix(bottom,h,j/n)-6.11,q=mix(bottom,h,(j+1)/n)
  o.at('wuling3',{...v,y:l},yaw+j*.268,r,q-l,r*.817)
 }
}
export function horseLanterns(o){
 const {at,t}=o,reel=film(o),lunar=film(o,true)
 o.model.horseLight.reach=267
 for(let [s,x,y,size] of [[7336,32.614,-1.67,1.642],[7484,-23.371,-.71,1.354],[7568,20.432,-3.11,1.184],[8107,17.913,4.027,.852]]){
  let p=t.sample(s,x),yaw=-p.heading+(x<0?.332:-.319)
  p.y=t.sample(s).y+y
  if(!o.summit(p,7.127*size,p.y-2.147,3,yaw,.946)){
   const floor=o.terrain.at(p.x,p.z)
   if(floor<p.y-5.666)land(o,p,p.y-4.417,6.81*size,yaw)
  }
  at('horseLight',p,yaw,size)
  let m=s>=7550?lunar:reel
  at(m.set,p,yaw,size)
  spill(o,s,x,p,yaw,size,m)
  o.reserved.push({...p,radius:8.117*size})
 }
}

// A second reel has a hare running through the osmanthus. The four
// silhouettes expand then fold again before the start of the next loop.
function hare(){
 const g=canvas(2048,512),R=rng(82408)
 const line='#12323f',shade='#24515b',amber='#e07c27',ivory='#ffebae'
 function fill(p,c){
  g.fillStyle=c
  g.fill(new Path2D(p))
 }
 function ellipse(x,y,w,h,a,c){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
 }
 for(let i=0;i<4;i++){
  g.save()
  g.translate(512*i+261,232)
  const b=i/4*TAU
  for(let j=0;j<14;j++){
   const x=R()*454-218,y=R()*397-186
   if(abs(y)<83&&abs(x)<167)continue
   const r=6+11*R(),a=R()*PI
   for(let k=0;k<4;k++){
    let h=a+k*PI/2
    ellipse(x+cos(h)*r*.62,y+sin(h)*r*.62,r*.65,r*.534,h,j%2?shade:amber)
   }
   ellipse(x,y,r*.282,r*.282,0,ivory)
  }
  fill('M-177 135Q-121 143 -68 142Q-48 121 -19 133C3 103 32 111 41 132Q62 128 78 142Q122 150 185 135Q122 155 62 157Q14 169 1 162Q-92 166 -177 135Z',shade)
  fill('M-21 146Q16 108 27 134Q30 141 20 144Q17 131 6 143Q32 153 57 139Q39 154 9 151Z',ivory)
  g.translate(-7,18*sin(b));g.rotate(.263*cos(b))
  ellipse(-108,12,31,24,.31,line)
  ellipse(-32,26,76,57,-.28,line)
  ellipse(38,13,73,42,-.37,line)
  g.save();g.translate(83,-9);g.rotate(-.3*cos(b))
  fill('M-32 7C-37 -29 -6 -58 43 -38C66 -26 61 -13 80 -9C80 4 72 18 43 20Q26 24 1 34L-19 23Z',line)
  fill('M-19 -18Q-119 -85 -115 -123Q-77 -143 -2 -53Q-84 -187 -34 -178Q3 -166 13 -16Z',line)
  fill('M-22 -39Q-93 -83 -102 -115Q-53 -95 -22 -39M2 -46Q-41 -156 -33 -164Q-2 -113 2 -46',amber)
  ellipse(34,-18,9,8,0,ivory)
  ellipse(36,-18,5,5,0,line)
  fill('M5 17Q13 5 26 17L18 14L8 26Q17 37 24 25Q27 39 14 39L-1 24Z',amber)
  g.restore()
  g.save();g.translate(-69,48);g.rotate(.611*sin(b))
  fill('M-25 -21L-53 6Q-125 44 -114 63Q-104 75 -74 58Q-52 46 -21 43Q23 7 20 -23Z',line)
  fill('M28 -23Q21 13 -28 22L-63 94Q-59 114 -32 101L-12 60Q54 53 58 4Z',shade)
  g.restore()
  g.save();g.translate(67,24);g.rotate(-.61*cos(b))
  fill('M-22 3C21 40 97 -3 110 19Q117 36 85 40L44 40Q-24 62 -41 12Z',line)
  g.restore()
  fill('M-76 15Q-58 -19 -18 8Q-51 1 -57 17Q-48 39 -35 25Q-29 14 -43 11Q-13 12 -27 34Q-63 47 -74 30Z M-7 59Q18 16 47 26Q12 38 26 54Q6 48 -7 59Z',amber)
  g.restore()
 }
 return texture(g.canvas,true,8)
}
function spill(o,at,x,lamp,yaw,size,m){
 const vertices=[],uv=[],ix=[],soft=[],t=o.t
 const k=Math.sign(x),c=cos(yaw),d=sin(yaw)
 const n=ceil(39.1/t.step)
 for(let i=-n;i<=n;i++){
  let row=t.rows[Math.round(at/t.step)+i]
  for(let j=0;j<=14;j++){
   let l=mix(-row.left,row.rightEdge,j/14)
   let X=row.x+l*cos(row.heading),Z=row.z+l*sin(row.heading),dx=X-lamp.x,dz=Z-lamp.z
   vertices.push(X,row.y+row.bank*l+.009,Z)
   let a=Math.atan2(dx*c-dz*d,dz*c+dx*d)/TAU
   uv.push(a+Math.round((k>0?-.25:.25)-a),k*l)
   soft.push(i*t.step,Math.hypot(dx,dz),size)
   if(i<n&&j<14){
    let a=(i+n)*15+j
    ix.push(a,a+1,a+15,a+15,a+1,a+16)
   }
  }
 }
 const g=geom(vertices,ix,uv)
 g.setAttribute('distanceToLight',new T.Float32BufferAttribute(soft,3))
 const v=lamp.x*.2713+lamp.z*.104
 const paint=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-1,polygonOffsetFactor:-1,
  uniforms:{minute:o.clock,offset:{value:v},shade:{value:m.map},tone:{value:new T.Color(m.cool?'#90ecd9':'#ffb453')},paper:{value:o.rock.map}},
  vertexShader:`
   attribute vec3 distanceToLight;
   varying vec3 spread;
   varying vec2 image;
   void main(){
    spread=distanceToLight;image=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 image;
   varying vec3 spread;
   uniform sampler2D paper,shade;
   uniform float minute,offset;
   uniform vec3 tone;
   void main(){
    vec2 q=image;
    float s=spread.x;
    float va=q.y;
    float x=q.x+offset;
    float speed=.086+.014*cos(offset);
    float noise=texture2D(paper,vec2(.163*s,.24*va)).r;
    float wet=texture2D(paper,vec2(.047*s,.038*va)).g;
    vec2 scan=vec2(x-minute*speed+.009*cos(minute+.971*offset),.398+.049*va);
    scan+=vec2(.018,.286)*(noise-.49)+vec2(.004,.109)*(wet-.52);
    vec4 cut=texture2D(shade,scan);
    float edge=smoothstep(-9.,9.,va);
    float flicker=.911+.112*sin(minute*1.343+offset);
    float focus=exp(-.0047*s*s+.0022*s*va)*edge;
    float fade=(.41+.36*edge)*focus*(.46+.47*wet+.24*noise)*flicker;
    vec3 hue=mix(tone,cut.rgb,.614*cut.a);
    gl_FragColor=vec4(hue,fade);
    #include <colorspace_fragment>
   }`
 })
 const a=o.pack.asset(g,paint)
 a.reach=107
 o.at(a,{x:0,y:0,z:0})
}

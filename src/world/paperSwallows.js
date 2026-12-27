import * as T from 'three'
import {PI,TAU,geom,mesh,canvas,texture,basic} from '../util.js'
import {rng,smooth,mod,clamp,mix} from '../data.js'
import {beam,ovalArc,carved,jewel} from './toolkit.js'
import {brass,shadow,teal,jade,slate,light,verm,paper,windBell} from './starGate.js'
import {skin} from '../craft.js'
const {sin,cos,abs,min,max}=Math
const sides=[-1,1]

// Two paper swallows share a bamboo frame. Draw just the right half
// before turning the paper over. The brushmarks follow the spars.
function workshop(){
 const g=canvas(1024,1536),R=rng(77028)
 const gold='#efc472',shell='#fff3cd',black='#1c222d',lightBlue='#83d5cf'
 const outline=(p,col,stroke=black,w=5)=>{
  const q=new Path2D(p)
  if(col){g.fillStyle=col;g.fill(q)}
  if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke(q)}
 }
 const dot=(x,y,w,h,col,stroke,line=3)=>{
  g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fillStyle=col;g.fill()
  if(stroke){g.lineWidth=line;g.strokeStyle=stroke;g.stroke()}
 }
 for(let i=0;i<2;i++){
  const darkest=i?'#542042':'#233346',hot=i?'#177774':'#c84230',cold=i?'#e76a39':'#21787c',warm=i?'#e58892':'#ef8e40'
  const blade='M-2 106 Q21 92 66 98 Q99 75 132 53 Q124 90 113 111 C201 91 303 156 487 37 Q448 154 385 196 Q298 274 171 302 L153 265 L130 317 L98 321 Q86 379 212 449 L312 470 Q291 497 247 503 Q301 536 346 608 Q304 591 278 572 L324 693 C174 620 104 491 66 465 Q56 423 -2 444Z'
  g.save();g.translate(512,768*i);g.lineCap='round';g.lineJoin='round'
  for(let k of sides){
   g.save();g.scale(k,1)
   outline(blade,darkest,shell,13)
   g.save();g.clip(new Path2D(blade))
   outline('M89 126 Q171 101 236 127 Q386 141 508 31 C444 156 275 209 109 226Z',hot,gold,5)
   outline('M115 127 Q133 117 144 119 Q309 167 424 101 Q363 160 208 165 Q129 153 115 127Z',shell)
   outline('M110 171 C242 189 286 180 417 136 C341 221 243 242 143 256Z',cold,black,6)
   for(let j=0;j<6;j++){
    g.save();g.translate(154+j*40,232-6*j-j*j*1.39);g.rotate(-.204-.047*j)
    outline('M0 -32 Q8 -57 26 -19 Q36 13 -9 47 Q7 15 0 -32',j%2?shell:gold,darkest,3)
    outline('M7 -26 Q15 -38 15 -8 L1 18Z',hot,null)
    g.restore()
   }
   outline('M120 271 Q286 245 341 216 Q247 289 147 309Z',hot,gold,4)
   outline('M47 289 Q71 413 280 502 L230 503 C147 461 89 419 47 316Z',gold,darkest,6)
   outline('M60 358 Q229 487 304 647 C168 558 63 423 60 358Z',cold,shell,6)
   outline('M91 400 Q174 486 250 590 C133 508 97 429 91 400Z',darkest,gold,4)
   outline('M114 444 Q189 550 305 640 Q209 518 125 441Z',hot)
   outline('M40 205 Q95 273 104 281 Q82 343 196 480 Q94 454 68 427 Q80 496 -1 446 L-1 241Z',hot,black,8)
   outline('M-3 227 C102 251 98 406 -3 443Z',shell,gold,6)
   outline('M-2 107 C78 68 126 142 166 176 L126 230 L95 211 Q81 269 -2 272Z',darkest,gold,6)
   outline('M27 157 Q114 110 123 190 Q94 219 58 215 Q38 209 27 157Z',hot,shell,4)
   dot(75,181,31,27,shell,black,5)
   dot(68,180,18,19,black,gold,3)
   dot(64,172,6,6,shell)
   g.save();g.translate(197,171)
   for(let j=0;j<6;j++){
    g.rotate(TAU/6)
    dot(0,-28,14,19,j%2?hot:warm,black,4)
    dot(0,-21,6,8,gold)
   }
   dot(0,0,16,16,cold,gold)
   g.restore()
   g.restore();g.restore()
  }
  outline('M-33 222 L-13 208 L0 217 L19 207 L34 222 L0 262Z',gold)
  dot(0,338,48,51,darkest,gold,7)
  for(let j=0;j<8;j++){
   g.save();g.translate(0,338);g.rotate(TAU*j/8)
   outline('M-11 -16 Q-16 -26 0 -41 Q16 -26 11 -16 L0 -7Z',j%2?lightBlue:shell,null)
   g.restore()
  }
  dot(0,338,14,14,hot,gold)
  g.restore()
 }
 g.globalCompositeOperation='source-atop'
 for(let i=0;i<22034;i++){
  g.fillStyle=R()<.54?'#f8deb932':'#29183329'
  g.fillRect(R()*1024,R()*1536,1+.772*R(),2+11*R())
 }
 return texture(g.canvas,false,4)
}

export function kiteModels(make,id){
 if(id!==7)return
 // Square mortise at the foot and a split bamboo string guide.
 make('kiteReel',b=>{
  b.clad(skin.brick,.876,-2.521,0,3.363,1.917,2.331,slate,.913,.843)
  b.clad(skin.lintel,.869,-.814,0,3.324,.642,2.775,teal)
  for(let k of sides){
   let z=k*.708
   b.pole(.468,z,-.218,4.547,.193,verm,.128,8,skin.wood)
   beam(b,[2.261,.011,z],[.468,2.481,z],.141,shadow,.104,5)
   beam(b,[-1.86,-4.046,z],[1.944,-1.155,z],.217,shadow,.391,6)
   for(let y of [.073,.684,2.528,3.836,4.129])b.pole(.468,z,y,.119,.213,brass)
   jewel(b,.468,4.349,z,.164,.146,.163,light,6,4)
   ovalArc(b,.478,1.38,z,.747,.742,teal,.082)
   for(let j=0;j<4;j++){
    let a=PI*j/4
    beam(b,[.473-.757*cos(a),1.38-.757*sin(a),z],[.473+.746*cos(a),1.38+.746*sin(a),z],.044,brass)
   }
  }
  b.clad(skin.wood,.486,3.784,0,2.182,.297,2.368,teal)
  beam(b,[.477,1.38,-1.168],[.477,1.38,1.168],.145,brass)
  beam(b,[.477,1.38,-.551],[.477,1.38,.552],.527,paper)
  b.pole(.414,0,3.739,1.162,.211,brass,.19)
  ovalArc(b,.433,5.033,0,.346,.475,brass,.078,0,TAU,16)
  windBell(b,.467,2.791,1.162,1.031)
 })
}
function flyingPaper(o,driver,charge,spec){
 const {t,at}=o,positions=[],uv=[],row=[],axes=[],ix=[]
 const add=(p,u,v,s,r,h,kind,across,high,variant)=>{
  positions.push(p.x,p.y,p.z)
  uv.push(u,v)
  row.push(s,r,h,kind)
  axes.push(p.right,p.sin,across,high)
 }
 const strip=(n,m,point)=>{
  let k=positions.length/3
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   let l=k+i*(m+1)+j
   point(i/n,j/m)
   if(i<n&&j<m)ix.push(l,l+1,l+m+1,l+m+1,l+1,l+m+2)
  }
 }
 for(let [s,x,y,w,phase,side] of spec){
  const q=t.sample(s,0,0,{},6),index=phase%2,dir=side||Math.sign(x)
  const p=t.sample(s,(q.width+1.126)*dir,0,{},6)
  at('kiteReel',p,-p.heading+(dir<0?PI:0),1)
  // xy of the paper is transformed relative to its bridle knot.
  strip(24,16,(i,j)=>{
   add(q,i,1-(index+j)*.5,s,w,phase,0,x,y)
  })
  // The full cord, not just the kite, shares its wind displacement.
  const x0=dir*(q.width+1.557),y0=p.y+5.083-q.y
  strip(18,1,(i,j)=>{
   add(q,i,j,s,w,phase,1,mix(x0,x,i),mix(y0,y,i))
  })
 }
 const g=geom(positions,ix,uv)
 g.setAttribute('form',new T.Float32BufferAttribute(row,4))
 g.setAttribute('pose',new T.Float32BufferAttribute(axes,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=63
 const mat=basic('#fff',{map:workshop(),alphaTest:.47,side:T.DoubleSide})
 mat.onBeforeCompile=g=>{
  Object.assign(g.uniforms,{stream:driver,lift:charge,tick:o.clock})
  g.vertexShader='uniform vec4 stream,lift; uniform float tick;attribute vec4 form,pose;varying vec2 vane;\n'+g.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float s=form.x,width=form.y,phase=form.z;
   float d=stream.x-s;
   float k=mod(phase,2.);
   float thrust=mix(lift.x,lift.y,k);
   float front=smoothstep(-96.,-26.,d)*(1.-smoothstep(10.,86.,d))*stream.y;
   float rhythm=tick*1.733+1.91*phase;
   float turn=sin(rhythm*.866)*.161+.21*cos(phase*2.13)+.246*front*sin(rhythm);
   float angle=cos(rhythm)*.191-.36+.188*sin(phase);
   float billow=1.15+.283*cos(rhythm*1.173)+.62*front;
   vec2 wing=vec2(uv.x-.5,.556-(1.-uv.y)*2.+k)*vec2(width,width*.75);
   float x=wing.x,y=wing.y;
   float bias=sign(pose.z);
   float side=bias*(1.12*sin(rhythm*.77)+front*1.341+thrust*5.614);
   float high=.66*cos(rhythm)+.688*sin(rhythm*.77)+front*.413+thrust*6.486;
   float away=2.46*sin(rhythm*.713)+2.6*front;
   float rise;
   float bridle=1.;
   if(form.w>.5){
    bridle=uv.x;
    float slack=sin(3.1415926*uv.x);
    side=side*bridle+(.5-uv.y)*.044+.427*cos(rhythm)*slack;
    high=high*bridle-slack*(.572-.211*front);
    away=away*bridle+.061*(.5-uv.y);
    rise=.6;
   }else{
    float u=wing.x/width;
    float flap=sin(3.22*rhythm+4.3*u);
    float crease=abs(u)*width;
    side+=x*cos(turn)-y*sin(turn);
    high+=x*sin(turn)+y*cos(turn)*cos(angle)+.156*flap*crease;
    away+=-sin(angle)*y+billow*(.456+.144*flap)*crease+.097*cos(32.*u);
    rise=1.146+.263*sin(13.67*u)-.357*abs(u)+.273*thrust;
   }
   float crossPos=pose.z+side;
   if(form.w<.5)high=max(high,6.08-pose.w-3.947*smoothstep(4.311,7.513,abs(crossPos)));
   transformed+=vec3(crossPos*pose.x+away*pose.y,pose.w+high,crossPos*pose.y-away*pose.x);
   vane=vec2(rise,form.w);
  `)
  g.fragmentShader='varying vec2 vane;\n'+g.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   if(vane.y>.5)diffuseColor=vec4(.273,.106,.051,1.);
   else diffuseColor.rgb*=vane.x;
  `)
 }
 mat.customProgramCacheKey=()=>'swallowWorkshop'
 const obj=mesh(o.scene,g,mat);obj.name='双燕'
 return obj
}

// Ribbons of air start inside the painted eye and fan outwards over
// the parapets. The wind is strongest where the paper crosses its crest.
function risingAir(o,driver,lift,pads){
 const {t}=o,positions=[],pattern=[],paths=[],color=[],uv=[],ix=[]
 const palette=['#ffe289','#c06022','#fff0bc','#fff7d9','#f3e6c7','#69decc','#219884'].map(x=>new T.Color(x))
 const R=rng(354143)
 for(let pad of pads){
  const {x,kite}=pad,dir=kite?-1:1
  for(let i=0;i<92;i++){
   let k=i%2?1:-1,short=i>=29
   let s0=short?pad.s+R()*62-2.1:pad.s+R()*3.786-4.11
   let len=short?.52+2.846*R():34+33.16*R(),w=short?.027+.092*R():.047+.129*R(),n=short?2:24
   let col=palette[Math.floor(R()*7)],seed=R()
   let start=positions.length/3
   for(let j=0;j<=n;j++){
    const u=j/n,s=s0+len*u,p=t.sample(s,x*clamp(1-u*1.111),0,{},6)
    for(let a of [1,-1]){
     positions.push(p.x,p.y,p.z)
     pattern.push(pad.s,s,k,seed)
     paths.push(p.right,p.sin,w,kite)
     uv.push(u,a);color.push(col.r,col.g,col.b)
    }
    let z=start+j*2
    if(j<n)ix.push(z,z+1,z+2,z+2,z+1,z+3)
   }
  }
 }
 const geo=geom(positions,ix,uv,color)
 geo.setAttribute('plume',new T.Float32BufferAttribute(pattern,4))
 geo.setAttribute('basis',new T.Float32BufferAttribute(paths,4))
 geo.computeBoundingSphere();geo.boundingSphere.radius+=49
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,forceSinglePass:true,vertexColors:true,transparent:true,depthWrite:false,
  uniforms:{stream:driver,tick:o.clock,lift},
  vertexShader:`
   uniform float tick;
   uniform vec4 stream,lift;
   attribute vec4 plume,basis;
   varying vec4 paint;
   void main(){
    float v=plume.w,k=plume.z,u=uv.x;
    float t=plume.y-plume.x;
    float d=stream.x-plume.x;
    float wind=mix(lift.x,lift.y,basis.w);
    float pulse=smoothstep(-8.,11.,d-t*.41)*(1.-smoothstep(16.,65.,d-t*.41))*stream.y;
    float ph=tick*3.391-1.367*v-.133*t;
    float reach=smoothstep(-2.761,29.+8.*v,t);
    float bow=sin(u*3.14159);
    float offset=k*(1.021+reach*(4.77+v*4.453+sin(ph)*.853+2.17*pulse));
    float breadth=uv.y*(.16+.84*bow)*basis.z;
    float curl=cos(ph*.89+3.92*v);
    float y=.086+(.276+v)*.13+reach*(2.46+8.137*v+1.331*curl+4.53*wind);
    y+=pulse*reach*(1.98+.717*sin(ph));
    float drive=reach*wind*(1.99+5.628*v);
    y+=breadth*cos(ph*.37+k);
    offset+=breadth*sin(ph*.37+k);
    vec3 p=position+vec3(basis.x*offset+basis.y*drive,y,basis.y*offset-basis.x*drive);
    vec4 q=viewMatrix*vec4(p,1.);
    float fade=smoothstep(1.3,5.1,-q.z)*(1.-smoothstep(97.,173.,-q.z));
    paint=vec4(color*(.939+.213*curl+wind*.973),(.616+.384*bow)*(.51+.49*wind+.31*pulse)*fade);
    gl_Position=projectionMatrix*q;
   }`,
  fragmentShader:`
   varying vec4 paint;
   void main(){
    gl_FragColor=paint;
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(o.scene,geo,mat);obj.name='扶摇';obj.renderOrder=3
 return obj
}
function paintEyes(o,pads){
 let g=canvas(320,720),W=320
 g.translate(160,360)
 for(let k of sides){
  g.save();g.scale(k,1)
  let p=new Path2D('M 42 -305 C 129 -262 152 -169 151 -74 C 109 -123 106 -165 65 -163 C 139 -83 83 98 123 231 Q 87 202 79 132 Q 55 165 17 186 L 77 71 Q 93 -94 49 -118 Q 42 -118 33 -91 Q 9 -143 58 -172 L 109 -160Z')
  g.lineWidth=10;g.strokeStyle='#124c48';g.stroke(p)
  g.lineWidth=4;g.strokeStyle='#fff2ce';g.stroke(p)
  g.fillStyle='#eab452';g.fill(p)
  g.restore()
 }
 g.scale(1,2.52)
 g.lineWidth=4
 for(let r of [51,57,63]){
  g.beginPath();g.arc(0,0,r,0,TAU)
  g.strokeStyle=r===57?'#153433':'#ffe7a8';g.stroke()
 }
 for(let j=0;j<6;j++){
  g.rotate(PI/3)
  g.fillStyle='#fbe7af'
  g.fill(new Path2D('M -3 -7 C -39 -41 19 -58 25 -31 Q 4 -42 5 -8Z'))
 }
 g.beginPath();g.arc(0,0,11,0,TAU);g.fill()
 const m=basic('#fff',{map:texture(g.canvas,false,8),side:T.DoubleSide,alphaTest:.56,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3})
 const vs=[],uv=[],ix=[]
 for(let pad of pads){
  let from=vs.length/3
  for(let j=0;j<=16;j++){
   for(let k of sides){
    let p=o.t.sample(pad.s+10.07*(j/16-.5),pad.x+k*1.083,.076,{},6)
    vs.push(p.x,p.y,p.z);uv.push(.5+.5*k,j/16)
   }
   let i=from+j*2
   if(j<16)ix.push(i,i+1,i+2,i+2,i+1,i+3)
  }
 }
 let obj=mesh(o.scene,geom(vs,ix,uv),m)
 obj.name='风眼'
 return obj
}
export function paperSwallows(o){
 const {t}=o,driver={value:new T.Vector4(-100,0,0,0)},lift={value:new T.Vector4()}
 const pads=t.items.filter(a=>a.kite!=null)
 const spec=[
  [4695,-11,7.68,10.37,2,-1],[4726,-12.4,9,10.71,0,-1],
  [4779,-15.22,9,13.53,4,-1],[4825,2.06,8.376,13.936,0,1],
  [4860,12.453,7.978,10.942,2,1],[4903,-12.22,6.71,11.24,4,-1],
  [4959,12.11,6.83,9.61,1,1],[5005,13,6.284,10.811,3,1],
  [5046,-1.684,8.674,14.675,1,-1],[5091,-11.17,6.996,9.63,5,-1],
  [5139,-13,8,10.842,3,-1],[5185,12.871,7.135,10.838,7,1],
  [5257,12.98,7.318,7.611,5,1]
 ]
 const kites=flyingPaper(o,driver,lift,spec)
 const air=risingAir(o,driver,lift,pads)
 const mark=paintEyes(o,pads)
 return r=>{
  if(!r?.me)return
  let a=r.me,s=mod(a.s,t.L),fx=r.p.fx!==false
  const near=s>3975&&s<5839
  kites.visible=mark.visible=near;air.visible=near&&fx
  if(!near)return
  driver.value.set(s,a.route===6&&fx?smooth(a.v,6,45):0,a.x,a.v)
  const v=r.loft
  const impulse=i=>{
   if(!v||!(v.clean&(1<<i))||!fx||a.route!==6)return 0
   const elapsed=r.t-v.times[i]
   return smooth(elapsed,0,.171)*(1-smooth(elapsed,.255,1.376))
  }
  lift.value.set(impulse(0),impulse(1),0,0)
 }
}

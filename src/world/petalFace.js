import * as T from 'three'
import {texture,canvas,basic,PI,TAU} from '../util.js'
import {rng,clamp,mix,smooth} from '../data.js'
const {sin,cos,hypot,max,min,abs}=Math

// Inlaid boards. Measurements use half a millimetre in the workshop
// sketch and are scaled together onto the surveyed moving surface.
function carving(id){
 const R=rng(75163+id)
 const g=canvas(1024),c=g.canvas
 const palettes=[
  ['#203e41','#377674','#be5233','#ead39b','#81aa99'],
  ['#3e2b28','#854129','#1a544f','#f0c17b','#d3784c'],
  ['#332736','#63404a','#9d4328','#ebba76','#5e9488']
 ]
 const [lo,base,edge,pale,brush]=palettes[id]
 const gold='#d69b53',ink='#392524',rim='#f9e7a5'
 g.translate(512,512)
 g.fillStyle=lo;g.fillRect(-512,-512,1024,1024)
 const circle=(x,y,r,c,stroke=0)=>{
  g.beginPath();g.arc(x,y,r,0,TAU)
  if(stroke){g.strokeStyle=c;g.lineWidth=stroke;g.stroke()}
  else {g.fillStyle=c;g.fill()}
 }
 const ring=(r,c,d)=>circle(0,0,r,c,d)
 const path=(d,c,h=null,w=2)=>{
  const a=new Path2D(d)
  if(c){g.fillStyle=c;g.fill(a)}
  if(h){g.strokeStyle=h;g.lineWidth=w;g.stroke(a)}
 }
 const rotate=(n,fun,start=0)=>{
  for(let i=0;i<n;i++){
   g.save();g.rotate(start+TAU*i/n);fun(i);g.restore()
  }
 }
 // Irregular joints and fibres under the enamel.
 for(let j=-16;j<=16;j++){
  let x=j*32
  let shade=g.createLinearGradient(x,0,x+32,0)
  let f=R()
  shade.addColorStop(0,ink);shade.addColorStop(.036,f<.19?brush:base)
  shade.addColorStop(.106,base);shade.addColorStop(.971,f>.77?lo:base);shade.addColorStop(1,ink)
  g.fillStyle=shade;g.fillRect(x,-512,32,1024)
  for(let n=0;n<53;n++){
   let y=R()*1232-686,l=R()*361,x1=x+R()*32
   g.beginPath();g.moveTo(x1,y);g.bezierCurveTo(x1-1,y+l*.327,x1+2.4,y+.721*l,x1,y+l)
   g.strokeStyle=R()<.56?'#2c141621':'#f5d7892a';g.lineWidth=R()*.813+.247;g.stroke()
  }
 }
 ring(487,lo,47);ring(457,ink,9);ring(448,gold,3);ring(495,brush,4);ring(503,pale,2)
 ring(358,ink,5);ring(353,rim,3);ring(343,gold,4)
 rotate(72,i=>{
  circle(0,-476,7.6,ink);circle(1,-478,5,i%3?gold:rim)
  g.beginPath();g.moveTo(11,-463);g.lineTo(12,-488)
  g.strokeStyle=brush;g.lineWidth=.96;g.stroke()
 })
 rotate(24,i=>{
  g.rotate(.007*sin(i*3))
  path('M -39 -389 C -22 -439 25 -441 35 -398 Q 15 -420 -3 -394 C 11 -415 10 -424 -19 -405 Q -27 -399 -39 -389',pale)
  path('M-41 -373 C-12 -417 20 -411 39 -393 Q0 -400 -41 -373',brush)
  path('M-20 -429 Q-5 -440 20 -434',null,gold,2.4)
 })
 const lotus=()=>{
  rotate(10,i=>{
   path('M 0 -67 C -36 -108 -111 -167 -58 -237 Q -18 -282 0 -334 Q 18 -282 58 -237 C 111 -167 36 -108 0 -67Z',i%2?edge:lo,ink,12)
   path('M 0 -74 C-27 -119 -103 -169 -52 -236 Q-26 -271 0 -312 Q26 -271 52 -236 C103 -169 27 -119 0 -74Z',null,pale,4)
   path('M 0 -95 C-14 -130 -72 -190 -36 -228 Q-15 -244 0 -279 Q-2 -241 -8 -211 Q-16 -163 0 -95',brush)
   path('M 0 -121 C47 -194 32 -231 02 -264 Q 68 -236 53 -193 Q40 -157 0 -121',gold)
   for(let y of [-147,-167,-189])circle(5,y,2.716,rim)
   path('M 0 -321 Q-11 -296 -15 -289 C-17 -304 -6 -311 0 -321',rim)
  })
 }
 const carp=()=>{
  rotate(3,i=>{
   path('M -157 -300 Q-211 -246 -216 -194 Q-5 -337 122 -246 Q207 -193 211 -105 Q220 -88 268 -77 C355 -62 296 -131 304 -203 Q 287 -103 271 -164 C243 -284 86 -357 -87 -254 Q-136 -230 -165 -253 Q-168 -278 -157 -300',lo,gold,4)
   path('M -179 -202 Q -226 -170 -294 -202 Q -257 -137 -196 -164 Q -211 -123 -231 -100 Q -159 -119 -146 -188 Q -89 -174 -68 -218 C-34 -230 96 -232 140 -183 Q209 -112 210 -59 C331 -55 284 -293 77 -279 Q 5 -274 -99 -226 Q -153 -208 -179 -202',i===1?edge:'#b14e31',pale,4)
   path('M-139 -183 C-9 -274 170 -285 206 -112 Q128 -243 7 -210 -139 -183',brush)
   path('M154 -127 Q110 -119 39 -152 Q63 -77 152 -101',gold,ink,2)
   path('M202 -78 Q218 -157 276 -153 Q222 -167 202 -78',rim)
   circle(241,-102,13,rim);circle(240,-99,8,ink);circle(243,-102,3.2,pale)
   for(let j=0;j<6;j++){
    g.save();g.translate(65+j*24,-245+1.711*j*j)
    g.rotate(j*.18);path('M -18 -8 Q 0 -31 13 -12 Q-1 -22 -18 -8',gold)
    path('M -2 7 Q 12 -16 24 -1 Q17 -6 -2 7',gold);g.restore()
   }
  })
 }
 if(id===0)lotus()
 else if(id===1)carp()
 else {
  rotate(9,i=>{
   path('M0 -95 C-115 -270 33 -211 63 -315 C90 -178 -65 -240 0 -95',edge,gold,3)
   path('M-1 -121 C38 -190 18 -183 43 -223 C133 -309 29 -129 -1 -121',pale)
   path('M-23 -201 C-51 -298 36 -257 51 -319 Q-72 -285 -23 -201',brush,rim,2)
   path('M-23 -198 Q3 -125 0 -100 Q-19 -136 -23 -198',rim)
   circle(-41,-294,11,gold);circle(-41,-294,5,pale)
  })
 }
 ring(103,lo);ring(104,ink,9);ring(98,gold,4);ring(93,rim,2)
 rotate(15,i=>{circle(0,-74,12,i%3?gold:edge);circle(-1,-75,4,rim)})
 ring(49,brush,4);ring(42,gold,3);ring(36,ink);ring(27,base)
 for(let i=0;i<29437;i++){
  g.fillStyle=R()>.424?'#21181934':'#ffeeae2f'
  g.fillRect(R()*1024-512,R()*1024-512,.421+R()**4*2.798,R()**5*11.416+.544)
 }
 const map=texture(c,false,8)
 // The pattern is bonded to its moving wedges by the UV coordinates.
 return map
}

export function spinningFace(o,w){
 const p=o.t.sample(w.s),r=w.r,rows=35,n=138
 const {right,sin:side}=p
 const q={},joint=(x,z)=>{
  const X=p.x+right*x+side*z,Z=p.z+side*x-right*z
  let s=w.s+z
  for(let i=0;i<3;i++){
   const b=o.t.sample(s,0,0,q)
   const u=X-b.x,v=Z-b.z,f=u*b.sin-v*b.right
   s+=f/(1-(u*b.right+v*b.sin)*b.curve)
  }
  return q.y+(X-q.x)*q.bank*q.right+(Z-q.z)*q.bank*q.sin
 }
 const grid=38,scale=(r+1)*2/grid,h=[]
 for(let i=0;i<=grid;i++)for(let j=0;j<=grid;j++)h.push(joint((j-grid*.5)*scale,(i-grid*.5)*scale))
 const height=(x,z)=>{
  const u=x/scale+grid*.5,v=z/scale+grid*.5,j=u|0,i=v|0,k=i*(grid+1)+j
  return mix(mix(h[k],h[k+1],u-j),mix(h[k+grid+1],h[k+grid+2],u-j),v-i)
 }
 const g=new T.BufferGeometry(),ix=[],col=[],uv=[],motion=[]
 const row=[]
 for(let i=0;i<=rows;i++)row.push([.984*i/rows,(i===0?.043:.031),.964])
 row.push([.984,.055,.317],[.991,.066,.631],[1,.069,.824],[1,.009,.284])
 for(let i=0;i<row.length;i++)for(let j=0;j<=n;j++){
  let [f,y,c]=row[i],a=TAU*j/n
  let u=f*cos(a),v=f*sin(a),l=i*(n+1)+j
  motion.push(r*u,r*v,y)
  uv.push(.5+.5*u,.5+.5*v)
  let tone=1-.093*(Math.floor(j/6)%2)
  col.push(c*tone,c*tone,c*tone)
  if(i&&j){let v=l-n-1;ix.push(v-1,l-1,v,v,l-1,l)}
 }
 const pos=new T.BufferAttribute(new Float32Array(motion.length),3).setUsage(T.DynamicDrawUsage)
 g.setIndex(ix);g.setAttribute('position',pos)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const color=new T.Float32BufferAttribute(col,3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('color',color)
 const mat=basic('#fff',{map:carving(w.key),vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 const m=new T.Mesh(g,o.light.receive(mat,'street'))
 g.boundingSphere=new T.Sphere(new T.Vector3(p.x,p.y,p.z),r+1.76)
 o.scene.add(m)
 let before
 return (time,eye,race)=>{
  if(eye&&(p.x-eye.x)**2+(p.z-eye.z)**2>205*205)return
  if(before===time)return
  before=time
  const angle=w.rate*time+w.key*.177
  const ca=cos(angle),sa=sin(angle)
  const raw=color.array
  const k=Math.sign(w.rate)
  let wave=0
  if(race)for(let a of race.actors)if(a.petalsIndex===w.key)wave=max(wave,1-smooth(time-a.petalsAt,.06,.731))
  for(let i=0;i<motion.length;i+=3){
   let x=motion[i]*ca-motion[i+1]*sa,z=motion[i]*sa+motion[i+1]*ca
   pos.setXYZ(i/3,p.x+right*x+side*z,height(x,z)+motion[i+2],p.z+side*x-right*z)
   const turn=clamp((x*k/r-.097)*2.073)
   const a=turn*turn*(.411+.17*sin(1.261*z-time*10.33)+wave*.83)
   raw[i]=col[i]*(.783+2.041*a)+.246*a
   raw[i+1]=col[i]*(.841+.873*a)+.146*a
   raw[i+2]=col[i]*(.878+.217*a)+.024*a
  }
  color.needsUpdate=pos.needsUpdate=true
 }
}

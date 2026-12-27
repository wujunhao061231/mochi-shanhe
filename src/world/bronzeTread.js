import {canvas,texture,PI,TAU} from '../util.js'
import {rng} from '../data.js'

const copper='#c4854d',buff='#ffdd83',green='#214552',pale='#ffefb8'
const {cos,sin,pow}=Math
export function winterSlat(){
 const g=canvas(1024,2048),R=rng(32709531)
 const path=(cmd,c,s,w=1)=>{
  let p=new Path2D(cmd)
  if(c){g.fillStyle=c;g.fill(p)}
  if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}
 }
 const circle=(x,y,r,c)=>{
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
 }
 g.fillStyle='#241c1c';g.fillRect(0,0,1024,2048)
 // End grain broken up by shallow joins and frost on the upper surface.
 for(let j=0;j<32;j++){
  let y=j*64
  g.fillStyle=['#653d2c','#6c4735','#574034','#694a3c'][R()*4|0];g.fillRect(0,y,1024,62)
  let knot=169+R()*571
  g.save();g.beginPath();g.rect(0,y,1024,62);g.clip()
  for(let n=0;n<26;n++){
   g.strokeStyle=n%2?'#ffdd9e3c':'#20162846'
   g.lineWidth=.5+2.12*R()
   g.beginPath()
   let height=y+62*R(),f=4.43*R()
   for(let x=-16;x<1048;x+=9)g.lineTo(x,height+2.7*sin(f+.023*x)+13*Math.exp(-(((x-knot)/47)**2))*Math.sign(height-y-31)+R())
   g.stroke()
  }
  g.restore()
  const frost=g.createLinearGradient(0,y,0,y+64)
  frost.addColorStop(0,'#ffefd192');frost.addColorStop(.112,'#ffefd10c');frost.addColorStop(.874,'#11445822');frost.addColorStop(1,'#141a29b9')
  g.fillStyle=frost;g.fillRect(0,y,1024,64)
 }
 g.translate(512,0)
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  g.fillStyle=green;g.fillRect(339,0,174,2048)
  for(let i of [332,345,431,481]){
   g.fillStyle=copper;g.fillRect(i,0,i===431?11:7,2048)
   g.fillStyle=buff;g.fillRect(i+2,0,2,2048)
  }
  for(let j=0;j<16;j++){
   const y=j*128
   g.save();g.translate(0,y)
   path('M442 72H481M339 72H431',null,'#32515e',6)
   path('M382 107V78H405V96H397V89 M405 82V56H371V91 M371 64V23H397V47H384V35',null,'#eea060',4)
   for(let x of [459,318]){
    circle(x,57,13,'#141c21');circle(x,54,9,copper);circle(x,51,4,pale)
   }
   g.restore()
  }
  g.restore()
 }
 const gild=g.createLinearGradient(-319,0,319,0)
 for(let [p,c] of [[0,copper],[.19,buff],[.39,copper],[.5,pale],[.616,buff],[.77,copper],[.84,pale],[1,copper]])gild.addColorStop(p,c)
 // A swept pair of gilt wings under each approaching axle, and a
 // narrow seal-free battlement with three towers above the arch.
 for(let j=0;j<3;j++){
  g.save()
  g.translate(0,113+j*422)
  for(let side of [-1,1]){
   g.save();g.scale(side,1)
   const wing='M0 -31 C97 76 172 114 319 131 Q262 208 116 164 Q147 188 221 206 Q167 239 64 176 Q86 206 132 251 Q54 247 0 166 Z'
   path(wing,green,'#291b17',27)
   path(wing,'#3b5d66',gild,11)
   path('M0 -2 Q117 131 289 140 Q183 192 0 76Z',gild)
   for(let i=0;i<9;i++){
    let x=i*25,z=33+(.787*x-.000823*x*x)
    path('M'+x+' '+z+' q 6 13 37 28 q-18 -1 -37 -13 Z',i%2?pale:'#a66b35')
   }
   path('M53 161Q110 190 157 206Q116 213 53 161M63 193Q85 215 108 234Q87 233 63 193','#ffd095')
   path('M168 246Q267 240 274 196Q249 208 241 194C265 155 316 179 302 214Q290 252 168 246Z',copper,null)
   g.restore()
  }
  path('M0 19L43 121L0 299L-43 121Z','#922d1d',gild,9)
  path('M0 79L14 128L0 226L-14 128Z',pale)
  g.restore()
 }
 g.save()
 g.translate(0,1667);g.scale(1,1.056)
 const outline='M-211 -61 H-87 V-127 H-104 V-179 H-64 V-145 H-23 V-179 H23 V-145 H64 V-179 H104 V-127 H87 V-61 H211 V99 H79 V132 H-79 V99 H-211Z'
 path(outline,green,'#122026',45)
 path(outline,green,gild,13)
 path('M-132 -103 H132 M-211 -29 H211 M-211 72H-84 M84 72H211',null,buff,7)
 path('M-43 127V57 C-43 -31 43 -31 43 57V127Z',copper,gild,5)
 for(let k of [-156,-107,107,156])path('M'+k+' 48 v-26 q0 -23 18 -23 q18 0 18 23 v26Z',buff)
 g.restore()
 g.translate(-512,0)
 for(let i=0;i<28080;i++){
  let x=R()*1024,y=2048*R(),s=(.3+R()**3*3.421)
  g.fillStyle=(R()<.65?'#1b151c4d':'#fff6cc48')
  g.fillRect(x,y,3*s,.47*s)
 }
 for(let k of [-1,1])for(let i=0;i<1377;i++){
  let x=pow(R(),3)*(111+78*sin(i*.037)),y=i*1.515
  circle(k<0?x:1024-x,y,.47+R()**2*8.1,'#c8e5fa6c')
 }
 return texture(g.canvas,false,12)
}

// A jade cloud embedded in the paving. Slots between each tendril
// show the local stone or ice, with a cold, burnished gold shoulder.
export function frostCurl(){
 const g=canvas(768,1536),R=rng(651871)
 g.translate(384,0)
 const edge='#14293b',silver='#c4fbf6',blue='#24526a',jade='#259797'
 function mark(path,c,stroke,w=1){
  const p=new Path2D(path)
  if(c){g.fillStyle=c;g.fill(p)}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
 }
 const open='M-6 4 Q113 141 201 141 C274 143 334 79 284 42 C257 19 217 45 237 71 C250 82 271 72 259 62 C277 60 279 99 244 106 C198 114 199 76 168 56 Q131 32 106 82 Q91 52 40 23 Z'
 const brow='M2 34 Q157 245 350 142 Q305 185 278 192 Q231 227 175 211 Q147 203 102 166 Q174 259 240 260 C186 276 106 261 68 207 Q13 131 2 117 Z'
 const fan='M-4 91 Q22 134 72 217 Q113 287 185 310 C132 304 59 286 23 258 Q6 239 -4 216 Z'
 const tail='M7 229 Q33 269 81 304 Q53 295 29 283 L7 314 Z'
 const hue=g.createLinearGradient(-329,0,329,0)
 for(let [a,t] of [[0,green],[.19,'#247780'],[.43,jade],[.54,'#38b4a4'],[.773,'#22566a'],[1,blue]])hue.addColorStop(a,t)
 for(let j=0;j<3;j++){
  g.save();g.translate(0,62+j*461);g.scale(1,1.25)
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   for(let p of [open,brow,fan])mark(p,edge,edge,27)
   for(let p of [open,brow,fan])mark(p,hue,silver,6)
   mark(tail,buff,edge,4.3)
   mark('M 0 0 Q148 188 278 130 Q184 182 76 107 L94 125 Q11 51 0 0Z',pale)
   mark('M 38 92 Q165 232 295 171 Q170 242 38 92Z',silver)
   mark('M 142 116 Q135 54 187 100 T210 129 Q154 128 147 100 Z',buff)
   mark('M 0 289 L21 319 L0 359 Z',buff,edge,4.2)
   mark('M269 233 Q337 207 352 167 Q354 218 322 242 C304 269 266 268 251 248 Q286 256 288 238 Z',silver,blue,4.2)
   g.restore()
  }
  g.restore()
 }
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  for(let j=0;j<5;j++){
   g.save();g.translate(0,81+302*j)
   mark('M 357 -44 Q389 27 357 183 Q362 94 342 47 L357 -44Z',buff,edge,5)
   mark('M326 19 Q326 105 349 156 Q311 128 326 19Z',silver,edge,4)
   g.restore()
  }
  g.restore()
 }

 g.globalCompositeOperation='source-atop'
 for(let j=0;j<7036;j++){
  const x=R()*768-384,y=R()*1536
  g.fillStyle=R()<.56?'#fff7c341':'#28180559'
  g.fillRect(x,y,2+R()**3*32,1.46*R()+.72)
 }
 return texture(g.canvas,false,11)
}

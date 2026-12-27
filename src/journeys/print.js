// 安澜起跳台上的鱼鹰与水痕。把笔尖、飞白和底下竹排一起露出来。
// 伏龙栈、回龙索道的两道印花则分别沿水纹回头、顺流俯冲。
import {canvas,texture,TAU} from '../util.js'
import {rng} from '../data.js'
const {cos,sin}=Math
export function sluiceMark(w,down){
 let g=canvas(768,1280),R=rng(46032+w.route*116+Number(down))
 const gold='#e9bb68',milk='#fff7d3',jade='#155557',pond='#092b2e',carmine='#de4d27',water='#5fc8b8'
 const a=w.soar,b=w.drop
 let base=g.createLinearGradient(0,0,0,1280)
 base.addColorStop(0,pond+(down?'00':'e2'));base.addColorStop(.36,jade+'a4')
 base.addColorStop(.616,jade+'61');base.addColorStop(1,jade+(down?'a6':'00'))
 g.fillStyle=base;g.fillRect(0,0,768,1280)
 g.save()
 g.translate(384,down?749:411)
 g.scale(1,w.soar?1.358:1.217)
 const trace=(d,c,r=0)=>{
  let p=new Path2D(d)
  if(!r){g.fillStyle=c;g.fill(p)}
  else{g.lineWidth=r;g.strokeStyle=c;g.stroke(p)}
 }
 for(let side of [-1,1]){
  g.save();g.scale(side,1)
  for(let j=0;j<8;j++){
   g.save();g.translate(j*5,j*7-174)
   trace('M-11 77 C102 110 234 67 310 -39 C240 82 107 121 -11 77',j%3?water+'76':gold+'cd')
   g.restore()
  }
  let ribbon='M38 646 Q119 498 219 437 C379 338 190 309 232 251 C265 205 336 263 319 195 Q310 167 279 181 C335 103 394 262 270 258 C213 254 315 293 305 366 C289 469 150 465 38 646'
  trace(ribbon,(b?carmine:jade)+'a5')
  trace(ribbon,milk+'9a',2.68)
  for(let j=0;j<5;j++){
   g.save();g.translate(19*j-21,j*39)
   trace('M17 497 Q116 342 248 383 Q170 363 17 497',j===0?milk:gold+'be')
   g.restore()
  }
  for(let j=0;j<12;j++){
   let y=R()*757-184
   g.fillStyle=j%4?water+'61':milk+'8b'
   g.beginPath();g.ellipse(295+R()*49,y,R()*2+.88,7+R()*41,-.22*sin(y*.009),0,TAU);g.fill()
  }
  g.restore()
 }
 if(a){
  // 鱼鹰在沫线上收足，喙朝起跳的方向。翅膀不铺成路障状的实色块。
  g.save()
  g.translate(0,-46)
  trace('M-108 -42 A102 102 0 1 1 90 7 Q24 -113 -108 -42',carmine)
  trace('M-97 -33 A97 97 0 1 1 96 -6',gold,4.3)
  trace('M-143 -17 Q-49 -38 110 -18 Q62 -11 -143 -17 M-102 4 Q-53 -2 68 5 Q34 10 -102 4',milk)
  for(let k of [1,-1]){
   g.save();g.scale(k,1)
   trace('M-7 69 Q101 -31 328 -80 Q265 -66 206 4 Q121 62 2 130Z',pond)
   trace('M-8 42 C139 -38 263 -31 346 -103 Q256 12 125 50 Q47 91 -8 111Z',milk)
   for(let i=0;i<10;i++){
    let x=310-i*19,y=-61+i*11
    trace('M'+x+' '+y+'q-18 43 -91 77 q47 -24 91 -77',i===0?milk:i%2?gold:water)
   }
   trace('M10 70 C106 -8 218 18 288 -48 Q156 7 10 70',jade)
   trace('M3 48 Q52 120 76 182 Q27 139 2 97',milk)
   g.restore()
  }
  trace('M-22 73 Q-1 -43 32 -72 L23 -39 Q22 -26 37 -33 L17 -11 Q28 63 -9 117Z',milk)
  trace('M25 -31 l46 -17 l-42 28',gold)
  g.restore()
 }else{
  g.save()
  g.scale(.922,b?1.019:.853);g.rotate(b?.913:-.683)
  trace('M-116 -138 C117 -295 198 -39 19 77 Q-111 209 87 226 C-92 299 -192 144 -51 47 Q93 -53 42 -106 Q14 -150 -37 -102 Q-116 -55 -116 -138',b?carmine:water)
  trace('M-114 -138 C117 -295 198 -39 19 77 Q-111 209 87 226 C-92 299 -192 144 -51 47 Q93 -53 42 -106 Q14 -150 -37 -102 Q-116 -55 -116 -138',gold,6.22)
  trace('M-152 -199 Q-45 -201 22 -125 Q-77 -173 -228 -165 Q-122 -155 -74 -125 Q-155 -100 -190 -66 Q-157 -127 -89 -124',milk)
  trace('M59 -111 C111 -66 89 -7 51 24 Q100 -66 59 -111 M-92 110 Q-144 208 -21 231 Q-120 191 -92 110',milk)
  trace('M-18 -95 Q-62 -27 -107 -83 A44 44 0 1 1 -18 -95',pond)
  g.fillStyle=gold;g.beginPath();g.arc(-69,-110,13.4,0,TAU);g.fill()
  g.restore()
 }
 g.restore()
 g.save();g.globalCompositeOperation='destination-out'
 for(let j=0;j<4782;j++){
  g.fillStyle=j%2?'#0002':'#0005'
  g.fillRect(R()*768,R()*1280,.41+R()*2,1+R()**3*23.14)
 }
 g.restore()
 return texture(g.canvas,false,8)
}


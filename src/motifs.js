import {canvas,PI,TAU,texture} from './util.js'
import {CARS,rng,mix} from './data.js'
import {stamp} from './seals.js'

function line(g,p,c,w=3,k=1){
 g.save();g.lineCap=g.lineJoin='round';g.globalAlpha*=k;g.strokeStyle=c;g.lineWidth=w
 g.stroke(new Path2D(p));g.restore()
}
function fill(g,p,c,k=1){
 g.save();g.globalAlpha*=k;g.fillStyle=c;g.fill(new Path2D(p));g.restore()
}
function dot(g,x,y,r,c){
 g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
}
function leaf(g,x,y,a,width,length,c,R){
 g.save();g.translate(x,y);g.rotate(a);g.scale(length/124,width/21)
 let p='M0 0Q55 -26 124 -12 C76 -14 26 17 0 0'
 fill(g,p,c,.9)
 for(let j=0;j<14;j++){
  let start=R()*13,end=94+27*R(),offset=R()*11-7
  line(g,'M'+start+' '+offset+' Q41 '+(offset*.61-11)+' '+end+' -12',c,.74+R(),.32)
 }
 g.restore()
}
// Two strokes for each joint. Splayed bamboo leaves share a point of origin.
export function bamboo(g,c='#113f39'){
 let R=rng(97754)
 for(let q=0;q<2;q++){
  g.save()
  if(q===0){g.translate(88,167);g.rotate(-.265);g.scale(.87,.63);g.globalAlpha*=.41}
  let nodes=[[16,304],[208,241],[408,157],[610,86],[804,32]]
  for(let k=0;k<nodes.length-1;k++){
   let a=nodes[k],b=nodes[k+1]
   g.save();g.translate(...a)
   let angle=Math.atan2(b[1]-a[1],b[0]-a[0])
   g.rotate(angle)
   let L=Math.hypot(b[0]-a[0],b[1]-a[1])-8
   g.scale(L/178,(1-.163*k))
   fill(g,'M2 -8 Q74 -3 175 -8 Q174 0 177 5 Q87 6 3 9Z',c,.83)
   fill(g,'M-3 -13 Q7 0 2 12L8 9 Q12 1 8 -9Z',c)
   g.restore()
   if(k===0)continue
   let x=a[0],y=a[1]
   g.save();g.translate(x,y)
   line(g,'M-1 4 Q83 22 174 4 M100 13Q146 11 211 48',c,4)
   line(g,'M12 -6 Q35 -82 87 -104 M47 -71Q35 -78 29 -99',c,3.1)
   for(let [x,y,ang,l] of [[178,5,-.49,110],[180,7,-.18,141],[184,9,.31,88],[132,21,.893,83],[180,37,.726,132],[179,36,.38,116],[215,50,.18,89],[70,13,1.947,89],[75,12,1.23,118],[65,12,.67,99],[28,-93,-1.98,74],[29,-96,-1.45,65],[65,-92,-.88,69],[80,-104,-.36,113],[83,-106,-.02,91]]){
    leaf(g,x,y,ang+R()*.22,13+R()*16,l*(R()*.32+.78),c,R)
   }
   g.restore()
  }
  g.restore()
 }
}
// Fine wire ribs, hammer dots and the spiralling centre of an earring.
function butterfly(g,c='#e0e2da',surface='#423255'){
 g.save();g.translate(517,159)
 for(let s of [-1,1]){
  g.save();g.scale(s,1)
  let wing='M14 -10 C54 -104 170 -156 379 -143 Q280 -110 255 -31 C233 23 121 41 24 10 Z'
  let lower='M16 5C155 -1 223 31 193 94 C161 151 116 114 51 164 C72 105 38 71 16 5'
  fill(g,wing,c,.19);fill(g,lower,c,.32)
  line(g,wing,c,6);line(g,lower,c,5)
  for(let j=0;j<=6;j++){
   let u=j/6,x=100+144*u,y=-82+88*u
   line(g,'M20 2 Q'+(34+u*78)+' '+(-54+u*46)+' '+x+' '+y,c,2.6)
  }
  line(g,'M267 -97 C179 -129 92 -73 115 -38 C133 -12 198 -26 183 -61 C166 -82 124 -63 151 -46',c,5.1)
  for(let j=0;j<21;j++){
   let u=j/20,x=52+217*u,y=-60-192*u+131*u*u
   dot(g,x,y,j%2?3.43:5.4,c)
  }
  for(let j=0;j<4;j++){
   g.save();g.translate(65+j*31,28+j*4);g.rotate(.44*j-.83)
   line(g,'M0 0C-31 20 3 59 0 59 Q29 16 0 0',c,4)
   dot(g,0,24,5,c);g.restore()
  }
  for(let x=192;x<231;x+=16)dot(g,x,-52-(x-192)*.626,4,c)
  line(g,'M0 -24 Q30 -100 87 -133 C107 -141 122 -105 90 -111',c,3.9)
  line(g,'M363 -134 Q301 -80 307 -13 C313 33 348 9 345 -5',c,4.6)
  line(g,'M187 97 Q221 86 229 60 C233 97 197 128 175 126',c,3.6)
  g.restore()
 }
 for(let j=0;j<8;j++)dot(g,0,-32+j*15,13-j*.875,c)
 dot(g,0,-32,6,surface)
 g.restore()
}
function horse(g,c='#feeed0',mane='#214940'){
 g.save();g.translate(120,-8);g.scale(.98,.98)
 // A galloping horse in profile. Sinuous cutouts open up the mane and tail.
 let body='M82 143 Q71 150 57 145 Q46 144 54 128 L116 68 L127 39 L143 58 Q177 36 200 49 L251 67 Q192 60 182 76 Q240 58 290 88 Q216 77 193 95 Q259 83 317 104 Q262 100 250 110 Q326 118 399 104 C528 78 550 163 539 188 Q555 199 608 201 L657 192 L728 205 L752 222 L735 227 L670 216 L610 234 L513 231 Q491 238 449 210 Q360 217 278 211 Q234 240 195 232 L136 210 L85 248 L41 294 L9 302 L19 282 L66 231 L130 177 L181 190 L164 161 Q161 123 147 116 L120 126 L97 125 Z'
 fill(g,body,c)
 fill(g,'M224 198 Q141 220 130 227 L111 268 L91 308 L60 316 L64 305 L81 292 L108 217 L188 172Z',c,.823)
 fill(g,'M391 185Q468 175 491 196 L517 226 Q555 241 558 249 L648 271 L687 298 L668 306 L630 290 L533 271 L444 224Z',c,.808)
 fill(g,'M481 117 Q530 79 605 120 C698 163 729 109 749 78 Q734 141 689 151 Q824 160 879 87 Q826 204 655 169 Q693 200 744 189 C649 234 551 125 499 140Z',c)
 fill(g,'M91 145Q106 155 151 125 Q170 104 154 78 Q157 102 95 136',mane,.63)
 fill(g,'M314 122Q406 99 440 140 Q404 122 332 182Z',mane,.76)
 line(g,'M222 159 Q339 229 457 200 M167 77 Q191 160 249 171 M128 113 L174 84',mane,5,.82)
 dot(g,121,94,5.21,mane)
 g.restore()
}
// Resisted indigo dot bands on a diagonal wave. The width alternates to
// preserve the gesture when seen only as a small livery in the distance.
function waves(g,c='#f3edd8'){
 let R=rng(71)
 g.save();g.translate(16,3)
 for(let j=0;j<4;j++){
  let dx=j*213,dy=209-j*43
  g.save();g.translate(dx,dy)
  for(let q=0;q<5;q++){
   let r=35+q*22
   for(let k=0;k<r/3.8;k++){
    let a=mix(-PI*.81,.045,k/(r/3.8))
    let x=r*Math.cos(a),y=r*Math.sin(a)
    dot(g,x,y,2.47+(q===4?1.9:.6)*R(),c)
   }
  }
  fill(g,'M-97 46 Q-53 -6 1 1 C64 12 103 37 197 -4 Q123 58 43 29 Q-57 -9 -97 46',c)
  for(let k=0;k<29;k++){
   let u=k/28,x=-24+214*u
   dot(g,x,34+11*Math.sin(u*PI*1.18)-8*Math.cos(u*PI),2.4+2.57*R(),c)
  }
  g.restore()
 }
 line(g,'M-35 316 C378 316 744 231 985 8',c,6)
 line(g,'M82 317 C475 315 734 251 931 109',c,2.94)
 g.restore()
}
const shapes=[bamboo,butterfly,horse,waves]
export function design(id,g,x,y,w,h,angle=0,album=false){
 let a=CARS[id]
 g.save();g.translate(x,y);g.rotate(angle);g.scale(w/1024,h/320)
 shapes[id-6](g,album?['#194e46','#50415b','#af592d','#123b6b'][id-6]:a.graphic,album?'#f7ecce':a.trim)
 g.restore()
}
const cache=new Map()
export function engraving(id){
 if(!cache.has(id)){
  let g=canvas(1500,384)
  design(id,g,188,35,1124,310,0,true)
  stamp(g,1270,264,72,CARS[id].sigil)
  cache.set(id,g.canvas.toDataURL())
 }
 return cache.get(id)
}

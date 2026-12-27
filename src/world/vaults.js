import {PI,TAU} from '../util.js'
import {mix,clamp,rng} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'
const gold='#e7b467',butter='#ffe4a1',dark='#412a20',ink='#243331',ochre='#ba6f34'
const both=[-1,1]
function arch(b,p,form){
 const snow=form==='fort',desert=form==='mud',round=form==='moon',rock=form==='dark'
 const h=round?11.78:rock?13.86:desert?10.16:11.04
 const deep=round?.623:rock?4.812:snow?3.661:2.236
 const light=round?'#e7e4d6':desert?'#dda662':rock?p.stone:snow?'#bbced6':'#dbb27a'
 const wall=round?'#dedbcc':desert?'#b86c36':rock?p.rock:snow?'#546577':p.rock
 const R=rng(4387)
 // Voussoirs carry through the depth, leaving a continuous curved soffit.
 const shape=angle=>[5.963*Math.cos(angle),(round?3.52:3.932)+Math.sin(angle)*(round?6.54:4.523)]
 const radius=round?.427:rock?1.268:.754
 const n=round?28:rock?17:23
 for(let i=0;i<n;i++){
  const point=(j,v,z)=>{
   const a=PI*j/n,[x,y]=shape(a)
   return [x+Math.cos(a)*v,y+Math.sin(a)*v,z]
  }
  b.quad(point(i,0,deep),point(i+1,0,deep),point(i+1,0,-deep),point(i,0,-deep),wall,.653+.159*(i%2),rock?skin.rock:skin.brick)
  for(let k of both){
   const top=j=>{
    let q=point(j,radius,deep*k)
    return [q[0],h,k*deep]
   }
   const j1=point(i,radius,deep*k),j2=point(i+1,radius,deep*k)
   let extra=rock?R()*.212:i%2?.112:.043
   const f=(j,w)=>point(j,w,k*(deep+extra))
   b.quad(j1,j2,top(i+1),top(i),wall,.97+.11*R(),round?skin.plaster:rock?skin.rock:skin.brick,
    [j1[0]/3,j1[1]/3,j2[0]/3,j2[1]/3,j2[0]/3,h/3,j1[0]/3,h/3])
   b.quad(f(i,0),f(i+1,0),f(i+1,radius),f(i,radius),round?p.roof:light,.889+.139*(i%2),rock?skin.rock:skin.wall)
   b.quad(f(i,0),f(i+1,0),point(i+1,0,k*deep),point(i,0,k*deep),wall,.85)
  }
 }
 const half=5.963+radius
 for(let k of both){
  let x=k*half
  if(round){
   // A partial circle continues below the spring line of the moon window.
   const point=(u,z,v)=>[k*(5.963+.83*u*u+v),3.52*(1-u),z]
   for(let i=0;i<7;i++){
    let a=i/7,d=(i+1)/7
    b.quad(point(a,deep,0),point(d,deep,0),point(d,-deep,0),point(a,-deep,0),p.roof)
    for(let l of both)b.quad(point(a,l*deep,0),point(d,l*deep,0),point(d,l*deep,.478),point(a,l*deep,.478),p.roof)
   }
  }else{
   b.clad(skin.brick,x-k*radius/2,-2,0,radius,5.936,deep*2,rock?wall:light)
   b.prism(x-k*radius*.41,3.551,0,radius*1.294,.33,deep*2+.17,wall)
  }
  if(rock){
   for(let j=0;j<9;j++){
    let cx=x+k*(1.546+R()*1.731+j*.913)
    let size=1.61+R()*.896
    b.pole(cx,(R()-.51)*3.21,-4,14+R()*14,size,wall,.51+size*R(),6,skin.rock)
   }
   b.clad(skin.rock,k*9.33,-6,0,4.321,h+5.94,deep*2,wall)
  }else{
   const len=desert?4.14:round?4.59:4.37
   b.clad(round?skin.plaster:skin.brick,x+k*len*.5,-2,0,len,h+2,deep*2,wall)
   if(round){
    for(let q of both){
     b.clad(skin.lattice,x+k*2.6,2.286,q*(deep+.061),2.912,3.608,.133,ink)
     for(let y of [2.18,5.91])b.prism(x+k*2.56,y,q*(deep+.099),3.442,.174,.391,p.roof)
    }
   }
   if(desert){
    b.prism(k*9.15,-6,0,4.441,h+8.27,deep*2+.735,wall,1,.749,skin.wall)
    for(let y of [4.15,6.71,9.378])b.clad(skin.lintel,k*9.12,y,deep+.617,3.411,.879,.082,teal)
   }
  }
 }
 if(rock){
  for(let i=-3;i<=3;i++){
   let r=1.74+R()*1.346
   b.pole(i*2.14,(R()-.5)*2.86,10.82,3.78+R()*4.381,r,wall,.611*r,6,skin.rock)
  }
 }else if(round){
  b.prism(0,h-.441,0,22.26,.254,deep*2+.12,p.roof)
  b.roof(0,h,0,22.79,2.59,1.06,p.roof,ink,false,.828)
 }else{
  b.clad(skin.rail,0,h-.447,0,22,.441,deep*2+.386,desert?ochre:p.stone)
  b.prism(0,h-.02,0,22.881,.189,deep*2+.698,snow?'#f1f5fa':light)
  for(let j=-7;j<=7;j++){
   b.clad(skin.brick,j*1.456,h+.14,deep-.387,.891,1.313,1.02,wall)
   b.prism(j*1.456,h+1.42,deep-.387,1.034,.173,1.131,snow?'#deeef5':light)
  }
  if(snow){
   b.clad(skin.brick,0,h,0,9.341,4.85,5.57,p.rock)
   for(let j=-2;j<=2;j++)b.prism(j*1.774,h+2.39,2.821,.931,1.627,.11,'#152238')
   b.roof(0,h+4.83,0,11.45,7.083,2.478,'#c5d6e4','#e3eaee')
  }
 }
}
const teal='#1a7776'
function woodFrame(b,p,id,form){
 const big=form==='watch',temple=form==='fane',narrow=form==='eaves'
 const h=big?9.46:temple?8.74:narrow?7.809:7.711
 const wood=narrow?p.wood:temple?'#b5422a':big?'#833026':'#9d371c'
 const depth=big?4.17:temple?2.44:narrow?1.91:1.36
 for(let k of both){
  let x=k*5.935
  for(let d of both){
   let z=d*depth
   b.clad(skin.brick,x,-2.56,z,.99,3.86,1.084,p.stone)
   b.pole(x,z,1.23,h-1,.353,wood,.307,10,skin.wood)
   for(let r of [1.22,1.37,h-.947,h-.31]){
    b.pole(x,z,r,.146,.411,gold,.39,8)
   }
   for(let j=0;j<4;j++){
    let len=1.046+.483*j
    b.clad(skin.wood,x,h-.882+j*.284,z,len,.211,.447,j%2?wood:p.roof)
    b.clad(skin.lintel,x,h-.773+j*.29,z,.564,.267,len*.69,j%2?gold:wood)
   }
   b.lantern(x-k*(narrow?1.153:1.478),h-1.33,z+.062,p.lantern,narrow?1.373:1.831)
   if(temple)b.lantern(x+k*1.48,h-1.6,z-.16,teal,1.281)
  }
  b.prism(x,h-.654,0,.54,.648,depth*2.62,wood)
 }
 for(let d of both){
  b.clad(skin.lintel,0,h-.563,d*depth,13.731,.714,.426,temple?teal:wood)
  b.prism(0,h-.693,d*depth,13.286,.158,.452,gold)
 }
 for(let j=-8;j<=8;j++)b.prism(.83*j,h+.15,0,.344,.336,depth*2+2.376,wood)
 b.roof(0,h+.514,0,15.876,depth*2+3.418,temple?2.57:1.93,p.roof,p.rim,false,.656)
 if(temple||big){
  const y=h+1.161
  b.clad(skin.wood,0,y,0,big?11.14:7.79,3.768,depth*2,wood)
  let n=big?3:2
  for(let j=-n;j<=n;j++){
   b.clad(skin.lattice,j*1.49,y+.819,depth+.073,1.119,2.418,.151,p.roof)
   b.prism(j*1.49+.693,y+.651,depth+.17,.115,2.68,.087,gold)
  }
  b.clad(skin.lintel,0,y+3.467,0,n*3.21+2.68,.422,depth*2+.731,p.roof)
  b.roof(0,y+4.091,0,n*3.293+4.271,depth*2+2.69,3.215,p.roof,p.rim,false,.721)
 }
}
function silk(b,p,form,id){
 const d=form==='fringe',blue=form==='indigo'
 const c=blue?'#274568':d?'#ad2919':'#d95429'
 const wood=d?'#763127':p.wood
 for(let k of both){
  const x=k*5.914
  b.pole(x,0,-1,11.381,.216,wood,.137,9)
  for(let i of [1.3,1.57,7.41,8.73,10.092])b.pole(x,0,i,.14,.26,gold,.259,8)
  b.pole(x,0,10.246,.912,.214,d?gold:wood,.014,8)
  b.lantern(x+k*.391,7.71,.014,blue?'#ffd27f':p.lantern,1.437)
 }
 if(d){
  let pin=u=>[(u-.5)*11.86,8.768+Math.pow(u-.5,2)*5.51,.029]
  chain(b,Array.from({length:29},(_,i)=>pin(i/28)),dark,.045)
  for(let i=1;i<=11;i++){
   let [x,y,z]=pin(i/12),n=i%2?1.211:1.655
   let h=y-.671*n
   b.lantern(x,h,z,i%2?'#ffa030':'#ff3e16',n)
   beam(b,[x,h-.32*n,z],[x,h-.99*n,z],.027,butter,.058)
  }
 }else if(blue){
  b.prism(0,8.74,0,13.452,.204,.239,dark)
  for(let k=-3;k<=3;k++){
   let x=k*1.598
   const pin=(v,u)=>[x+(u-.5)*1.495+.168*v,8.872-2.821*v-.359*v**3*Math.sin(PI*u),.27*v+.24*Math.sin((u+v)*4.431)]
   relief(b,pin,11,8,k%2?'#243659':'#425777',skin.cloth)
   for(let h of [.13,.18,.836,.918])relief(b,(v,u)=>{let q=pin(h+v*.029,u);q[2]+=.028;return q},1,8,'#d2dcdf')
   for(let i=0;i<4;i++){
    let pt=(u,v)=>{
     let a=i*PI*.5+u*.5,r=.8-.62*v
     let q=pin(.461+Math.cos(a)*.176*r,.5+Math.sin(a)*.479*r)
     q[2]+=.046;return q
    }
    relief(b,pt,3,4,'#d9e8e7')
   }
  }
 }else{
  for(let k of both){
   let f=(u,v)=>[(u-.5)*11.944+k*.17,9.731+.71*Math.sin(u*8.117)*k+u*.12-1.37*Math.sin(PI*u)-.876*v,k*.341+v*.314+.884*Math.sin(4.97*u)]
   relief(b,f,29,5,k===1?c:teal,skin.cloth)
   for(let v of [.12,.94])chain(b,Array.from({length:31},(_,i)=>f(i/30,v)),gold,.052)
  }
  jewel(b,0,8.91,.761,.772,.767,.773,gold)
  ovalArc(b,0,8.91,.761,1.1,1.1,butter,.07)
 }
}
export function portico(make,p,id){
 for(let key of ['moon','fort','dark','mud'])make(key,b=>arch(b,p,key))
 for(let key of ['watch','fane','arch','eaves'])make(key,b=>woodFrame(b,p,id,key))
 for(let key of ['fringe','indigo','stole'])make(key,b=>silk(b,p,key,id))
 make('cables',b=>{
  for(let k of both){
   for(let z of both){
    let x=5.916*k
    b.pole(x,z*.721,-2.972,12.719,.29,dark,.246,8,skin.wood)
    for(let j=0;j<4;j++)b.pole(x,z*.721,1.27+j*2.607,.414,.36,ochre,.36,9,skin.wood)
   }
   beam(b,[k*5.794,5.619,.7],[k*2.68,8.391,.7],.153,dark)
   b.prism(k*5.874,8.701,0,.531,.63,2.371,p.wood)
   b.lantern(k*5.109,6.481,.16,p.lantern,1.396)
  }
  for(let d of both)b.prism(0,8.41,.719*d,13.98,.432,.592,dark)
  let pt=u=>[u*13.414-6.707,6.853+(u-.5)**2*10.32,1.142]
  chain(b,Array.from({length:27},(_,i)=>pt(i/26)),gold,.071)
  for(let i=0;i<11;i++){
   const [x,y,z]=pt(.1+.08*i)
   b.quad([x-.277,y,z],[x+.23,y-.083,z],[x+.29,y-.714,z+.196],[x-.26,y-.571,z+.263],i%3===0?'#bc2520':i%3===1?'#efad38':teal,1,skin.cloth)
  }
 })
}

import {rng,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {pen,arcPen,spot} from '../wash/nib.js'
import {leaf,ruyi} from '../world/inkmarks.js'

const {cos,sin}=Math
const rice='#fffcd5',gold='#ffcd71',dye=['#b3351b','#0c6869'],light=['#ff9a46','#87eadf'],shade=['#4c161e','#102f4b']
// Two one-stroke drawings, a flame and a single drop of celadon glaze.
// The unpainted strip is the neutral portion of the actual take-off line.
function sigil(g,j){
 g.save()
 g.scale(1,1.232);g.translate(0,9)
 const draw=(d,c,w=0)=>{
  const p=new Path2D(d)
  if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
  else{g.fillStyle=c;g.fill(p)}
 }
 if(!j){
  draw('M-7 -129Q21 -104 17 -70T34 -26Q47 -46 46 -67C85 -27 83 19 47 49C86 37 97 8 102 -3C106 55 57 106 7 107C-69 110 -100 53 -90 -24Q-81 6 -56 19C-77 -41 0 -64 -7 -129Z',rice)
  draw('M-7 87C-56 75 -68 33 -33 2Q-35 18 -21 23Q8 -2 -6 -60C39 -31 11 16 48 3Q71 71 -7 87Z',dye[j])
  draw('M0 71C-47 57 -2 34 2 -6C28 26 43 53 0 71Z',rice)
  pen(g,[[-76,-39,.4],[-63,-79,15],[-25,-116,.1]],light[j],99,12)
 }else{
  draw('M1 -126C18 -63 91 -17 91 32A92 87 0 0 1 -91 32C-91 -14 -19 -67 1 -126Z',rice)
  draw('M-7 -73C-14 -33 -70 .01 -70 34C-62 88 1 118 48 62Q-7 84 -7 49C-9 16 44 23 23 60C91 -3 -12 -1 -7 -73Z',dye[j])
  arcPen(g,6,28,62,4.973,6.861,light[j],14)
  spot(g,-37,19,13,rice,-.613,.613)
 }
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  pen(g,[[3,156,1],[71,117,7],[104,84,18],[151,71,.1]],gold,475,17)
  pen(g,[[9,179,1],[61,141,13],[151,90,1]],light[j],875,9)
  g.restore()
 }
 g.restore()
}
export function twinPrint(landing){
 return leaf((g,w,h)=>{
  const R=rng(landing?1098:258518)
  for(let j=0;j<2;j++){
   g.save()
   g.translate(512,0);g.scale(j?1:-1,1)
   let tone=g.createLinearGradient(0,0,0,h)
   const bands=landing?[0,.185,.553,.783,1]:[0,.224,.51,.754,1]
   for(let n=0;n<5;n++)tone.addColorStop(bands[n],[shade[j]+'f0',dye[j]+'ec',shade[j]+'ce',dye[j]+'b5',dye[j]+'00'][landing?4-n:n])
   if(landing)g.fillStyle=tone,g.fillRect(0,0,511,h)
   else{g.fillStyle=tone;g.fillRect(37,0,475,h)}
   let start=landing?0:h
   for(let q=0;q<1664;q++){
    let x=R()*457+42,y=R()*h,d=R()**1.7*362+4,r=R()**1.23
    g.fillStyle=q%5?light[j]:rice;g.globalAlpha=r*.16*Math.min(1,Math.abs(y-start)/231)
    g.fillRect(x,y,1+R()*4,landing?d:-d)
   }
   g.globalAlpha=1
   let inner=landing?9:37
   for(let x of [inner,477,506]){
    pen(g,[[x,landing?1:0,landing?0:16],[x-2,h*.41,7],[x+1,h*.88,16],[x,landing?h:h-24,landing?18:.1]],x===inner?rice:gold,1973+x,8,.98)
   }
   if(!landing){
    g.translate(252,319);g.scale(j?1:-1,1)
    sigil(g,j)
    g.scale(j?1:-1,1);g.translate(-252,-319)
    for(let k of [-1,1]){
     g.save();g.translate(252,0);g.scale(k,1)
     for(let i=0;i<4;i++){
      const y=603+259*i,d=1-i*.132
      pen(g,[[4,y+1,2],[57,y+76,61*d],[128,y+128,52*d],[191,y+111,.7]],shade[j],317+i,28)
      pen(g,[[4,y-7,7],[56,y+61,56*d],[126,y+113,47*d],[196,y+84,.2]],i===0?rice:light[j],261+i,23)
      pen(g,[[9,y+56,.3],[74,y+121,15],[147,y+133,.24]],gold,373+i,13)
     }
     for(let i=0;i<3;i++){
      const y=168+i*123,d=1-i*.153
      pen(g,[[91,y+81,.1],[139,y+38,31*d],[180,y-27,18],[198,y-95,.3]],i?light[j]:gold,241+i,11)
     }
     g.restore()
    }
   }else{
    for(let gap of [0,33]){
     arcPen(g,0,588,171+gap,-1.569,1.57,gap?gold:rice,gap?13:29,1.132)
     pen(g,[[11,538,.1],[77,523,36],[73,607,21],[36,596,16],[58,556,1]],rice,501+j,23)
    }
    for(let k=0;k<5;k++){
     let x=324+k*16
     pen(g,[[x+66,1023,1],[x-42,826,14],[x-97,688,42],[x+56,466,13],[x,63,0]],k%2?gold:light[j],518+k,17)
    }
   }
   g.restore()
  }
  for(let j=0;j<3;j++){
   g.fillStyle=j===1?gold:rice;g.fillRect(4,landing?h-j*13-8:j*13,1016,j===1?11:5)
  }
 },1024,landing?1024:1536)
}

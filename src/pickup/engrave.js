import {canvas,PI,TAU} from '../util.js'
import {rng} from '../data.js'
import {charms} from './catalog.js'

// Painted for recognition at speed. The large silhouettes are filled
// shapes; one or two cut lines survive even at the smallest mip level.
const brass='#ebc882',linen='#fff1cc'
export function pictogram(g,k){
 const c=charms[k],dark=c.ink
 const fill=(d,col=linen)=>{g.fillStyle=col;g.fill(new Path2D(d))}
 const pen=(d,w=2,col=linen)=>{g.lineWidth=w;g.strokeStyle=col;g.stroke(new Path2D(d))}
 const dot=(x,y,r,col=linen)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=col;g.fill()}
 g.lineJoin=g.lineCap='round'
 switch(k){
  case 0: // Wind-blown command pennant
   fill('M-27 -1 Q-8 -7 8 -24 Q8 -15 1 -9 L26 -22 Q19 -7 9 -4 L19 -5 Q12 4 1 5 Q-5 7 -14 18 L-12 7 Q-20 2 -27 -1')
   pen('M-17 1 Q-8 1 12 -11 M-10 4 L4 0',1.85,dark)
   fill('M-29 14 Q-11 23 -3 12 C7 -1 24 -5 26 5 C29 13 19 17 14 12 C29 12 23 -1 12 5 Q6 8 3 15 Q-8 29 -29 14',brass)
   fill('M-28 8 Q-20 13 -13 10 Q-16 16 -28 8 M-22 -8 Q-17 -14 -5 -16 Q-18 -8 -22 -8')
   dot(21,7,1.72,linen)
   break
  case 1: // Auspicious cloud
   fill('M-26 15 Q-19 12 -19 7 C-34 8 -30 -10 -18 -9 C-17 -20 -1 -27 9 -16 Q16 -9 12 -1 C19 -14 34 -4 26 7 Q22 13 13 10 Q5 18 -8 17Z')
   pen('M-25 3 C-22 -3 -13 0 -13 -8 M-9 8 C2 8 10 1 7 -7 C4 -16 -10 -15 -8 -5 C-7 0 1 0 1 -5 M11 7 C12 2 21 -2 22 5',2.7,dark)
   fill('M-28 20 C-14 14 -4 23 8 17 Q21 11 27 14 Q16 14 10 21 Q0 25 -13 21Z',brass)
   fill('M13 -18L15 -25 17 -18 23 -16 17 -14 15 -9Z',brass)
   break
  case 2: // Bell and clapper
   pen('M-4 -17 Q-10 -25 0 -26 Q10 -25 4 -17',3,brass)
   fill('M-23 17 Q-15 10 -16 -3 C-16 -14 -10 -20 0 -20 C11 -20 16 -13 16 -4 Q16 10 23 17 Q11 22 0 19 Q-16 21 -23 17')
   pen('M-15 -8 Q1 -6 15 -8 M-19 10 Q-4 13 0 11 Q9 13 19 10',2.8,dark)
   fill('M0 -6 L7 2 L0 10 L-7 2Z',dark)
   dot(0,2,2.66,brass)
   for(let x of [-11,11]){dot(x,2,1.79,dark);dot(x,-2,1.27,dark);dot(x,6,1.28,dark)}
   fill('M-5 21 L5 21 Q0 30 -5 21',brass)
   pen('M-20 -11 Q-28 -2 -21 7 M20 -11 Q28 -2 21 7',2.48,brass)
   break
  case 3: // Side view of a horned ink dragon
   fill('M-23 -22 Q-18 -17 -6 -18 L-10 -27 L1 -17 L7 -17 L7 -23 L13 -16 L10 -11 L21 -6 L26 -6 L23 3 L10 3 L3 -1 Q-5 0 -6 7 C-6 12 5 9 13 6 Q6 17 -2 18 L9 23 Q-8 28 -18 15 Q-24 6 -12 -3 L-24 -1 L-15 -9 L-27 -11 L-12 -13Z')
   pen('M-7 -12 Q0 -7 9 -7 M-15 14 Q-21 3 -4 -4',2.49,dark)
   dot(4,-9,2,dark);dot(21,-3,1.47,dark)
   fill('M-6 16 C1 24 13 15 21 19 Q11 14 0 18 M15 5 Q23 7 28 13 Q18 7 12 10 M-26 8 Q-21 26 -9 24 Q-23 15 -20 4',brass)
   break
  case 4: // Jointed bamboo
   fill('M-22 20 L-16 2 L-10 3 L-15 22 Z M-16 -1 L-12 -19 L-5 -18 L-10 .5 Z M-9 22 L-4 10 L3 12 L-2 24 Z M-4 7 L1 -6 L8 -3 L4 9 Z M3 -9 L8 -23 L16 -20 L9 -6 Z')
   pen('M-20 -1 L-9 1 M-6 7 L5 12 M2 -8 L11 -3 M7 -23 L16 -19',2,brass)
   fill('M-9 -8 Q-23 -18 -25 1 Q-13 -2 -9 -8 M8 -9 Q18 -19 25 -14 Q18 -7 8 -9 M6 5 Q24 -3 26 10 Q18 12 6 5 M8 8 Q21 12 17 23 Q8 17 8 8',brass)
   break
  case 5: // Palmate fan
   fill('M-8 16 C-23 8 -29 -5 -21 -13 Q-18 -21 -9 -20 Q-2 -26 7 -20 C18 -22 22 -13 22 -10 C30 2 16 13 4 14 Q0 19 -8 16')
   g.save();g.translate(-5,14)
   for(let [x,y] of [[-16,-19],[-10,-28],[-2,-30],[8,-35],[17,-26],[24,-18],[19,-10]])pen('M0 0 Q'+(x*.58+3)+' '+(y*.57)+' '+x+' '+y,1.7,dark)
   g.restore()
   pen('M-8 24 L-3 11 Q4 -3 7 -19',3.7,brass)
   pen('M-12 10L2 16 M-14 14L-1 19',2.34,brass)
   break
 }
}
const cache=[]
const urls=[]
function rosette(g,r,amp,sides=8){
 g.beginPath()
 for(let i=0;i<=144;i++){
  let t=i*TAU/144,k=r+amp*Math.cos(t*sides)
  g.lineTo(k*Math.cos(t),k*Math.sin(t))
 }
 g.closePath()
}
export function badge(k){
 if(cache[k])return cache[k]
 const c=charms[k],g=canvas(256),rand=rng(941467+k*171)
 g.translate(128,128);g.scale(3,3)
 rosette(g,39,2.37)
 g.fillStyle=c.ink;g.fill();g.save();g.clip()
 let dye=g.createLinearGradient(-13,-34,14,38)
 dye.addColorStop(0,c.color);dye.addColorStop(.61,c.color);dye.addColorStop(1,c.ink)
 g.fillStyle=dye;g.fillRect(-44,-44,88,88)
 for(let i=0;i<440;i++){
  let x=rand()*86-43,y=rand()*86-43
  g.globalAlpha=rand()*.148
  g.fillStyle=i%3===0?c.ink:c.light
  g.beginPath();g.ellipse(x,y,rand()**5*9+.165,rand()*1.46,-.44,0,TAU);g.fill()
 }
 g.restore()
 for(let [r,amp,w,col] of [[38.3,2.37,1.61,c.ink],[36.9,2.26,1.51,brass],[31.8,0,1.14,'#fceac7d1']]){
  rosette(g,r,amp);g.strokeStyle=col;g.lineWidth=w;g.stroke()
 }
 g.fillStyle=c.light
 for(let i=0;i<8;i++){
  g.rotate(PI*.25);g.beginPath();g.moveTo(-3.6,-34.33);g.lineTo(0,-37);g.lineTo(3.6,-34.4);g.lineTo(0,-33);g.fill()
 }
 g.save();g.rotate(-.071);pictogram(g,k);g.restore()
 return cache[k]=g.canvas
}
export function charmURL(id){return urls[id]||(urls[id]=badge(id).toDataURL())}

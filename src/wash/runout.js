import {isFull} from '../nitro.js'
import {clamp,rng,smooth} from '../data.js'
import {pen,plate,put,rice,spot,swift} from './nib.js'

// This is elapsed race time, entirely separate from the next charge.
// Dimensions are the same in the rear camera and in the cockpit inlay.
const {sin,cos,min}=Math
const modes=[
 ['#244c4d','#679f9d','#cafff1','#fffef2'],
 ['#80241b','#df4330','#ffaf7d','#fff6d8']
]
export const surgeTint=a=>modes[+(isFull(a))][2]
export const surgeName=a=>isFull(a)?'大满':'小满'
function bath(stage){
 return plate('runout-'+stage,282,44,c=>{
  const R=rng(2508),[dark,mid,pale,light]=modes[+!!stage]
  const ground=stage===-1
  const spine=[[-131,1,.1],[-120,-.4,14.2],[-100,-.62,15],[-65,.44,14],[-18,-.6,12.3],[41,.36,14.1],[84,-.39,13.1],[117,-.67,12.84],[129,-2,1]]
  if(ground){
   pen(c,spine.map(([x,y,w])=>[x,y,w*1.55]),'#061f22',180,18,.89,2.4)
   pen(c,spine,'#526563',181,14,.715,2.4)
   pen(c,[[-129,8,0],[-94,7.77,1.4],[-38,6.6,.55],[49,7.8,.87],[133,3.7,.1]],'#c3dec4',540,2,.521)
   return
  }
  const ink=c.createLinearGradient(0,-8,0,8)
  ink.addColorStop(0,mid);ink.addColorStop(.228,pale);ink.addColorStop(.61,pale);ink.addColorStop(1,dark)
  pen(c,spine,ink,488,19,.989)
  pen(c,[[-128,1,.5],[-104,-2,4.6],[-69,.55,2.31],[-31,-1.68,3.99],[37,1.7,1.76],[114,-3,.02]],light,976,5,.717)
  pen(c,[[-130,2.82,.1],[-86,3.1,1.69],[-25,1.81,.401],[37,3.81,2.04],[101,1.7,2.08],[126,-2.2,.01]],light,919,4,.78)
  c.lineCap='round'
  for(let i=0;i<41;i++){
   const x=-126+R()*226,y=R()*12.4-6.2
   c.globalAlpha=.116+R()*.569;c.strokeStyle=i%5?light:dark;c.lineWidth=.31+R()*.711
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+12,y-1.1,min(125,x+14+R()*61),y-.37+1.47*R());c.stroke()
  }
 })
}
export function runout(g,a,W,y,h=14,flecks=true){
 if(!(a.surge>0&&a.surgeSpan>0))return
 const k=clamp(a.surge/a.surgeSpan),i=+(isFull(a))
 const [dark,mid,pale,light]=modes[i]
 const x=(k-.5)*248,v=(a.surgeSpan-a.surge),scale=smooth(k,0,.031)
 g.save()
 g.translate(0,y);g.scale(W/248,h/14);g.globalAlpha*=scale
 put(g,bath(-1))
 // Split the brush at its moving edge. A few hairs and drops roll off
 // into the dry part of the stroke. Seek, pause and resume use no clock.
 g.save();g.beginPath();g.moveTo(-140,-19);g.lineTo(x+9,-19);g.lineTo(x+5,-8)
 g.lineTo(x+2,-6);g.lineTo(x+5,-5);g.lineTo(x-1,-2);g.lineTo(x+2,1)
 g.lineTo(x-4,4);g.lineTo(x-3,7);g.lineTo(x-9,16);g.lineTo(-140,16);g.clip()
 put(g,bath(i));g.restore()
 if(a.eclipse){
  // 晷影内保留原进度，只在停住的位置露一轮缺月。
  g.save();g.translate(x+2,-1);g.rotate((a.eclipse.side||1)*.411)
  g.fillStyle='#142932'
  g.beginPath();g.arc(0,0,9.41,0,2*Math.PI);g.fill()
  g.strokeStyle='#fbd17d';g.lineWidth=2.17
  g.beginPath();g.arc(0,0,8.116,.434,6.7-6.153*clamp(a.eclipse.age/a.eclipse.span));g.stroke()
  g.restore();g.restore();return
 }
 const f=.66+.19*cos(v*13)
 swift(g,[[x-46,-1,0,.04],[x-16,-.33,0,1.04],[x-3,-1,0,3.15],[x+6,-5,0,.41]],light)
 spot(g,x-.7,.2,9.41,pale,-.847,.451)
 spot(g,x-.63,-.56,7.96,light,-.867,.341)
 spot(g,x+1.687,-2.34,4+f,rice,-.86,.672)
 if(flecks){
  for(let j=0;j<10;j++){
   const u=(j*.61803+v*(2.39+(j%4)*.21))%1
   const dx=3+u*(12+(j%5)*6)
   const dy=(j%3===1?1:-1)*(1.9+u*(7+j%8)+sin(u*5.45+j)*2.34)
   g.globalAlpha=scale*(1-u)*smooth(.989-k,0,.081)
   spot(g,x+dx,dy,(2.98-(j%3)*.59)*(1-.58*u),j%3?pale:light,-.26-.37*cos(u*2),.477)
  }
 }
 g.restore()
}

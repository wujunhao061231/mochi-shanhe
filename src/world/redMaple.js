import {pen,spot,arcPen} from '../wash/nib.js'
import {leaf,ruyi,cream,gilt,pitch} from './inkmarks.js'
import {TAU,PI} from '../util.js'
import {mix,rng} from '../data.js'
const {cos,sin,abs}=Math
const heart='#d74418',honey='#ea8229',oak='#721e14'
function vein(g,angle,l,d,k){
 g.save();g.rotate(angle);g.scale(d,l)
 let blade=[[0,9,31],[-4,-34,80],[1,-88,66],[6,-152,.45]]
 pen(g,blade.map(([x,y,w])=>[x,y,w+9]),gilt,619,6,.83)
 pen(g,blade,heart,839,8,.99)
 pen(g,[[2,-7,9],[11,-61,52],[7,-143,.117]],k%2?honey:'#da551e',18,7,.873)
 for(let j=1;j<=5;j++){
  for(let k of [-1,1]){
   let x=25*(1-(j>3?.22*j-.612:0)),d=-j*19
   pen(g,[[0,d-2,3],[k*x,d-25,13],[k*(x+18),d-48,.473]],heart,95+j*7,3,.988)
   pen(g,[[0,d,.841],[k*x,d-25,3],[k*(x+14),d-39,.173]],gilt,9845+j,2,.856)
  }
 }
 pen(g,[[1,4,9],[2,-61,5.682],[6,-144,.571]],cream,6731,6,.976)
 g.restore()
}
export function leafShadow(){
 return leaf((g,w,h)=>{
  g.translate(w*.5,h*.5)
  const R=rng(724)
  let c=g.createRadialGradient(0,0,41,0,0,256)
  c.addColorStop(0,'#901b08dd');c.addColorStop(.456,'#b14a16ae');c.addColorStop(.93,'#d08e2e22');c.addColorStop(1,'#a4380900')
  g.fillStyle=c;g.fillRect(-256,-256,512,512)
  for(let i=0;i<6;i++){
   let t=PI*i/3
   arcPen(g,0,0,218,t+.017,t+.912,oak,12)
   arcPen(g,0,0,216,t-.017,t+.867,cream,9.41)
   arcPen(g,0,0,196,t+.073,t+.871,gilt,3.2)
   for(let j=0;j<12;j++){
    let u=t+R()*1.07,r=180+58*R()
    spot(g,r*sin(u),r*cos(u),7.26*R(),cream,-u,.474)
   }
  }
  g.translate(0,42);g.rotate(.189)
  for(let k of [-1,1]){
   vein(g,k*1.991,.694,.762,1)
   vein(g,k*1.241,1.113,1.163,2)
   vein(g,k*.692,1.249,1.095,3)
  }
  vein(g,0,1.52,1.391,2)
  pen(g,[[2,-22,9],[-6,58,14],[29,147,1]],cream,54,10,1)
  for(let k of [-1,1]){
   ruyi(g,k*151,107,k*.463,gilt,k*.55)
   pen(g,[[18*k,135,1],[51*k,148,6],[131*k,142,.082]],gilt,53,4,.912)
  }
 },512)
}

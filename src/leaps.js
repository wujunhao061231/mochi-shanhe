import {journeys} from './journeys/atlas.js'
import {leaves} from './lanternBascule.js'
import {mix,smooth} from './data.js'
import {runway} from './flightline.js'

// Stations measure the high end of a ramp. Different pitches and run-ups
// let a low shelf fit on a bend and a steeper one carry the player across
// a longer, straighter part of the valley. Speeds stay with the vehicle.
const plans=[
 [[560,-3.45,.691],[1568,3.6,.745],[3794,4.6,.785],[6503,-4.41,.54],[8003,-4.67,.522]],
 [[1647,3.65,.664],[3822,-3.8,1.024]],
 [[526,-4.45,.737],[1815,4.1,.56],[3536,-4.85,.83],[5009,-3.4,.762],[6251,4.12,.533]],
 [[1507,-3.1,.552],[3296,4.783,.967],[7349,-3.2,.717],[8930,2.97,.66],[10517,-3.41,.677]],
 [[940,3.56,.579],[1692,0,.704],[2981,3.9,.529],[3923,3.56,.591],[5678,0,.701],[6652,3.14,.644]],
 [[936,-3.56,.685],[1651,3.21,.556],[2413,0,.735],[3904,3.11,.708],[4430,3.9,.502],[5017,-4.03,.581],[5889,0,.853],[7019,3.8,.967],[7747,-3.56,.963],[8551,0,.598]],
 [[928,0,.806],[2118,-3.56,.913],[2868,0,.711],[4504,-3.5,.867],[5516,0,1],[6844,0,.871],[8055,-3.56,.686],[9580,0,.42],[10209,3.32,.542]],
 [[389,0,.544],[1451,-3.4,.547],[2957,-3.56,.816],[4247,0,.861],[5214,3.56,1.036],[6492,0,.96],[7693,0,.507],[8596,-3.56,.966],[10032,0,1.013],[10997,0,.411]],
 [[459,2.01,.923],[1439,3.56,.691],[2572,3.56,.82],[2747,-3.33,.945],[6459,2.58,.781],[7083,3.47,.916],[7939,0,.957],[9532,-4,.947]],
 [[449,3.1,.582],[1927,3.56,.956],[2564,3.56,1.024],[4030,-3.4,.828],[5079,3.79,.916],[6450,0,.98],[7886,-3.41,1.077],[9148,-3.13,.735],[10030,-3.13,.437],[10321,-3.56,.707]]
]
plans.push(...journeys.map(j=>j.ramps))
// A slightly longer surface on the shallow blades makes it easier to
// choose the near edge. Heights reflect the actual pitch of that surface.
export function ramp(s,x,power,route=0,scale=1){
 const length=route?16.4:14+(1-power)*3.9
 const h=1.72*(length/14)*power
 return {s,x,route,len:length/scale,h,w:route?5.83:5.9,power}
}
// The outer bevel removes the vertical side wall. Use the same surface
// for the rendered slats, the rise of the vehicle and the take-off angle.
export function apron(u){return u<.136?u*u*(2-u/.136)/.136:u}
export function flank(j,x){
 return smooth(j.w*.5-Math.abs(x-j.x),0,j.hoist?2.214:.652+.214*j.h)
}
export function mainRamps(id){
 const ramps=plans[id].map(([s,x,p])=>ramp(s,x,p))
 if(id===1)ramps.push(...leaves())
 return ramps
}

// The four continuous sky paths have neither an opening nor a forced
// launch. Carry a real straight through both horizontal and vertical
// curves so a clean steering release gives a predictable touchdown.
const sites={
 凌霄台:[.3047,115.77,.83,94.26,70.85,-.01154,6.4,-5.17,[.373,.3303,.3591,.3253]],
 霞光顶:[.3007,103.97,.78,100.14,96.88,.01358,-6.3,-1.4,[.3296,.3733,.386,.3209]],
 猿猱径:[.501,109,.763,93.23,93.14,-.00581,4.42,.4,[.3539,.3234,.3203,.3478]],
 揽月台:[.3179,101.71,.742,74.24,75.41,.0105,-6.4,.56,[.3256,.361,.3645,.3209]]
}
export function flightPath(bez,name,rolloff){
 const [at,d,p,front,back,cant,slide,shift,arms]=sites[name]
 return runway(bez,at,d,{rolloff,lead:22,tail:7,back,front,cant,slide,shift,arms})
}
export function skyRamp(f){
 let [at,d,p]=sites[f.name]
 return ramp(f.s+f.ds*at,0,p,f.id,f.scale)
}
// The west gallery crosses a much lower hairpin. Its crown used to
// unload the tyres just before the launch, then the lane would fall
// away faster than the landing trajectory. Fit continuous grades to
// the two joins and integrate them to meet the lower deck exactly.
function moonSlope(len,points){
 const p=x=>points(x/len).y
 const y=p(0),e=p(len),m=(p(.1)-y)*10,z=(e-p(len-.1))*10
 const a=87.4,b=190.1,c=len-58.1,fall=-.198
 const grade=(e-y-.5*(a*m+(c-b)*fall+(len-c)*(fall+z)))/(.5*a+(b-a)+.5*(c-b))
 const leg=(t,l,d,k)=>t*(d+.5*(k-d)*t/l)
 const y1=y+leg(a,a,m,grade),y2=y1+(b-a)*grade,y3=y2+leg(c-b,c-b,grade,fall)
 return (ratio)=>{
  const s=len*ratio
  if(s<a)return y+leg(s,a,m,grade)
  if(s<b)return y1+(s-a)*grade
  if(s<c)return y2+leg(s-b,c-b,grade,fall)
  return y3+leg(s-c,len-c,fall,z)
 }
}
export function ridgeLine(name,len,points){
 if(name==='揽月台')return moonSlope(len,points)
 const [at,d]=sites[name]
 const a=at*len-29,b=a+d+48
 const g=Math.max(a-86,8),h=Math.min(len-9,b+88)
 const height=d=>points(d/len).y
 const u=height(a)+.248,v=height(b)+.631
 const tilt=(v-u)/(b-a)
 const y0=height(g),y1=height(h)
 const m0=.5*(height(g+1)-height(g-1)),m1=.5*(height(h+1)-height(h-1))
 const ease=(q,l,p,k,r,m,s)=>{
  let x=(q-l)/(r-l),w=1-x
  return mix(p,m,x*x*(1+2*w))+(r-l)*x*w*(w*k-x*s)
 }
 return (ratio,y)=>{
  let q=ratio*len
  if(q<=g||q>=h)return y
  if(q<a)return ease(q,g,y0,m0,a,u,tilt)
  if(q>b)return ease(q,b,v,tilt,h,y1,m1)
  return u+(q-a)*tilt
 }
}

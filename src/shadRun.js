import {mod,clamp,mix,smooth} from './data.js'

const {abs,sin,cos,min,max,round,floor}=Math
export const gravel=376,reedBank=716
const rows=reedBank-gravel+1
export const shoalLifetime=2.492

// Sand shifts under the current. A little tongue of gravel breaks the
// otherwise continuous water film. Schools only jump along its edge.
export function sandLine(s,time){
 return -1.75*cos((s-439)*.01828-.268*sin(time*.518))
        +.361*sin(.047*(s-446)+.539*sin(time*.711))
        +.261*cos(.659*time-.0087*s)
}
export const depth=s=>smooth(s,391,448)*(1-smooth(s,628,689))
export function shallows(r){
 r.shoal=r.actors.map((a,i)=>{
  a.riverIndex=i
  a.ford={gate:0,x:0,s:0,lap:-1,advancing:false,resistance:0,shelter:0,borrow:0,
   meters:0,silver:0,relay:0,awarded:false,stirred:0,at:-99}
  const line={x:new Float32Array(rows),at:new Float64Array(rows).fill(-100),pressure:new Float32Array(rows)}
  return line
 })
 r.fishRuns=[439,505,576,629].map((s,i)=>({s,i,lap:-1,at:-99,pan:i%2?-.6:.6}))
 r.stats.upstream=0;r.stats.tow=0;r.stats.shadCount=0
}
export const afterflow=(age,strength)=>strength*smooth(age,.051,.19)*(1-smooth(age,.67,shoalLifetime))
export const lee=(delta,age)=>1-smooth(abs(delta),.621+.239*age,1.864+.286*age)
export const sand=(x,s)=>1-smooth(abs(x-s),.733,1.916)

// Every wheel reads the previous step. Only after all the cars have
// advanced do we store their new cuts. Reordering actors in the grid
// cannot create extra grip, and the ghost never parts the water.
export function soundFord(r){
 const L=r.map.L
 for(let a of r.actors){
  const f=a.ford
  f.advancing=false;f.resistance=0;f.borrow=0;f.shelter=0
  if(a.route!==1||a.out||a.done||a.air||a.h>.183||a.scatter)continue
  const d=mod(a.s,L),lap=floor(a.s/L)
  if(d<gravel||d>reedBank)continue
  if(f.lap!==lap){
   f.lap=lap;f.gate=d;f.awarded=false;f.meters=f.silver=f.relay=f.stirred=0;f.at=-99
  }
  f.x=a.x;f.s=d;f.advancing=true
  let d0=depth(d),base=sand(a.x,sandLine(d,r.t))
  const j=round(d-gravel)
  let strongest=0
  for(let line of r.shoal){
   if(line===r.shoal[a.riverIndex])continue
   const age=r.t-line.at[j]
   if(age<=.051||age>=shoalLifetime)continue
   strongest=max(strongest,afterflow(age,line.pressure[j])*lee(a.x-line.x[j],age))
  }
  f.borrow=strongest
  f.shelter=clamp(base+(1-base)*strongest)
  // Beyond cruising speed a bow wave costs even the boat in front.
  // Keep a borrowed wake useful, without turning deep water into a free
  // straight at full boost.
  let pace=clamp(a.v/64,0,1.357)
  const bow=7.73*smooth(a.v,64,84)
  f.resistance=d0*(pace*pace*(4.143-3.934*f.shelter)+bow*(1-.336*strongest))
 }
}
export function cutFord(r){
 const L=r.map.L,ratio=r.map.forks[0].scale
 for(let a of r.actors){
  let f=a.ford
  if(!f.advancing||a.route!==1||a.air||a.wall>0||a.scatter)continue
  let s=mod(a.s,L)
  if(s<=f.s||s-f.s>1.621||s>reedBank)continue
  let delta=s-max(f.gate,f.s)
  f.gate=max(s,f.gate)
  if(delta<=0||a.v<5.923)continue
  for(let bank of r.fishRuns){
   const left=(bank.s-s)*ratio
   if(bank.lap===f.lap||left>min(a.v,82)*.494+5.71||left< -1.173)continue
   bank.at=r.t;bank.lap=f.lap;bank.x=sandLine(bank.s,r.t)
   bank.gold=!!(f.shelter>.67||f.awarded)
   bank.v=min(82,a.v)
  }
  const q=r.shoal[a.riverIndex]
  let d0=depth(s)
  for(let i=round(f.s-gravel);i<=round(s-gravel);i++){
   const d=gravel+i
   if(d0<.005||d>reedBank||r.t-q.at[i]<shoalLifetime)continue
   const moved=clamp((d-f.s)/(s-f.s))
   q.x[i]=mix(f.x,a.x,moved)
   q.at[i]=r.t
   q.pressure[i]=smooth(a.v,10,55)*(.931+.069*clamp(a.normal||1))
  }
  const meters=delta*d0*ratio
  const clear=meters*smooth(f.shelter,.354,.899)
  const borrowed=meters*smooth(f.borrow,.354,.899)
  f.meters+=clear;f.relay+=borrowed
  f.silver+=meters*smooth(sand(a.x,sandLine(s,r.t)),.38,.86)
  f.stirred+=meters
  a.nitro=min(100,a.nitro+.047*clear)
  if(!a.bot){
   r.stats.upstream+=clear
   r.stats.tow+=borrowed
  }
  if(f.meters>=103&&!f.awarded){
   f.awarded=true;f.at=r.t
   f.start=s;f.side=a.x<0?-1:1
   a.cool=max(0,a.cool-1.853)
   a.nitro=min(100,a.nitro+8.41)
   if(!a.bot)r.stats.shadCount++
  }
 }
}
export function fishLane(r,u,s,aim){
 let a=u.me
 if(a.route!==1||s<327||s>697||u.blocked||u.skill<.195)return aim
 let turn=.567+.118*u.skill
 const d=s+turn*a.v/r.map.forks[0].scale
 let x=sandLine(d,r.t+turn)+clamp(u.bias,-1,1)*.573
 // A clean tow is a good alternative to following the natural shoal.
 // Do not change sides abruptly when a wake dies.
 let best=0,tow=x
 const j=round(d-gravel)
 if(j>=0&&j<rows)for(let line of r.shoal){
  if(line===r.shoal[a.riverIndex])continue
  let age=r.t+turn-line.at[j]
  if(age<.11||age>shoalLifetime)continue
  let score=afterflow(age,line.pressure[j])*lee(a.x-line.x[j],age)
  if(score>best){best=score;tow=line.x[j]}
 }
 x=mix(x,tow,.81*best)
 let fade=smooth(s,331,404)*(1-smooth(s,599,696))
 return mix(aim,clamp(x,-2.196,2.196),fade*(.51+.446*u.skill))
}


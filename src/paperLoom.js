import {CARS,clamp,mix,mod,smooth} from './data.js'
import {boardAt,sillSurface} from './fishWeir.js'
import {burst,signal} from './moves.js'

// A screen held along the two long edges. Cubic B-splines spread each
// wheel load over adjacent slats. Midspan deflection and twist each have
// their own mass and restoring force. Never share their state across races.
const {min,max,abs,sign,floor}=Math
export const strainer=4879,quay=5356
const spacing=16,origin=4880,N=31,lip=9.332
const station=(s,i)=>(s-origin)/spacing-i
function basis(u){
 u=abs(u)
 return u<1?(4+u*u*(3*u-6))/6:u<2?(2-u)**3/6:0
}
export const paperWeight=s=>smooth(s,strainer,strainer+39)*(1-smooth(s,quay-39,quay))
export const crossWeight=x=>{
 const q=x/lip
 return abs(q)<1?(1-q*q)**2:0
}
export function measure(r,s,q){
 let y=0,b=0,v=0,w=0,acc=0,tilt=0
 if(s>strainer&&s<quay&&r?.screen){
  let t=station(s,0),i=floor(t)
  let fade=paperWeight(s)
  for(let j=max(0,i-1);j<=min(N-1,i+2);j++){
   let k=basis(t-j)*fade,o=r.screen.rods[j]
   y+=k*o.f;b+=k*o.b;v+=k*o.v;w+=k*o.w
   acc+=k*o.a;tilt+=k*o.turn
  }
 }
 q.y=y;q.bank=b;q.up=v;q.rate=w;q.a=acc;q.turn=tilt
 return q
}
export const pressed=(q,x)=>(q.y+x*q.bank)*crossWeight(x)
export function paperFrame(base,r){
 let t=Object.create(base)
 t.chart=base
 r.screen={rods:Array.from({length:N},()=>({f:0,b:0,v:0,w:0,a:0,turn:0,load:0,tau:0})),busy:0,marks:[]}
 r.stats.sheets=0;r.stats.strokes=0
 const centre={},left={},right={}
 t.sample=(s,x=0,h=0,out={},route=0)=>{
  let p=base.sample(s,x,h,out,route)
  p.deckV=p.deckSlope=p.flex=p.flexX=p.flexV=p.flexA=p.flexTurn=0
  if(route)return p
  let d=mod(s,t.L)
  let sill=boardAt(r,d)
  if(sill)return sillSurface(sill,p,d,x)
  if(!r.screen.busy||abs(x)>=lip)return p
  if(d<=strainer||d>=quay)return p
  let step=.56,c=measure(r,d,centre),l=measure(r,d-step,left),b=measure(r,d+step,right)
  let k=1-x*x/(lip*lip),W=k*k,X=-4*x*k/(lip*lip)
  let y=c.y+c.bank*x
  let dy=(b.y-l.y+(b.bank-l.bank)*x)/(2*step),bend=(b.bank-l.bank)/(2*step)
  // Both surface derivatives are evaluated under the tyre. Anchor the
  // stored centre tilt so grade.twist*x reconstructs the contact angle.
  p.flex=W*y;p.y+=p.flex;p.bank+=W*c.bank+X*y
  p.flexTurn=W*bend+X*dy
  p.pitch+=Math.atan(W*dy-x*p.flexTurn)
  p.twist+=p.flexTurn
  p.vertical+=W*(l.y+b.y+(l.bank+b.bank)*x-2*y)/(step*step)
  p.deckV=W*(c.up+x*c.rate)
  p.deckSlope=W*(b.up-l.up+(b.rate-l.rate)*x)/(2*step)
  p.flexA=W*(c.a+x*c.turn)
  p.flexX=2*X*c.bank+y*(8-12*k)/(lip*lip)
  p.flexV=X*(c.up+x*c.rate)+W*c.rate
  return p
 }
 return t
}
export function rockFrame(r,dt){
 let u=r.screen,rods=u.rods
 let active=false
 for(let a of r.actors){
  a.sheetBefore=a.s
  if(a.route||a.air||a.scatter||a.done||a.out)continue
  const s=mod(a.s,r.map.L),x=a.x
  if(s<=strainer||s>=quay||abs(x)>=lip)continue
  const t=station(s,0),i=floor(t)
  let load=CARS[a.id].mass*paperWeight(s)*crossWeight(x)
  for(let j=max(0,i-1);j<=min(N-1,i+2);j++){
   let m=load*basis(t-j)
   rods[j].load+=m
   rods[j].tau+=m*x
  }
  active=true
 }
 if(active)u.busy=3.54
 if(!u.busy){u.marks.length=0;return}
 for(let i=0;i<N;i++){
  let q=rods[i],l=rods[i-1],b=rods[i+1]
  q.a=-48.2*q.f-7.31*q.v+13*((l?.f||0)+(b?.f||0)-2*q.f)-19.6*Math.tanh(q.load*.918)
  q.turn=-72.17*q.b-9.41*q.w+18*((l?.b||0)+(b?.b||0)-2*q.b)-2.36*Math.tanh(q.tau*.498)
  q.load=q.tau=0
 }
 for(let q of rods){
  q.v+=q.a*dt;q.f+=q.v*dt
  q.w+=q.turn*dt;q.b+=q.w*dt
 }
 if(!active)u.busy=max(0,u.busy-dt)
 while(u.marks.length&&r.t-u.marks[0].t>5.337)u.marks.shift()
}
// Enter on either side, then carry the pulp across the width. Qualify
// by advancing on the mesh, never by shunting or spinning in place.
export const lowerBand=2.816
export function dip(r){
 for(let a of r.actors){
  if(a.route||a.out||a.done)continue
  let s=mod(a.s,r.map.L),lap=floor(a.s/r.map.L)
  if(s<strainer||s>quay)continue
  let h=a.pulp
  if(!h||h.lap!==lap)h=a.pulp={lap,side:0,pass:0,at:-99,tip:-99,high:s,step:0,ink:0}
  if(h.pass===3)continue
  let ds=max(0,min(1.32,a.s-a.sheetBefore,s-h.high))
  h.high=max(h.high,s)
  if(!ds||a.wall>0||a.air||a.scatter||a.v<7.61||a.h>.21)continue
  let side=sign(a.x)
  let contact=abs(a.x)>=lowerBand
  let good=h.side===0||h.side!==side&&s-h.tip>=61
  if(!contact||!good){
   h.step=max(0,h.step-ds*.637)
   continue
  }
  if(side!==h.enter){h.enter=side;h.step=0}
  h.step+=ds
  if(h.step<5.7)continue
  h.side=side;h.tip=s;h.at=r.t;h.step=0
  let pass=h.ink?++h.pass:0
  h.ink=1
  let mark={t:r.t,s,x:a.x,side,pass,lap,a}
  markScreen(r,a,mark)
 }
}
function markScreen(r,a,mark){
 let {pass}=mark
 r.screen.marks.push(mark)
 if(!a.bot)signal(r,'sieve','',pass)
 if(!pass)return
 a.nitro=min(100,a.nitro+[0,11,13,18][pass])
 burst(a,[0,1.28,1.51,2.53][pass],[0,1.085,1.249,1.637][pass])
 if(pass===3)a.shield=max(a.shield,2.311)
 if(!a.bot){
  r.stats.strokes++
  if(pass===3)r.stats.sheets++
 }
}
export function castScreen(r,u,s,x){
 let a=u.me
 if(a.route||s<strainer-38||s>=quay||u.skill<.193)return x
 let h=a.pulp?.lap===floor(a.s/r.map.L)?a.pulp:null
 if(h?.pass===3)return x
 let width=5.036+u.bias*.674,side=h?.side||(u.bias>.01?1:-1)
 let target=h?.side?width*side*(1-2*smooth(s-h.tip,12,69)):width*side
 return mix(x,target,min(1,.856+u.skill*.235)*smooth(s,strainer-38,strainer+21)*(1-smooth(s,quay-30,quay)))
}


import {mod,clamp,CARS,smooth,mix} from './data.js'
import {burst} from './moves.js'

const {floor,cos,abs,min,max,tanh}=Math
export const bridges=[
 [398,-2.674,32.617],[559,3.168,33.84],[714,-2.282,28.826]
]
// The two petals on the deck share an elastic cross-beam but have
// separate water valves. A tyre on either petal opens only its own side.
export function setSills(r){
 r.weirs=bridges.map(([s,x,span],i)=>({
  s,x,span,i,y:0,roll:0,v:0,w:0,a:0,tw:0,
  left:0,right:0,up:-98,twin:-98,stood:0,paired:0
 }))
 for(let a of r.actors)a.sills={lap:-1,high:-1,mark:0,gain:0,pair:0,cut:-1,roll:0,at:-93,link:-93}
 r.stats.plates=r.stats.teamPlates=0
}
function bell(x){
 let a=1-x*x
 return a<=0?0:a*a*a
}
function taper(u){
 const w=1-u*u*u*u
 return w<=0?0:w*w*w
}
const LIP=9.43
export function boardAt(r,d){
 if(d<360||d>746)return
 for(let z of r.weirs)if(abs(z.s-d)<z.span)return z
}
export function sillHeight(z,d,x){
 return bell((d-z.s)/z.span)*taper(x/LIP)*(z.y+(x-z.x)*z.roll)
}
export function sillSurface(z,p,d,x){
 if(abs(x)>=LIP||(!z.y&&!z.a&&!z.roll&&!z.tw))return p
 const u=(d-z.s)/z.span,t=1-u*u,w=t*t*t
 const d1=-6*u*t*t/z.span,d2=6*t*(5*u*u-1)/(z.span*z.span)
 const m=x/LIP,l=1-m*m*m*m,h=l*l*l
 const h1=-12*m*m*m*l*l/LIP,h2=12*m*m*l*(11*m*m*m*m-3)/(LIP*LIP)
 const y=z.y+(x-z.x)*z.roll,v=z.v+(x-z.x)*z.w,b=h1*y+h*z.roll
 p.y+=p.flex=w*h*y
 p.bank+=w*b;p.twist+=p.flexTurn=d1*b
 p.pitch+=Math.atan(d1*h*y-x*p.flexTurn)
 p.vertical+=d2*h*y
 p.deckV=w*h*v;p.deckSlope=d1*h*v
 p.flexA=w*h*(z.a+(x-z.x)*z.tw)
 p.flexX=w*(h2*y+2*h1*z.roll)
 p.flexV=w*(h1*v+h*z.w)
 return p
}
function grant(r,a,h,z,both){
 h.mark|=1<<z.i
 h.gain++;h.at=r.t;h.spot=z.i
 let third=h.gain===3
 a.nitro=min(100,a.nitro+(both?10:7)+(third?6:0))
 if(both){
  h.pair++;h.link=r.t
  a.shield=max(a.shield,1.664)
  z.twin=r.t
 }
 if(third)burst(a,2.013,1.739)
 if(!a.bot){
  r.stats.plates++
  if(both)r.stats.teamPlates++
 }
 z.up=r.t
}
// Read the load of the whole field before changing any valve. A car can
// balance both sides on its own, or a neighbour can supply the other load.
// Only forward travel through a fresh span counts, never rocking in place.
export function tipWeirs(r,dt){
 const L=r.map.L
 for(let a of r.actors){
  const h=a.sills,d=mod(a.s,L),lap=floor(a.s/L)
  h.last=0;h.unit=-1;h.path=0
  if(d<359||d>747||a.route||a.done||a.out)continue
  if(lap!==h.lap){
   h.lap=lap;h.gain=0;h.pair=0;h.mark=0;h.high=d;h.cut=-1;h.roll=0
  }
  let ds=clamp(d-h.high,0,1.216)
  h.high=max(h.high,d)
  let z=boardAt(r,d)
  if(!z||a.air||a.h>.156||a.scatter)continue
  const c=CARS[a.id],dx=a.x-z.x
  const w=c.mass*bell((d-z.s)/z.span)*taper(a.x/LIP)
  const q=clamp(.5+.5*dx/(1.513*c.width))
  z.left+=w*(1-q);z.right+=w*q
  if(abs(z.s-d)>.532*z.span||a.wall>0||a.v<16.511||!ds||abs(a.x)>8.47)continue
  if(h.cut!==z.i){h.cut=z.i;h.roll=0}
  const foot=.891*c.width*abs(cos(a.yaw))+.231
  const k=1<<a.riverIndex
  h.unit=z.i;h.path=ds
  if(dx<foot){z.paired|=k;h.last|=1}
  if(dx> -foot){z.stood|=k;h.last|=2}
 }
 for(let z of r.weirs){
  const w=z.left+z.right
  if(w||z.y||z.roll||z.v||z.w){
   const load=-.115*tanh(w*.878),roll=.00513*tanh(z.left-z.right)
   z.a=(load-z.y)*74-13.617*z.v
   z.tw=(roll-z.roll)*117-16.83*z.w
   z.v+=dt*z.a;z.w+=dt*z.tw
   z.y+=dt*z.v;z.roll+=dt*z.w
   if(!w&&abs(z.y)+abs(z.roll)+abs(z.v)+abs(z.w)<.000014)z.y=z.roll=z.v=z.w=z.a=z.tw=0
  }
  if(z.paired||z.stood){
   for(let a of r.actors){
    const h=a.sills
    if(h.unit!==z.i||h.mark&(1<<z.i))continue
    let other=~(1<<a.riverIndex)
    let team=!!((h.last&1)&&(z.stood&other)||(h.last&2)&&(z.paired&other))
    let good=team||h.last===3
    if(good)h.roll+=h.path
    else h.roll=max(0,h.roll-h.path)
    if(h.roll>=5.829)grant(r,a,h,z,team)
   }
  }
  z.left=z.right=z.paired=z.stood=0
 }
}

export function balanceSill(r,u,s,x){
 if(s<283||s>769||u.skill<.195||u.blocked)return x
 const a=u.me
 for(let z of r.weirs){
  let gap=z.s-s
  if(gap< -31||gap>103)continue
  let choice=z.x+u.bias*(1.55-u.skill)
  for(let b of r.actors){
   if(a===b||b.out||b.done||b.route||b.scatter||abs(b.s-a.s)>21.17)continue
   let xx=b.x+b.vx*.172
   if(abs(xx-z.x)<4.819&&abs(xx-choice)<2.832){
    choice=clamp(z.x+(xx<z.x?2.37:-2.37),-6.217,6.217)
    break
   }
  }
  return mix(x,choice,(.87+.089*u.skill)*smooth(gap,-31,4)*(1-smooth(gap,39,103)))
 }
 return x
}


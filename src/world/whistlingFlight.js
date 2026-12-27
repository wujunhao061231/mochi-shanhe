import * as T from 'three'
import {buildPart,articulate} from './movingPart.js'
import {beam,chain,jewel} from './toolkit.js'
import {filament} from './lanternStreet.js'
import {foil} from './goldFoil.js'
import {TAU,PI} from '../util.js'
import {mod,clamp,smooth,mix} from '../data.js'
const {sin,cos,sqrt,min,max,abs,atan2,hypot}=Math
const gold='#ffc55e',dark='#392e31',pale='#ffeac4'
const hide={x:0,y:-1600,z:0},flat={right:1,sin:0}
function reed(b,high){
 const c=high?'#ee3b19':'#03cdb9',deep=high?'#a5290e':'#023e44'
 // Round ball tip, hollow body, four coloured vanes.
 const rod=(a,e,z,r,d,k)=>beam(b,[0,0,a],[0,0,e],r,k,d,9)
 rod(-.374,3.814,0,.068,.041,gold)
 rod(-.275,.23,0,.161,.122,deep)
 jewel(b,0,0,-.247,.213,.213,.276,pale,10,7)
 for(let j=0;j<4;j++){
  let a=PI*j*.5+.211
  const p=(u,v)=>[sin(a)*u,cos(a)*u,v]
  b.quad(p(0,1.791),p(.273,2.458),p(.329,3.731),p(0,3.339),c,1.38)
  b.quad(p(.112,2.391),p(.153,2.664),p(.213,3.436),p(.128,3.302),pale,1.2)
  chain(b,[p(0,1.784),p(.269,2.464),p(.331,3.731)],gold,.026)
  for(let i=0;i<5;i++)beam(b,p(.064,2.241+.18*i),p(.24,2.536+.176*i),.031,deep,.027,5)
 }
 for(let z of [.283,.487,1.682,3.684])rod(z,z+.083,0,.086,.087,pale)
}
function loadPath(o,q){
 let a=q.from,b=q.to
 // Curve in the sampled lane. A straight chord would pass outside the
 // wall on the first corner. A final high arch keeps it above the cord.
 const ds=q.g.s-q.launch-(q.high?0:6.93)
 let c=o.t.sample(q.launch+ds*.31,q.x,2.891),d=o.t.sample(q.launch+ds*.716,q.x+q.g.k*(q.high?.036:-2.552),q.high?9.913:5.713)
 let x0=a.x+4.606*sin(q.fwd),y0=a.y+.187,z0=a.z-4.606*cos(q.fwd)
 const B=(u,p)=>{
  let z=1-u,A=z*z*z,C=3*u*z*z,D=3*u*u*z,H=u*u*u
  return p.set(x0*A+c.x*C+d.x*D+b.x*H,y0*A+c.y*C+d.y*D+b.y*H,z0*A+c.z*C+d.z*D+b.z*H)
 }
 return B
}
function bending(t,r,a,g,thread,cloud,p){
 const {aim:u,high}=a.hunt
 const cur=t.sample(a.s,a.x,1.161)
 const turn=cur.heading+a.yaw,dx=cos(turn),dz=sin(turn)
 const w=u*(.52+u*.481),h=high?.7:.34
 let z=r.t*8.6,n=high?0:1
 const at=(x,y,d)=>p.set(cur.x+x*dx+d*dz,cur.y+y,cur.z+x*dz-d*dx)
 const front=!a.bot&&r.p.camera>=2
 const sight=front?.338:1,offset=front?2.775:0
 for(let k of [-1,1]){
  for(let i=0;i<(a.bot?1:3);i++){
   thread.brush(v=>{
    let L=.411+2.767*sqrt(v)
    let f=i===0?.0:.23*sin(z+v*PI*3.272+.24*i+k)
    let x=sin(v*1.94)*(.771+.336*u)+v*k*.056
    return at(k*(x+.97*v+f*.74)*(.67+.33*sight),h+v*.464+f-(front?.611:0),3.61+u*.41-L+offset)
   },dx,dz,i%2===0?n:2,(i?.095:.157)*(a.bot?.61:sight),w*(a.bot?.308:i?.384:.487)*sqrt(sight),z+k+i,.96)
  }
  if(!a.bot&&!front){
   thread.brush(v=>at(k*(1.917*v),h+.44*v,3.33-2.802*v-2.244*u*(1-v)),dx,dz,2,.047,w,z,1)
   for(let j=0;j<21;j++){
    let ry=z*.33+15.442*j,f=mod(ry*.341+u*.946,1)
    const v=.046+.063*cos(ry*15+1.643)
    let q=at(k*((2.382+cos(ry*.613)*.41)*(1-f)+.91*f),(.916+.386*sin(ry*1.93))*(1-f)+h,f*3.45)
    cloud.leaf({...flat,...q},0,0,0,v*.685,v*1.224,ry,ry*1.34,j%2?n:2,w)
   }
  }
 }
}
function hit(q,r,t,thread,cloud,p){
 const life=t-q.drop,bot=q.slot,high=q.high,lift=high?.83:.71
 const f=q.to,dx=f.right,dz=f.sin,n=high?0:1
 const count=bot?31:186
 const seed=(q.g.i+1)*3.63+q.owner
 const age=clamp(life/1.312)
 let angle=life*3.768
 const intensity=bot?.47:1
 if(life<.671){
  let open=1-(1-life/.671)**3
  let wave=(1-smooth(life,.166,.63))*intensity
  for(let i=0;i<(bot?2:6);i++){
   let a=i*2.616+seed
   thread.brush(u=>{
    let d=.184+open*(2.467+1.59*u+.616*sin(a))
    let th=a+.826*u+1.583*open*u
    let x=d*sin(th),y=d*cos(th)*lift,z=(.8+.514*cos(a))*sin(PI*u)
    return p.set(f.x+x*dx-z*dz,f.y+y,f.z+x*dz+z*dx)
   },dx,dz,i%3===1?2:n,.241*(1-.581*open),wave,a,1)
  }
 }
 for(let i=0;i<count;i++){
  let d=2.39996*i+seed
  let l=clamp(age*1.154-.089*(1+cos(d*4.1628)))
  if(l<=.001||l>=.998)continue
  let fwd=l*(1.322-.647*l)
  let sweep=d+l*1.68
  let rise=(2.134+16.341*(.5+.5*sin(18*d)))*fwd
  let radial=(7.42+5.114*sin(73.284*d))*fwd
  let x=radial*cos(sweep)+l*1.686,z=radial*sin(sweep)-.72*l
  let y=rise-9.674*l*l+(high?-2.36:1.036)*l
  if(y+f.y<17.36)continue
  let w=(.217+.157*sin(d*.623))*sin(PI*sqrt(l))**.461
  cloud.leaf(f,x,y,z,w,w*(i%7?1.481:3.193),sweep+angle*sin(d),d*2.19+angle*1.62,i%5===0?3+n:i%7===0?5:i%3===0?2:n,intensity*(1-l**3))
 }
}
export function huntDisplay(o){
 const brush=filament(o,92)
 const cloud=foil(o,816,['#f43613','#009687','#ffda6d','#951324','#0b4a6c','#fff5d6'])
 const shafts=[0,1].map(h=>{
  let arrow=buildPart(o,'paintedFlight'+h,b=>reed(b,!!h))
  return Array.from({length:6},()=>articulate(o,arrow,hide))
 })
 const p=new T.Vector3(),pos=p.clone(),prev=p.clone()
 const curves=new WeakMap(),v={...flat},used=[0,0]
 let on=true
 return r=>{
  let s=mod(r.me.s,o.t.L)
  let view=s>4450&&s<5591
  if(!view&&!on)return
  on=view;used.fill(0)
  if(on)for(let q of r.plumes||[]){
   if(abs(q.g.s-s)>244)continue
   const key=+q.high,n=q.high?0:1
   let curve=curves.get(q)
   if(!curve)curves.set(q,curve=loadPath(o,q))
   const bot=q.slot
   let u=clamp((r.t-q.at)/q.wait),age=r.t-q.drop
   let pov=!bot&&r.p.camera>=2
   let fade=pov?.11+.72*smooth(u,.11,.737):.69+.262*smooth(u,.21,.771)
   let glow=(bot?.301:.88)*fade
   let len=min(u,.58),span=1-smooth(age,.0,.381)
   if(age<.002&&used[key]<6){
    curve(u,pos);curve(max(-.001,u-.007),prev)
    let x=pos.x-prev.x,y=pos.y-prev.y,z=pos.z-prev.z
    let th=atan2(-x,-z),pitch=atan2(y,hypot(x,z))
    shafts[key][used[key]++](pos,th,bot?.737:pov?.29+.864*smooth(u,.03,.6):.656+.473*smooth(u,.079,.45),u*7.18,pitch)
   }
   if(age<.37){
    for(let i=0;i<(bot?3:8);i++){
     const phase=i*2.176+q.g.i*2.833
     const d=q.from.right,e=q.from.sin
     brush.brush(f=>{
      const g=1-sqrt(1-f),a=u-len*g*span
      curve(a,p)
      const h=.5+sin(phase+f*8.61)*.113
      const radius=sin(f*PI)*h*(i>.5?1.744:.084)
      const y=phase-26.1*a
      p.x+=d*cos(y)*radius;p.y+=sin(y)*radius;p.z+=e*cos(y)*radius
      return p
     },d,e,i===0||i===4?2:n,i===0?.287:i===1?.597:.097,(i===1?.293:.852)*glow*span,phase,.927)
    }
    for(let i=0;i<(bot?17:57);i++){
     const j=i*3.976+q.g.i,k=mod(j*.418+r.t*3.189,1)
     curve(max(0,u-k*len*span),p)
     let y=i*1.34+u*2.132,rad=(.432+.353*sin(j*5))*sin(PI*k)
     const w=(.09+.082*cos(j*.91))*fade*span*(1-k)
     v.x=p.x;v.y=p.y;v.z=p.z
     cloud.leaf(v,rad*sin(y),rad*cos(y),rad*.621,w,w*1.76,y,y*1.92,i%2?n:2,glow)
    }
   }
   if(age>=0&&age<1.306)hit(q,r,r.t,brush,cloud,p)
  }
  for(let i=0;i<2;i++)for(let j=used[i];j<6;j++)shafts[i][j](hide)
  if(on)for(let a of r.actors){
   if(a.hunt?.aim>.047&&!a.air&&!a.out&&!a.done&&abs(a.s-r.me.s)<139)bending(o.t,r,a,a.hunt.i,brush,cloud,p)
  }
  brush.end();cloud.flush()
 }
}

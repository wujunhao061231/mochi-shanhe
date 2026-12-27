import {banks} from './foldedPeaks.js'
import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {goose,northern,spunHare,mint,tide,night,crest} from './flightBeasts.js'
const {PI,sin,cos,max,min,abs,sqrt}=Math
const tau=PI*2,flat=PI*.5
import {nine} from './scorebook.js'
import {constellation} from './wayfind.js'
const bamboo=[.24,.681,.398],spring=[.759,.954,.418],reed=[.842,.671,.29]
const pool=[.15,.517,.637],water=[.127,.353,.392],moss=[.196,.398,.383]
export function tablets(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const dt=t-(b.openAt??-3),touch=1-smooth(dt,.097,.73)
 if(b.fired&&touch<.01)return
 const g=p.pose?.phase||0
 p.pose=null;p.fold=0
 // As the car crosses a door, the matching set of ink/ivory studs
 // travels in towards the corresponding one of the nine real plaques.
 const i=b.j-1,c=b.lastColumn
 for(let k of sides){
  const m=origin(p,a,k,.49,1.171,1.813)
  const r=.375+.639*b.charge
  stroke(p,m.x,m.y,m.z,k*1.249,.089,-2.576,k*(1.293+.57*r),.811,-1.831,.137,deep,pale,.863,14)
  for(let j=0;j<(p.low?3:11);j++){
   const u=grain(234+k,j),f=cycle(t*1.307+u.m+g),X=k*(1.698+.499*u.sn+.371*sin(PI*f))
   const y=.307+f*(.739+.724*u.l),z=-1.643-.73*u.v
   shard(p,X,y,z,.038+.091*u.l,u.th+f*3.764,u.m+4*f,k<0?dark:pale,rim,glimmer(f)*.961)
  }
 }
 if(!p.visor&&touch>.041&&b.inkPath[i]===c){
  const x=.377*(c-1),y=1.342+.285*(1-i),z=1.573-.252*(1-i)
  const o=p.socket(a,x,y,z),v=emerge(dt/.582)
  const X=mix((c-1)*2.173,o.x,v),Y=mix(1.917,o.y,v)+.48*sin(PI*v),Z=mix(-2.774,o.z,v)
  const r=.551-.341*v
  light(p,X,Y,Z,r*1.864,mint,.771*touch)
  p.ring(X,Y,Z,r,r,.033,honey,touch,.176,.071,t*1.63,tau*.924,2,16,true)
  constellation(p,X,Y,Z-.114,nine[i][c],r*.561,touch)
  glint(p,o.x,o.y,o.z,.253,ivory,1-smooth(dt,.524,.744),.419)
 }
}
function husk(p,x,y,z,d,th,q){
 const [dark,deep,mid,pale,rim]=p.w
 const a=cos(th),b=sin(th)
 p.oval(x,y,z,.397*d,.284*d,pale,.996,th,.12,11,p.low?7:13)
 for(let i=0;i<(p.low?3:7);i++){
  const v=i/(p.low?2:6)-.5
  p.ring(x+a*d*v*.493,y+b*d*v*.493,z-.056*d,.271*d,.224*d,.023*d,i%2?rim:ivory,.978,
   i*.103+.251,th+flat,v*PI+q,4.782,2,13,true)
 }
 glint(p,x+.193*d,y+.156*d,z-.161*d,.219*d,honey,.927,th)
}
export function reel(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const q=b.charge,live=b.spindle>=0,cut=t-(b.cutAt??-1)
 const bright=max(1-smooth(t,.15,.798),1-smooth(t-(b.threadAt??-2),.115,.64),1-smooth(cut,.074,.78))
 const amp=b.fired?1-smooth(cut,.089,.784):.796+.193*bright
 if(amp<.023||b.fired&&b.cutAt==null)return
 const phi=p.pose?.phase||0,tension=live?.07:.34
 p.pose=null;p.fold=0
 for(let k of sides){
  const o=p.visor?{x:k*1.129,y:1.081,z:.49}:p.socket(a,k*.137,1.532,1.31,k+2)
  const end=origin(p,a,k,.873,.881,1.658)
  const X=k*(1.69+.19*bright),Y=1.177+.147*sin(4.17*t+phi),Z=-2.184
  const theta=t*(live?9.616+q*5.392:4.776)+k*phi
  for(let j=0;j<(p.low?3:6);j++){
   const u=j*1.0472+theta,s=sin(u),dx=cos(u)
   const x=X+k*dx*.436,y=Y+.579*s,z=Z+.172*dx
   p.curve(o.x,o.y,o.z,k*.662,.426+.56*dx,-2.132,x,y,z,.028,j%2?pale:rim,.88*amp,2,0,.319,.83,10)
   p.curve(x,y,z,k*1.764,1.409+.736*s,-.782,end.x,end.y,end.z,.051,j%2?mid:pale,.961*amp,11,0,.814,.174,8)
   if(j%2===0)glint(p,x,y,z,.091+.136*bright,honey,amp,.173*k)
  }
  for(let j=0;j<3;j++){
   const a=sin(t*1.874+phi+j)
   vane(p,k*(1.39+j*.299),.623+.259*a,-1.389-.307*j,.219,.498,k*(.844+.817*a),.743*j+.121,deep,spring,amp,7,.491)
  }
  for(let j=0;j<(p.low?5:16);j++){
   const u=grain(191+k,j),v=cycle(u.j+t*(.819+.89*u.l))
   const f=live?1-v:v,X=k*(.64+.97*f+.548*u.w)
   const Y=.64+sin(v*PI)*(.651+u.d)+u.sn*tension,Z=-1.53-.791*f
   mica(p,X,Y,Z,.031+.032*u.l,2.53*k,1.81-3.17*v,j%2?ivory:gold,glimmer(v)*amp)
  }
 }
}
export function silkKnot(p,m){
 const t=m.age,y=.914+.14*sin(t*10.832),k=m.side,phase=p.inkTail?.phase||0
 const [dark,deep,mid,pale,rim]=p.w
 for(let j=0;j<4;j++){
  const a=t*9.74+j*1.573+phase
  stroke(p,0,y,.094,1.07*cos(a),y+1.23*sin(a),-.649,k*1.17*cos(a+.663),y+.912*sin(a+1.471),-3.813,.097,j%2?mid:pale,honey,.962,11)
  p.ring(0,y,.282,.517,.613,.047,ivory,.919,a*.422,a,a,4.537,11,14,true)
 }
 husk(p,0,y,0,1.396,.673*sin(t*4.17),t*4.187)
}
export function copter(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const elapsed=t-(b.takeoff??-4),fell=t-(b.landing??-4)
 const take=1-smooth(elapsed,.098,.694),land=1-smooth(fell,.061,.976)
 if(b.fired&&land<.031)return
 const spin=max(take,land),soaring=b.glide>0,q=b.charge
 const phase=p.pose?.phase||0,dir=p.pose?.k||1
 p.pose=null;p.fold=0
 const stem=p.socket(a,0,1.687,.971,0)
 const radius=1.121+q*.667+take*.424
 const force=.44+.38*q+.174*spin
 if(!p.visor){
  for(let k of sides){
   const a=phase-t*(8.967+q*5.537)*dir+(k<0?PI:0)
   p.ring(stem.x,stem.y,stem.z,radius,radius,.092,deep,force,flat-.031,.032,a,2.897,14,17,true)
   p.ring(stem.x,stem.y+.041,stem.z,radius+.057,radius,.029,gold,force,flat,.013,a+.186,2.193,2,15,true)
   glint(p,stem.x+radius*cos(a),stem.y,stem.z+radius*sin(a),.241,pale,force,.082)
  }
 }
 for(let k of sides){
  const h=origin(p,a,k,.827,.972,1.413)
  const n=p.low?2:4
  const s=sin(t*4.714+.431*k+phase)
  for(let j=0;j<n;j++){
   const v=j/n,X=k*(1.526+1.639*v+.451*q),Y=1.471+.327*s-.531*v-.64*land,Z=-1.72+.711*v
   const end=.876+q*.471
   const amp=soaring?.932:.861*force
   stroke(p,h.x,h.y,h.z,k*(1.116+v),.891+.218*j,-2.447,X,Y,Z,.141-.019*j,j%2?mid:deep,honey,amp,soaring?11:14)
   if(soaring||spin>.031||j===1)vane(p,X,Y,Z,.102+.093*spin,end*.539,k*(.074+.783*v+.261*s),
    .754*sin(t*12.71+j),j%2?spring:pale,ivory,amp,11,.426)
  }
  for(let j=0;j<3;j++){
   const f=cycle(j/3+t*1.494),r=1.04+.991*f
   p.ring(0,.476*f+.139,-.729,r,1.181*r,.099-.041*f,mid,glimmer(f)*force,flat,-.091,t*3.2+(k===1?PI:0),2.761,12,14,true)
  }
  for(let j=0;j<(p.low?5:19);j++){
   const l=grain(131+k,j),f=cycle(t*(.811+.893*l.j)+l.d+phase)
   const th=l.th+5*f*dir
   const x=k*(1.391+.68*sin(th)+f*.919),y=.137+(1-f)*(.686+1.318*l.l+spin*.561),z=-1.107-f*1.788-.476*cos(th)
   if(j%3===0)vane(p,x,y,z,.051,.246,th,4.616*f,j%2?bamboo:spring,honey,glimmer(f)*force,11,.689)
   else mica(p,x,y,z,.022+.031*l.v,1.356*k,-2.64,j%2?gold:mint,glimmer(f))
  }
 }
}
// A wave whose face breaks toward the outside of the corridor.
// Broad underpainting, sharp foamy crest and residual arcs have distinct
// wavelengths. The hazard is never painted over the safe centre line.
function breaker(p,x,y,z,k,t,R,q,amp,core){
 const n=p.low?7:16
 const sw=.216*sin(t*4.174+k)
 for(let l=0;l<(p.low?3:6);l++){
  for(let i=0;i<=n;i++){
   const u=i/n,v=1-u,s=sin(PI*u),h=1-v*v
   const arc=2.537+4.383*u+.141*q
   const dx=R*(.739*u+.241*cos(arc)+.081*sw)
   const dy=R*(.074+.932*h+.297*sin(arc)+.131*sw*u)
   const dz=R*(.622*v+.127*sin(4.53*u+t*3.141+l*.336))
   const w=(.31-.039*l)*R*(.297+.881*s)
   const shift=l===0?0:l===1?-.121:l===2?.216:l===3?.308:l===4?-.18:.227
   const width=w*(l===1?.731:l===2?.259:l===3?.175:l===4?.081:l===5?.128:1)
   const c=l===0?core:l===1?pool:l===2?crest:l===3?mint:l===4?honey:milk
   const crestY=shift*R*(.624+.473*s+.241*cos(17.03*u+3.17*t+l))
   p.edge(x+k*dx,y+dy+crestY,z+dz-.044*l,k*width*.543,width,-.37*width,c,amp,u*1.57,
    l===0?14:l===1?7:l===2?11:2,!i)
  }
 }
 const X=x+.817*R*k,Y=y+R*(1.046+sw*.126)
 curl(p,X,Y,z-.149,.421*R,.431*R,k,.68,-6.836,.079*R,crest,amp,7,17)
 glint(p,X+.221*k,Y+.271,z-.119,.257*R,milk,amp,k*.174)
}
export function riverGuard(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const t2=t-b.stamp,t3=t-(b.rideAt??-5)
 const shove=b.fired?1-smooth(t2,.173,.847):1-smooth(t,.173,1.161)
 const prize=1-smooth(t3,.143,.936)
 const f=max(.29*(b.prize?1:0),shove,prize)
 if(f<.02)return
 const k0=p.pose?.k||1
 p.pose=null;p.fold=0
 for(let k of sides){
  const h=origin(p,a,k,.991,1.054,1.921)
  const r=.717+.577*f
  const x=k*(1.057+.226*f),z=-1.929+k*k0*.116
  const y=.247+.073*sin(7.631*t+k)
  stroke(p,h.x,h.y,h.z,k*1.367,.149,z-.881,x,y,z,.176+.141*f,pool,crest,f,7)
  breaker(p,x,y,z,k,t,r,prize,f,moss)
  for(let j=0;j<3;j++){
   const a=cycle(t*1.963+j/3),Z=z-1.366*a
   p.ring(x,.113,Z,.814+.831*a,1.127,.084,j%2?mint:water,f*glimmer(a),flat,0,PI*.89+k*.678,4.194,7,15,true)
  }
  for(let i=0;i<(p.low?5:22);i++){
   const l=grain(227+k,i),u=cycle(t*(.966+.619*l.l)+l.d),v=sin(PI*u)
   const dx=k*(1.317+u*(1.284+.901*l.m)),dy=.146+v*(.783+.853*l.i)*r,dz=z+.716*l.sn-u*.921
   mica(p,dx,dy,dz,.029+.034*l.w,2.41*k,3.45-6.97*u,i%3?tide:crest,f*glimmer(u),milk)
  }
 }
}
export function surgeFront(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const k=m.side,t=m.age,q=smooth(t-m.breakAt,0,.359),w=m.width
 const Y=.228+.067*sin(11.31*t+2*k),n=p.low?1:3
 for(let j=0;j<n;j++){
  const a=j/n
  breaker(p,k*(-w*.816+a*.107),Y+.187*j,(a-.421)*m.len*1.51,k,t+.136*j,w*(1.177+.376*q),q,.954-.171*a,water)
 }
 for(let dir of sides){
  const x=dir*w
  p.curve(x,.129,-m.len,x,.273,.093,x,.146,m.len,.136,crest,.961,14,1,.119,.174,10)
  stroke(p,k*.044,.199,-1.632,x,.415,0,x,.176,1.319,.226,moss,mint,.922,7)
 }
 for(let j=0;j<(p.low?7:29);j++){
  const l=grain(m.n,j),u=cycle(t*1.763+l.j),X=k*w*(1.641*u-.484),y=Y+(1.17+l.l+.516*q)*sin(PI*u)
  mica(p,X,y,m.len*l.sn*.84,.041+.051*l.w,k*1.84,2.71-4.97*u,j%2?mint:crest,glimmer(u),milk)
 }
}
// Commit a mountain, a bank of clouds or a boat to the scroll with the
// corresponding real driving feat. On closing the scroll the ink travels
// back into its roller. No opaque panel over the vanishing point.
export function landscape(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const elapsed=b.fired?t-b.unroll:0
 const close=1-smooth(elapsed,.046,.961),f=emerge(t/.544)*close
 if(close<.017)return
 const ir=p.pose?.k||1,phase=p.pose?.phase||0
 p.pose=null;p.fold=0
 const bright=max(smooth(b.glow||0,.027,.54),b.fired?close:0)
 for(let k of sides){
  const h=origin(p,a,k,.813,1.447,1.693),x=h.x,y=h.y-.47,z=h.z-.09
  const D=1.572*f
  const Y=y-.374+.043*sin(3.713*t+k)
  const X=x+k*D
  stroke(p,x,Y,z,x+.713*k,Y-.291,z-.486,X,Y+.119,z,.178,mid,gold,.951*close,12)
  stroke(p,x,Y-.128,z,x+1.283*k,Y-.127,z-.676,X+.349*k,Y-.033,z,.061,ivory,mint,.927*close,11)
  if(b.scenery&1&&f>.056)banks(p,k,x,Y,z,D,.872*f,close*.884,t+phase)
  if(b.scenery&2||!b.scenery){
   const cloud=b.scenery&2?.94:.38
   for(let j=0;j<(p.low?2:4);j++){
    const q=cycle(t*.481+.261*j),r=.137+.219*q
    const x0=x+k*D*(.457+.541*q),y0=Y+.572+.29*j+.143*sin(t*2.047+j)
    curl(p,x0,y0,z-.254,r,r*.617,k,2.616,7.927,.061,j%2?ivory:mint,glimmer(q)*cloud*close,12,14)
    stroke(p,x,y+.417,z,x0-.311*k,y0-.319,z,x0,y0,z-.233,.046,pale,honey,glimmer(q)*cloud*close,11)
   }
  }
  if(b.scenery&4){
   const q=cycle(.361*t+phase)
   const X0=x+k*D*(k===ir?q:1-q*.731),Z=z-.781
   const base=Y-.194
   p.curve(X0-.479,base+.127,Z,X0,base-.171,Z,X0+.476,base+.11,Z,.133,dark,close,11)
   p.path([[X0,base,Z,.019],[X0,base+.642,Z,.016]],dark,close,1)
   p.path([[X0+.041*k,base+.623,Z,.004],[X0+.193*k,base+.178,Z,.163]],pale,close,11)
   for(let j=0;j<3;j++){
    const dy=.089*j
    p.curve(x,Y-.251-dy,Z,x+.717*k,Y-.274-dy,Z-.741,X+.341*k,Y-.136-dy,Z,.064,j===1?mint:pool,close,7)
   }
  }
  if(k===ir&&b.count){
   p.oval(x+k*D*.637,Y+1.223,z+.514,.209,.211,cinnabar,.947*close,.28,0,0,14)
  }
  for(let j=0;j<(p.low?4:14);j++){
   const g=grain(241+k,j),u=cycle(t*(.841+.37*g.i)+g.w+phase)
   const step=b.fired?1-u:u
   const dx=x+k*D*step,dy=Y+.237+(g.j+.316)*sin(PI*u)
   mica(p,dx,dy,z-.794*g.d,.024+.037*g.l,k*1.546,1.328-2.774*u,j%2?gold:mint,glimmer(u)*(.497+.489*bright)*close)
  }
 }
}

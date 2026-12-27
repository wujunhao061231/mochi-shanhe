import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {fleck} from './ravel.js'
const {sin,cos,PI,max,min,abs,sign,sqrt,pow}=Math
const tau=PI*2,flat=PI*.5
const pearl=[.929,.782,.975],foam=[1,.978,.863],lime=[.824,.938,.579]
const pineGreen=[.279,.626,.443],umber=[.294,.151,.075],lead=[.943,.223,.121]
// Fine lines grow from the conch lip, reach each other at the outer
// cusp and sink into the same spiral that will open below the pursuer.
export function conchSong(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const f=1-smooth(t,.634,1.68)
 if(f<.02)return
 p.fold=0
 const count=p.low?2:4
 for(const k of sides){
  const h=origin(p,a,k,.283,1.44,1.827)
  for(let i=0;i<count;i++){
   const u=clamp((t-.108*i)/1.126),rise=emerge(u)
   if(!u||u===1)continue
   const g=glimmer(u,.51)
   const rad=.41+rise*(1.437+.112*i)
   const z=h.z-.738*u-1.437*u*u,y=1.376-.792*u
   const th=(k<0?.512:1.518)*PI+u*.513
   p.ring(0,y,z,rad,.527*rad,.103-i*.013,i%2?deep:mid,g,.541,0,th,2.881,10,18,true)
   p.ring(0,y+.046,z-.034,rad+.034,.54*rad,.032,i%2?rim:pearl,g,.537,0,th-.06,2.923,2,15,true)
  }
  const u=sin(t*2.746),x=k*(1.262+.586*u),z=h.z-1.586*t
  stroke(p,h.x,h.y,h.z,x*1.442,h.y+.34,z+.33,x,.67,z,.123,mid,rim,f,10)
  curl(p,x,.55,z,.49,.416,k,1.169,7.743,.097,pale,f,14,19,.42)
  if(p.low)continue
  for(let i=0;i<18;i++){
   const q=grain(88,i),v=cycle(t*.98+q.d)
   const phase=PI*v*.836,rad=.327+1.436*emerge(v)+q.j*.343
   const x=k*rad*cos(phase-.91),y=.54+.474*rad*sin(phase)+.119*q.sn,z=h.z-.07-2.394*v
   droplet(p,x,y,z,.034+.055*q.i,k*(phase-.19),1.34,i%4?pearl:rim,f*glimmer(v))
   if(!(i%7))glint(p,x,y,z-.046,.203,milk,glimmer(v)*f,phase)
  }
 }
}
function froth(p,x,y,z,size,q,shade,a){
 p.oval(x,y,z,size,size*.769,shade,a,q,.427,8,6)
 if(!p.low&&size>.038){
  p.ring(x,y,z-.009,size*.86,size*.736,size*.191,foam,a,.27,q,-.651,2.731,2,8,true)
  p.oval(x-size*.244,y+size*.447,z-.031,.113*size,.128*size,milk,a,0,0,1,5)
 }
}
export function whisk(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const pulse=1-smooth(t-b.since,.217,1.149)
 const hand=b.hand||1,hot=b.count===3&&a.shielded>0
 const strength=hot?.554+.418*pulse:b.fired?pulse:.409+.554*pulse
 if(strength<.021)return
 const theta=t*2.914*hand+(p.pose?.phase||0)
 p.fold=0
 const c=origin(p,a,0,0,1.125,1.667)
 if(!p.visor){
  for(let j=0;j<3;j++){
   const r=.361+j*.095+pulse*.154
   p.ring(c.x,c.y+.074+j*.039,c.z,r,r*.886,j===1?.111:.048,j===1?lime:foam,strength,1.193,0,theta+j*1.881,4.938,7,15,true)
  }
 }
 for(const k of sides){
  const phase=hot?2.437:.724
  const x=k*(1.029+.733*pulse+.278*sin(theta*.583+k)),y=.234+phase*(.376+.26*pulse),z=-1.339-.722*pulse
  stroke(p,c.x,c.y,c.z,k*1.641,1.314+.431*pulse,z+.389,x,y,z,.203,mid,foam,strength,7)
  curl(p,x,y,z,.523,.483,k,.554+theta*.047,7.113,.114,foam,strength,8,19,.681,mid)
  if(hot){
   p.ring(.313*k,.453,-.186,1.421,2.356,.181,deep,strength,.964,k*.18,k>0?-1.271:1.87,2.462,7,23,true)
   p.ring(.313*k,.518,-.184,1.386,2.311,.078,foam,strength,1.013,k*.18,k>0?-1.261:1.88,2.419,3,18,true)
  }
 }
 const n=p.low?12:42
 for(let i=0;i<n;i++){
  const q=grain(a.id,i),v=cycle(t*(.491+q.i*.514)+q.w),th=theta+q.th+hand*1.65*v
  const rad=.276+v*(.47+1.182*q.l+.453*pulse)
  const x=rad*cos(th),y=1.249+.173*sin(th)+sin(v*PI)*q.m*.611-v*v*(hot?.36:.831)
  const z=c.z+.517*rad*sin(th)-.363*v
  const r=(.037+.095*q.w)*sin(PI*v)
  if(r<.012)continue
  froth(p,x,y,z,r,q.th,i%4?foam:lime,glimmer(v)*strength)
 }
}
// The ink line has tension at the spool. Releasing it sends a wave
// forward with a different break on the second stroke.
export function chalkPull(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const phase=t<1.143?t:t-1.501
 if(phase<0||phase>1.071)return
 const bend=smooth(phase,0,.438)*(1-smooth(phase,.438,.643))
 const quiver=sin(47.61*phase)*expDecay(phase,.547,.979)
 p.fold=0
 for(const k of sides){
  const h=origin(p,a,k,.349,1.542,1.762)
  const x=k*(1.258+.64*bend+.169*quiver),y=.276+.59*bend,z=.634+.54*quiver
  const f=glimmer(phase/1.083,.423)
  p.curve(h.x,h.y,h.z,k*1.126,1.519+quiver*.21,z-.977,x,y,z,.195,dark,.917*f,0,0,.694,.48,14)
  p.curve(h.x,h.y,h.z,k*1.103,1.493+quiver*.21,z-.977,x,y,z,.106,lead,f,7,0,.822,.58,12)
  p.curve(h.x,h.y+.029,h.z,k*1.122,1.551+quiver*.21,z-.968,x+.017,y+.024,z,.023,honey,f,2,0,.739,.431,11)
  const moving=emerge((phase-.422)/.52),L=z+moving*7.733
  stroke(p,x,y,z,x+k*1.016,.694,L-.773,k*1.351,.133,L,.329*moving,dark,lead,f,0)
  if(moving>.05){
   p.curve(x,y+.064,z,x+k*.94,1.348,L-.591,k*1.352,.209,L,.053,honey,f,2,0,.689,.184,11)
   curl(p,x,y+.117,z-.139,.379+.091*bend,.363,k,.41+phase*2.711,6.641,.088,dark,f,7,14,.373,rim)
  }
  glint(p,x,y,z,.38*f,honey,f,-k*1.055)
  if(p.low)continue
  for(let i=0;i<12;i++){
   const q=grain(90,i),v=clamp((phase-.416-.134*q.w)/.36)
   if(!v||v===1)continue
   mica(p,x+k*(.447+.741*q.i)*v,y+.837*sin(v*PI)*q.d,z+v*3.12*q.l,.054+.057*q.i,
    2.816*k,3.12-5.73*v,i%3?dark:lead,glimmer(v),rim)
  }
 }
}
const expDecay=(t,x,y)=>smooth(t,x-.076,x)*(1-smooth(t,x,y))
export function sprayPine(p,x,y,z,r,k,q,f){
 const [dark,deep,mid,pale,rim]=p.w
 const l=p.low?5:11
 for(let j=0;j<l;j++){
  const a=grain(q,j),th=j/(l-1)*2.798+.169
  const width=r*(.51+.472*a.i)
  const u=k*cos(th)*width,v=sin(th)*(.573+.5*a.w)*width
  p.curve(x,y,z,x+u*.417,y+v*.696,z+.137*a.d,x+u,y+v,z-.08*a.l,
   r*(p.low?.102:.064),j%4?j%2?deep:pineGreen:pale,f,1,0,.358,.012,4)
  if(!p.low&&j%2)p.curve(x,y,z-.037,x+u*.417,y+v*.713,z,x+u,y+v,z-.081*a.l,.015*r,ivory,f,2,0,.184,.013,4)
 }
}
export function branches(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 if(!b.count)return
 p.fold=0
 const r=resonance(a,b),s=emerge(t/.722)
 for(const k of sides){
  const v=origin(p,a,k,.302,1.048,1.661)
  const end=1.111+.576*s
  stroke(p,v.x,v.y,v.z,k*end,.371,-2.587,k*1.303,.11,-1.133,.176,umber,rim,.928,0)
  p.curve(k*1.303,.119,-1.33,k*1.803,.103,1.911,k*.368,.088,2.368,.133,deep,.812,14,1,.374,.037,10)
  if(!p.low)p.curve(k*1.181,.137,-1.627,k*1.811,.103,1.769,k*.669,.098,2.266,.036,rim,.844,2,1,.176,.017,11)
 }
 for(let j=0;j<b.count;j++){
  const k=j===1?-1:1
  const v=origin(p,a,k,.27,1.182,1.673)
  const u=emerge((t-.124*j)/.627),th=.41*sin(t*3.11+j*1.471)
  if(!(u>.014))continue
  const X=k*(j===2?1.249:1.911)*u,Y=.481+(j===2?1.261:.494)*u+.132*th,Z=-1.346-.491*cos(j*1.476)
  stroke(p,v.x,v.y,v.z,k*1.669,.53,Z+.281,X,Y,Z,.127,dark,rim,.928,0)
  for(let i=0;i<(p.low?1:3);i++){
   const x=X+k*(i-1)*.212,y=Y+.123*sin(i*1.612+th),z=Z-.043*i
   sprayPine(p,x,y,z,u*(.359+.123*r),k,3*j+i,.911)
  }
  if(!p.low)glint(p,X+k*.18,Y+.291,Z-.134,.114+.216*r,honey,r*.9,th)
 }
}

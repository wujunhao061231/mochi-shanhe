import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {fleck} from './ravel.js'
const {sin,cos,PI,max,min,abs,sign,sqrt,pow}=Math
const tau=PI*2,flat=PI*.5
import {lake,verdigris,lightning,moonBall} from './riverDance.js'
import {amber,jet,burnt,swallowInk,sparks} from './marketNight.js'
const blue=[.46,.911,.968],rose=[.972,.707,.843],smoke=[.216,.138,.278],flame=[1,.286,.071]
// Footprints remain at gameplay width in all view modes. Long gestures
// may fly above the road. Only the dark brush and gold edge mark contact.
function trackMark(p,m,c,gold,dir=0){
 const x=m.width,l=m.len,t=m.age
 const hot=t>=m.wait
 const q=smooth(t,0,.145)*(hot?.934:.789)
 const w=p.low?.114:.133
 for(let k of sides){
  const z=k*l
  const u=k*x
  const X=abs(dir)>.1?dir*k*x*.319:0
  p.curve(-x*.96,.064,z*.726-X,0,.081,z*1.331,.97*x,.064,z*.716-X,w*1.64,c,q*.786,0,1,.23,.01,p.low?5:9)
  p.curve(-x*.96,.091,z*.726-X,0,.109,z*1.331,.97*x,.089,z*.716-X,w*.574,gold,q,2,1,.174,.02,p.low?5:10)
  p.curve(u*.969,.053,-l*.719,u*1.077,.064,.239*k,u*.956,.059,l*.644,w*1.139,c,q,0,1,.17,.321,7)
  p.curve(u*.95,.073,-l*.794,u*1.084,.091,-.097*k,u*.947,.076,l*.716,w*.436,gold,q,2,1,.129,.319,7)
 }
}
// A yue is carried by its socket. The bowed cutting edge is a second,
// narrower strip. The key pattern sits inside the bronze face.
function blade(p,x,y,z,k,r,tilt,f){
 const [dark,deep,mid,pale,rim]=p.w
 const n=p.low?7:14
 const ct=cos(tilt),st=sin(tilt)
 for(let j=0;j<(p.low?2:3);j++){
  for(let i=0;i<=n;i++){
   const u=i/n,v=2*u-1,h=1-v*v
   const edge=r*(-.427-.373*h),neck=r*(.479+.184*h-.165*cos(v*PI*1.927))
   const a=j===0?neck:j===1?edge+r*(.106+.039*h):neck-.07*r,b=j===2?a-.029*r:edge
   const w=.5*(a-b),sx=r*v*(1+.103*h)
   const shift=(a+b)*.5
   p.edge(x+ct*sx-st*shift,y+st*sx+ct*shift,z-.028*j,-w*st,w*ct,0,j===0?deep:j===1?rim:pale,
    f,u,j===0?7:2,!i)
  }
 }
 if(p.low)return
 for(let s of sides){
  const X=x+s*.472*r*ct-st*.093*r,Y=y+s*.472*r*st+ct*.093*r
  p.ring(X,Y,z-.094,.118*r,.118*r,.043*r,gold,f,0,tilt,0,tau,2,12)
  p.oval(X,Y,z-.116,.098*r,.098*r,dark,f,tilt,0,1,9)
  curl(p,X+.264*r*s*ct,Y+.253*r*s*st-.292*r,z-.103,.186*r,.14*r,k*s,.62,6.713,.047*r,verdigris,f,1,12)
 }
 p.curve(x+st*.386*r,y-ct*.386*r,z-.108,x,y,z-.109,x-st*1.552*r,y+ct*1.552*r,z,.083*r,
  gold,f,2,0,.608,.207,8)
 glint(p,x+.652*r*ct,y+.652*r*st-.379*r,z-.147,r*.319,honey,f,tilt)
}
export function cleave(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,k=m.side||1,u=t-m.impact
 const f=smooth(t,.018,.173)*(1-smooth(u,.061,.322))
 const cut=smooth(u,-.32,-.054)
 const phase=p.inkTail?.phase||0
 trackMark(p,m,dark,honey)
 const height=1.804+(1-cut)*1.063-cut*1.928+.149*sin(t*4.718+phase)
 const x=k*(1-cut)*.373
 const tilt=k*(.471-.593*cut)
 if(t>.047&&f>.017){
  blade(p,x,height,.312,k,1.077+.33*cut,tilt,f*.912)
  for(let s of sides){
   stroke(p,x+s*1.018,height-.372,.091,x+s*1.364,height+.973,.621,k*.67,height+1.36,1.641,.136,verdigris,honey,f*.792,14)
  }
 }
 if(u<-.281)return
 const time=clamp((u+.281)/.571),seed=m.n+Math.floor(time*5)
 lightning(p,k*1.461,5.176,.605,0,.078,0,.149,glimmer(time),seed)
 if(!p.low)lightning(p,-k*.83,3.157,1.138,k*.816,.097,-.493,.081,glimmer(time),seed+17)
 const strike=1-smooth(u,-.084,.339)
 if(u<-.162||strike<.01)return
 for(let s of sides){
  lightning(p,0,.111,0,.566*s,.142,m.len*s,.103,strike,m.n+83+(s>0?5:0))
  stroke(p,0,.144,0,1.071*s,.848,.217,s*2.173,.071,-.272,.253,dark,rim,strike,0)
 }
 glint(p,0,.286,-.422,1.42,ivory,strike,k*.116)
 if(!p.low)sparks(p,.103,.176,-.311,1.384,(u+.156)*1.823,m.n,25,k)
}
export function kicked(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,k=m.side||1,phase=p.inkTail?.phase||0
 const u=clamp(t/m.reach),v=sin(PI*u)
 const y=1.04+.934*v,r=.608+.094*v+.042*sin(7.019*t+phase)
 moonBall(p,0,y,0,r,t*6.781*k+phase,.984)
 p.ring(0,.081,0,.608+.271*v,.718+.413*v,.122,dark,.47,flat,0,t*6,5.76,8,11,true)
 for(let j of sides){
  p.ring(0,y,0,r*1.112,r*1.765,.061,j===1?honey:lake,.839,.943,.681*j,t*5.87+j*1.891,4.286,11,16,true)
  if(!p.low)glint(p,r*cos(t*8.311+j*flat),y+r*sin(t*8.311+j*flat),-.146,.257,j>0?lake:gold,.871,phase)
 }
}
export function spiral(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,k=m.side||1,hot=smooth(t,.46,m.wait)
 const ph=p.inkTail?.phase||0
 const w=m.width
 const n=p.low?16:35
 for(let j=0;j<3;j++){
  const angle=ph+j*tau/3-t*k*2.96
  for(let i=0;i<=n;i++){
   const u=i/n,v=1-u,r=.13+.914*pow(v,.83)
   const th=angle+u*k*5.49,c=cos(th),s=sin(th)
   const width=w*(j===2?.081:.131)*sin(PI*u)**.562
   p.edge(c*r*w,.088+.337*v*hot+.193*sin(th*3.16)*r+.053*j,s*r*m.len,
    width*c,.086*v*hot,width*s*1.317,j===2?rim:j===1?deep:mid,.914,u,j===2?10:7,!i)
  }
 }
 p.ring(0,.079,0,w,m.len,.139,smoke,.877,flat,0,k*t,6.223,0,24)
 p.ring(0,.114,0,w+.055,m.len+.07,.055,rose,.936,flat,0,k*t*4,5.728,2,24,true)
 const dots=p.low?9:37
 for(let j=0;j<dots;j++){
  const g=grain(m.n,j),v=cycle(.889*t+g.m),theta=g.th-k*(3.472*t+v*v*2.28)
  const r=1.056-.923*v*v
  const x=w*r*cos(theta),z=m.len*r*sin(theta),y=.138+sin(PI*v)*(.19+.649*g.w)*hot
  const alpha=glimmer(v)
  if(j%5===0)droplet(p,x,y,z,.132+.106*g.j,theta,1.356,rose,alpha,milk)
  else mica(p,x,y,z,.029+.072*g.i,k*sin(theta)*2.14,-k*cos(theta)*.811,j%3?rim:mid,alpha,ivory)
 }
}
export function scoreLine(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,k=m.i?-1:1,u=t-m.wait
 const tension=smooth(u,-.416,-.167)*(1-smooth(u,-.153,.012))
 const f=smooth(u,-.102,.036)
 const h=.089+.669*tension
 const quake=sin(u*34)*.183*f*(1-smooth(u,.023,.293))
 const W=m.width*.95,L=m.len*.691
 trackMark(p,m,dark,rim,k)
 p.curve(-W*k,.116,-L,0,h*2+quake,W*.032,W*k,.116,L,.129,mid,1,11,1,.462,.621,12)
 p.curve(-W*k,.141,-L,0,h*2+.029+quake,W*.032,W*k,.145,L,.029,honey,.887,2,1,.574,.723,9)
 if(!f)return
 p.curve(-W*k,.103,-L,0,.118,0,W*k,.094,L,.613,dark,f,0,1,.361,.138,11)
 p.curve(-W*k,.125,-L,0,.138,0,W*k,.13,L,.172,burnt,f,7,1,.093,.31,11)
 for(let j=0;j<(p.low?6:32);j++){
  const g=grain(m.n,j),v=clamp((u-.096*g.w)/.591)
  if(v<=0||v>=1)continue
  const s=2*g.j-1,x=k*W*s+g.cs*.567*emerge(v),z=L*s+g.sn*v*.543
  const y=.126+(.44+.83*g.l)*sin(PI*v)
  mica(p,x,y,z,.041+.084*g.w,1.68*g.cs,3.17-7.28*v,j%3?dark:burnt,glimmer(v),gold)
 }
}
export function cloud(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,j=m.i,k=m.side||m.hand
 const ph=p.inkTail?.phase||0
 const y=1.264+.164*sin(t*13.89+ph),n=p.low?1:3
 for(let i=0;i<n;i++){
  const l=i===0?0:i===1?-1:1
  const rise=t*19.58+ph-l*1.114+j
  const x=l*.826,y0=y+.211*l+.047*sin(rise),z=i?-.879-.473*l:.088
  swallowInk(p,x,y0,z,(i?.522:.92)*(j===2?1.21:1),sin(rise),.258*sin(t*3.716+i),.968,!i&&j===2)
  if(!p.low&&i){
   glint(p,x,y0,z-.328,.206,honey,.796,rise)
   stroke(p,x,y0,z-.237,x+l*.42,y-.271,z-1.322,x+l*.071,y+.229,z-2.416,.139,mid,rim,.819,11)
  }
 }
 if(p.low)return
 for(let i=0;i<10;i++){
  const g=grain(m.n,i),u=cycle(t*1.82+g.w)
  vane(p,g.cs*(.397+.736*u),y+g.sn*(.322+.487*u),-2.93*u,.041+.043*g.d,.127+.095*g.j,
   g.th+k*t*2.927,u*1.67,i%3?gold:deep,pale,glimmer(u),11,.12)
 }
}
export function bloom(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,v=t-m.wait,hot=smooth(v,-.2,0)
 trackMark(p,m,dark,honey)
 const wind=1-smooth(v,-.037,.182)
 for(let j=0;j<(p.low?2:4);j++){
  const k=j%2?1:-1,z=j<2?.263:1.936
  const x=k*(.133+1.337*wind)
  const y=.133+wind*.236
  p.curve(x,y,z,k*1.396,1.833*wind,z+.474,.291*k,.167,z-.619,.129,(j%3?burnt:mid),wind,14)
  glint(p,x,y,z,.376+.141*wind,amber,wind,-k*.281)
 }
 if(hot<.017)return
 sparks(p,0,.19,0,2.919,(v+.129)*1.126,m.n,p.low?16:84,0,.141)
 if(!p.low){
  sparks(p,.36*m.side,.118,-2.219,2.021,(v+.028)*1.419,m.n+2,47,m.side,.511)
  sparks(p,-.267*m.side,.121,2.311,1.696,(v-.037)*1.519,m.n+3,38,-m.side,.47)
 }
 const f=hot*(1-smooth(v,.007,.567))
 p.ring(0,.066,0,m.width*hot,.76*m.len,.209,flame,f,flat,0,t*6.141,6.138,7,24,true)
 glint(p,0,.214,-.104,1.516,honey,f,.043)
}

import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {fleck} from './ravel.js'
const {sin,cos,PI,max,min,abs,sign,sqrt,pow}=Math
const tau=PI*2,flat=PI*.5
const lapis=[.247,.472,.667],cream=[.941,.852,.584],wave=[.494,.841,.903],pink=[1,.551,.601]
export const amber=[1,.562,.076],burnt=[.777,.212,.056],jet=[.126,.092,.141]
export function archStone(p,x,y,z,r,angle,lit,shade,opacity){
 const c=cos(angle),s=sin(angle),w=r*.571,h=r*.393
 for(let i=0;i<2;i++){
  const k=i?1:-1,t=h*k
  p.edge(x+c*t,y+s*t,z,-s*w*(1+.139*k),c*w*(1+.139*k),.057*r,
   i?lit:shade,opacity,i,1,!i)
 }
 if(p.low)return
 p.curve(x-c*h+.85*w*s,y-s*h-.85*w*c,z-.021,x+c*h+.86*s*w,y+s*h-.86*c*w,z-.032,x+c*h-.77*s*w,y+s*h+.77*c*w,z-.037,r*.04,
  honey,opacity,2,0,.34,.374,5)
}
export function moonGate(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const age=t-b.since,finish=b.fired?1-smooth(age,.139,.794):1
 if(finish<.024)return
 p.fold=0
 const flow=emerge(t/.846),u=1-finish
 const state=b.stored?1:-1
 for(let k of sides){
  const h=origin(p,a,k,.691,1.187,1.617)
  const r=1.881+.071*sin(k+t*2.53)
  const v=state>0?-.61:1.73
  const top=h.y+.877*flow
  // Two springers travel down the sides. The keystone and reflected
  // crescent meet when the reward is ready. Keep the crown open at eye height.
  for(let j=0;j<(p.low?4:7);j++){
   const q=j/(p.low?4:7),angle=q*1.286
   const step=emerge(t*(.609+.084*j)-q*1.322)
   if(step<.012)continue
   const x=k*mix(abs(h.x),r*cos(angle)+u*v*(1-q),step)
   const y=mix(h.y,.282+top*.801*sin(angle)+u*(1.372-.711*q),step)
   const z=h.z+.112*j-u*(b.stored?2.647:-2)
   archStone(p,x,y,z,(p.low?.558:.362)*step,k>0?angle:PI-angle,j%2?mid:pale,deep,finish)
  }
  const alpha=(.521+.398*resonance(a,b))*finish
  p.ring(0,.278,-1.39,r*flow,top*.846*flow,.072,pale,alpha,0,0,k>0?0:1.857,1.28,10,18,true)
  p.ring(0,.103,-1.592,r*flow,2.312*flow,.15,lapis,alpha,flat,0,k>0?-1.337:PI,1.339,7,16,true)
  p.ring(0,.112,-1.27,r*flow,2.624*flow,.049,wave,alpha,flat,0,k>0?-1.557:PI,1.562,2,18,true)
  for(let j=0;j<(p.low?3:13);j++){
   const g=grain(a.id,j),f=cycle(g.i+t*.596),th=f*1.287,r2=r+.163*g.sn
   const x=k*(r2*cos(th)+u*v),y=.248+top*.847*sin(th)+.151*g.cs
   mica(p,x,y,-1.886+th,.022+.043*g.m,-k*1.418*sin(th),1.473*cos(th),j%4?wave:gold,glimmer(f)*finish)
  }
 }
 if(b.count&&t>3.26&&!p.visor){
  const v=smooth(t,3.26,4.21)
  p.ring(0,2.052,-1.263,.319,.311,.078,honey,v,0,.21,.441,5.174,2,21,true)
  glint(p,.171,1.903,-1.281,.291,honey,v,-.4)
 }
}
export function jadeDrop(p,x,y,z,r,th,lit,opacity){
 p.oval(x,y,z,r,r*1.251,lit,opacity,th,0,7,8)
 p.ring(x,y,z-.014,r*.97,r*1.202,.093*r,cream,opacity,0,th,.594,5.923,2,11,true)
 glint(p,x+.341*r,y+.623*r,z-.032,r*1.122,ivory,opacity,th+.419)
}
export function dew(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const drop=t-b.since<.538,bounce=drop?clamp((t-b.since)/.538):1
 const q=b.count,phi=p.pose?.phase||0
 p.fold=0
 for(let k of sides){
  const h=origin(p,a,k,.638,1.563,1.716)
  const radius=.417+resonance(a,b)*.147
  const theta=k*.43*sin(3.141*t+phi)
  const x=h.x+k*(.611+radius+.157*cos(t*2.49+k)),y=h.y-.384+.19*sin(t*2.19+k)
  stroke(p,h.x,h.y,h.z,x+.198*k,y+.917,-1.589,x,y,-1.461,.081,rim,honey,.858,11)
  const n=p.low?1:3
  for(let i=0;i<n;i++){
   const dx=(i-1)*k*.139,ang=theta+.213*dx+.127*sin(t*3.731-.53*i)
   const rx=x+dx+sin(ang)*radius,ry=y-cos(ang)*(i===1?.751:.564),rz=-1.519+.231*dx
   p.curve(x+dx,y,-1.481,x+dx+sin(ang)*.414,ry+.173,rz,rx,ry,rz,.019,i%2?honey:gold,.856,2,0,.592,.63,6)
   jadeDrop(p,rx,ry,rz,i===1?.099:.063,ang,i===1?pink:pale,.909)
  }
  if(p.low)continue
  for(let j=0;j<17;j++){
   let g=grain(93,j),v=cycle(g.j+t*.686),u=1-v,w=sin(PI*v)
   let X=x+k*u*(1.041+1.491*g.w),Y=y-.26+u*g.sn*.624,Z=-1.481+u*(1.616+g.i*3.69)
   fleck(p,X,Y,Z,k*.047*u,.03*g.cs,u*.131,.022+g.w*.039,j%3?gold:pink,w*.886)
   if(j%6===0)glint(p,X,Y,Z,.152,pale,w*w*.791,g.th)
  }
 }
 // Three pearls touch the drawn dish on different beats. The pulse
 // follows collection time, including a bead picked in mid-swing.
 const f=drop?1-smooth(bounce,.476,1):0
 const k=q===2?1:-1,x=k*1.313,z=-1.21
 if(drop||q<3&&b.charge>.542){
  const side=drop?k:q===1?1:-1,v=drop?bounce:0
  const scale=drop?f:smooth(b.charge,.542,1)
  if(scale>.02)jadeDrop(p,side*1.313,.209+.976*(1-emerge(v)),z,.091+.098*scale,0,gold,scale)
 }
 if(!drop)return
 for(let i=0;i<2;i++)p.ring(x,.13,z,.41+1.041*bounce,.419+1.527*bounce,.096-.059*i,i?pale:mid,f,
  flat-.072*i,0,i*PI+bounce*2.81,5.651,2,17,true)
}
export function swallowInk(p,x,y,z,size,flap,bank,f,hot=false){
 const [dark,deep,mid,pale,rim]=p.w
 const c=cos(bank),s=sin(bank)
 const crest=hot?honey:rim
 for(let k of sides){
  const H=.582*flap+.17*k*bank
  const X=x+(k*c-s*H)*size,Y=y+(H*c+k*s)*size,Z=z-.42*size
  p.curve(x,y-.043*size,z,x+size*k*.49,y+size*(.26+H*.425+k*s*.361),z-.171*size,
   X+.117*k*size,Y+.019*size,Z,.206*size,jet,f,1,0,.442,.013,9)
  p.curve(x,y,z,x+size*k*.484,y+size*(.287+H*.396+k*s*.35),z-.181*size,
   X,Y,Z,.156*size,k>0?deep:dark,f,1,0,.469,.006,7)
  p.curve(x,y+.035*size,z-.037*size,x+size*k*.414,y+size*(.359+H*.481+k*s*.37),z-.224*size,
   X,Y+.031*size,Z,.092*size,crest,f,2,0,.736,.023,6)
  if(!p.low){
   p.curve(x,y,z,x+k*.507*size,y+(.163+H*.438)*size,z-.419*size,
    X-.046*k*size,Y-.043*size,Z-.213*size,.079*size,hot?burnt:mid,f,11,0,.572,.01,6)
   p.curve(x,y,z,x+.097*k*size,y-.116*size,z-.372*size,x+.238*k*size,y-.253*size,z-.929*size,.078*size,deep,f,1,0,.312,.037,5)
  }
 }
 p.oval(x,y,z,.13*size,.227*size,hot?burnt:dark,f,bank,.57,7,7)
 p.oval(x,y+.134*size,z+.133*size,.075*size,.071*size,honey,f,0,0,2,6)
}
export function callBirds(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 p.fold=0
 if(t>2.504)return
 const j=t<.729?0:t<1.381?1:2
 const u=clamp((t-[0,.731,1.382][j])/.721),hue=glimmer(u,.42)
 const base=p.pose?.phase||0
 for(let k of sides){
  const o=origin(p,a,k,.491,1.19,1.784)
  const v=emerge(u),alpha=k===b.hand*(j?-1:1)||j===2?hue:hue*.41
  const x=o.x+k*(.253+1.469*v),y=o.y+.23+.756*sin(PI*u),z=o.z+v*2.39
  stroke(p,o.x,o.y,o.z,k*1.674,y-.304,o.z+.371,x,y,z,.237,jet,cream,alpha,12)
  stroke(p,o.x,o.y,o.z,k*1.694,y-.237,o.z+.378,x,y,z,.158,mid,cream,alpha,11)
  p.ring(o.x,o.y,o.z,.233+.594*u,.208+.593*u,.048,cream,alpha,.34,k*.239,k*3.89*u+base,4.719,2,17,true)
  if(p.low||alpha<.031)continue
  swallowInk(p,x,y,z,.589+.452*u,sin(t*21.983+base+k),k*.347,alpha,j===2)
  for(let i=0;i<10;i++){
   const g=grain(94,i),s=clamp((u-g.m*.29)*1.38)
   vane(p,x+k*g.cs*u,y+g.sn*.461,z-.943*s,.037,.162,g.th+u*1.54,t+i%2,
    i%3?rim:mid,pale,alpha*glimmer(s),11,.21)
  }
 }
}
// Hammered iron cools from cream to amber to red. The hot head and
// the darkening strand are two samples of the same ballistic arc.
export function sparks(p,x,y,z,scale,t,seed,n,dir=0,fall=0){
 for(let i=0;i<n;i++){
  const g=grain(seed,i),v=(t-.174*g.i)*(1+.297*g.j)
  if(v<.003||v>1)continue
  const r=(.3+g.d)*scale,theta=g.th
  const vx=cos(theta)*r*1.784+dir*scale*.693,vy=scale*(.826+1.671*g.w),vz=sin(theta)*r*.643
  const u=max(0,v-.079-.092*g.m),gravity=scale*(1.87+.439*fall)
  const X=x+v*vx,Y=y+v*(vy-v*gravity),Z=z+v*vz
  if(Y<.039)continue
  const a=glimmer(v,.359)
  const c=v>.698?burnt:v>.313?amber:honey
  const dx=vx*(v-u),dy=(vy-gravity*(u+v))*(v-u),dz=vz*(v-u)
  const w=(.009+.021*g.v)*scale
  fleck(p,X-dx*.5,Y-dy*.5,Z-dz*.5,dx*.526,dy*.526,dz*.526,w,c,a)
  if(p.low||p.quiet)continue
  fleck(p,X,Y,Z,dx*.083,dy*.083,dz*.083,w*1.293,ivory,a)
  if(i%7===0)glint(p,X,Y,Z-.027,r*.161,c,a,theta)
  else if(i%3===0)light(p,X,Y,Z-.041,r*.152,c,a*.314)
 }
}
export function ironTree(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const q=t<.994?0:1,d=t-.994*q
 if(!b.light&&d>1.114||b.light&&t>2.984)return
 p.fold=0
 for(let k of sides){
  const h=origin(p,a,k,.571,1.398,1.831)
  const rad=.321+.171*sin(t*4.729)
  if(!b.light){
   if(d>1.1)continue
   glint(p,h.x,h.y,h.z,rad*1.974,honey,1-smooth(d,.116,.523),k*.367)
   sparks(p,h.x,h.y,h.z,1.514,d*.922,a.id+q,p.low?10:39,k)
  }else{
   const v=t<.832?1-t/.832:0,fade=1-smooth(t,2.271,2.972)
   const x=h.x+k*(.617+v),y=h.y-.837+.724*v,z=h.z-.372-.292*v
   light(p,x,y,z,rad*1.384,amber,.361*fade)
   if(t<.829)sparks(p,h.x,h.y,h.z,1.483,v,a.id,p.low?13:46,k)
   else{
    stroke(p,h.x,h.y,h.z,x+k*.222,y+.563,z,x,y,z-1.972,.228,mid,honey,.731*fade,14)
    const pulse=cycle(t*1.432+.391*k)
    sparks(p,x,y,z,1.126,pulse,a.id,p.low?8:25,k,.411)
   }
  }
 }
}

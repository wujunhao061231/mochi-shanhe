import {smooth,clamp} from '../data.js'
import {LENS as L} from '../handling.js'
import {isFull} from '../nitro.js'
import {sides,ivory,milk,cinnabar} from './paper.js'
const {sin,cos,PI,abs}=Math
const celadon=[.751,.981,.931],water=[.127,.311,.318],foam=[.953,1,.956]
const tea=[.47,.036,.033],apricot=[1,.246,.099],vermillion=[.931,.103,.056],warm=[1,.566,.239]

// Twin streams gather in the tracks of the wheels. The point of each
// stroke peels away first, followed by much smaller beads from its rim.
function brook(p,a,t){
 const pulse=sin(PI*t),swell=1-(1-t)**3
 const [soot,,body,,tint]=p.w
 const power=(.33+.67*smooth(t,0,.166))*(1-smooth(t,.41,1))
 const drop=p.low?4:15
 for(let k of sides){
  const q=p.socket(a,k*1.041,.42,1.533,k+1)
  const px=q.x,py=q.y,pz=q.z
  const ez=pz-.328-swell*1.943
  const head=smooth(t,.13,.847)
  // A rolling S in the slipstream. Distance and pressure travel with
  // the beads, so the tip has separated by the time its root fades.
  const brush=(o,w,col,style,n,alpha,height)=>{
   for(let i=0;i<=n;i++){
    const u=i/n,f=sin(PI*u),b=sin(u*5.43-t*4.1+k*.27)
    const spread=.154*o+.48*b
    const x=px+k*(.474*f-.213*u*u+.256*f*b+spread*f*o+.167*sin(7.89*u-t*2.3)*f)
    const y=py*(1-u)+.108*u+f*(.193+.119*b+.118*o)+height
    const z=pz+(ez-pz)*u+o*.182*f
    const r=w*(.044+f**.747)*(.933+.162*b)*power
    p.edge(x,y,z,r*k,.351*r*b,.53*r*sin(u*3.1-1.1),col,alpha*(1-smooth(head-u,.057,.427)),u,style,!i)
   }
  }
  const n=p.low?9:21
  brush(0,.282,soot,8,n,.81,0)
  brush(.14,.216,water,0,n,.96,.052)
  brush(.06,.152,celadon,14,n,.973,.072)
  brush(-.15,.043,foam,2,n,.974,.106)
  if(!p.low){
   brush(.435,.029,tint,2,22,.914,.144)
   brush(-.488,.088,body,0,22,.77,.059)
   brush(-.817,.016,milk,2,22,.838,.171)
   brush(.896,.026,foam,2,22,.736,.108)
   const x=k*(1.207+.517*swell),y=.241+.163*pulse,z=pz-.923*swell
   p.curve(px,py+.064,pz,x+.531*k,y+.496,z+.163,x-.582*k,.194,z-.652,.116*power,water,.817,7,0,.038,.138,16)
   p.curve(px,py+.118,pz,x+.48*k,y+.491,z+.148,x-.63*k,.271,z-.603,.069*power,celadon,.947,14,0,.02,.044,19)
   p.curve(px,py+.131,pz,x+.516*k,y+.602,z+.051,x-.318*k,.329,z-.734,.022*power,milk,.942,2,0,.037,.061,19)
  }
  for(let j=0;j<drop;j++){
   const u=clamp(t*1.471-j*.026),f=sin(PI*u),m=.429+.479*cos(j*13.771)
   const x=px+k*(.1+.686*f-.748*u*u+.233*m)
   const y=.141+(.344+.483*m)*f, z=pz-2.197*u+j*.035
   const d=(.027+.029*m)*power*(.31+.69*f)
   p.oval(x,y,z,d*.84,d*1.96,j%4===0?tint:j%4===1?celadon:foam,f,-k*(.224+u*1.41),u,13,5)
  }
 }
}

// A cinnabar breaker springs from the side scrolls, opens in two layers and
// falls back into white streaks. The curl is a changing spiral in 3D,
// wider on the road than at eye height, with its own translating rim.
function breaker(p,a,t){
 const pulse=sin(PI*t),open=1-(1-t)**3
 const power=(.269+.731*smooth(t,0,.132))*(1-smooth(t,.322,.913))
 const [soot,deep,,light,tint]=p.w
 const near=!p.low&&!a.bot
 const curl=(k,cx,cy,cz,dx,dz,r,b,colour,weight,opacity,style,n)=>{
  for(let i=0;i<=n;i++){
   const v=i/n,theta=v*(4.56+open*2.31)-2.31+b
   const radius=r*(1-.939*v)
   const x=cx+k*(radius*cos(theta)-dx*(1-v)**4)
   const y=cy+.721*radius*sin(theta)+v*.101
   const z=cz+radius*.394*sin(theta)+dz*(1-v)**2
   const w=(.053+sin(PI*v**.692))*weight*power
   p.edge(x,y,z,k*w*cos(theta),w*sin(theta),w*.326*sin(theta),colour,opacity,v,style,!i)
  }
 }
 // Low pressure footprint, cut before the front axle.
 const span=1.19+1.911*open,rz=1.613+1.247*open
 if(!p.visor){
  for(let k of sides){
   const a0=k>0?-1.512:1.868
   p.ring(0,.109,-.639-.538*t,span,rz,.098*power,deep,.437,PI/2,0,a0,2.424,0,19,true)
   p.ring(0,.135,-.639-.538*t,span+.1,rz+.083,.043*power,cinnabar,.618,PI/2,0,a0+.136,2.12,14,23,true)
  }
 }
 for(let k of sides){
  const q=p.socket(a,k*1.023,.536,1.728,k+1)
  const px=q.x,py=q.y,pz=q.z
  const cx=k*(1.079+.907*open+.146*pulse),cy=.338+.504*pulse,cz=pz-.147-.586*open
  const dx=abs(cx-px)*.794,dz=pz-cz
  const radius=.117+.411*open
  const midX=k*(1.064+.489*open)
  p.curve(px,py,pz,midX,.031,pz-.61,cx+.638*k*radius,cy+.096,cz-.138,.294*power,soot,.726,8,0,.23,.041,14)
  p.curve(px,py,pz,midX,.054,pz-.725,cx+.591*k*radius,cy+.253,cz-.162,.224*power,cinnabar,.876,14,0,.263,.021,15)
  p.curve(px,py+.06,pz,midX,.07,pz-1.014,cx+.594*k*radius,cy+.27,cz-.256,.072*power,warm,.911,2,0,.4,.029,16)
  curl(k,cx,cy,cz,dx,dz,radius,.067,tea,.197,.791,0,p.low?15:29)
  curl(k,cx,cy+.043,cz-.071,dx,dz,radius,.09,vermillion,.152,.909,14,p.low?17:33)
  curl(k,cx+.061*k,cy+.107,cz-.094,dx,dz,radius*1.046,.014,ivory,.039,.816,2,p.low?17:37)
  if(near){
   curl(k,cx+.114*k,cy+.158,cz-.121,dx,dz,radius*1.263,.056,warm,.016,.644,2,27)
   const bx=k*(1.123+.468*open),by=.292+.28*pulse,bz=cz-.582
   curl(k,bx,by,bz,.48,1.612,radius*.424,-.35,deep,.121,.856,7,19)
   curl(k,bx,by+.06,bz-.028,.48,1.612,radius*.439,-.32,apricot,.058,.966,2,22)
  }
  const count=near?5:p.low?2:3
  for(let j=0;j<count;j++){
   const u=j/count,l=1.06+.414*sin(2.04*j+k)
   const phase=sin(j*2.174+t*4.19+k*.373)
   const x=k*(.764+.156*u+open*(.428+u*1.282+.136*phase))
   const y=.106+pulse*(.116+.692*u*u),z=pz-open*(.782+1.416*l-u*1.79)
   // Several dry hairs circle the surge. Leave patches of road
   // between them, even with the camera low over the wing.
   const mx=k*(1.414+u*.137+phase*.419*open)
   p.curve(px,py,pz,mx,py+.413*pulse+.155*phase,pz-.514,x,y,z,(.027+.049*(1-u))*power,
    j%3===0?apricot:j%3===1?cinnabar:warm,.658,j%2?2:14,j%2,.245,.011,11)
  }
  const n=near?19:p.low?4:9
  for(let j=0;j<n;j++){
   const phase=(j*.61923+.127*k+1)%1
   const u=clamp(t*(1.27+.37*phase)-.31*((j*.23577)%1)),f=sin(PI*u)
   if(f<.011)continue
   const x=px+k*(.143+u*(.431+2.169*phase)+.176*f)
   const y=.18+(1.092+.673*cos(j*1.717))*(.496+.652*phase)*f
   const z=pz+u*(1.318*sin(j*1.384)-1.612)-u*u
   const size=(.022+.035*(1-phase))*(.576+.424*f)*(1-.541*u)
   const col=j%6===1?deep:j%6===2?tea:j%6===4?apricot:j%6===3?ivory:cinnabar
   p.oval(x,y,z,size*(j%3?2.018:1.173),size*.758,col,.863*f,k*(1.281-2.06*u),.411,13,5)
   if(near&&j%7===0)p.curve(x,y,z,x-k*.063,y-.068*f,z+.058,x-k*.235,y-.187*f,z+.088,.019*f,warm,.58,2)
  }
 }
}

export function releaseInk(p,r,hood,rear,sparse){
 for(let a of r.actors){
  if(!a.boost||!a.surge||a.out||a.done||a.scatter)continue
  const full=isFull(a)
  const t=(a.surgeSpan-a.surge)/(full?L.cinnabarTime:L.inkTime)
  if(t<0||t>=1)continue
  if(a.bot){
   const gap=a.s-r.me.s
   if(abs(gap)>44||gap<(rear?-42:-9)||p.n>35700)continue
  }
  if(p.n>45800)continue
  p.low=sparse||a.bot||p.n>37300
  p.at(r.map,a,a.id,a.h,a.yaw+(a.rollAir||0),a.bot?.536:1)
  if(hood&&a===r.me)p.visor=full?3:4
  if(full)breaker(p,a,t)
  else brook(p,a,t)
 }
}

import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {fleck} from './ravel.js'
const {sin,cos,PI,max,min,abs,sign,sqrt,pow}=Math
const tau=PI*2,flat=PI*.5
import {lake,quill,lightning,verdigris,moonBall} from './riverDance.js'
import {sprayPine} from './workSongs.js'
import {archStone,swallowInk,amber,burnt,sparks} from './marketNight.js'
import {rake,cutArc,out,brushBeat} from './engraving.js'
const iris=[.823,.713,1],pool=[.29,.887,.913],fern=[.598,.903,.618]
// A struck vehicle carries its own contact origin, including suspension,
// bank and yaw. These arcs sit below the roof line in the cockpit.
export function splinter(p,q,x,y,z,r,k,lit,base){
 const [dark,deep,mid,pale,rim]=p.w
 const t=q.age,u=out(t/.278),v=clamp(t/.421),f=brushBeat(t,.069,.411),g=brushBeat(t,.047,.234)
 if(f<.019)return
 const delta=grain(q.n,0)
 const angle=.117*delta.sn,variation=q.variant===1?-1:1
 const mag=r*(.701+.353*u)
 switch(q.id){
  case 85:{
   // Fracturing verdigris peels back from the hot incision.
   const l=k*variation
   rake(p,x+l*.801*mag,y-1.023*mag,z,-l*1.598*mag,3.576*mag*u,-.142,.55*l,
    .372*r,dark,gold,f,14,ivory,true)
   for(let s of sides){
    const X=x+s*2.533*mag,Y=y+(.246-.59*s*l)*mag
    lightning(p,x,y,z,X,Y,z-.412,r*.128,g,q.n+(s>0?7:0))
    cutArc(p,x,y,z,mag*(1.166+.087*s),mag*.66,angle+PI*(s>0?.08:1.08),2.541,.123*r,deep,verdigris,f,.29,-l*.617,7)
   }
   for(let i=0;i<(p.low?5:16);i++){
    const h=grain(q.n,i),a=clamp((t-.046*h.w)*2.776)
    const X=x+h.cs*mag*2.18*out(a),Y=y+mag*(.533+1.523*h.j)*sin(PI*a)-a*a*1.126
    shard(p,X,Y,z-.736*a,mag*(.077+.174*h.l),h.th+v*5.211,a*4.72,i%3?verdigris:rim,honey,glimmer(a))
   }
   break
  }
  case 86:{
   const rot=angle+v*2.219*k
   for(let i=0;i<8;i++){
    const a=i*PI/4+rot,X=x+cos(a)*mag*u*1.462,Y=y+sin(a)*mag*u*1.257
    if(Y<.07)continue
    const c=i%4===0?lake:i%2?deep:pale
    vane(p,X,Y,z-.738*u,.183*r,.481*r,a+.467*k,a*.481,c,rim,f,11,.527)
    if(!p.low)rake(p,x,y,z,X-x,Y-y,-.613,-k*.628,.088*r,mid,gold,f,11)
   }
   cutArc(p,x,y,z,.414*r+u*r,.861*r*u,rot,5.771,.131*r,deep,lake,f,.311,.613*k,11)
   if(!p.low&&t<.131)moonBall(p,x,y,z-.076,.376*r,rot,g)
   break
  }
  case 88:{
   const size=(1.97-.931*u)*r
   for(let s of sides){
    const th=angle+PI*(s>0?.23:1.23)-v*k*4.368
    cutArc(p,x,y,z,size,size*.864,th,4.736,.314*r,deep,s===k?iris:pool,f,.793,.32*k,10)
    if(!p.low)curl(p,x+cos(th)*size*.806,y+.303*sin(th),z-.562,r*.57,r*.481,k,th,k*7.931,.124*r,pale,f,14,16,.537,rim)
   }
   for(let i=0;i<(p.low?5:24);i++){
    const h=grain(q.n,i),m=(2.698-1.811*u)*r,th=h.th-v*3.891*k
    const X=x+m*cos(th),Y=y+.62*m*sin(th)+r*u*(1-v)
    droplet(p,X,Y,z-.69*u,r*(.039+.074*h.d),th-.314*k,1.916,i%4?pool:iris,f)
   }
   break
  }
  case 90:{
   // Two snapped lines. The cross is reserved for a real boost lock,
   // a driver who missed the first line receives a single stroke.
   for(let i=0;i<(q.sealed?2:1);i++){
    const s=variation*(i?-1:1)
    const dx=2.262*mag,dy=s*1.104*mag
    rake(p,x-dx,y-dy,z,2*dx,2*dy,-.349,-s*.617,.256*r,dark,burnt,f,7,gold,true)
    p.curve(x-dx,y-dy+.113,z-.116,x,y+.121+sin(t*53)*.291*g,z-.317,x+dx,y+dy+.128,z-.427,.037*r,
     ivory,f,2,0,.317,.142,11)
   }
   const N=p.low?5:19
   for(let j=0;j<N;j++){
    const h=grain(q.n,j),a=h.cs*mag*2.346
    const py=y+.491*a*variation+(h.sn-.154)*r*u
    mica(p,x+a,py,z-.233-.814*u,.036+.091*r*h.i,2.182*h.cs,h.sn-v,j%4?dark:burnt,f,rim)
   }
   break
  }
  case 94:{
   for(let s of sides){
    const l=s*k,w=mag*(1.311+.72*u)
    const X=x+s*w,Y=y+mag*(.546+l*.331)*u
    rake(p,x,y,z,s*w,Y-y,-.677,-s*1.934*u,.189*r,deep,amber,f,11)
    swallowInk(p,X,Y,z-.592,r*(.437+.257*delta.w),sin(t*23.17+s),s*.671,f,q.variant===2)
   }
   for(let i=0;i<(p.low?5:17);i++){
    const h=grain(q.n,i),a=clamp((t-.063*h.l)*2.942),m=out(a)*r*(1.174+h.w*1.287)
    const X=x+m*h.cs,Y=y+m*(h.sn+.337)-a*a*.67
    vane(p,X,Y,z-.679*a,.093*r*r**.13,.292*r,h.th+k*a*2.193,a*4.431,i%3?mid:gold,honey,glimmer(a),11,.637)
   }
   break
  }
  case 95:{
   for(let s of sides){
    rake(p,x,y-.41,z,s*(1.014+delta.w)*mag,1.944*mag*u,-.199,s*2.836,.142*r,deep,amber,f,14,ivory)
    cutArc(p,x,y-.351,z,1.336*mag,.649*mag,angle+PI*(s>0?0:1),2.93,.179*r,deep,burnt,f,flat,.214*k,14)
   }
   sparks(p,x,y-.341,z-.172,mag*1.436,t*2.272,q.n,p.low?13:63,k*.49)
   if(!p.low)sparks(p,x,y-.174,z-.517,r*1.471,(t-.047)*2.263,q.n+16,37,-k)
   break
  }
 }
}
// The ward sheds just the part that bore the load. Visual strength
// remains separate from guardBeat, the racing cooldown and the gauge.
export function shedWard(p,h,t){
 const [dark,deep,mid,pale,rim]=p.w
 const k=h.side||1,u=emerge(t),a=1-smooth(t,.286,.946)
 const x=k*(1.343+.439*u),y=.617+.761*sin(t*2.814),z=-1.853-.581*t
 const f=1-smooth(t,.096,.416)
 if(h.id===84){
  for(let j=0;j<(p.low?2:4);j++){
   const theta=(k>0?0:PI)+k*(.541-j*.42+t*2.38)
   quill(p,x+k*u*(.413+j*.164),y+.17*j-.639*u*u,z-.129*j,theta,.682+.191*u,k,a,f)
  }
 }else if(h.id===91){
  sprayPine(p,x,y,z,.589,k,h.n,a)
  for(let j=0;j<(p.low?7:26);j++){
   const g=grain(h.n,j),u=emerge(t),theta=g.th+t*4.681
   const X=x+k*u*(.439+g.cs*1.172),Y=y+g.sn*u*.926-.542*t*t
   vane(p,X,Y,z-u*g.i,.032,.169+.137*g.m,theta,t*2.17,j%5?deep:fern,rim,a,1)
  }
 }else{
  for(let j=0;j<(p.low?4:7);j++){
   const th=j*.437-.384,w=1.379+.431*u
   const X=x-k*.86+w*cos(th)*k,Y=.234+w*sin(th)-.11*t
   archStone(p,X,Y,z+.761*u,.477,k>0?th:PI-th,pale,deep,a)
  }
  cutArc(p,x-.719*k,.316,z,1.563,1.538,k>0?-.151:1.412,2.086,.171,mid,pale,a,.106,0,10)
 }
 glint(p,x,y,z-.081,.849,honey,f,-.334*k)
 for(let j=0;j<(p.low?5:19);j++){
  const g=grain(h.n,j),v=clamp((t-.164*g.l)*1.244)
  mica(p,x+k*(.263+g.cs)*u,y+g.sn*u,z-.684*v,.022+.063*g.w,k*2*g.cs,1.863*g.sn-v,j%3?rim:pale,glimmer(v),ivory)
 }
 return true
}

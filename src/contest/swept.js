import {sides,gold,cinnabar,ivory,honey,milk,ink} from './paper.js'
import {smooth,clamp} from '../data.js'
import {rake,out,cutArc,scrap,spalls,brushBeat,jade,turquoise,redLead,ox,ember,indigo,lilac,sable} from './engraving.js'
import {droplet,glint,curl,light,rise} from './filaments.js'
import {sprig,bud,petal,loong} from './ornament.js'
import {fleck} from './ravel.js'
const {abs,PI,max,min,sin,cos}=Math
const china=[.134,.412,.745],jadeSea=[.067,.539,.56],plum=[.933,.233,.284],sand=[.789,.481,.264],rose=[1,.735,.789]
const leaf=[.156,.271,.279],lavender=[.626,.417,.847],violet=[.216,.171,.324]
function waterDragon(p,q,x,y,z,r,k,t){
 const side=k,ph=q.n*1.516
 const lift=out(t/.163),d=r*lift
 const roll=smooth(t,.117,.431),headX=x+k*d*(.446-1.718*roll)
 const headY=y+d*(1.412+.241*sin(ph)+.396*sin(11*t)-roll*.755)
 const old=p.al
 p.al*=brushBeat(t,.154,.419)
 // A sinuous scaled neck rises out of a single raised lip. The far
 // side of the tail is below the mouth so the snout stays readable.
 const neck=x+side*d*(3.089-.47*roll)
 for(let j=0;j<(p.low?2:4);j++){
  const dx=d*(.171-.127*j),dy=d*(.318-.181*j)
  const w=j===0?.539:j===1?.328:j===2?.113:.031
  p.curve(x-2.61*d*k,.234,z+.367,neck+dx*k,.072+dy,z-.376,headX+.51*d*k,headY-.274*d+dy*.262,z-.614,w*r,[indigo,china,turquoise,honey][j],.97,j===0?0:j===1?7:j===2?14:2,0,.117,.718,17)
 }
 if(!p.low)for(let i=0;i<8;i++){
  const v=.079*i+.339,u=1-v
  const px=(x-2.61*d*k)*u*u+neck*2*u*v+(headX+.51*d*k)*v*v
  const py=.231*u*u+.087*2*u*v+(headY-.263*d)*v*v
  p.ring(px,py,z-.559,.203*d,.161*d,.037*r,i%3?ivory:gold,.934,.073,k*v,PI+.38,2.7,7,6,true)
 }
 const tip=headX-.694*1.58*d*k
 loong(p,k,headX,headY,z-.713,d*1.58,t)
 spalls(p,q,tip,headY+.149,z-.901,-k*2.66,.518,r,ivory,turquoise,17,1.13)
 for(let j=0;j<2;j++){
  const height=headY+.187*d-j*.111*r
  const X=tip-k*(.876+j*.529)*d
  const Y=height-(.161+.22*j)*d
  p.curve(tip,height,z-.646,tip-k*.826*d,height-.71*d,z-.96,X,Y,z-1.18,.032*r,j?ivory:honey,.963,2)
  droplet(p,X,Y,z-1.2,.093*r,-k,1.62,j?turquoise:ivory)
 }
 p.al=old
}
function breakers(p,q,x,y,z,r,k,t){
 const ph=q.n*2.37,c=jadeSea,h=turquoise,n=p.low?1:3
 for(let j=0;j<n;j++){
  const u=t-.058*j
  if(u<0)continue
  const g=out(u/.227),w=brushBeat(u,.091,.327),m=r*g
  const lead=2.773-.479*j
  const crest=(1.117-.186*j)*m
  for(let s of sides){
   const d=.617
   const stem=x+d*s*r,Y=y*.459+.091*r*j
   const end=x+s*m*lead
   const tip=Y+crest*(.89+.137*sin(ph+1.71*s))
   const Z=z-j*.476
   // A high hook rolling over the shoulder or a stepped tide moving
   // sideways. White foam splits off at the top of each hook.
   const b=m*.471
   rake(p,stem,Y,Z,end-stem,tip-Y,-.087,-s*1.891*m,.262*r*w,indigo,j?c:h,w,7)
   curl(p,end,tip,Z-.113,m*.576,m*.496,s,2.873+b*.21,-4.674,.148*r,c,w,7,16,.09,ivory)
   for(let i=0;i<(p.low?2:6);i++){
    const seed=scrap(q.n+j,i+(s>0?17:0))
    const a=clamp(u*(2.443+seed.d*.669)),fall=a*a
    const hd=tip+m*(.531+seed.c)*sin(PI*a)-.89*fall
    const X=end+s*m*(.173+.966*seed.a)*(.834+a)
    droplet(p,X,hd,Z-seed.e*m,r*(.049+seed.d*.051),-s*(.614+1.611*a),1.831,i%2?c:ivory,w)
   }
  }
 }
}
function inkwell(p,q,x,y,z,r,k,t){
 const wet=q.id===29,fade=brushBeat(t,.117,.346)
 const m=r*out(t/.162),a=.42*sin(q.n*.26)
 if(wet){
  // A low standing sheet of black water. The copper rim of the well
  // vanishes first; its liquid breaks into separate rounded drops.
  p.oval(x,.113,z,m*3.176,m*1.871,ink,fade,.11,1.516,0,14)
  for(let j=0;j<(p.low?6:11);j++){
   const seed=scrap(q.n,j),d=cos(j*2.39+a)
   const X=d*m*(2.548+seed.a*1.241)
   const Y=(.518+seed.c*1.593)*(1-.27*abs(d))*m
   const w=(.278+.147*seed.e)*r*fade,h=.256
   const b=k*(1.18+.436*seed.d)
   p.curve(x,.21,z,x+.621*X,h-Y*.11,z-.441,x+X,h+Y,z-.615,w*1.36,sable,fade,0,0,.931,.091)
   p.curve(x,.21,z-.011,x+.737*X,h+Y*.19,z-.451,x+X,h+Y,z-.651,w,ink,fade,7,0,.845,.043)
   droplet(p,x+X,h+Y+.074,z-.682,.149*r,-b*d,1.219,j%4?ink:china,fade)
   if(!p.low)spalls(p,q,x+X,h+Y,z-.681,d*1.041,1.139,r*.871,ink,turquoise,3,.414)
  }
 }else{
  // 逆入平出. The pressure mark, the reversing hook and three forked
  // hairs keep the same ink slope as the drawing hand.
  const slant=-k*.319+a*.27
  for(let s of sides){
   const d=m*(s===k?3.636:1.714),ex=x+s*d,ey=y+slant*s*d+.181
   for(let i=0;i<(p.low?2:5);i++){
    const dy=(i-1.414)*m*.139
    const w=i===0?.471:.053+i*.012
    p.curve(x,y,z,ex-s*d*.444,y+.39+dy,z-.51,ex,ey+dy,z-.937,
     w*r,i===0?ink:i===1?turquoise:i===3?ivory:indigo,fade,i===0?0:14,0,.849,.021,13)
   }
   cutArc(p,ex-.253*s*m,ey,z-.81,.562*m,.311*m,s*.226,3.361*s,.131*r,ink,china,fade,.117,slant)
   spalls(p,q,ex,ey,z-.984,s*2.137,slant*s,r,ink,ivory,15,.631)
  }
 }
}
function grit(p,q,x,y,z,r,k,t){
 const u=out(t/.197),m=u*r,f=brushBeat(t,.119,.327)
 for(let j=0;j<(p.low?2:4);j++){
  const dx=(.67*j-1.071)*m
  const h=.247+j*.416*m,side=k*(j%2?-1:1),n=scrap(q.n,j)
  const X=x+dx,mx=X+2.813*side*m
  p.curve(X-1.48*side*m,h,z,X,h+1.493*r,z-.411,mx,h+j*.147,z-.167,.517*r,j%2?sand:ox,f*.878,8)
  p.curve(X-1.74*side*m,h,z,X,h+1.741*r,z-.441,mx,h+j*.118,z-.363,.116*r,j%2?honey:sand,f,14)
  for(let i=0;i<(p.low?3:12);i++){
   const g=scrap(q.n,i+13*j),w=(.026+.031*g.c)*r
   const v=((i+1)*.071+t*.69)%1
   fleck(p,X+(v*4.519-1.68)*side*m,h+m*(sin(PI*v)*.931+g.y*.451),z-.6+g.d*.361,.076*side,.027,.011,w,i%4?sand:ivory,f)
  }
 }
}
function flower(p,q,x,y,z,r,k,t){
 const m=r*out(t/.187),f=brushBeat(t,.061,.293),th=q.n*1.446
 const dx=k*m
 // A twig grows out of the tyre mark, buds light consecutively,
 // opening from the thick end toward the fine end. No solid disc.
 for(let s of sides){
  const ex=x+s*2.58*m,ey=y+.637*m+s*.418
  const mx=x+s*m,my=y-.547*m
  p.curve(x,.286,z,mx,my,z-.17,ex,ey,z-.415,.209*r,sable,f,0,0,1,.024)
  p.curve(x,.286,z,mx,my+.059,z-.186,ex,ey+.076,z-.451,.044*r,ox,f,7,0,.873,.016)
  const n=p.low?2:5
  for(let j=0;j<n;j++){
   const u=(j+1)/(n+.3),v=1-u,mx0=x*v*v+2*mx*u*v+ex*u*u
   const h=.286*v*v+2*my*u*v+ey*u*u
   const lift=(.517+.417*sin(j*3.417+th))*m
   const b=rise(t,.009*j,.1)
   const v1=.866*cos(th+j*4.13)
   const reach=.266*b*m*s
   p.curve(mx0,h,z-.391,mx0+reach*.307,h+lift*.77,z-.34,mx0+reach,h+lift,z-.391,.079*r,leaf,f,0,0,.741,.036,7)
   petal(p,mx0+reach,h+lift,z-.433,(.168+.181*abs(v1))*m*b,th+j*1.41,j%2?plum:rose,5,.536,f)
  }
 }
}
function feathers(p,q,x,y,z,r,k,t){
 const fox=q.id===56
 const m=out(t/.19)*r,w=brushBeat(t,.068,.274)
 const n=fox?9:7
 for(let j=0;j<n;j++){
  if(p.low&&j%2)continue
  const h=j-.5*(n-1),a=h*(fox?.364:.453)+.112*sin(q.n*.873)
  const reach=m*(2.46+.726*(j%2?.123:.817))
  const dx=sin(a)*reach,dy=cos(a)*reach*.748
  const b=-k*.511+m*.338*sin(q.n*2.179+j*.989+7*t)
  const c=fox?j%2?lilac:lavender:j%2?redLead:ember
  if(fox){
   p.curve(x,.463,z,x+dx*.571+b,.637+dy*.817,z-.111,x+dx,.481+dy,z-.517,.361*r,c,w*.846,8,0,.051,.051,11)
   p.curve(x,.463,z-.113,x+dx*.773+b,dy*.647+.481,z-.219,x+dx,.481+dy,z-.593,.111*r,violet,w,14)
   p.oval(x+dx,.481+dy,z-.647,r*.051,r*.117,ivory,w,-a,.036,2,7)
  }else{
   rake(p,x,.31,z,dx,dy,-.612,b*.651,.143*r,ox,c,w,14,honey)
   for(let i=0;i<(p.low?1:4);i++){
    const v=.227+.137*i
    bud(p,x+v*dx,.31+v*dy,z-.616,.719*m,PI*.5-a+(i%2?1:-1)*.357,c,w,.136,honey,-.184)
   }
   spalls(p,q,x+dx,.311+dy,z-.632,dx*.514,dy*.391,.74*r,c,gold,4,.617)
  }
 }
}
export function swept(p,q,x,y,z,r,k){
 const id=q.id
 const fn=id===0?waterDragon:id===9?breakers:id===29||id===53?inkwell:id===40?grit:id===4?flower:feathers
 fn(p,q,x,y,z,r,k,q.age)
}

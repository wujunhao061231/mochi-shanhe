// Silk follows the motion of its spool. Embroidery is stretched between
// two points. An endless knot closes towards a crossing. A long sleeve
// unwraps in the direction the rival was actually pushed.
import {sides,gold,honey,milk,ivory,ink,cinnabar} from './paper.js'
import {clamp,smooth} from '../data.js'
import {glint,light,curl,rise} from './filaments.js'
import {rake,cutArc,spalls,out,brushBeat,redLead,sable,turquoise,indigo,ox,ember,lilac} from './engraving.js'
import {bud,xiuball,knot} from './ornament.js'
const {PI,sin,cos,abs,min,max}=Math
const leaf=[.133,.392,.23],red=[.812,.076,.087],orchid=[.727,.371,.603],sky=[.19,.483,.554]
const dye=[red,gold,turquoise,orchid,leaf]
function sleeves(p,q,x,y,z,r,k,t){
 const dancer=q.id===3,swing=dancer?2:1
 for(let j=0;j<swing;j++){
  const s=j===0?-k:k
  const g=rise(t,.027*j,.183),d=brushBeat(t,.059,.353)
  const falls=sin(PI*g*.873)*.511
  const n=p.low?9:22
  const turns=(dancer?.84:.62)+.101*sin(q.n*1.413)
  // A sleeve rolls over its own raised hem. Projection of both edges
  // reverses with the fold, gradually revealing the lining underneath.
  for(let a=0;a<(p.low?2:5);a++){
   for(let i=0;i<=n;i++){
    const u=i/n,L=g*u,ph=PI*(L*turns*2+(dancer?.136+.711*j:.67))
    const X=x+s*r*(L*(dancer?3.77:6.06)+sin(L*PI)*.36-(dancer?.46:2.491))
    const Y=y+r*(.739+falls+(dancer?.681:.936)*cos(ph)-.508*L)
    const Z=z+r*(.637*sin(ph)-.592*L)
    const w=r*(dancer?.317:.493)*(.31+sin(u*PI))*(.619+.381*d)
    const dx=sin(ph*.876),fq=cos(1.323*ph)
    const off=a===2?.886:a===3?-.939:a===4?-.602:0
    const h=w*(a===0?1.23:a===1?1:a===2?.079:.043)
    const tone=a===0?(dancer?ox:sky):a===1?(dancer?j?redLead:gold:lilac):a===4?gold:ivory
    p.edge(X+.31*off*w*dx,Y+off*w*fq,Z-.026*a,.31*h*dx,h*fq,h*sin(ph*1.323),tone,d,u*2.919,a===0?0:a===1?11:2,i===0)
   }
  }
  spalls(p,q,x+s*r*g*2.16,y+r*.759,z,s*2.724,.764,r,lilac,gold,11,.645)
 }
}
function weave(p,q,x,y,z,r,k,t){
 const u=out(t/.127),m=r*u
 const f=brushBeat(t,.062,.281)
 for(let s of sides){
  const sx=x+s*2.268*m,sy=y+s*.87*m
  rake(p,sx,y-1.02*m,z,.619*s*m,2.919*m,-.081,k*m*.369,.093*r,ox,ember,f,6)
  for(let i=0;i<(p.low?2:6);i++){
   const h=y+(i-1.821)*.325*m
   const u=rise(t,.016*i,.116)
   const X=m*(2.239-i*.136)*s
   const dy=-s*(.414+.411*cos(q.n*.172+i*1.749))*m
   p.curve(x+X,h,z,x+X*(1-u),h+dy*.533,z-.412,x+X*(1-2*u),h+dy,z-.716,.082*r,i%3===0?redLead:i%3===1?orchid:indigo,f,11,0,1.051,.284,9)
   p.curve(x+X,h-.04,z-.113,x+X*(1-u),h+dy*.533-.033,z-.421,x+X*(1-2*u),h+dy-.03,z-.736,.021*r,honey,f,2,0,.715,.136,9)
  }
  glint(p,sx,sy,z-.311,.55*r,honey,f,.432*k)
 }
}
function loop(p,q,x,y,z,r,k,t){
 const cinch=out(t/.249)
 const f=brushBeat(t,.11,.293)
 const m=r*(1-.683*cinch)
 for(let j=0;j<4;j++){
  const th=PI*(j*.5+.12)+k*cinch*.711
  const a=cos(th),b=sin(th)
  const X=x+a*2.116*m,Y=y+.659*r+b*1.33*m
  cutArc(p,X,Y,z-.076*j,m*1.93,m*1.243,PI-.348,PI*2-.019,.127*r,ox,red,f,.571,th,11)
  if(!p.low){
   glint(p,X,Y,z-.41,.361*r,honey,f,th)
   spalls(p,q,X,Y,z,-a*1.806,-b*.947+.47,r,gold,red,6,.419)
  }
 }
}
function lines(p,q,x,y,z,r,k,t){
 const m=r*out(t/.184)
 for(let s of sides){
  const delay=s===k?0:.041
  const u=t-delay
  if(u<=0)continue
  const h=y+m*(.874+.247*s)+r*sin(11.71*t)*.94
  const d=rise(u,.002,.117)
  const a=x+s*3.297*m*d
  const f=brushBeat(u,.078,.311)
  const bend=r*(-.951-.616*sin(24.4*u))*(1-d*.853)
  const mid=x+s*1.48*m
  p.curve(x,.431,z,mid,h*.636+bend,z-.233,a,h,z-.576,.057*r,indigo,f,7)
  p.curve(x,.471,z-.049,mid,h*.636+bend+.044,z-.258,a,h,z-.599,.024*r,honey,f,2)
  for(let j of sides){
   const dy=m*(j>0?.947:.189)
   rake(p,a,h,z-.619,-s*.91*m,dy,-.287,j*m*.638,r*.198,sable,j>0?turquoise:redLead,f,11)
  }
  glint(p,a,h,z-.657,.441*r,ivory,f,s*.27)
 }
}
function ball(p,q,x,y,z,r,k,t){
 const f=brushBeat(t,.077,.31),d=r*out(t/.161)
 for(let j=0;j<(p.low?3:5);j++){
  const th=(j+.047*q.n)*PI*.4-k*t*6.71
  const dx=cos(th)*d,dy=sin(th)*d
  const X=x+dx*2.776,Y=y+dy*1.727+.614*d
  const mx=x-1.923*dy+.613*dx,my=y+.387*dy+1.368*dx
  p.curve(x,y,z,mx,my,z+.083,X,Y,z-.593,.197*r,dye[j],f,11,0,.751,.041,13)
  p.curve(x,y+.053,z-.017,mx,my+.111,z-.117,X,Y,z-.674,.038*r,ivory,f,2,0,.741,.033,13)
  spalls(p,q,X,Y,z,dx*.772,dy*.416,r,dye[j],gold,6,.719)
 }
 if(!p.low&&t<.241){
  const alpha=p.al
  p.al*=brushBeat(t,.047,.217)
  xiuball(p,x-k*d*.71,y+.418*d,z-.66,.716*d,t*2.47)
  p.al=alpha
 }
}
function halves(p,q,x,y,z,r,k,t){
 const u=out(t/.188),m=u*r
 const f=brushBeat(t,.076,.298)
 for(let s of sides){
  const ang=t*5.446*k+(s===1?0:PI)
  const dx=cos(ang),dy=sin(ang)
  const a=dx*m,b=dy*m
  cutArc(p,x,y+.367*m,z,2.645*m,1.97*m,ang,3.121,.312*r,s<0?sable:sky,s<0?ink:ivory,f,.564,k*.391,7)
  const X=x+a*2.563,Y=y+.361*m+b*1.631
  const d=s<0?ink:milk
  p.curve(x,y,z,x+b*3.014,y-a*1.76,z-.536,X,Y,z-.47,.277*r,d,f,14,0,.51,.039)
  spalls(p,q,X,Y,z,-dy,dx,r,d,s<0?honey:turquoise,8)
 }
}
export function threadPrint(p,q,x,y,z,r,k){
 const id=q.id,fn=id===16?weave:id===21?lines:id===31?loop:id===43?ball:id===44?halves:sleeves
 fn(p,q,x,y,z,r,k,q.age)
}

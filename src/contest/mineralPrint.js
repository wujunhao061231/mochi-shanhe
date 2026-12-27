// 落星 / 钤印 / 围棋 / 活字 / 算珠. The motion begins at the face
// of the tool. Stars break upward, the heavy seal prints on the stone,
// chess lines close in from the edge and the type springs from its case.
import {sides,ink,gold,honey,ivory,milk,cinnabar} from './paper.js'
import {clamp,smooth} from '../data.js'
import {glint,light} from './filaments.js'
import {rake,brushBeat,out,cutArc,scrap,spalls,indigo,ember,jade,redLead,sable,ox,frost} from './engraving.js'
const {PI,abs,sin,cos}=Math
const white=[.827,.976,1],blue=[.293,.613,.932],night=[.157,.116,.295],smoke=[.379,.471,.498]
const teal=[.058,.331,.344],amber=[1,.614,.28]
function glaze(p,q,x,y,z,r,k,t){
 const old=p.al
 // A white point drops straight through the former line of flight.
 const d=out(t/.183),spine=brushBeat(t,.009,.14)
 const skew=.47*k*r,phase=q.n*2.239
 if(spine>.025){
  const h=6.091*r*spine
  rake(p,x,.253,z,skew,h,-.21,.039,r*.507*spine,night,white,spine,14,milk,true)
  light(p,x,y,z,r*2.446,blue,.74*spine,PI*.47,1.941)
 }
 for(let j=0;j<(p.low?5:10);j++){
  const a=scrap(q.n,j)
  const u=t-.067*a.c
  if(u<=0)continue
  const f=brushBeat(u,.023,.227+a.e*.084)
  const phi=2*PI*j/10+.277*a.d+phase
  const size=out(u/(.114+a.d*.086))*r
  const X=x+cos(phi)*size*(1.57+a.c),Z=z+size*sin(phi)*1.216
  const h=size*(.516+2.01*a.e)
  const px=x+(X-x)*.571,py=.311
  rake(p,px,py,Z,X-px,h,-.219,-.141,r*(.09+.217*a.b)*f,indigo,j%3?blue:white,f,10)
  if(j%3===0)glint(p,X,py+h,Z-.273,r*.376,white,f,.672)
 }
 // The rim of the bowl. A moving glimmer follows its broken lip.
 for(let s of sides){
  const u=.61+sin(phase+t*7.3)*.37
  cutArc(p,x,.182,z,r*(.197+3.095*d),r*(.143+2.26*d),u+(s>0?PI:0),2.918,.15*r,night,blue,brushBeat(t,.134,.365),1.439,.071*k,10)
  if(p.low)continue
  spalls(p,q,x+s*r*d*1.2,.427,z,s*1.871,1.13,r,white,gold,8)
  for(let j=0;j<5;j++){
   const u=t-.011*j,d=out(u/.196)*r
   const l=j*.133+.238,h=.14+(1.618-.127*j)*d
   p.curve(x,.091,z,x+s*d*(1.156+.194*j),h,z-.178,x+s*3.293*d,h*(l*.22),z-1.27*d,.047*r,j===0?ivory:j===1?blue:night,brushBeat(u,.034,.36),j===1?7:0)
  }
 }
 p.al=old
}
function seal(p,q,x,y,z,r,k,t){
 const fall=1-out(t/.106),d=out(t/.157)
 const high=r*(.131+fall*2.761)
 const f=brushBeat(t,.081,.317)
 const w=(.897+.739*d)*r
 // Print the four corners with an unpainted middle. The heavy strokes
 // skid outwards into vermilion flecks as pressure is released.
 for(let s of sides){
  const b=x+s*w
  for(let j of sides){
   const h=z+j*w*.804
   p.curve(x+.196*s*w,high,h,b,high,h,b,high,h-.719*j*w,.189*r,redLead,f,14,1,.653,.628,9)
   p.curve(x+.419*s*w,high+.026,h-.071*j,b-.071*s,high+.026,h-.071*j,b-.071*s,high+.026,h-.719*j*w,.037*r,honey,f,2,1,.653,.628,9)
   if(t<.133)p.curve(b,.286,h,b,high,h,b,high+.711*r*fall,h,.201*r,ox,f,0,0,.781,.243,5)
  }
  const u=out((t-.033)/.128)
  if(u>0){
   for(let j=0;j<3;j++){
    const dz=(j-1)*r*.71
    const dx=s*(2.271-.31*j)*r*u
    const lift=(j===1?.79:.38)*r*u
    rake(p,b,.36,z+dz,dx,lift,j-.8,s*(.441-.379*j),.192*r,ox,j===1?redLead:cinnabar,f,14,honey)
   }
   spalls(p,q,b,.33,z,s*2.44,.936,r,redLead,ox,9,.614)
  }
 }
}
function territory(p,q,x,y,z,r,k,t){
 const close=out(t/.219)
 const old=p.al,f=brushBeat(t,.112,.361)
 const size=(.371+1.992*close)*r
 p.al*=f
 for(let j=-2;j<=2;j++){
  const u=j*size*.414
  const tint=j===0?gold:j%2?ink:smoke
  p.curve(x-size,.164,z+u,x,.15,z+u,x+size,.158,z+u,.038*r,tint,.991,7,1,.097,.14,6)
  p.curve(x+u,.168,z-size,x+u,.165,z,x+u,.163,z+size,.045*r,tint,.991,1,1,.144,.113,6)
 }
 // One white stone surrounded by a cross of four black stones, or
 // the inverse on the other side. The four cuts converge, then lift.
 const d=r*(.857+1.426*(1-close))
 for(let j=0;j<4;j++){
  const theta=.5*j*PI,h=.201+r*.893*t
  const X=x+d*cos(theta),Z=z+sin(theta)*d
  const a=q.variant%2?ivory:ink
  p.oval(X,h,Z,.368*r,.311*r,a,1,0,.451,7,9)
  p.ring(X,h,Z-.061,.372*r,.317*r,.027*r,gold,.961,.451,0,.36,3.77,2,9,true)
  rake(p,X,h,Z,-d*cos(theta)*.71,1.542*r*close,-d*sin(theta)*.51,sin(theta)*.263,.149*r,sable,ivory,.911)
 }
 p.al=old
}
function relief(p,q,x,y,z,r,k,t){
 const f=brushBeat(t,.073,.312),rise=out(t/.149)
 for(let i=0;i<4;i++){
  const n=(i+q.variant)%4,s=i%2?k:-k
  const h=y+(i<2?.81:-.58)*r*rise
  const b=x+s*(.47+rise*1.081)*r,u=(1.327-.247*rise)*r
  const h1=i<2?1:-1
  p.path([[b-s*u*.807,h,z,.026],[b,h,z,.171*r],[b,h-h1*u*.837,z,.081*r]],i===q.variant?redLead:sable,f,14)
  p.path([[b-s*u*.649,h+.037,z-.065,.012],[b,h+.037,z-.065,.063*r],[b,h-h1*u*.831,z-.065,.013*r]],gold,f,2)
  if(n===0){
   const v=brushBeat(t,.07,.198)
   const w=r*(.297+.907*rise)
   p.oval(x,y+.311*r,z-.281,w*.787,w*.79,ox,v,.04*k,.081,0,10)
   p.glyph(x,y+.337*r,z-.39,(q.variant||0)%4,1.831*w,honey,v)
  }
  rake(p,b,h,z-.147,s*rise*r*(1+.64*n),r*rise*h1*.37,-.733,-s*.316,.117*r,sable,amber,f)
 }
}
function amount(p,q,x,y,z,r,k,t){
 const u=out(t/.15)
 const f=brushBeat(t,.061,.299)
 const dark=ox
 for(let j=-1;j<=1;j++){
  const h=y+j*.44*r,d=r*(.937+1.91*u)
  const end=x+k*j*.731*d
  const a=.172+k*j*.119
  const dx=(1-a)*d
  rake(p,x,h,z,dx,dx*.236,.133,.03,r*.116,dark,amber,f,7)
  rake(p,x,h,z,-dx,-dx*.236,.133,.03,r*.116,dark,amber,f,7)
  if(!p.low){
   const v=1-out((t-(j+1)*.019)/.179)
   const s=abs(j)%2?k:-k
   const X=x+s*(.299+v*d*.871)
   p.ring(X,h+(X-x)*.236,z-.146,r*.174,r*.338,.093*r,ox,f,.126,.236,0,PI*2,7,14)
   p.ring(X,h+(X-x)*.236,z-.219,r*.153,r*.291,.044*r,honey,f,.126,.236,.61,3.27,2,7,true)
  }
 }
 if(!p.low&&q.debit)glint(p,x,y+.24,z-.376,r*.797,ivory,brushBeat(t,.043,.209),.236)
}
export function mineralPrint(p,q,x,y,z,r,k){
 const fn=q.id===15?glaze:q.id===48?territory:q.id===50?seal:q.id===51?relief:amount
 fn(p,q,x,y,z,r,k,q.age)
}

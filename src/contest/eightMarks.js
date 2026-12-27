import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {goose,northern,spunHare,mint,tide,night,crest} from './flightBeasts.js'
const {PI,sin,cos,max,min,abs,sqrt}=Math
const tau=PI*2,flat=PI*.5
import {rake,cutArc,out,brushBeat,spalls,redLead,ember,ox,lilac,frost,indigo,turquoise,jade} from './engraving.js'
const crocus=[.818,.667,1],violet=[.311,.176,.537],syrup=[1,.557,.131],redSilk=[.786,.219,.322]
const mulberry=[.184,.314,.192],sienna=[.508,.233,.067]
// Each confirmed contact occupies the same short envelope, with its
// strongest edge in the first tenth of a second. The cue is legible in
// profile as well as in the mirror or from inside the receiving car.
export function eight(p,q,x,y,z,r,k,lit,base){
 const t=q.age,u=out(t/.244),v=clamp(t/.421),n=q.n
 const f=brushBeat(t,.062,.419),g=brushBeat(t,.027,.238),arc=f*.92
 const old=p.al
 const angle=grain(n,0).sn*.156
 if(f<.012)return
 const [dark,deep,mid,pale,rim]=p.w
 switch(q.id){
  case 64:{
   // Fletchings shear from one straight arrow. A full draw leaves a
   // second, smaller opening for the piercing shot.
   const dx=k*(.366+angle),w=.984+.437*q.variant
   for(let j=0;j<1+q.variant;j++){
    const W=r*(.124+u*w)*(.967-.317*j)
    cutArc(p,x+dx*j,y+.317*j,z-.581*j,W*.689,W,.83+k*v*3,5.994,.129*r,deep,gold,arc,.184,angle+.437*k,6)
   }
   for(let s of sides){
    const X=s*r*u*(2.614+.44*q.variant),Y=r*(.968+.463*s*k)*u
    rake(p,x,y,z,X,Y,-1.163,-s*1.457,.267*r,deep,honey,f,14,ivory)
    for(let i=0;i<(p.low?2:5);i++){
     const w=i*.14+.265,g=grain(n,i+1+s)
     const cy=y+Y*w+.381*w
     const length=(.541+.24*g.d)*u
     const a=s*(1.16-.157*i)
     vane(p,x+X*w,cy,z-w-.061,r*(.121-.01*i),length*r,s>.5?a:PI+a,
      g.sn*.481+v*2,jade,ivory,arc,11,.876)
    }
   }
   rake(p,x-dx*r,y-.714*r,z,k*1.23*r*u,2.997*r*u,-.961,0,.115*r,dark,milk,g,11)
   spalls(p,q,x,y,z,k*.62,2.2,r,gold,deep,14,1.439)
   break
  }
  case 68:{
   // Separate the two cut ends. The fourth note releases all four
   // strings at once. Notes one to three each have a different pitch.
   const wave=q.variant===3,d=(q.variant-1)*.231
   const bend=.162*sin(79.2*t)
   for(let j=0;j<(wave?4:3);j++){
    const gap=(j-1.5)*(.196+.168*u),w=.105+.097*(j===q.variant)
    const c=j%2?honey:lilac
    for(let s of sides){
     const dx=s*(2.664+.414*j)*r*u
     const dy=(s*(d+gap+.211)*2.629+.391)*r*u
     const Z=z-.148*j
     const X=x+s*(.07+.96*v)*r
     rake(p,X,y+gap+bend,Z,dx,dy,-1.197,bend*3+s*.934,w*r,deep,c,f,11,ivory)
     if(!p.low)glint(p,X+dx*.697,y+gap+.671*dy,Z-.884,.273*r,c,f,.417*s)
    }
   }
   cutArc(p,x,y,z-.163,r*2.016*u,r*.853*u,angle+v,5.598,.106*r,redSilk,gold,g,.589,-.41*k,11)
   spalls(p,q,x,y,z,k*2,1.5,r,lilac,redSilk,16,1.643)
   break
  }
  case 72:{
   // Viscous thread sticks low against the wheels, pulls out into
   // several amber ropes and pinches off into convex droplets.
   for(let s of sides){
    const X=x+s*(.571+1.517*u)*r,Y=.372+u*r*(.376+.193*s)
    cutArc(p,X,Y,z,.521*r,.551*r,1.268+v*4,5.798,.128*r,deep,syrup,f,.154,.124,7)
    for(let j=0;j<3;j++){
     const h=.34+j*.49,dir=s*h*.327*r
     const w=(.076+.057*j)*r*(1-v*.77)
     stroke(p,x+.137*s*r,y-.453*r,z,x+s*(.84+.327*j)*r,y+r*(.973+.43*j)*u,z-.294,X+dir,Y+j*.271,z-.241,w,syrup,honey,f,7)
    }
    glint(p,X,Y+.284*r,z-.237,.417*r,honey,arc,k*.29)
   }
   for(let j=0;j<(p.low?5:22);j++){
    const h=grain(n,j)
    const X=x+u*h.cs*(1.138+2.22*h.j)*r,Y=y+(h.sn*1.313+1.04)*u*r-v*v*1.951*r
    if(Y>.127)droplet(p,X,Y,z-.194-u*h.d,r*(.069+.057*h.w),h.sn+v*3,1.37,syrup,arc,honey)
   }
   break
  }
  case 74:{
   // Paired broken wheels and a return strand; the two ports spin in
   // opposite directions according to the real outward or return leg.
   const dir=q.back?-k:k,X=x+dir*.411*r
   for(let s of sides){
    const Z=z-.387*(1+s),a=dir*v*8.631+s
    const cx=X+s*(.269+1.086*u)*r,Y=y+.368*s*dir*u*r
    const w=(.337+u*.847)*r
    cutArc(p,cx,Y,Z,w,w*.916,a,5.84,.228*r,violet,s>0?mint:crocus,f,.427,angle,10)
    cutArc(p,cx,Y,Z-.041,w*.591,w*.588,-a,5.483,.074*r,deep,honey,arc,.391,.138,11)
    rake(p,X,y,Z,s*u*3.471*r,1.036*s*dir*r*u,-.44,-3.489*s,.088*r,violet,crocus,f,11)
    for(let i=0;i<5;i++){
     const th=a+i*tau/5
     shard(p,cx+cos(th)*w,Y+sin(th)*w,Z-.134,r*.157,th+flat,angle+u*4,i%2?mint:gold,ivory,f)
    }
   }
   spalls(p,q,x,y,z,dir,1.18,r,crocus,mint,14,1.718)
   break
  }
  case 75:{
   // Red tassel opens after the hard leading cut. A turn-back spear
   // reverses the diagonal and adds a low crescent under the rear tyres.
   const s=q.variant?-k:k,dir=s*(2.919+angle),lift=1.726+.34*q.variant
   const X=x-.937*r*s,Y=y-.741*r
   rake(p,X,Y,z,dir*1.417*u*r,lift*1.443*u*r,-.761,.317,.414*r,ox,redLead,f,14,ivory,true)
   rake(p,X,Y,z-.139,dir*1.611*u*r,lift*1.665*u*r,-.617,.084,.134*r,ink,milk,f,2,honey,true)
   for(let j=0;j<(p.low?3:8);j++){
    const h=grain(n,j),dx=-s*(1.34+1.914*h.j),dy=h.sn*1.612+.987
    rake(p,x,y,z,dx*r*u,dy*r*u,-1.046*h.d,s*(2.067*h.cs-.846),(.091+.117*h.v)*r,deep,j%3?redLead:gold,arc,11)
   }
   if(q.variant)cutArc(p,x,.164,z,2.97*r*u,2.119*r*u,angle-1.62,5.646,.284*r,ox,redLead,arc,flat,.263,14)
   glint(p,X+dir*r*u,Y+lift*r*u,z-.853,.746*r,honey,g,k*.551)
   spalls(p,q,x,y,z,s*3,1.878,r,ember,ox,19,1.24)
   break
  }
  case 78:{
   const radius=r*(.423+1.696*u)
   const dial=k*(.17+2.716*out(t/.337)),cx=x-r*.411*k,cy=y-.317*r
   cutArc(p,cx,cy,z,radius,radius,-.87,4.719,.159*r,deep,rim,arc,.468,angle,6)
   for(let j=0;j<=12;j++){
    const th=j*PI/12,dx=cos(th),dy=sin(th),w=j%3?.181:.391
    p.path([[cx+dx*radius,cy+dy*radius*.874,z-.09,.043*r],[cx+dx*(radius+w*r),cy+dy*(radius+w*r)*.874,z-.147,.013*r]],ivory,arc,2)
   }
   const X=-k*cos(dial),Y=abs(sin(dial))
   rake(p,cx,cy,z-.173,X*2.941*r*u,Y*2.717*r*u,-.14,.017,.243*r,ink,deep,f,14,honey,true)
   glint(p,cx+X*radius,cy+Y*radius,z-.291,.593*r,gold,f,.227*k)
   rake(p,x,.23,z,-k*3.466*r*u,.516,-.81,.161,.416*r,ink,rim,g,14)
   spalls(p,q,x,y,z,-k*1.473,1.66,r,gold,dark,13,1.131)
   break
  }
  case 80:{
   const radius=r*(2.617-1.379*u+v*.311),h=r*(.47+.747*u)
   for(let i=0;i<(p.low?3:6);i++){
    const angle=i*.527+v*2.43*k
    p.ring(x,y,z-.071*i,radius,h,.055+.022*(i%2),i%3?ivory:mid,arc,.479+.431*cos(angle),.587*sin(angle),angle,5.562,11,22,true)
    if(i%2)glint(p,x+radius*cos(angle),y+h*sin(angle),z-.091*i,.281*r,honey,arc,angle)
   }
   for(let s of sides){
    const dx=r*(2.917*u)*s
    rake(p,x,y,z,dx,r*(.716+.217*s)*u,-1.716,-s*2.261,.117*r,mulberry,honey,arc,11)
    for(let j=0;j<(p.low?2:5);j++){
     const h=grain(n,j+s+1),a=s*(h.i+.134)
     vane(p,x+dx*h.j,y+r*(h.l+.561)*u,z-.514,.093*r,.324*r,a,v*5+h.th,mid,mint,arc,7,.614)
    }
   }
   spalls(p,q,x,y,z,k,1.53,r,honey,jade,13,1.211)
   break
  }
  case 82:{
   const Y=.217+r*.217
   for(let s of sides){
    const bias=s===k?1:.74,X=x+r*s*(.337+2.126*u*bias)
    const H=y+r*u*bias*(1.173+.346*k*s)-v*v*r
    const dx=X-x,dy=H-Y
    rake(p,x,Y,z,dx,dy,-.641,s*(-2.456-1.637*u),.413*r,indigo,turquoise,f,7)
    rake(p,x,.218,z-.153,dx*1.166,dy*.531,-.913,-s*4.864,.243*r,deep,mint,arc,7)
    curl(p,X,H,z-.651,.536*r,.644*r,s,-.94,6.919,.114*r,crest,arc,7,17)
    glint(p,X,H+.384*r,z-.747,.493*r,ivory,g,.417*s)
    cutArc(p,x,.116,z,2.818*u*r,1.691*r,1.737*s+v,2.87,.211*r,indigo,turquoise,arc,flat,.12*k,7)
   }
   spalls(p,q,x,y,z,k*1.81,2.849,r,crest,tide,34,2.543)
   break
  }
 }
 p.al=old
}

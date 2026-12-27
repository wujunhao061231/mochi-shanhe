// Breath, pluck, skin and bronze do not share an impact rhythm.
// A silk string recoils between two pivots. A bell divides into two
// standing waves. The lion's two eyebrows hit before the lower jaw.
import {sides,milk,honey,ink,ivory,gold,cinnabar} from './paper.js'
import {clamp,smooth} from '../data.js'
import {bud,eye} from './ornament.js'
import {light,glint,rise,curl} from './filaments.js'
import {rake,out,brushBeat,scrap,spalls,cutArc,jade,turquoise,redLead,ox,ember,indigo,lilac,sable} from './engraving.js'
import {fleck} from './ravel.js'
const {abs,sin,cos,PI,max,min}=Math
const bronze=[.069,.256,.221],patina=[.371,.873,.608],clay=[.631,.239,.146],coral=[.847,.184,.112]
function vibration(p,q,x,y,z,r,k,t){
 const u=out(t/.099),d=r*u
 const f=brushBeat(t,.078,.299)
 const n=p.low?6:13
 for(let j=0;j<7;j++){
  const lead=r*(.93+.561*sin(.92*j))
  const a=t-.011*j
  if(a<=0)continue
  const height=y+d*(.41+.162*j)
  const S=sin(a*84)*lead*brushBeat(a,.043,.281)
  const w=(.049+.023*sin(j*3.71))*r*f
  const c=j===3?ivory:gold
  const end=r*(.51+out(a/.126)*(2.271+.41*sin(q.n+1.49*j)))
  for(let i=0;i<=n;i++){
   const v=i/n,l=v*2-1
   const h=height+sin(PI*v*(j%3+1))*S+.242*l*d*k
   p.edge(x+l*end,h,z-.267*v,.014*r,w*.819,.084*w,c,f,v,7,i===0)
  }
  if(!p.low){
   const v=(1+sin(37*a))*.5,l=v*2-1
   glint(p,x+l*end,height+sin(PI*v*(j%3+1))*S+.242*l*d*k,z-.356,.273*r,c,f,.432*k)
  }
 }
}
function ringout(p,q,x,y,z,r,k,t){
 // The sound comes out of an ocarina's six finger holes in quick
 // succession. The last arcs keep moving after the clay has faded.
 const d=r*out(t/.176),u=brushBeat(t,.12,.336)
 for(let j=0;j<3;j++){
  const lag=t-.052*j
  if(lag<=0)continue
  const a=out(lag/.211),h=y+.812*d-.281*j*r
  const width=r*(.417+3.247*a)
  for(let s of sides){
   const tx=x+s*d*(.819-.164*j)
   const fade=brushBeat(lag,.051,.22)
   p.oval(tx,h,z,.197*d,.143*d,sable,u,.364*s,.571,7,8)
   p.ring(tx,h,z-.073,.217*d,.167*d,.034*r,honey,u,.571,.364*s,0,PI*2,2,9)
   const rise=sin(a*PI)*.461
   const X=tx+s*width,lift=r*(.471+rise)
   p.curve(tx,h,z,tx+s*width*.598,h+lift,z-.211,X,h+.138*r,z-.642,.286*r,j%2?clay:sable,fade*.826,8,0,.289,.071)
   p.curve(tx,h,z-.073,tx+s*width*.48,h+lift*.971,z-.273,X,h+.147*r,z-.761,.061*r,j%2?honey:turquoise,fade,7,0,.141,.018)
   if(!p.low)spalls(p,q,X,h,z-.746,s*.836,.64,r,jade,clay,3,.381)
  }
 }
}
function bells(p,q,x,y,z,r,k,t){
 const u=out(t/.143),d=r*u
 for(let s of sides){
  const h=y+d*.439,a=x+s*1.48*d
  const f=brushBeat(t,.042,.261)
  // Knock the bronze sill. Its gold line and patina separate in phase.
  rake(p,x,h-.571*d,z,s*2.217*d,-.617*d,-.19,-1.846*d*s,.187*r,bronze,patina,f,7)
  for(let j=0;j<3;j++){
   const lag=t-.047*j
   if(lag<0)continue
   const a1=r*rise(lag,0,.166),dx=(.876+.443*j)*a1
   const rx=.613*a1+a1*.571*j,ry=a1*(1.84-j*.161)
   const angle=s===1?-1.16:PI-1.16
   cutArc(p,a+s*dx*.46,h,z-.26*j,rx,ry,angle,2.32,.113*r,bronze,j===0?honey:patina,brushBeat(lag,.064,.237),.431,s*.284)
  }
  // A pair of exhaust sparks die as the nitrous valve closes.
  const collapse=1-smooth(t,.024,.326)
  for(let j=0;j<(p.low?3:11);j++){
   const b=scrap(q.n,j)
   fleck(p,x+s*r*(.683+b.a*.547)*collapse,.57+d*collapse*(b.d*1.671-.45),z-(.132+1.231*b.c)*collapse,s*r*.133*collapse,.016,-.042,.064*r,j%2?turquoise:gold,collapse)
  }
  glint(p,a,h-.647*d,z-.711,.513*r,honey,f,1.14*s)
 }
}
function skins(p,q,x,y,z,r,k,t){
 const tint=q.variant===2?gold:ember
 for(let j=0;j<3;j++){
  const age=t-[0,.066,.154][j]
  if(age<0)continue
  const s=(j===2?0:j?k:-k)
  const f=brushBeat(age,.038,.188)
  const d=r*rise(age,0,.116)
  const a=x+s*(1.16*d),h=y+(.421+j*.148)*d
  cutArc(p,a,h,z-j*.219,1.183*d,1.113*d,.213+j*.176,5.916,.12*r,ox,j===1?coral:tint,f,.513,s*.61)
  const lead=j===2?k:s
  rake(p,a,h,z,lead*d*2.023,.271*d,-.571,-lead*d,.141*r,ox,gold,f)
  spalls(p,q,a,h,z,lead*2.43,1.126,r,ember,honey,8,1)
 }
}
function face(p,q,x,y,z,r,k,t){
 const id=q.id,mask=id===32,lion=id===19
 const d=r*out(t/(lion?.163:mask?.096:.135))
 const wide=lion?1.56:mask?1.182:1.39
 const load=brushBeat(t,.109,.347),turn=k*.147*sin(q.n*.623)
 const hue=mask?redLead:lion?ember:jade,c=lion?ox:mask?sable:bronze
 const old=p.al
 p.al*=load
 for(let s of sides){
  const X=x+s*wide*d,Y=y+d*(.819+turn*s)+.148*r
  if(lion){
   // Pluck the green bundle. The leaves part in opposite directions;
   // a pair of gold knotted cords snap outward on the second beat.
   const e=rise(t,.053,.139)
   for(let j=0;j<(p.low?2:6);j++){
    const a=scrap(q.n,j),dy=d*(.511+.647*a.b)
    const end=x+s*(1.371+.417*j)*d
    const h=y+d*(.743+.673*a.d)-t*t*8.41
    const mid=y+d*(1.477+.434*sin(j*4.613))
    p.curve(x,.382,z,X*.61+x*.39,mid,z-.321,end,h-dy*e,z-.612,.217*r,j%2?coral:ox,.974,14,0,.371,.031,11)
    p.curve(x,.512,z-.053,X*.61+x*.39,mid+.076,z-.367,end,h-dy*e,z-.655,.047*r,j%2?ivory:gold,.957,2)
    if(j%2===0)bud(p,end,h-dy*e,z-.647,.62*d,s>0?.681-j*.21:PI-.681+j*.21,j===0?patina:bronze,.984,.231,jade)
   }
   if(!p.low){
    const b=x+s*(.196+.867*e)*d,g=y+1.326*d,u=(s===k?1.114:.716)*d
    const top=g+.723*u
    p.curve(x,y,z,b,g,z-.119,b+s*u,top,z-.537,.087*r,patina,1,7)
    for(let j=0;j<5;j++){
     const a=j*1.1-.537
     bud(p,b,g,z-.541,u*(.68+.387*sin(j*3.77)),s>0?a:PI-a,j%2?bronze:patina,1,.172,honey,s*.071)
    }
    spalls(p,q,b,g,z-.573,s*1.161,.857,r,redLead,gold,13,1.15)
   }
  }else{
   if(mask){
    // Spiked eyebrows and projecting ivory fangs of the Nuo mask.
    rake(p,X,Y,z,s*d*1.591,d*1.818,-.316,-s*d,.371*r,sable,coral,1)
    rake(p,X+s*.38*d,Y-.379*d,z,s*.614*d,-1.311*d,-.173,s*.747*d,.192*r,ox,ivory,1,7)
    eye(p,X,Y,z-.229,r*1.613,s,ember)
   }else{
    // A key fret follows the curve of the bronze horn. Rounded returns
    // break the outer band into a sequence of tapering cloud hooks.
    for(let j=0;j<(p.low?1:3);j++){
     const a=out((t-.022*j)/.122)
     const sc=d*(1-.173*j)
     const h=y+d*(.11+j*.367),u=x+s*d*(1.081+.38*j)
     rake(p,x,h,z,u-x+.269*s*d,sc*.529,-.031,-s*sc*1.144,.264*r,c,j%2?jade:patina,.996,6)
     curl(p,u+.617*s*d,h+.429*sc,z-j*.087,1.14*sc,.728*sc,s,-2.341,.53+7.159*a,.183*r,c,.933,7,25,.186,honey)
     for(let i=0;i<(p.low?1:4);i++){
      const theta=(.391*i-.66)+.096*j
      const X1=u+s*d*.638+s*1.187*sc*cos(theta),Y1=h+sc*(.417+.951*sin(theta))
      p.path([[X1-.056*s,Y1,z,.033*r],[X1+s*.262*r,Y1+.161*r,z,.086*r],[X1+s*.126*r,Y1+.33*r,z,.017*r]],i%2===0?bronze:gold,.997,i%2===0?7:6)
     }
    }
    spalls(p,q,X,Y,z,s*1.773,1.13,r,patina,gold,11)
   }
  }
  if(!lion)p.curve(x+.127*s*r,y+.813*d,z-.144,X,Y+1.871*d,z-.171,X+s*1.27*d,Y+d*.736,z-.277,.171*r,hue,.97,14)
  glint(p,X,Y,z-.33,.346*d,honey,.819,.246*s)
 }
 p.al=old
}
export function percussion(p,q,x,y,z,r,k){
 const i=q.id
 const fn=i===12?vibration:i===30?ringout:i===35?skins:i===38?bells:face
 fn(p,q,x,y,z,r,k,q.age)
}

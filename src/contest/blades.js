// Footprints of the original cutting implements. The tiger comes in
// from two sides, the scissor arms turn on their pin, the sword blades
// cross at a single deep incision. A reply has its own swallow-tail.
import {sides,honey,ivory,milk,ink,cinnabar,gold} from './paper.js'
import {clamp,smooth} from '../data.js'
import {bud,tally} from './ornament.js'
import {light,glint} from './filaments.js'
import {rake,cutArc,spalls,brushBeat,out,jade,lilac,ember,sable,ox,redLead} from './engraving.js'
const {sin,cos,PI,max,min}=Math
const bamboo=[.697,.972,.305],pine=[.045,.241,.194],lacquer=[.133,.262,.216]
export function edgePrint(p,q,x,y,z,r,k,lit,base){
 const t=q.age,ph=q.n*2.39,dir=k
 const sword=q.id===62,heavy=sword||q.id===27
 const g=out(t/.156),w=r*(.159+.874*g),v=brushBeat(t,.064,.365)
 if(q.mode==='reply'){
  for(let s of sides){
   const h=s===dir?2.1:1.641
   rake(p,x,y,z,s*w*2.71,w*h,-.398,-3.47*w*s,.208*r,sable,honey,v,14,milk,true)
   rake(p,x,y,z-.139,s*w*.641,-.971*w,-.198,.61*s,.121*r,sable,ivory,v)
  }
  return
 }
 if(sword){
  // 白虹. The first line leaves an opening that snaps closed over the
  // blade. Individual satellites land to either side of this crease.
  const tilt=.451+.146*cos(ph)+.079*q.variant
  for(let j=0;j<3;j++){
   const lag=t-j*.047
   if(lag<0)continue
   const s=j?j===1?-1:1:0,h=.21*j
   const swipe=(j===1?-1:1)*dir
   const th=tilt+s*.269,f=brushBeat(lag,.041,j?.221:.31)
   const e=out(lag/(j?.121:.146))
   const reach=(.291+e*(j?2.63:3.643))*r
   const height=y+.209*s*r
   const a=swipe*reach*cos(th),b=reach*sin(th),c=swipe*reach*.423
   rake(p,x-a*.762,height-b*.762,z-.096*j,a*1.769,b*1.769,-.629,c,.192*r*(j?.531:1)*f,pine,j?jade:milk,f,j?14:7,j?milk:honey,!p.low)
   if(!j){
    const glow=1-smooth(lag,.052,.199)
    light(p,x,height,z-.25,reach*.912,jade,glow*.596,swipe*th,.119)
    for(let side of sides){
     const ex=x+side*a*(side<0?.745:.832),ey=height+side*b*(side<0?.745:.832)
     glint(p,ex,ey,z-.722,.53*r,honey,f,swipe*th)
     spalls(p,q,ex,ey,z-.562,swipe*side*1.17,side*.741,r,jade,gold,8,.624)
    }
   }
  }
 }else if(q.id===27){
  // Tiger tally. The two inscriptions touch; only then does each set
  // of three curved talons drag inwards over the opposing flank.
  const close=out(t/.093),pounce=smooth(t,.044,.251)
  const pressure=(2.45-2.03*close+1.013*pounce)*r
  const bright=brushBeat(t,.084,.233)
  for(let s of sides){
   if(!p.low&&bright>.031){
    const old=p.al
    p.al*=bright
    tally(p,s,x+s*pressure,y+r*.88,z-.176,r*.765,t)
    p.al=old
   }
   for(let j=0;j<3;j++){
    const dx=s*r*(3.014-.335*j),dy=r*(1.344+.339*j)
    const lag=t-.018*j,k1=out(lag/.148)
    const a=brushBeat(lag,.078,.263)
    rake(p,x+dx,y+dy,z,-dx*k1*.941,-dy*k1*1.397,-.639,s*2.31*w,(j===1?.188:.114)*r,ox,j===1?ember:gold,a,14,ivory)
   }
   const f=brushBeat(t,.078,.241),h=(.711+g*1.153)*r
   spalls(p,q,x+s*.359*r,y+r*.38,z-.576,-s*1.78,.28,r,ember,ox,9,1.17)
   if(!p.low)glint(p,x+s*r*.263,y+.798*r,z-.769,r*.59,honey,f,.717*s)
  }
 }else if(q.id===6){
  for(let s of sides){
   const side=s>0?k:-k
   const u=out((t-(s>0?0:.044))/.164)
   if(u<=0)continue
   const a=side*w*1.076,b=y+w*(s>0?.276:.743)
   const d=w*1.92
   cutArc(p,x+a,b,z-.261,d,d*.553,side*.235+side*(1-u)*PI,side*3.89*u,.211*r,pine,bamboo,v,.388,.291*side)
   for(let j=0;j<(p.low?2:4);j++){
    const th=.416+j*.31-.11*u
    const l=(1.897-.267*j)*w
    bud(p,x+side*w*.638,y+.312*w,z-.277,l,side>0?th:PI-th,j%2?pine:bamboo,v,.115,j%2?bamboo:ivory,-side*.21)
   }
  }
 }else if(q.id===13){
  // Paper snips: the handles close and a red lace cut separates.
  for(let s of sides){
   const a=s*(.917-.68*out(t/.106)+.437*smooth(t,.136,.321)),c=cos(a),u=sin(a)
   const dx=k*w*c,dy=w*u
   rake(p,x-dx*.653,y-dy*.653,z,dx*3.72,dy*3.72,-.551,.31*k*s,.166*r,ox,redLead,v,11,honey,true)
   cutArc(p,x-dx*1.391,y-dy*1.391,z-.249,.73*w,.411*w,.164,5.98,.129*r,ox,cinnabar,v,.194,k*a,11)
   if(!p.low)for(let j=0;j<4;j++){
    const a=(j+.5)*.451,u=(1.136+.38*j)*w
    const y1=y+.57*w*sin(a)+w*(.409+.421*j)
    p.oval(x+s*u,y1,z-.471,.171*w,.264*w,j%2?redLead:cinnabar,v,.37*s+t*3,.691,1,6)
   }
  }
  glint(p,x,y,z-.818,.572*r,honey,v,.14*k)
 }
}

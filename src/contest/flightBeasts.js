// Cut shapes for summons. A pair of bent wing joints, the sweep of
// individual primaries and the angle of attack share one flight phase.
// The centre of each figure is kept open above the racing line.
import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin} from './emanations.js'
const {PI,sin,cos,max,min,abs}=Math
export const mint=[.54,.942,.884],tide=[.189,.658,.776],night=[.104,.179,.261],crest=[.789,.991,.971]
const rust=[.674,.262,.139],yellow=[1,.563,.174],orange=[.902,.377,.078]
export function goose(p,x,y,z,r,t,shade=night,face=ivory,eye=gold,soft=false){
 const air=sin(t),lag=sin(t-.926),head=y+r*(.196+.067*air)
 const n=p.low||soft?4:9
 for(let k of sides){
  const elbow=x+k*r*.581,y1=y+r*(.214+.288*air),z1=z+.21*r
  const wrist=x+k*r*(.952+.092*lag),y2=y+r*(.07+.476*air),z2=z+.338*r
  const tip=x+k*r*(1.453+.091*cos(t)),end=y+r*(.634*lag+.213*air)
  p.curve(x,y,z,elbow,y1+.193*r,z1,wrist,y2,z2,.161*r,shade,.962,0,0,.763,.748)
  p.curve(elbow,y1+.108*r,z1,wrist,y2+.162*r,z2,tip,end,z-.347*r,.139*r,shade,.927,12,0,.843,.017)
  for(let j=0;j<n;j++){
   const u=j/n,q=u*u,c=1-u
   const start=x+k*r*(.098+u*.951),h=y+c*.17*r+u*(y2-y)+.053*r*air
   const tx=x+k*r*(.157+1.317*u+.179*sin(u*PI))
   const ty=y-.173*r+u*(end-y+.221*r)+sin(PI*u)*r*(.231+.151*lag)
   const tz=z-.21*r-r*.361*sin(u*PI)+.11*q
   const width=r*(.143-.05*q)*(p.low?1.292:1)
   p.curve(start,h,z+.094*r,start+k*r*.213,h-.084*r,z-.061*r,tx,ty,tz,width,
    j<2?face:shade,.954,j%2?0:1,0,.61,.057,p.low?4:7)
   if(!p.low&&!soft)p.curve(start,h+.017*r,z+.039*r,start+k*r*.211,h-.074*r,z-.196*r,tx,ty+.019*r,tz-.029,
    .014*r,j%3?face:eye,.865,2,0,.31,.111,6)
  }
  p.curve(x,y+.043*r,z-.181*r,elbow,y1+.397*r,z+.044*r,wrist,y2+.107*r,z+.053*r,.083*r,face,.949,11,0,.721,.37,8)
  p.curve(wrist,y2+.107*r,z+.054*r,x+k*r*1.304,y2-.078*r,z,tip,end,z-.391*r,.023*r,eye,.936,2,0,.693,.092,7)
 }
 p.curve(x,y-.097*r,z-.329*r,x-.033*r,head+r*.044,z+.197*r,x,head+.334*r,z+.888*r,
  .164*r,face,.99,11,0,.473,.237,10)
 p.oval(x,head+.329*r,z+.888*r,r*.079,r*.072,shade,.99,0,.34,7,7)
 if(!soft&&!p.low){
  p.curve(x,y,z-.733*r,x-.029*r,head,z-.392*r,x,head+.296*r,z+.889*r,.019*r,eye,.99,2)
  for(let j=-1;j<=1;j++)vane(p,x+.103*r*j,y-.037*r,z-.374*r,.049*r,.139*r,.167*j,1.027,shade,face,.897,11,.219)
 }
}
// The caudal lobes of a whale are paired in the horizontal plane.
// A spout and a foil of water separate them as they become a bird.
export function northern(p,a,b){
 const [dark,deep,mid,pale,rim]=p.w
 const t=b.age,q=b.charge
 const flight=b.used,broke=flight?t-b.takeoff:0
 const dive=b.landing==null?0:t-b.landing
 if(b.landing!=null&&dive>.717)return
 const morph=flight?smooth(broke,.024,.33):0
 const sink=b.landing==null?0:emerge(dive*1.381)
 const rise=smooth(t,.019,.471),f=rise*(1-sink)
 const old=p.al,seed=p.pose?.phase||0
 const flare=b.landing!=null?1-smooth(dive,.024,.694):flight?1-smooth(broke,.216,.764):0
 const n=p.low?5:13
 for(let k of sides){
  const x0=k*(.631+.333*q)
  const y0=.47+.094*sin(4.276*t+k)+morph*.273
  const z0=-1.557
  const fin=x0+k*(.997+.611*q)*f
  const sw=sin(t*3.417+seed*.338+q)
  const y1=.399+.592*q+.337*sw+.24*flare
  const turn=1.473*sin(t*1.69+k*.117)
  p.al=old*(1-morph)
  if(p.al>.046){
   // A notched fluke with concentric cobalt and celadon washes.
   for(let m=0;m<(p.low?2:5);m++){
    for(let i=0;i<=n;i++){
     const u=i/n,v=1-u
     const x=mix(k*1.021,fin+k*.42,u)
     const y=mix(y0,y1,u)+.409*sin(u*PI)*sw
     const z=z0-.611*u-.341*sin(PI*u)
     const w=.417*sin(PI*u)**.77*(.761+.48*q)
     const offset=m===0?0:m===1?.318:m===2?.813:m===3?-.483:-.761
     const breadth=m===0?1:m===1?.517:m===2?.107:.038
     p.edge(x,y+offset*w,z-.073*m-.419*offset*w,
      k*w*.369*breadth,w*breadth*(.84+.226*cos(turn)),w*breadth*.671,[dark,mid,rim,crest,gold][m],
      .964,u,m===1?7:m>1?2:0,i===0)
    }
   }
   if(q>.211)glint(p,fin,y1,z0-.59,.219+.164*q,crest,.991,k*.21)
  }
  p.al=old
  const cx=k*(1.097+f*1.18+flare*.638),h=.198+.544*f*abs(sw)
  const nz=-2.648-.274*q
  stroke(p,x0,y0,z0,k*1.53,.087,nz-.679,cx,h,nz,.156+.193*flare,mid,crest,.907*rise,7)
  curl(p,cx,h,nz,.221+.127*flare,.207+.193*flare,k,-.991,5.733,.043,crest,.981,7,15)
  for(let j=0;j<(p.low?8:31);j++){
   const l=grain(98,j+k+1),u=cycle(t*(.938+.817*l.i)+l.v)
   const rx=k*(1.032+emerge(u)*(.336+1.058*l.d+.592*flare))
   const ry=.136+sin(PI*u)*(l.i+.266)*(.743+.462*q+1.163*flare)
   const rz=-1.57-1.836*u+.571*l.sn
   const alpha=glimmer(u)*(.457+max(q*.391,.526*flare))
   if(morph>.431&&j%4===1)vane(p,rx,ry,rz,.053,.19,l.th+u*4,u*4.53,mid,mint,alpha,11,.578)
   else mica(p,rx,ry,rz,.02+.036*l.l,k*1.081,1.78-3.54*u,j%2?mint:tide,alpha,milk)
  }
  if(morph>.07&&!p.low){
   const u=clamp(broke/.78)
   for(let j=0;j<3;j++){
    const w=.061+.039*j
    const x=k*(1.121+.379*j)
    stroke(p,k*.964,.657,-1.241,x,1.084+u*1.341,-1.957,k*2.8,.581+u*1.386,-2.573-.181*j,w,
     j%2?mid:crest,ivory,flare*.914,12)
   }
  }
 }
 if(morph>.011&&f>.024){
  p.al=old*morph*f
  goose(p,0,1.612+.243*sin(t*4.53)+.318*flare,-1.891,1.347+.516*q,4.16*broke-.336,deep,mint,honey)
 }
 p.al=old
}
export function spunHare(p,x,y,z,k,r,t,alpha){
 // One continuous caramel line with open paper in the belly. The
 // two feet tuck as the rabbit clears the real sugar thread.
 const [dark,deep,mid,pale,rim]=p.w
 const e=k*r,hop=sin(PI*t),droop=.273*cos(t*5.231)
 const X=x+.357*e,Y=y+.357*r
 const old=p.al
 p.al*=alpha
 light(p,x,y+.19*r,z,1.181*r,yellow,.478)
 for(let j=0;j<(p.low?1:2);j++){
  const c=j?honey:mid,w=r*(j?.026:.071),d=z-.061*j
  p.curve(x-.441*e,y+.176*r,d,x-.26*e,y+.791*r,d,X,Y,d,w,c,.981,j?2:7,0,1,1)
  p.curve(x-.437*e,y+.169*r,d,x-.759*e,y-.343*r,d,x-.081*e,y-.162*r,d,w,c,.984,j?2:7,0,1,1)
  p.curve(x-.072*e,y-.158*r,d,x+.139*e,y+.061*r,d,X+.043*e,Y-.148*r,d,w,c,.976,j?2:7,0,.973,.822)
  p.ring(X,Y,d,.259*r,.214*r,w,c,.981,0,k*.221,-.03,2*PI,j?2:7,p.low?9:16)
  for(let s of sides){
   const angle=1.977+s*.257+.368*hop+droop,dx=e*cos(angle),dy=r*sin(angle)
   p.curve(X-.021*e,Y+.181*r,d,X+dx*.187+.251*e,Y+dy*.72,d-.033,X+dx*.826,Y+.172*r+.731*dy,d,w*.911,c,.992,j?2:7,0,.61,.657,8)
   p.curve(X+dx*.826,Y+.172*r+.731*dy,d,X+dx*.866-.253*e,Y+dy*.44,d,X-.11*e,Y+.166*r,d,.821*w,c,.978,j?2:7,0,.613,.906,7)
  }
  const foot=(.286+.286*hop)*e
  p.curve(x-.331*e,y+.209*r,d,x+.187*e,y+.153*r,d,x-.281*e-foot,y-.146*r,d,w,c,.954,j?2:7,0,1,.17)
  p.curve(x+.031*e,y-.056*r,d,x+.082*e,y-.351*r,d,x+.142*e+foot,y-.117*r,d,w,c,.916,j?2:7,0,.96,.31)
  p.ring(x-.581*e,y+.228*r,d,.106*r,.113*r,w*.623,c,.974,.127,.027,0,PI*2,j?2:7,8)
 }
 p.oval(X+.107*e,Y+.077*r,z-.177,.047*r,.039*r,dark,.983)
 glint(p,X+.117*e,Y+.121*r,z-.18,.097*r,ivory,.839,.169)
 curl(p,x-.304*e,y+.137*r,z-.091,.248*r,.166*r,k,3.731,7.629,.029*r,gold,.921,2,12)
 p.al=old
}

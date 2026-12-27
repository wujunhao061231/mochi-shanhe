import {TAU} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {sides,ink,gold,honey,ivory,milk,cinnabar,smalt} from './paper.js'
const {cos,sin,sqrt,PI,abs}=Math
// Tapered leaves with a secondary dry nib through the midrib.
export function bud(p,x,y,z,d,k,c,al=1,width=.173,rib=ivory,swirl=0){
 const dx=d*cos(k),dy=d*sin(k),m=(.151+swirl)
 p.curve(x,y,z,x+dx*.35-dy*m,y+dy*.35+dx*m,z+.135*d,x+dx,y+dy,z+.071*d,d*width,c,al,1,0,.048,0,6)
 if(rib&&!p.low)p.curve(x,y,z-.011,x+dx*.361-dy*(m+.018),y+dy*.37+dx*(m+.018),z+.094*d,x+dx*.83,y+dy*.83,z+.037*d,d*.027,rib,.891*al,2,0,.147,.013,5)
}
export function sprig(p,x,y,z,d,theta,t,buds=6){
 const [dark,deep,mid,pale,rim]=p.w
 let dx=d*cos(theta),dy=d*sin(theta)
 p.curve(x,y,z,x+dx*.265,y+dy*.66,z-.14,x+dx,y+dy,z+.27,d*.021,dark,.948,1,0,1.27,.19)
 for(let j=0;j<buds;j++){
  let f=(j+1)/(buds+1),v=1-f,k=j%2?1:-1
  let u=x+dx*f*(.53*v+f),h=y+dy*f*(1.32*v+f)
  let angle=theta+k*(.342+.4*(j%3===1))+.2*sin(4.351*t+j)
  bud(p,u,h,z,d*(.36-.146*f),angle,j%3===1?rim:mid,1,.133,pale)
 }
}
export function petal(p,x,y,z,d,t,c,spokes=5,tilt=.14,al=1){
 for(let i=0;i<spokes;i++){
  let q=t+i*TAU/spokes,r=d*(.56+.027*sin(i*7.78))
  let h=r*sin(q)
  p.oval(x+cos(q)*r,y+h*cos(tilt),z+h*sin(tilt),r*.918,r*.709,i%2?c:p.w[3],al,q,tilt,1,p.low?5:7)
 }
 p.oval(x,y,z-.03,d*.22,d*.218,gold,al,0,tilt,2,6)
 if(!p.low&&d>.213)for(let j=0;j<5;j++){
  let q=t+1.257*j
  p.oval(x+cos(q)*d*.32,y+sin(q)*d*.321,z-.041,d*.048,d*.05,ivory,.945*al,0,tilt,2,5)
 }
}
export function ribbon(p,k,x,y,z,len,w,t,c,pale,rise=1,al=1){
 for(let j=0;j<(p.low?1:3);j++)for(let i=0;i<=16;i++){
  let u=i/16,phase=u*5.761-t*4.15
  let bend=.4+.598*u,h=sin(phase)
  let d=w*(.188+.952*sin(u*PI))*(1-.359*u)
  let flap=cos(phase*.84)
  let v=d*(j===0?1:.144),off=j===1?.813:j===2?-.463:0
  p.edge(x+k*(u*.86+.335*u*cos(phase*.76)),y+rise*u*(.638+(.579+.226*u)*h)+d*off*flap,z-len*u+d*off*h-j*.02,
   v*k*.326*h,v*flap,v*.719*h,j===0?c:j===1?pale:gold,al*(1-u*u*.856),u*1.47,j?2:0,!i)
 }
}
export function swell(p,k,x,y,z,d,t,crest=false){
 const [dark,deep,mid,pale,rim]=p.w
 for(let j=0;j<(p.low?2:4);j++){
  let u=x+k*j*d*.139,h=y+.12*d*j,ph=t*3+j*.786
  p.curve(u,h,z,u+k*d*(1.273-.114*j),h-.429*d,z-.14,u+k*d*1.11,h+.75*d+.121*d*sin(ph),z-.49,
   d*(.216-.036*j),j===0?dark:j===1?mid:j===2?deep:pale,.829,0)
 }
 let x0=x+k*1.028*d,y0=y+.756*d
 p.ring(x0,y0,z-.53,.31*d,.292*d,.084*d,mid,.846,0,.084,k>0?-1:4,(k>0?1:-1)*5.638,0,19,true)
 p.ring(x0,y0,z-.55,.274*d,.241*d,.031*d,pale,.979,0,0,k>0?-1:4,(k>0?1:-1)*5.257,2,19,true)
 if(crest&&!p.low)for(let i=0;i<6;i++){
  let f=(t*1.476+.4362*i)%1
  p.oval(x0+k*d*(.178-.561*f),y0+d*(.31+.388*sin(PI*f)),z-.81*f,d*.031,d*.082,ivory,1-f,k*f,0,1,5)
 }
}
export function wing(p,k,x,y,z,size,t,c,light,tail=false){
 const count=p.low?5:8,flap=sin(t*3.01)
 for(let j=count-1;j>=0;j--){
  let f=j/(count-1),a=x+k*size*.33*f,b=y+f*.011
  let d=size*(1-.428*f),h=1.15*(1-f)+.332*flap
  let ex=x+k*d*(1.12+.219*f),ey=y+d*(h-.31*f),ez=z-.99*f
  p.curve(a,b,z,x+.53*d*k,y+d*(.131-.297*f),z+.111,ex,ey,ez,d*.126,j%3?c:p.w[1],.931,1,0,.242,.001,8)
  p.curve(a,b+.034,z-.081,x+.496*d*k,y+d*(.166-.267*f),z-.023,ex,ey+.024,ez-.026,d*(tail?.036:.014),j%2?light:ivory,.961,2,0,.083,.004,7)
 }
}
export function eye(p,x,y,z,d,k,lime=gold){
 p.oval(x,y,z,d*.213,d*.146,ink,.998,.253*k,0,1,8)
 p.oval(x,y,z-.011,d*.144,d*.091,lime,.998,.255*k,0,1,8)
 p.oval(x-k*.022*d,y,z-.026,.046*d,.077*d,ink,.99,.256*k,0,1,7)
 p.oval(x-k*.067*d,y+.032*d,z-.031,.022*d,.035*d,ivory,.991,.213*k,0,2,5)
}
// Water dragon in profile. The crest, jaw and two fine whiskers remain
// attached to the front of a curling, scaled wake.
export function loong(p,k,x,y,z,d,t){
 const [dark,blue,mid,pale,rim,glint]=p.w
 const snout=x-.764*k*d,high=y+.181*d
 function scaleLine(line,col,arg=1,style=1){
  p.path(line.map(([u,v,w])=>[x+k*u*d,y+v*d,z-.13*d,d*w]),col,arg,style)
 }
 p.curve(x+k*.249*d,y-.248*d,z,x-k*.218*d,y+.823*d,z,x-k*.42*d,y-.051*d,z,.283*d,blue,.887,0)
 // The bridge rises in a long broken line. Leave an opening in the
 // lower jaw, interrupted by two hooked fangs.
 scaleLine([[.287,-.103,.143],[.171,.09,.284],[-.114,.163,.175],[-.299,.091,.138],[-.654,.194,.093],[-.723,.31,.039],[-.824,.246,.029]],blue,.929,0)
 scaleLine([[.383,-.172,.028],[.084,.064,.157],[-.217,.082,.084],[-.743,.16,.046],[-.853,.117,.021]],pale,.959)
 scaleLine([[-.839,.084,.019],[-.652,.113,.053],[-.319,-.019,.037],[.091,.031,.016]],dark,.96)
 scaleLine([[-.739,-.102,.001],[-.571,-.174,.039],[-.377,-.162,.077],[-.131,-.092,.069],[.172,-.079,.055],[.298,-.192,.014]],mid)
 scaleLine([[-.708,-.151,.001],[-.368,-.13,.036],[.142,-.051,.041]],pale)
 scaleLine([[-.711,.113,.033],[-.602,-.025,.007],[-.589,.002,.001]],ivory)
 scaleLine([[-.382,-.143,.041],[-.325,-.023,.002]],honey)
 scaleLine([[-.332,.182,.017],[-.161,.159,.048],[.117,.287,.003]],dark)
 scaleLine([[-.263,.17,.009],[-.178,.166,.023],[-.062,.206,.003]],honey)
 scaleLine([[-.384,.233,.006],[-.216,.216,.038],[.112,.386,.027],[.476,.456,.001]],pale)
 p.curve(x-.201*k*d,y+.036*d,z-.21,x+.328*k*d,y-.009*d,z-.089,x+.684*k*d,y-.321*d,z-.124,.021*d,gold,.864,2)
 p.curve(snout,high,z-.158,x-.892*k*d,y+.39*d,z-.136,x-.797*k*d,y+.426*d,z-.203,.027*d,pale,.949,1)
 for(let i=0;i<(p.low?2:4);i++){
  const a=x+.147*d*k,h=y+d*(.114-.066*i),f=sin(t*4.108+i)
  let ex=a+d*k*(.71-.112*i),ey=h+d*(.376-.219*i+.13*f)
  p.curve(a,h,z-.059,a+.422*k*d,h-.038*d,z-.24,ex,ey,z-.516,.091*d,i===0?gold:i%2?mid:blue,.99,1)
  p.curve(a,h+d*.017,z-.085,a+.512*k*d,h-.027*d,z-.257,ex,ey,z-.535,.021*d,pale,.955,2)
 }
 for(let n=0;n<2;n++){
  let u=x+k*n*.185*d,h=y+.212*d
  p.path([[u,h,z,.043*d],[u+d*.064*k,h+.246*d,z,.048*d],[u+d*.289*k,h+.38*d,z,.03*d],[u+d*.357*k,h+d*.503,z,.001]],n?ivory:gold)
  p.curve(u+.084*k*d,h+.244*d,z,u+.024*k*d,h+.364*d,z,u-.021*k*d,h+.47*d,z,.034*d,gold,.973,2)
  p.curve(snout,high-.063*d,z-.133,snout-k*.28*d,high-d*.642,z-.523,x+k*.719*d,high-d*(.461+.138*n+.182*cos(t*5+n)),z-.7,.022*d,n?ivory:gold,.982,2,0,.731,.09,14)
 }
}
export function carp(p,k,x,y,z,d,t){
 const [dark,deep,mid,pale,rim]=p.w
 p.oval(x,y,z,d*.461,d*.833,deep,.991,.412*k,.672,1,11)
 p.oval(x,y+.121*d,z-.113,d*.418,d*.747,mid,.968,.412*k,.644,0,10)
 let h=y-.5*d,u=x+.244*k*d
 for(let j of sides){
  bud(p,u,h,z-.391,d*.728,-PI/2+j*.831+.273*sin(7*t),deep,.915,.24,pale)
  bud(p,x+j*.29*d,y+.19*d,z,d*.464,-PI/2+j*1.275,rim,.947,.178)
 }
 for(let j=0;j<3;j++)p.ring(x+j*.047*k*d,y+.221*d-j*.191*d,z-.418,d*(.393-.044*j),d*.313,.018*d,pale,.961,.481,.313*k,-2.839,2.41,2,11,true)
 p.oval(x-.274*k*d,y+.428*d,z-.39,d*.062,d*.057,ink,.936)
 p.oval(x-.291*k*d,y+.451*d,z-.433,d*.027,d*.028,ivory,.927)
 p.ring(x-.208*k*d,y+.377*d,z-.428,d*.33,d*.264,.017*d,honey,.937,.331,.416*k,-2.761,1.693,2,12,true)
 for(let i=0;i<4;i++){
  let f=(t*1.613+.2897*i)%1
  p.oval(x+k*d*(.04+.241*sin(i+t*2)),y-.52*d-f*.877,z-.31-f*.54,.024*d,.084*d,pale,sin(PI*f),k*.26,0,2,5)
 }
}
export function moth(p,x,y,z,d,t,kind=0){
 const [dark,deep,mid,pale,rim]=p.w
 const f=sin(t*8.2),fold=.647+.274*f
 for(let k of sides){
  let u=x+k*d*fold,h=y+d*.41
  if(kind===1){
   p.path([[x,y,z,.023],[u,h,z-.346*f,d*.34],[x+k*d*(1+fold),h+d*.673,z-.41*f,.003]],pale)
   p.curve(x,y,z,u,h,z-.337*f,x+k*d*(1+fold),h+d*.673,z-.41*f,.051*d,dark,.994,1)
   continue
  }
  for(let j=0;j<2;j++){
   let v=.301+.194*(1-j),k0=1-2*j
   let x0=x+.741*k*d*fold,y0=y+k0*.412*d
   p.oval(x0,y0,z-d*.21*f,d*fold*.821,d*v,j?deep:mid,.944,k*k0*.778,.631*f,1,10)
   p.ring(x0,y0,z-d*.27*f-.053,d*fold*.749,d*v*.885,.031*d,j?pale:rim,.933,.631*f,k*k0*.778,0,TAU,2,15)
   p.oval(x0+k*d*fold*.283,y0+.13*d*k0,z-.21,d*.171,d*.14,pale,.829)
  }
 }
 p.oval(x,y,z-.17,d*.103,d*.518,kind?rim:dark,.983)
}
export function slip(p,x,y,z,w,h,c,al=1,sway=0){
 for(let i=0;i<=3;i++)p.edge(x+sway*i/3,y+(i/3-.5)*h,z,w*.5,0,0,c,al,i/3,1,i===0)
}
export function tassel(p,x,y,z,d,t,c){
 let u=x+d*.157*sin(5.54*t),h=y-.61*d
 p.curve(x,y,z,u,h+.107*d,z-.131,u,h,z-.316,.024*d,honey,.954,2,0,1.1,.96,5)
 p.oval(u,h,z-.316,.063*d,.093*d,c,.983,.178,.27,1,6)
 for(let i=-1;i<=1;i++){
  p.curve(u,h,z-.326,u+(i*.083+.061)*d,h-.252*d,z-.463,u+d*(.111*i+.209*cos(6.33*t)),h-.531*d,z-.728,
   .039*d,i?c:gold,.954,1,0,.634,.194,6)
 }
}

// One carved outline is assembled from different profiles for a lion
// head, the split tally, the bronze eyes and the exorcist's mask.
export function totem(p,x,y,z,d,t,id,half=0){
 const lion=id===19,tiger=id===27,bronze=id===2
 const [dark,deep,mid,pale,rim]=p.w
 const beat=.057*d*cos(8.488*t),white=lion?pale:honey
 if(!half)p.oval(x,y,z,.53*d,.548*d,dark,.86,0,0,1,11)
 for(let k of sides){
  if(half&&k!==half)continue
  const xx=x+.314*d*k,yy=y+.097*d
  if(lion)for(let j=-3;j<=3;j++){
   const f=j*.456
   let u=x+k*cos(f)*.632*d,h=y+sin(f)*.632*d
   p.ring(u,h,z-.121*d,.178*d,.183*d,.074*d,j%2?ivory:gold,.948,.241,j*.383,.093,5.921,1,12)
  }
  if(!lion&&!tiger){
   p.curve(xx,yy+.162*d,z,xx+.633*k*d,yy+.814*d,z+.164,xx+.279*k*d,yy+.982*d+beat,z+.041,
    .126*d,bronze?deep:dark,.99,1,0,1,.034)
   p.curve(xx,yy+.163*d,z-.072,xx+.581*k*d,yy+.782*d,z-.061,xx+.29*k*d,yy+.996*d+beat,z,
    .036*d,gold,.946,2)
  }else p.ring(xx+.168*d*k,yy+.357*d,z,.174*d,.197*d,.072*d,mid,.991,0,.315*k)
  p.oval(xx,y,z,.36*d,.536*d,deep,1,.27*k,.041,1,9)
  if(lion){
   p.ring(xx,yy,z-.12,.242*d,.249*d,.062*d,ivory,.948)
   p.oval(xx,yy,z-.138,.212*d,.204*d,ink,.971)
   p.oval(xx-.028*k*d,yy+beat,z-.16,.141*d,.151*d,honey)
  }
  eye(p,xx,yy+beat*.33,z-.179*d,d*(lion?.81:1.247),k,white)
  p.curve(x,yy+.017*d,z-.141*d,xx,yy+.431*d+beat,z-.17*d,xx+.346*k*d,yy+.203*d,z-.19*d,.081*d,mid)
  p.curve(x,yy+.056*d,z-.193*d,xx,yy+.419*d+beat,z-.18*d,xx+.461*k*d,yy+.267*d,z-.19*d,.035*d,white,.961,2)
  let u=x+k*.069*d,h=y-.176*d
  p.path([[u,h,z-.16,d*.061],[xx,h-.12*d,z-.13,d*.112],[xx+.231*d*k,h+.067*d,z-.238,d*.023]],rim)
  if(!bronze)p.curve(xx,h+.033*d,z-.27,xx+.062*d*k,h-.244*d,z-.27,xx+.019*d*k,h-.408*d,z-.27,.062*d,white,.928,1,0,1.311,.04)
  if(tiger||bronze)for(let i=0;i<3;i++){
   const bx=x+k*(.041+i*.107)*d
   p.path([[bx,yy+.362*d,z-.076,.027*d],[bx+.081*k*d,yy+.216*d,z-.087,.031*d],[bx+.191*k*d,yy+.326*d,z-.112,.019*d]],gold)
  }
 }
 if(!half){
  p.oval(x,y-.104*d,z-.29,.161*d,.138*d,lion?cinnabar:mid,.988)
  p.oval(x,y+.463*d,z-.175,.158*d,.176*d,white,.937)
  p.oval(x,y+.461*d,z-.186,.097*d,.113*d,mid,.938)
 }
}
// Four continuous lobes with the same crossing order as the car's
// red cord. Draw the underside first and return over it at each turn.
export function knot(p,x,y,z,d,t,rot=.739){
 const [dark,deep,mid,pale,rim]=p.w
 const a=rot-.739,s=sin(a),c=cos(a)
 const ripple=.274*sin(t*2.911+rot),sn=sin(ripple),cs=cos(ripple)
 const n=p.low?9:17
 for(let over=0;over<=(p.low?1:2);over++){
  for(let lobe=0;lobe<4;lobe++){
   const phi=lobe*PI*.5,dx=cos(phi),dy=sin(phi)
   for(let j=0;j<(p.low?2:4);j++){
    const steps=over===2?5:over===1?n:Math.ceil(n*.52)
    let width=d*(j===0?.091:j===1?.069:j===2?.022:.011)
    let edge=d*(j===3?-.041:j===2?.013:0)
    for(let i=0;i<=steps;i++){
     let u=over===2?.155+.268*i/steps:i/steps,g=(u-.5)*PI
     let vx,vy,hx,hy
     if(over===1){
      // A teardrop loop held by the diagonal lattice.
      let v=1.367*g
      vx=.502+.23*cos(v)
      vy=.191*sin(v)
      hx=cos(v);hy=sin(v)
     }else{
      vx=.381-u*.762
      vy=.162+.012*sin(TAU*u)
      hx=.034;hy=.999
     }
     let raw=vx*dx-vy*dy,fy=vy*dx+vx*dy
     let ix=hx*dx-hy*dy,iy=hy*dx+hx*dy
     let xx=raw*c-fy*s,yy=fy*c+raw*s
     let nx=ix*c-iy*s,ny=iy*c+ix*s
     let lift=.051*sin(TAU*u)*(lobe%2?1:-1)
     let ph=u*.841+t*.297+lobe*.418
     const dye=j===0?dark:j===1?(over===1?mid:deep):j===2?pale:gold
     p.edge(x+d*xx+nx*edge,y+d*yy*cs+ny*edge,z+d*(sn*yy+lift)-.024*j-.059*over,
      width*nx,width*ny*cs,width*ny*sn,dye,j===2?.879:.991,ph,j===2?2:1,!i)
    }
   }
  }
 }
 p.oval(x,y,z-.056,d*.184,d*.184,deep,.991,.717,ripple,7,9)
 p.ring(x,y,z-.093,d*.169,d*.169,.031*d,gold,.957,ripple,0,.76,TAU,2,13)
 p.oval(x,y,z-.139,.061*d,.086*d,honey,.939,.72,ripple,2,6)
}
export function xiuball(p,x,y,z,d,t){
 const [dark,deep,mid,pale,rim]=p.w
 p.oval(x,y,z,d,d,dark,.991,0,0,1,16)
 const count=p.low?6:10,n=p.low?5:10
 const twist=.793*sin(2.171*t)
 for(let i=0;i<count;i++){
  const theta=t*1.871+TAU*i/count
  const c=i%5===0?rim:i%5===1?deep:i%5===2?mid:i%5===3?pale:gold
  for(let l=0;l<(p.low?2:3);l++)for(let j=0;j<=n;j++){
   const u=j/n,a=theta+sin(PI*u)*twist,f=.162+u*1.409
   const dx=cos(a),dy=sin(a),r=d*sin(f),h=-cos(f)*d
   const w=r*(l===0?1.054:l===1?.111:.156)*PI/count
   const cross=l===0?0:l===1?r*PI/count:.143*r
   p.edge(x+dx*r-dy*cross,y+dy*r+dx*cross,z+h-l*.019,-dy*w,dx*w,-.046*w,
     l===0?c:l===1?honey:mid,l===2?.681:.989,u*1.26,l===0?11:l===1?2:0,!j)
  }
  if(!p.low){
   const dx=cos(theta+twist*.841),dy=sin(theta+twist*.841)
   const ex=x+d*.803*dx,ey=y+d*.803*dy
   p.oval(ex,ey,z-d*.651,.132*d,.064*d,i%2?honey:ivory,.961,theta+twist*.73,.14,2,6)
   p.oval(x+dx*d*1.025,y+dy*d*1.025,z,.067*d,.061*d,honey,.967,.63,0,2,5)
  }
 }
 p.oval(x,y,z-.963*d,.271*d,.26*d,deep)
 p.ring(x,y,z-.976*d,d*.244,d*.244,d*.036,honey,.99,.16,0,t,TAU,2,16)
 petal(p,x,y,z-1.019*d,d*.193,-t,rim,5)
 tassel(p,x,y-.922*d,z,.785*d,t,mid)
}
export function halves(p,x,y,z,d,t,tilt=0,pair=true){
 const [dark,deep,mid,pale,rim]=p.w
 const dx=cos(t)*d,dy=sin(t)*cos(tilt)*d,dz=sin(t)*sin(tilt)*d
 p.oval(x,y,z,d,d,dark,.968,t,tilt,1,18)
 p.ring(x,y,z,.5*d,.5*d,.5*d,ivory,.972,tilt,t,0,PI,4,17)
 for(let k of sides){
  p.oval(x+k*.5*dx,y+k*.5*dy,z+k*.5*dz-.028,d*.5,d*.5,k>0?dark:ivory,.983,t,tilt,1,15)
  p.oval(x+k*.5*dx,y+k*.5*dy,z+k*.5*dz-.043,d*.142,d*.142,k<0?dark:ivory,.998,t,tilt,1,9)
 }
 p.ring(x,y,z,d,d,d*.029,gold,.923,tilt,0,.29,TAU,2,29)
}

// Profile of a split bronze tiger tally. Paired, mirrored halves meet
// at the seal line instead of presenting two detached halves of a face.
export function tally(p,k,x,y,z,d,t){
 const [dark,deep,mid,pale,rim]=p.w
 const lift=.126*cos(4.13*t)
 function line(list,c,a=1,kind=1){
  p.path(list.map(([u,v,w])=>[x+k*d*u,y+v*d,z,w*d]),c,a,kind)
 }
 line([[-.93,.192,.061],[-.747,.181,.131],[-.594,.211,.233],[-.337,.091,.266],[-.042,.113,.193],[.329,.071,.241],[.662,.07,.22],[.814,-.04,.057]],dark)
 line([[-.869,.201,.063],[-.621,.257,.127],[-.343,.16,.215],[-.091,.116,.134],[.278,.139,.134],[.517,.122,.151],[.761,.034,.11]],mid,.946,0)
 line([[-.92,.208,.017],[-.754,.248,.032],[-.64,.389,.031],[-.408,.38,.039],[-.124,.301,.021],[.441,.311,.027],[.726,.223,.021]],honey,.903)
 line([[-.57,.312,.037],[-.445,.493,.018],[-.398,.341,.062]],gold)
 line([[-.79,.253,.009],[-.644,.269,.028],[-.551,.343,.008]],ivory)
 line([[-.842,.144,.014],[-.679,.126,.017],[-.602,.141,.006]],gold)
 line([[-.394,.029,.123],[-.337,-.074,.093],[-.437,-.233,.084],[-.734,-.271,.053],[-.822,-.313,.002]],deep)
 line([[-.338,-.097,.023],[-.428,-.251,.038],[-.774,-.288,.021]],gold)
 line([[.406,.076,.141],[.436,-.049,.173],[.641,-.182,.11],[.718,-.29,.063],[.431,-.294,.043]],deep)
 line([[.289,.018,.026],[.374,-.137,.036],[.603,-.197,.016],[.666,-.291,.017],[.481,-.311,.013]],gold)
 p.curve(x+.628*k*d,y+.149*d,z,x+1.346*k*d,y+(.456+lift)*d,z-.176,x+.762*k*d,y+(.593+lift)*d,z-.321,.063*d,deep,.985,1,0,.882,.383)
 p.curve(x+.67*k*d,y+.191*d,z,x+1.293*k*d,y+(.499+lift)*d,z-.176,x+.743*k*d,y+(.621+lift)*d,z-.321,.026*d,honey,.949,2)
 for(let j=0;j<4;j++){
  let u=j*.221-.27
  line([[u,.218,.018],[u-.044,.154,.023],[u+.103,.036,.014],[u+.097,.142,.012]],rim)
 }
 for(let j=0;j<3;j++){
  const h=y-.432*d-j*.086*d
  p.curve(x-.704*k*d,h,z,x+.36*k*d,h-.139*d,z-.18,x+1.11*k*d,h+.142*d,z-.347,.033*d,j?mid:honey,.829,j?0:2)
 }
}

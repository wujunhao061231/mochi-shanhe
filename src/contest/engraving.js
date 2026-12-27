// Split nib on impact. A thick deposit breaks into a dragged stroke,
// dry parallel hairs and a thin core that reaches the tip first.
import {clamp,smooth,rng} from '../data.js'
import {sides,ivory,milk,gold,honey,ink} from './paper.js'
import {fleck} from './ravel.js'
import {light,glint} from './filaments.js'
const {abs,PI,cos,sin,sqrt,max}=Math
export const jade=[.517,1,.806],indigo=[.068,.16,.293],lilac=[.951,.622,.826],ember=[1,.451,.146]
export const turquoise=[.363,.887,.942],ox=[.436,.076,.042],sable=[.074,.121,.15],redLead=[.933,.27,.139],frost=[.831,.927,1]
const rand=rng(832791)
export const inkSpray=Array.from({length:113},(_,j)=>{
 const phase=j*2.399963+.348*rand()
 return {x:cos(phase),y:sin(phase),a:rand(),b:rand(),c:rand(),d:rand(),e:rand()}
})
export const scrap=(seed,j)=>inkSpray[(seed*19+j*23)%113]
export const out=v=>1-(1-clamp(v))**3
export const brushBeat=(t,a=.033,b=.37)=>1-smooth(t,a,b)
export function rake(p,x,y,z,dx,dy,dz,bow,w,c,h,al,style=14,tip=ivory,hard=false){
 if(al<.026||w<.002||p.n>45700)return
 const l=1/sqrt(dx*dx+dy*dy+.00003),ex=-dy*l,ey=dx*l
 const n=p.low?5:9,steps=p.low?2:hard?4:3
 for(let k=0;k<steps;k++){
  const col=k===0?c:k===1?h:k===3?gold:tip
  const alpha=al*(k===0?.937:k===1?.996:k===2?.966:.846)
  const thick=(k===0?1.231:k===1?.619:k===2?.114:.052)*w
  const off=(k===0?0:k===1?.044:k===2?.176:-.71)*w
  const reach=(k===1?1.03:k===2?1.137:k===3?.864:1)
  for(let j=0;j<=n;j++){
   const s=j/n,f=1-s,u=reach*s
   const a=(.336+.817*sin(PI*s**.736))*f**.557
   const spread=a*thick,turn=bow*u*(1-u)+off*a
   p.edge(x+dx*u+ex*turn,y+dy*u+ey*turn,z+dz*u-.024*k,
    ex*spread,ey*spread,.05*spread,col,alpha,s*1.749,k===0?0:k===1?style:2,j===0)
  }
 }
}
export function cutArc(p,x,y,z,rx,ry,start,arc,w,c,h,f,tilt=0,angle=0,style=14){
 const n=p.low?9:19
 p.ring(x,y,z,rx,ry,w*1.33,c,f,tilt,angle,start,arc,0,n,true)
 p.ring(x,y,z-.031,rx,ry,w*.758,h,f,tilt,angle,start,arc*.984,style,n,true)
 if(!p.low)p.ring(x,y,z-.046,rx+.123*w,ry+.123*w,w*.116,ivory,f,tilt,angle,start-.047,arc*1.043,2,n,true)
}
// Motion tangent of the actual brush tip. Gold spalls peel later than
// the black edge. Gravity is applied in world metres rather than pixels.
export function spalls(p,q,x,y,z,dir,up,r,h,b,amt=12,fan=1){
 if(p.low||p.n>36500)return
 for(let j=0;j<amt;j++){
  const n=scrap(q.n,j)
  const v=(q.age-.071*n.a)/(.157+.267*n.c)
  if(v<=0||v>1)continue
  const drip=v*v*r
  const fl=v*(2-v)
  const dx=(dir*(.081+n.b*.652)+n.x*fan)*r,dy=(up*(.13+n.d*.671)+.727*n.y*fan)*r
  const X=x+dx*fl,Y=y+dy*fl-drip*.927,Z=z-(.21+n.a*1.86)*v
  if(Y<.026)continue
  const a=brushBeat(v,.591,1)
  const s=(.016+.041*n.d)*r*(1-.721*v)
  fleck(p,X,Y,Z,dx*(.12-.09*v),dy*(.12-.09*v)-.16*v,-.037,s,j%3?h:b,a)
  if(n.e>.771)fleck(p,X,Y,Z-.044,dx*.064,dy*.064-.081*v,-.016,s*.482,milk,a)
 }
}

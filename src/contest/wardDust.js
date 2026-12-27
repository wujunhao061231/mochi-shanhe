// Residue of an intercepted stroke. The left/right bias comes from the
// incoming brush, and the departing ornament from the layer spent.
// Neither a miss nor a manually parried shot can shed a petal.
import {shedWard} from './lastStroke.js'
import {releaseLayer} from './turnAside.js'
import {clamp,smooth,mix} from '../data.js'
import {sides,gold,honey,ivory,milk,ink,cinnabar} from './paper.js'
import {light,glint,curl} from './filaments.js'
import {grain,cycle,emerge,vane,shard,mica,stroke,origin,resonance,glimmer} from './emanations.js'
const {cos,sin,max,min,PI,abs}=Math
const fog=[.617,.93,.964],jade=[.447,.899,.724],rose=[.997,.593,.692]
const pearl=[[.902,.691,.792],[.347,.8,.863],[.747,.679,1],[.61,.934,.714],honey]
const lime=[.724,.917,.372],brass=[.898,.655,.218],umber=[.379,.197,.114],amber=[.986,.659,.147]
// The gesture that raises the ward travels along the shoulders of
// this exact chassis. After the launch only a soft travelling point
// remains; resting wards should leave empty paper around the car.
export function affix(p,a,b,folded){
 const id=a.id,t=b.age
 if(p.quiet||p.n>34500||p.low&&a.bot)return
 const [dark,deep,body,pale,rim]=p.w
 const lift=resonance(a,b),rise=smooth(t,0,.367)
 if(id===42&&b.fired||id===44&&b.fired||id===28&&b.count>=2||id===57&&b.fired)return
 const state=b.yieldAt==null?1:t-b.yieldAt
 const kick=sin(PI*smooth(state,0,.459))
 for(const k of sides){
  const h=origin(p,a,k,.767,.843,1.598)
  const anchor=1.01-.158*folded
  let x=1.553,y=.779,z=-1.729,tint=rim,f=.808*lift+.183
  switch(id){
   case 2:x=1.763;y=.912;tint=gold;break
   case 14:x=1.681;y=.401;tint=jade;break
   case 18:x=k<0?1.968:1.76;y=k<0?1.458:.713;tint=honey;break
   case 22:
    if(b.petals<(k===1?2:1))continue
    x=1.846;y=.434;z=-1.467;tint=rose;break
   case 25:
    if(!b.count)continue
    x=1.328;y=.927+(b.count-1)*.424;z=-1.616;tint=honey;break
   case 28:x=1.362;y=.784;z=-1.751;tint=pale;break
   case 37:x=1.609;y=1.139;tint=pearl[(b.count+(k===1?1:0))%5];break
   case 41:x=1.565;y=.318;tint=lime;break
   case 42:x=1.628;y=1.811;z=-.48;tint=fog;f*=.737;break
   case 44:x=1.72;y=.887;tint=k<0?deep:ivory;break
   case 54:x=1.824;y=1.616+.561*k*b.heave;tint=gold;f*=.671;break
   case 57:if(b.count<(k===1?2:1))continue
    x=1.611;y=.872;tint=jade;break
   default:return
  }
  x*=k*anchor*rise;y*=1-folded*.239
  const bx=k*(id===42?1.831:1.184)+k*kick*.213
  const by=h.y-(id===42?-.257:.452)-kick*.332
  const bz=h.z-.587-.163*k
  if(lift>.036)stroke(p,h.x,h.y,h.z,bx,by,bz,x,y,z,.049+.046*lift,tint,ivory,f*.927,12)
  const n=p.low?3:8
  for(let i=0;i<n;i++){
   const q=grain(id+(k>0?21:12),i),w=cycle(t*(.831+.712*q.i)+q.j)
   const v=(k===b.yieldSide||id===14)&&state<.478?1-w:w
   const bend=2*v*(1-v),scatter=.26*bend
   const px=(1-v)**2*h.x+bend*bx+v*v*x+q.sn*scatter
   const py=(1-v)**2*h.y+bend*by+v*v*y+q.cs*scatter
   const pz=(1-v)**2*h.z+bend*bz+v*v*z
   mica(p,px,py,pz,.021+.022*q.l,k*1.17,.7*q.cs,
     i%3?tint:ivory,(.68+.29*lift)*glimmer(w),tint)
  }
 }
}
// Broken water rises briefly in thin scallops. Beads then fall under
// gravity and leave small expanding marks below the actual drip line.
function runoff(p,h,f,lotus){
 const a=h.owner,k=lotus?(h.remain===2?0:h.remain===1?1:-1):h.side
 const n=p.low?12:lotus?38:58
 const [dark,deep,mid,pale,rim]=p.w
 const root=lotus?1.823*k:0,Y=lotus?(k?.593:.267):1.812+smooth(a.air,0,.29)*.231
 const Z=lotus?(k?-1.636:-3.273):-.387
 const u=emerge(f),flash=1-smooth(f,.078,.671)
 if(p.visor&&lotus&&!k)p.visor=0
 const anchor=p.visor===0&&lotus&&!k&&p.underGlass?6.471:Z
 for(let s of sides){
  const x0=lotus?root:s*.627,z0=lotus?anchor:-2.243
  const x1=lotus?root+s*(.737+1.11*u):s*(1.798+1.326*u)
  const y1=lotus?Y+.913*u:Y+.579*u
  const bx=lotus?root+s*.943:s*2.187,by=lotus?.183:Y-.384*u
  stroke(p,x0,Y,z0,bx,by,z0-1.33*u,x1,y1,z0-.53-.967*u,.147*flash,
   lotus?jade:fog,milk,flash,7)
  if(!p.low&&f<.566)curl(p,x1,y1,z0-.53-.967*u,.224*u,.139*u,-s,1.869,5.373,.047,fog,flash,7,11)
 }
 for(let j=0;j<n;j++){
  const g=grain(h.n+9,j)
  const v=clamp((f-.21*g.j)*1.291)
  if(!v||v===1)continue
  const t=emerge(v)
  const dx=g.cs,dy=g.sn,l=lotus?.247:2.076
  const r=l+(.487+g.m*(lotus?1.893:1.437))*t
  const x=root+dx*r+.34*k*t,z=anchor+dy*r*.613-(lotus?.121:1.464)*v
  const y=Y+v*((lotus?1.319:1.448)+g.l*3.41)-v*v*6.01
  const alpha=glimmer(v,.439)
  if(y<.09){
   if(a.air||j%3===1||p.low)continue
   const size=clamp(-y*.371)
   p.ring(x,.073,z,.096+size,.081+.776*size,.031,fog,alpha,PI/2,.071,g.th,4.61,7,10,true)
   continue
  }
  const lift=1.521+g.l*2.667-7.683*v
  if(lotus&&j%5===0){
   vane(p,x,y,z,.071+.04*g.i,.108+.159*g.i,g.th+5*v,g.j+3.91*v,rose,honey,alpha,11,.47)
  }else{
   mica(p,x,y,z,.024+.036*g.i,dx*1.741,lift*.678,j%3?fog:mid,alpha,milk)
   if(!p.low&&j%8===0)glint(p,x,y,z,.22-.108*v,milk,alpha,.139+v)
  }
 }
}
function tesserae(p,h,f){
 const id=h.id,k=h.side,q=emerge(f),age=h.castAge
 const [dark,deep,mid,pale,rim]=p.w,hot=1-smooth(f,.041,.713)
 const shell=id===57,paint=id===37,roof=id===25,bronze=id===2,bi=id===14
 const spent=shell?(h.remain===2?0:h.remain===1?1:-1):k
 const x0=shell?spent*1.617:roof?k*(2.686-.366*h.remain):k*(bi?1.963:1.642)
 const y0=shell?spent?.911:.571:roof?1.053+h.remain*.47:1.083
 const z0=shell&&!spent?-2.509:-1.944
 const side=shell?spent||k:k,tint=paint?pearl[h.n%5]:shell||bi?jade:roof?cinnabar:gold
 const leaping=sin(PI*clamp(f*1.7))
 const shade=roof?umber:shell||bronze?deep:paint?pale:mid
 if(!p.low){
  light(p,x0,y0,z0-.142,paint?1.283:1.561,tint,hot*(paint?.291:.675),.162)
  glint(p,x0+side*q*.372,y0+.291*leaping,z0-.14,.798*hot,ivory,hot,.41*side)
 }
 // Grain follows the surviving edge; rings of an unbroken jade disc,
 // bronze spirals at the eyes, a cantilever of bargeboards above.
 for(let l=0;l<(p.low?1:3);l++){
  const r=.56+q*(1.152-.337*l)
  const x=x0+side*r
  if(roof){
   stroke(p,x0,y0,z0,x0+side*(.723+.133*l),y0-.336,z0-.53,x,y0+.277+l*.318,z0-q,
    .107-l*.027,l?gold:cinnabar,honey,hot,6)
  }else if(bronze){
   curl(p,x0+side*r*.264,y0,z0-.136-l*.067,r*(1.013-.167*l),r*.411,side,
     f*5.17+l*1.476,6.769,.11-.033*l,l===1?gold:mid,hot,6,19)
  }else if(!paint){
   const start=(side>0?-.79:PI-.79)-f
   p.ring(x0,y0,z0-.236,r,r*.861,l?.048:.171,l?honey:shade,hot,.236,.123*side,
    start,1.419+q*(bi?3.213:1.623),l?2:7,p.low?11:24,true)
  }
 }
 const n=p.low?10:paint?36:27
 for(let j=0;j<n;j++){
  const m=grain(h.n+id,j)
  const v=clamp((f-.176*m.j)*1.21),a=glimmer(v,.432)
  if(a<.028)continue
  const gain=emerge(v)
  const th=m.th+.12*side
  const dx=(m.cs+(spent?side*.661:0)),r=.163+gain*(.46+1.287*m.l)
  const x=x0+dx*r,y=y0+r*m.sn*.656+(.84+1.47*m.w)*v-(roof?2.786:1.672)*v*v
  const z=z0-.984*v-v*m.i*1.071
  if(y<.07)continue
  const c=paint?pearl[j%5]:j%3?shade:tint
  const w=.064+m.j*.113
  if(roof&&j<8){
   const angle=m.th+v*4
   const tx=w*cos(angle),ty=w*sin(angle)
   p.curve(x-tx,y-ty,z,x,y-.039,z-.063,x+tx,y+ty,z,.079,c,a,6,0,.517,.78,4)
   p.oval(x-tx,y-ty,z-.02,.042,.027,gold,a,angle,0,2,5)
  }else if((shell&&j<12)||paint||bi&&j<7){
   shard(p,x,y,z,w*(paint?1.34:1.033),th+v*(2+m.l*4.3),v*7.1,c,ivory,a)
  }else mica(p,x,y,z,.024+.031*m.d,2.711*dx,2.1*m.sn+1.104-v*2.887,j%3?rim:tint,a)
 }
}

// A gust through a fan scatters leaves. A grain head has a much
// heavier, parabolic fall. The two sides of the moon exchange light.
function autumn(p,h,f){
 const [dark,deep,mid,pale,rim]=p.w
 const moon=h.id===18,crop=h.id===41,k=h.side
 const rise=emerge(f),lightness=1-smooth(f,.116,.926)
 const x0=moon?-1.727:k*(crop?1.943:1.481),y0=moon?1.536:crop?1.082:.812
 if(!p.low){
  if(crop){
   for(let i=0;i<3;i++){
    let x=x0+.311*k*i,py=.357+.054*i
    stroke(p,k*.937,.561,-1.931,k*1.216,.061,-2.684,x+k*.823*rise,py+.967*rise,-2.339,.136-.038*i,i?lime:deep,honey,lightness,11)
   }
  }else if(moon){
   for(let s of sides)p.ring(1.821-.211*s,1.512,-1.877,.31+.653*rise,.384+.696*rise,.062-.021*s,
    s>0?rim:honey,lightness,.18,.28,f*3+PI*s*.5,2.939,12,19,true)
   glint(p,1.614,1.342,-1.96,.665,honey,lightness,.146)
  }else{
   for(let j=0;j<4;j++){
    const s=j===3?-k:k
    const w=(j%3)*.416,px=s*(1.739+1.635*rise-.347*w),py=1.017+w+.565*rise
    stroke(p,s*.973,.484,-1.678,s*(2.513+.667*w),.216+.547*w,-2.731,px,py,-2.483,
     .183-.031*j,j%2?pale:mid,ivory,lightness,j%2?12:14)
    curl(p,px,py,-2.491,.31*rise,.264*rise,-s,f*2.481,5.739,.037,honey,lightness,12,14)
   }
  }
 }
 const n=p.low?9:crop?33:moon?36:24
 for(let j=0;j<n;j++){
  const g=grain(h.n+454,j),v=clamp((f-g.m*.208)*1.37)
  const alpha=glimmer(v,.398)
  if(alpha<.022)continue
  const t=emerge(v),omega=g.th+v*6.163
  let x=x0+(crop?g.cs*1.263+.674*k:moon?g.cs+.773*k:1.471*k+g.cs)*t
  let y=y0+v*(crop?3.851*g.l+.714:moon?.767+g.sn*1.402:2.664+g.sn*1.641)-v*v*(crop?4.556:1.851)
  const z=-1.639-.347*g.i-v*(1.318+g.v*1.227)
  if(y<.073)continue
  if(crop){
   vane(p,x,y,z,.041,.089,omega,g.l+v*3.12,j%3?honey:amber,gold,alpha,11,.22)
   if(j%3===0)p.curve(x,y,z,x-.066*cos(omega),y-.108*sin(omega),z-.034,x-.283*cos(omega+.164),y-.308*sin(omega),z-.017,.0125,gold,alpha,2,0,.974,0,4)
  }else if(moon){
   x+=.304*sin(omega);y+=.262*cos(omega)
   if(j%4)mica(p,x,y,z,.033+.02*g.i,1.611*sin(omega),.783+cos(omega),j%2?gold:honey,alpha)
   else for(let l=0;l<4;l++){
    const a=omega+l*PI/2
    p.oval(x+.076*cos(a),y+.064*sin(a),z,.076,.048,l%2?amber:honey,alpha,a,g.sn*.639,11,5)
   }
  }else{
   y+=.168*sin(omega)
   if(j%3===1)mica(p,x,y,z,.036,g.cs*1.218,k*.848,honey,alpha)
   else vane(p,x,y,z,.086,.131+.169*g.i,omega,g.l*2.177+v*5.871,j%2?deep:pale,honey,alpha,11,.71)
  }
 }
}
function returnFlow(p,h,f){
 const [dark,deep,mid,pale,rim]=p.w
 const yin=h.id===44
 const r=emerge(f)
 for(let k of sides){
  const color=yin?k>0?ivory:dark:honey
  const core=origin(p,h.owner,k,.756,.883,1.436)
  const x=k*(yin?1.954:1.827),y=yin?1.162:.878
  const tw=yin?1:.317,fade=1-smooth(f,.121,.836)
  const rad=yin?1.273-.826*r:.364+.716*r
  if(!p.low){
   if(yin){
    p.ring(x,y,-2.09,rad,rad,.119,color,fade,.207,.163,k*f*5.81,4.416,14,22,true)
    stroke(p,x,y,-1.872,k*1.931,.016,-2.973,core.x,core.y,core.z,.206,color,honey,fade)
   }else{
    for(let j=0;j<3;j++){
     let dx=k*(.164+1.853*r),z=-1.894-.069*j
     p.ring(x,1.631,z,rad+.211*j,rad+.18*j,.033,j?gold:mid,fade,.017,0,4.417+.643*k+.378*j,1.417,2,10,true)
     glint(p,dx,1.679+.163*k*(1-r),z,.49-.123*j,ivory,fade,.077)
    }
   }
  }
  for(let j=0;j<(p.low?4:17);j++){
   const g=grain(h.n+22,j),v=clamp((f-.173*g.l)*1.221)
   const a=glimmer(v,.298)
   if(a<.021)continue
   const theta=g.th+k*7.474*v,dx=cos(theta),dy=sin(theta)
   let t=yin?v*v:smooth(v,0,.724)
   const px=yin?mix(x+dx*rad,core.x,t):k*(.088+1.784*t+dx*.611*v)
   const py=yin?mix(y+dy*rad*.778,core.y,t):1.667-(.681+.649*g.l)*t*t+dy*.61*t
   const pz=-1.841-.916*sin(PI*v)
   mica(p,px,py,pz,.031+.035*g.w,-dy*tw*2.13+k*.667,dx*tw*2.131-v,j%4?color:gold,a,yin?rim:ivory)
  }
 }
}
export function partingDust(p,h){
 const f=clamp(h.age/h.life),id=h.id
 if(id===84||id===91||id===92)return shedWard(p,h,f)
 if(id===67||id===73||id===76||id===77)return releaseLayer(p,h,f)
 if(id===42||id===22){
  const visor=p.visor
  p.underGlass=visor
  runoff(p,h,f,id===22)
  p.visor=visor
 }else if(id===2||id===14||id===25||id===37||id===57)tesserae(p,h,f)
 else if(id===18||id===28||id===41)autumn(p,h,f)
 else if(id===44||id===54)returnFlow(p,h,f)
 else return false
 return true
}

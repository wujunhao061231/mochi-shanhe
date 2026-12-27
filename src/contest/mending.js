// Threads that carry a resource or a cleansed stain *into* the body.
// One queue of interleaved brush vertices, no timers and no screen FX.
import {clamp,smooth,mix} from '../data.js'
import {sides,honey,gold,ivory,milk,ink,cinnabar} from './paper.js'
import {glint,light,curl} from './filaments.js'
import {origin,mica,shard,stroke,vane,glimmer,resonance,grain,cycle,emerge} from './emanations.js'
const {sin,cos,PI,abs,min,max}=Math
const lavender=[.792,.661,1],tea=[.869,.534,.147],scarlet=[.794,.171,.087],jade=[.477,.944,.751]
const gems=[jade,cinnabar,honey,ivory,[.143,.233,.313]]
function wings(p,a,b,g,f){
 const id=a.id,t=b.age,carp=id===11
 const [dark,deep,mid,pale,rim]=p.w
 const effort=carp?b.count/3:clamp(b.drop/17)
 const lightness=max(.177,effort*.78,f)
 const hot=b.glow||0
 for(let k of sides){
  const h=origin(p,a,k,.852,.884,1.674)
  const distance=carp?cycle(t*.642+(k===1?0:.318)+g.phase*.071):0
  const theta=t*2.619+g.phase+.891*k
  const x=k*(carp?1.421+.686*sin(distance*PI):1.773-.317*effort+.213*cos(theta))
  const y=carp?.126+1.47*sin(distance*PI):1.117+.289*sin(theta+.22)
  const z=carp?-2.489+distance*2.217:-1.892+.871*cos(theta*1.474)
  if(hot>.023||effort>.068)stroke(p,x,y,z,k*1.367,.241,-2.473,h.x,h.y,h.z,.107,carp?gold:rim,ivory,lightness*.814,12)
  const n=p.low?6:18
  for(let j=0;j<n;j++){
   const m=grain(id+g.i,j+2+k),u=cycle(t*(1.163+.471*m.l)+m.d)
   const v=carp||a.brake?u:1-u
   const bend=2*v*(1-v)
   const px=x*(1-v)**2+bend*k*(2.076+.744*m.cs)+v*v*h.x
   const py=y*(1-v)**2+bend*(carp?.461+.726*m.i:.78+1.827*m.sn)+v*v*h.y
   const pz=z*(1-v)**2-bend*(2.384+1.468*m.d)+v*v*h.z
   const al=glimmer(u,.29)*(.527+.46*lightness)
   if(j%3===0&&carp){
    let w=.087*(.63+.712*lightness)
    const r=m.th+u*6.223
    p.oval(px,py,pz,w,w*.736,j%2?scarlet:tea,al,r,cos(r),7,6)
    p.ring(px,py,pz-.03,w,w*.736,.021,honey,al,cos(r),r,0,PI,2,6,true)
   }else if(j%4===0&&!carp){
    const turn=m.th+v*5.638
    shard(p,px,py,pz,.131,turn,v*6.121,lavender,ivory,al)
    glint(p,px,py,pz,.141,ivory,al*.831,turn)
   }else mica(p,px,py,pz,.021+.033*m.i,m.cs*1.31,1-2.861*v,carp?honey:milk,al)
  }
 }
}
function brewing(p,a,b,g,f){
 const t=b.age,id=a.id,leaf=id===63,drink=id===20
 const [dark,deep,mid,pale,rim]=p.w
 const lid=drink?t-(b.pourAt||t):b.fired?.59-b.glow:0
 if(lid>(drink?1.341:.571))return
 const full=b.fired?1:drink?b.charge:leaf?b.count*.5:b.charge
 const amplitude=(.487+.509*full)*(b.fired?1-smooth(lid,.349,drink?1.339:.568):1)
 const focus=b.fired?emerge(lid*.984):0
 for(let k of sides){
  const h=origin(p,a,k,.748,.997,1.589)
  const cold=leaf?k>0?jade:rattan:drink?ivory:pale
  const x=drink?k*(1.734+.081*cos(3.172*t+g.phase+k)):k*1.783
  const z=-1.721+.191*sin(k+2.282*t)
  const y=drink?.943+.099*sin(3.46*t+k):.61
  const n=p.low?5:12
  if(!leaf||b.fired){
   // Wind shears successive strata of steam. A pour rolls inwards
   // instead of dissipating upwards like unbound incense.
   for(let j=0;j<(p.low?1:3);j++)for(let i=0;i<=n;i++){
    const v=i/n,sway=.113+.077*j,ph=2.718*t+g.phase+k+.953*j-6.287*v
    const u=focus*v,dx=sway*sin(ph)+.236*v*v,dy=.093*cos(ph)
    let d=(.027+.173*v)*(1-v*v)
    p.edge(mix(x+k*dx,h.x,u),mix(y+v*(1.218+.231*j)+dy,h.y,u),
     z-v*(.51-.143*j),d*k,.547*d,.141*d,
     cold,amplitude*(1-v*v)*.451,v*1.871,8,!i)
   }
  }
  if(b.fired){
   stroke(p,x,y,z,1.4*k,.561,-2.296,h.x,h.y,h.z,.111,drink?tea:leaf?jade:mid,honey,amplitude,7)
   light(p,h.x,h.y,h.z,.611,cold,amplitude*.3)
  }
  for(let j=0;j<(p.low?6:19);j++){
   const m=grain(id+g.i,j+2+k),u=cycle(t*(.861+m.l*.512)+m.i)
   const th=m.th+6.651*u
   const rate=glimmer(u,.437)*amplitude
   const v=b.fired?u:0
   const dx=mix(x+k*(.113+.374*m.j)*sin(th),h.x,v)
   const dy=mix(y+u*(b.fired?.433:1.123)+.247*m.cs,h.y,v)
   const dz=mix(z-.619*u-.511*m.w,h.z,v)
   if(leaf&&!b.fired&&!(b.flags&(k===1?1:2)))continue
   if(leaf&&j%3===0||drink&&j%6===2)vane(p,dx,dy,dz,.06,.154,th,t*.881+m.th,leaf?cold:deep,ivory,rate,11,.421)
   else mica(p,dx,dy,dz,.016+.029*m.i,cos(th),1.014+m.cs,drink?tea:leaf?honey:rim,rate)
  }
 }
}
const rattan=[.928,.779,.43]
function binding(p,a,b,g,f){
 const id=a.id,t=b.age
 // Bamboo booklet, star armillary or repaired sky. Bookmarks record
 // the *distinct* action bits. The last stone runs a gold weld across
 // each shoulder; particles reach it only after each one-second beat.
 const book=id===23,stars=id===24
 const n=book?4:stars?3:5
 const [dark,deep,mid,pale,rim]=p.w
 const current=book?b.lastSlip:b.count-1
 const ready=b.count>=(book?3:n),on=b.glow||0
 if(ready&&on<=0)return
 for(let k of sides){
  const h=origin(p,a,k,.771,.826,1.708)
  let endX=h.x,endY=h.y,endZ=h.z
  for(let j=0;j<n;j++){
   const collected=book?b.slips&(1<<j):b.count>j
   const newest=book?current===(1<<j):current===j
   const count=book?j%2+1:j+1
   if(book&&(j<2)!==(k===1))continue
   if(!book&&!stars&&(j%2===0)!==(k===1))continue
   const x=k*(1.044+.367*count),y=book?.73+.261*count:stars?.733+.291*count:.61+.197*count
   const z=-1.941+.211*sin(t*2.617+j)
   const c=book?tea:stars?ivory:gems[j]
   const glow=newest&&on>0?smooth(on,0,.576):0
   const ph=cycle(t*.767+.187*j+g.grain)
   const intensity=collected?.918:.321
   const al=(ready?smooth(on,.021,.444):1)*intensity
   if(stars||collected){
    stroke(p,endX,endY,endZ,mix(endX,x,.49),y-.281,z-.569,x,y,z,.033+.079*glow,stars?mid:c,gold,al*.796,stars?2:14)
    if(stars||glow>.241)glint(p,x,y,z,.122+.263*glow,honey,al,g.rise+.417*j)
   }
   if(collected||!book){
    const size=newest&&on>0&&!p.low?14:p.low?1:4
    for(let i=0;i<size;i++){
     const m=grain(j+g.i,i+k+1),v=cycle(ph+i*.318+.42*on)
     const alpha=glimmer(v)*al
     const dx=mix(x,h.x,v)+sin(PI*v)*.413*m.sn
     const dy=mix(y,h.y,v)+sin(PI*v)*.417*m.cs
     const dz=mix(z,h.z,v)-sin(PI*v)*.48
     if(!book&&!stars&&i%4===1)shard(p,dx,dy,dz,.1,v*7+m.th,m.th+3*v,c,gold,alpha)
     else mica(p,dx,dy,dz,.017+.029*m.d,1.391*k,1.731*m.cs,book?honey:c,alpha)
    }
   }
   endX=x;endY=y;endZ=z
  }
  if(!stars&&on>.047){
   const tip=origin(p,a,-k,.231,.627,2.174)
   stroke(p,h.x,h.y,h.z,k*.764,.413,-2.713,tip.x,tip.y,tip.z,.061,book?rim:gold,honey,on*1.211,book?12:2)
  }
 }
}

// 皮影, 太湖石 and 蜃楼 share one rule: their two silhouettes come
// back together. The puppet pulls sharp strings. Water goes under the
// pierced rock. A reflected skyline unwrites itself in horizontal slips.
function traces(p,a,b,g,f){
 const t=b.age,id=a.id,stage=id===33,rock=id===55
 const [dark,deep,mid,pale,rim]=p.w
 const q=clamp(b.charge),unfold=b.count>0?smooth(b.glow,.012,.55):1
 if(unfold<=0)return
 const reach=stage?b.ready?q:.151:q
 const load=b.count?f:reach
 for(let k of sides){
  const h=origin(p,a,k,.844,.824,1.691)
  const n=p.low?3:stage?9:rock?12:21
  const far=stage?2.071:1.827+.294*q
  if(stage){
   for(let j=0;j<3;j++){
    let x=(far-.24*j)*k,y=1.246+.239*sin(t*5.17+j)
    const midY=y-.431*(1-load)-.176*j
    p.curve(x,y,-1.715,k*1.296,midY,-2.218,h.x,h.y,h.z,j?.016:.021,j===1?gold:mid,.841*unfold,2,0,.821,.747,8)
   }
  }else if(rock){
   const charge=(k===b.side0?.841:.187)*unfold
   const y=.237+.17*f
   stroke(p,k*2.626,y,-2.076,k*1.769,.148,-2.781,h.x,h.y,h.z,.153,deep,ivory,charge,7)
   curl(p,k*2.61,y,-2.09,.398,.271,k,-1.731,6.533,.063,pale,charge,12,17)
  }
  for(let i=0;i<n;i++){
   let m=grain(id+g.i,2+i+k),u=cycle(t*(.787+.439*m.i)+m.j)
   const rate=unfold*(.57+.427*load)*glimmer(u,.429)
   const v=b.count?1-u:u
   let x=mix(h.x,k*far,v)+k*(.721+.457*reach)*m.cs*sin(v*PI)
   let y=mix(h.y,.159+m.l*.991,v)+(.223+.346*load)*sin(v*PI)
   let z=mix(h.z,-2.773+m.v,v)
   if(stage){
    if(i%3===0)shard(p,x,y,z,.071+load*.064,5.492*v+m.th,3.73*v,jade,honey,rate)
    else mica(p,x,y,z,.027+.014*m.j,1.747*k,1.577*m.cs,i%2?scarlet:gold,rate)
   }else if(rock){
    const bright=k===b.side0&&b.charge>.983
    if(i%3===0)vane(p,x,y,z,.049,.136,k*.496+v*2.941,m.th,bright?honey:cinnabar,ivory,rate,11,.517)
    else mica(p,x,y*.591,z,.033,k*.736,1.164-2.13*u,bright?honey:pale,rate)
   }else{
    y=.171+u*.776
    const l=.231+.48*m.d
    const x1=x-k*l,x2=x+k*l
    p.curve(x1,y,z,x,y+.037*sin(t*4.74+m.th),z-.187,x2,y+.061,z+.09,.017+.076*m.l,i%3?pale:mid,rate*.814,8,0,.047,.081,7)
    if(i%6===1)glint(p,x,y,z,.163,honey,rate,.054)
   }
  }
 }
}
export function mending(p,a,b,g){
 if(!g||p.quiet||p.n>35500||a.bot&&p.low)return
 const f=resonance(a,b)
 switch(a.id){
  case 7:case 11:wings(p,a,b,g,f);break
  case 20:case 39:case 63:brewing(p,a,b,g,f);break
  case 23:case 24:case 58:binding(p,a,b,g,f);break
  case 33:case 55:case 60:traces(p,a,b,g,f);break
 }
}

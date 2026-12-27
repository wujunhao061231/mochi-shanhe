import {smooth,mix,clamp} from '../data.js'
import {sides,ivory,honey,gold,milk,ink,cinnabar} from './paper.js'
import {glint,curl,light} from './filaments.js'
import {grain,cycle,emerge,glimmer,vane,shard,mica,stroke,origin,resonance} from './emanations.js'
const {PI,sin,cos,abs,max,min}=Math
const foam=[.68,.945,.959],flame=[1,.403,.096],peach=[1,.614,.448],rattan=[.842,.657,.338]
const scarlet=[.702,.09,.087],sage=[.579,.921,.659],reed=[.286,.793,.727]
// Keep feathers close to the growing shoulder, before an individual quill
// rolls over the slipstream. Crane down is broader and floats. Phoenix
// feathers flare to gold along the rachis; solar crow tips turn to embers.
function plumage(p,a,b,g,f){
 const t=b.age,id=a.id
 const fire=id===1,crow=id===5,white=id===10
 const [dark,deep,mid,pale,rim]=p.w
 const action=max(f,white?smooth(a.air,0,.736):a.boost?.754:.16)
 const n=p.low?7:17
 for(let k of sides){
  const shoulder=origin(p,a,k,.921,.96,1.579)
  const tint=white?milk:crow?gold:flame
  let end=shoulder.z-1.861
  const lift=.183*cos(t*4.791+k)+.714*action
  const wing=1.517+.254*action+g.rise
  if(action>.137)stroke(p,shoulder.x,shoulder.y,shoulder.z,k*(1.176+.174*action),.382+lift,-2.761,
   k*(wing+.341),.341+lift*.591,end,.133*action,white?deep:crow?mid:cinnabar,tint,.719,12)
  for(let j=0;j<n;j++){
   const m=grain(id+g.i*7+j,k+2)
   const r=cycle(t*(white?.829:crow?1.716:1.32)*(.834+.42*m.m)+m.w+g.grain)
   const alpha=glimmer(r,.481)*(.462+.526*action)
   const v=emerge(r),spin=r*(4.941+4.192*m.v)+m.th
   const x=shoulder.x+k*(v*(.391+m.i*1.311)+r*.289*sin(spin)+r*(g.slant-a.yaw*.77))
   const y=shoulder.y+(lift+.63*m.sn+.176)*sin(PI*r)+r*(m.l-.669)
   const z=shoulder.z-r*(1.164+1.137*m.w)
   if(j%3===0){
    const len=.118+.21*m.l
    const phi=k*(.28-.448*v+.374*sin(spin*.724))+(k===-1?PI:0)
    const c=white?j%2?deep:milk:crow?deep:j%2?scarlet:peach
    vane(p,x,y,z,.197*len,len,phi,spin,c,tint,alpha,11,k*.720)
    if(!p.low&&r<.677){
     const dx=cos(phi),dy=sin(phi)
     for(let d=-1;d<=1;d++){
      const h=d*.296
      let w=len*(.272-.041*d*d)*cos(spin)
      p.curve(x+dx*h*len,y+dy*h*len,z-.021,x+dx*(h+.179)*len-w*dy,y+dy*(h+.179)*len+w*dx,z-.038,
       x+dx*(h+.466)*len-w*dy,y+dy*(h+.466)*len+w*dx,z-.017,.011,tint,alpha,2,0,.837,.13,4)
     }
    }
   }else{
    mica(p,x,y,z,.015+.036*m.l,k*(1.247+.761*m.v),1.873*(1-1.938*r),j%2?tint:rim,alpha,white?milk:honey)
    if(fire&&j%7===1)glint(p,x,y,z,.208,tint,alpha,spin*.327)
   }
  }
 }
}
// 锦带踏云、驿旗换马. One broad side of a ribbon turns over to reveal
// its pigment. The short pennant tightens as the relay reaches 180 m.
function banner(p,a,b,g,f){
 const courier=a.id===46
 const [dark,deep,mid,pale,rim]=p.w
 const t=b.age,load=courier?clamp(b.charge):smooth(a.air,.01,.82)
 const kick=max(f,load)
 for(let k of sides){
  const tab=origin(p,a,k,courier?.781:.841,courier?1.067:.911,1.623)
  const n=p.low?9:20
  for(let j=0;j<(p.low?1:3);j++){
   const amp=courier?.127:.35
   const ph=5.717*t+k*g.phase+k
   for(let i=0;i<=n;i++){
    const v=i/n
    const angle=ph-6.772*v+j*.741
    const flop=sin(angle)
    const x=tab.x+k*v*(1.131+.373*flop+.427*load)
    const y=tab.y+v*(amp*sin(angle+1.027)-.419+.171*kick)+.237*load*sin(v*PI)
    const z=tab.z-v*(1.72+.387*kick)
    const width=.071*(1.388-.679*v)*(.691+kick*.367),thin=j===0?1:.143
    const tx=sin(2*angle)*width,ty=cos(2*angle)*width,tz=width*.34*flop
    const off=j===0?0:j===1?-.753:.923
    p.edge(x+tx*off,y+ty*off,z+tz*off-j*.019,tx*thin,ty*thin,tz*thin,
     j?honey:courier?scarlet:k===1?mid:rim,(.647+.311*kick)*(1-v**3),v,j?2:11,!i)
   }
  }
  for(let j=0;j<(p.low?5:16);j++){
   const d=grain(183+g.i,j+k+2),w=cycle(t*(1.867+d.j)+d.i+k*.167)
   const rate=glimmer(w)*(.418+.571*kick)
   const x=tab.x+k*w*(1.398+d.sn*.641),y=tab.y+w*(.913*d.cs-.324+f*.314),z=tab.z-2.281*w
   if(y<.061)continue
   if(j%4||!courier)mica(p,x,y,z,.023+.023*d.m,k*1.277,.931*d.cs,j%2?rim:honey,rate)
   else{
    const h=.076+.1*d.v,spin=w*6.143+d.th
    const dx=h*cos(spin),dy=h*sin(spin)
    p.edge(x-dx,y-dy,z,dy*.471,-dx*.471,cos(spin)*h*.314,ivory,rate,0,11,true)
    p.edge(x+dx,y+dy,z-.092,dy*.491,-dx*.491,sin(spin)*h*.314,gold,rate,1,11)
    p.oval(x,y,z-.063,h*.253,h*.204,cinnabar,rate,spin,.387,1,5)
   }
  }
 }
}
// Hoofprints alternate diagonally. Each strike draws a crescent, a slit
// in the heel and the splash of fresh ink at the edge of the road.
function hoof(p,a,b,g,f){
 if(a.air>.021)return
 const [dark,deep,mid,pale,rim]=p.w
 const t=b.age
 for(let k of sides){
  const h=origin(p,a,k,.912,.431,1.476)
  const phase=cycle(t*2.977+(k===1?.511:0)+g.grain)
  for(let j=0;j<2;j++){
   const v=(phase+j)/2
   const x=h.x+k*(.348+.463*v)
   const y=.061,z=h.z-2.651*v
   const alpha=glimmer(v,.437)
   p.ring(x,y,z,.203,.269,.078,deep,alpha,PI/2,.174*k,.28,4.879,7,14,true)
   p.ring(x,y+.015,z,.247,.299,.022,honey,alpha,PI/2,.174*k,.29,4.478,2,13,true)
   const n=p.low?4:9
   for(let i=0;i<n;i++){
    const m=grain(j+g.i*2,i+k+5)
    const px=x+k*(.183+.917*v)*m.l,py=.151+sin(PI*v)*(.637*m.j+.17*f)
    mica(p,px,py,z+.183*m.cs,.041,k*1.12*m.l,1.663*(.437-v),i%2?mid:gold,alpha)
   }
  }
 }
}
// The wind that fills a junk's sail raises a foaming wake; a straw
// cape in the rain sheds narrow drops when its owner returns to throttle.
function weather(p,a,b,g,f){
 const sail=a.id===17,boat=sail,channel=a.id===45
 const [dark,deep,mid,pale,rim]=p.w
 const t=b.age,load=max(sail?smooth(a.slip,.022,.7):0,b.charge||0,f)
 for(const k of sides){
  const h=origin(p,a,k,.911,boat?.515:channel?.927:.864,1.697)
  const n=p.low?6:23
  if(boat){
   const z=h.z-1.774-.458*load
   stroke(p,h.x,h.y,h.z,k*1.513,.047,h.z-.41,k*(1.946+.663*load),.117,z,
    .158+.151*load,deep,foam,.861,7)
   for(let j=0;j<2;j++){
    const ph=cycle(t*1.623+.5*j)
    const x=k*(1.44+.61*ph+.361*load),v=.12+sin(PI*ph)*(.167+.243*load)
    curl(p,x,v,-2.851-.71*ph,.243+.079*load,.143+.134*load,k,-2.177+ph,5.98,.064,j?foam:mid,glimmer(ph),7,13)
   }
  }
  for(let j=0;j<n;j++){
   const m=grain(g.i*7+a.id,1+j+k)
   const v=cycle(t*(boat?1.547:1.164)*(1+m.i*.481)+m.l)
   let x=h.x+k*(.132+.76*emerge(v)+m.sn*.537*v+.317*load)
   let z=h.z-.153-v*(1.379+.616*m.i)
   let y=boat?.132+v*(.363+m.w+load*.719)*sin(PI*v):h.y+.941*m.i*v-1.411*v*v
   if(channel){
    const phase=v*PI*1.347
    x=h.x+k*(.783+.273*sin(phase)+.411*m.cs)*(1-v)
    y=.731+.817*cos(phase*.817)*sin(PI*v)+.491*m.l
    z=h.z+.477*(1-v)
   }
   let opacity=glimmer(v,.289)*(.356+.603*load)
   if(y<.073){
    if(p.low||j%4||a.air)continue
    p.ring(x,.052,z,.158,.176,.036,foam,opacity,PI/2,0,m.th,4.887,7,8,true)
   }else{
    mica(p,x,y,z,.019+.037*m.v,(channel?-2.047:.618)*k,boat?1.981*(.861-v*1.407):.081-2.35*v,channel||j%2?foam:rim,opacity,milk)
    if(!p.low&&j%9===1)glint(p,x,y,z,.142,ivory,opacity,g.rise)
   }
  }
 }
}

// Each register releases condensation at the mouth of the corresponding
// reed. The small beat and the length of its trail share the same phase.
function breath(p,a,b,g,f){
 const t=b.age,n=p.low?4:9
 const [dark,deep,mid,pale,rim]=p.w
 for(let k of sides){
  const h=origin(p,a,k,.773,.915,1.647)
  for(let j=0;j<3;j++){
   const x=k*(1.291+.319*j),y=.873+.326*j
   const lit=!!(b.flags&(1<<j))
   if(!lit&&j>0)continue
   const d=lit?1:.357
   const strength=(.457+.539*f)*d
   const end=x+k*(.343+.091*j),height=y+.517+f*.164
   stroke(p,h.x,h.y,h.z,x,.367,-2.283,x,y,-1.743,.058,mid,honey,strength,12)
   stroke(p,x,y,-1.743,x+.304*k,y+.143,-1.88,end,height,-2.661,.097,pale,ivory,.863*strength,8)
   for(let i=0;i<n;i++){
    const l=grain(a.id+g.i+2*j,i),u=cycle(t*(1.96-.23*j)+l.w)
    const px=x+k*u*(.712+j*.117)+.113*l.cs,py=y+.619*sin(PI*u)+u*l.l*.167
    const z=-1.681-u*1.419
    if(i===0)p.ring(px,py,z,.131+.137*u,.067+.071*u,.021,gold,strength*glimmer(u),.363,.484*k,.273,5.983,2,13,true)
    else mica(p,px,py,z,.019+.023*l.v,k*1.381,1.387-2.521*u,i%2?foam:honey,strength*glimmer(u))
   }
  }
 }
}
function bellows(p,a,b,g,f){
 const t=b.age,d=clamp(b.charge),power=max(f,d*.731,b.count===3?.71:0)
 const n=p.low?9:27
 for(let k of sides){
  const h=origin(p,a,k,.731,.536,1.733)
  const hot=.451+.536*power
  const y=h.y+.071*cos(17*t)
  light(p,h.x,y,h.z,.68*power,flame,hot)
  const end=h.z-1.123-1.09*power
  for(let j=0;j<(p.low?1:3);j++){
   const flameTip=sin(32*t+2.134*j)
   const width=(.051+.109*power)*(1-.217*j)
   stroke(p,h.x,y,h.z,k*(1.464+.071*flameTip),y-.464+.233*j,-2.748,k*(1.823+.33*power+.144*flameTip),y+.181*j+.191*flameTip,end+.11*j,width,j===0?scarlet:flame,honey,hot*.861,14)
  }
  for(let j=0;j<n;j++){
   const m=grain(207+g.i,j+k+1)
   const u=cycle((1.41+1.249*m.w)*t+m.j)
   const x=h.x+k*emerge(u)*(m.i+.391+.27*power)+u*.36*sin(m.th+6*u)
   const z=h.z-(.906+.643*m.w+power*.757)*u
   const y=h.y+m.sn*.411*sin(PI*u)+u*(1.281*m.l-.031)*power
   const life=hot*glimmer(u,.369)
   if(y<.06)continue
   const hue=u<.244?milk:u<.612?honey:flame
   mica(p,x,y,z,.014+.031*m.i,2.161*k*(1-u),1.414*(m.sn+.961*u),hue,life)
   if(j%4===2&&u<.736)light(p,x,y,z,.19,flame,life*.551)
  }
 }
}
// Nine linked rings unthread in groups of three. The bright hairline
// is pulled through the last hole before the flakes move back to the car.
function unlace(p,a,b,g,f){
 const t=b.age,q=b.charge,paid=b.count*3
 const [dark,deep,mid,pale,rim]=p.w
 if(paid>=9&&f<.117)return
 for(let k of sides){
  const h=origin(p,a,k,.827,.816,1.728)
  const base=k===1?4:0
  let lastX=h.x,lastY=h.y,lastZ=h.z
  for(let j=0;j<(k===1?5:4);j++){
   const i=base+j
   const t1=clamp((.59-b.glow-(i%3)*.071)*2.271)
   if(i<paid&&(i<paid-3||t1===1))continue
   const z=-1.844+.131*cos(3*t+j),x=k*(1.067+j*.317),y=.552+.206*j+.123*sin(t*2.44+j+g.phase)
   const pull=i<paid?emerge(t1):0
   const ex=mix(x,h.x,pull),ey=mix(y,h.y,pull)+.517*sin(PI*pull)
   const inside=(i-paid)/3<q
   stroke(p,lastX,lastY,lastZ,mix(lastX,ex,.51),y-.31,z-.53,ex,ey,z-.06,.037,
    inside?gold:mid,ivory,.779,2)
   lastX=ex;lastY=ey;lastZ=z-.052
   if(i<paid||inside){
    for(let l=0;l<(p.low?2:7);l++){
     const d=grain(i+g.i,l)
     let a=2*PI*cycle(t+q+d.l)
     mica(p,ex+(.275-.17*pull)*cos(a),ey+.294*sin(a),z-.171,.031,-sin(a),cos(a),l%3?honey:pale,.921)
    }
    glint(p,ex,ey,z-.073,.184+.113*f,honey,.726)
   }
  }
 }
}
function azimuth(p,a,b,g,f){
 if(b.count>=3&&f<.09)return
 const turning=b.side0
 const [dark,deep,mid,pale,rim]=p.w
 const t=b.age
 for(let k of sides){
  const h=origin(p,a,k,.634,.729,1.686)
  const focus=turning===k||!turning
  const shift=focus?.68+f*.31:.198
  const q=focus?b.charge:0
  const radius=1.321+.577*q
  for(let i=0;i<(p.low?5:14);i++){
   const phase=cycle(i/14+t*.304+.293*g.grain)
   const th=phase*PI
   const tx=k*radius*sin(th)
   const y=.231+.393*q+.36*sin(th*2)*q
   const tz=-2.597*cos(th)
   if(phase<.176||phase>.79)continue
   const ignite=focus&&abs(phase-.51)<.12
   mica(p,tx,y,tz,.031+.02*q,k*cos(th)*2.313,sin(th)*.924,ignite?honey:k>0?rim:mid,shift)
   if(i%3===0){
    const len=.184+.037*q
    p.curve(tx,y,tz,tx*(1+len*.61),y+.114,tz*1.094,tx*(1+len),y+.166,tz*1.187,.023,gold,shift,2,2,1,.571,5)
   }
  }
  if(focus){
   stroke(p,h.x,h.y,h.z,1.677*k,.154,-3.163,radius*k,.31,.634,.127,deep,gold,.863,12)
   glint(p,k*radius,.481,.347,.281+.327*q,honey,.493+.476*q)
  }
 }
}
function verdure(p,a,b,g,f){
 const t=b.age,paid=b.count>0,seed=b.triggered,flash=max(f,b.charge*.748)
 if(paid&&b.glow<=0)return
 const [dark,deep,mid,pale,rim]=p.w
 for(let k of sides){
  const h=origin(p,a,k,.883,.78,1.817)
  const n=p.low?7:21
  const cx=k*(1.317+.336*seed),cy=.671+.346*flash
  for(let j=0;j<n;j++){
   const m=grain(139+g.i,j+(k+1)*21)
   const u=cycle(t*(.726+.487*m.d)+m.l)
   const breath=sin(PI*u),v=paid||seed?1-u:u
   const dx=sin(u*3.738+m.th),dy=cos(u*3.738+m.th)
   const x=mix(h.x,cx+k*(m.cs*.711+.374),v)+k*.324*breath*dx
   const y=mix(h.y,cy+.764*dy,v)+.584*breath
   const z=mix(h.z,-2.54-.761*m.sn,v)
   const strength=(.581+.399*flash)*glimmer(u,.438)
   if(j%4===1)vane(p,x,y,z,.074,.171,dx*2.774,t+m.th,seed?sage:peach,honey,strength,11,.317)
   else mica(p,x,y,z,.017+.037*m.i,k*1.314*dx,.739*dy,j%2?gold:paid?sage:rim,strength)
  }
  if(seed||paid)stroke(p,cx+k*.711,cy+.33,-2.55,k*1.161,.081,-3.121,h.x,h.y,h.z,.086,paid?sage:mid,honey,flash,14)
 }
}
export function streamers(p,a,b,g){
 if(!g||p.quiet||p.n>35500||a.bot&&p.low)return
 const f=resonance(a,b)
 switch(a.id){
  case 1:case 5:case 10:plumage(p,a,b,g,f);break
  case 3:case 46:banner(p,a,b,g,f);break
  case 8:hoof(p,a,b,g,f);break
  case 17:case 26:case 45:weather(p,a,b,g,f);break
  case 34:breath(p,a,b,g,f);break
  case 47:bellows(p,a,b,g,f);break
  case 49:unlace(p,a,b,g,f);break
  case 59:azimuth(p,a,b,g,f);break
  case 61:verdure(p,a,b,g,f);break
 }
}

import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {goose,northern,spunHare,mint,tide,night,crest} from './flightBeasts.js'
const {PI,sin,cos,max,min,abs,sqrt}=Math
const tau=PI*2,flat=PI*.5
import {psalm,aperture} from './scorebook.js'
const amber=[.968,.477,.091],red=[.84,.176,.092],paleblue=[.659,.929,.989],turquoise=[.141,.796,.807],ultramarine=[.146,.367,.729]
const paints=[turquoise,red,ultramarine]
// Two rows of wire fillets. Glaze floods only the cells earned, from
// their bases to their tips. Finish with a brief copper-coloured firing.
function fillCell(p,x,y,z,r,th,colour,f,lit){
 const c=cos(th),s=sin(th),n=p.low?4:9
 for(let row=0;row<(p.low?2:4);row++){
  if(row===1&&f<.004)continue
  for(let i=0;i<=n;i++){
   let u=i/n*(row===1?f:1),v=1-u,h=v*u*4,dx=u*r
   const a=x+c*dx+.078*r*s*h,b=y+s*dx-.078*r*c*h
   const w=(.151+.079*u)*r*(h**.737)+.004
   const hw=row===0?w+.02:row===1?w:.017*r
   const shift=row<2?0:row===2?w:-w
   p.edge(a-s*shift,b+c*shift,z-.026*row+u*.108,-hw*s,hw*c,-.018*h,
    row===0?p.w[0]:row===1?colour:row===2?honey:gold,row===0?.891:.987,u,row===0?0:row===1?7:2,!i)
  }
 }
 if(!p.low&&f>.29)glint(p,x+c*r*f,y+s*r*f,z-.083,.074+.113*lit,honey,.671+.301*lit,th)
}
export function enamel(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al,fire=b.fired?t-b.tempered:0,heat=b.fired?1-smooth(fire,.064,.812):0
 if(b.fired&&heat<.02)return
 const q=b.count
 const phi=p.pose?.phase||0
 p.fold=0;p.pose=null
 for(let k of sides){
  const h=origin(p,a,k,.694,.976,1.799)
  const u=emerge(t/.61)*(b.fired?heat:1)
  const X=h.x+k*.993*u,Y=h.y-.161*u+.095*sin(3.46*t+k),Z=h.z-.379
  const R=.381+.581*u
  p.al=old*(b.fired?heat:1)
  light(p,X,Y,Z,1.17*R,heat>.38?amber:mid,.42+.313*heat)
  stroke(p,h.x,h.y,h.z,k*1.223,.149,Z-.782,X,Y,Z,.11,deep,gold,.897,11)
  curl(p,X,Y,Z-.087,.245,.227,k,.013,6.981,.064,gold,.958,6,15)
  for(let j=0;j<(p.low?6:9);j++){
   const g=j%3,tone=paints[g],w=.875+.105*cos(j*2.094+phi)
   const th=j*tau/(p.low?6:9)+k*(phi*.218+.173*sin(t*1.93)+heat*1.581)
   const x=X+.119*cos(th),y=Y+.119*sin(th)
   const f=q>g+1?1:g>=q?0:smooth(t-b.tinted,0,.482)
   fillCell(p,x,y,Z-.031*(j%3),R*w,th,tone,f,heat+.481*sin(th+t))
  }
  glint(p,X,Y,Z-.117,.224+.379*heat,pale,.879,.163*k)
  const brighten=max(1-smooth(t-b.tinted,.041,.537),heat)
  const size=p.low?6:23
  for(let j=0;j<size;j++){
   const g=grain(221+k,j),f=cycle(t*(.73+.726*g.l)+g.d),angle=f*3.31*k+g.th
   const w=(b.fired?.883+1.261*f:1.39-.461*f)*R
   const c=j%4?paints[(j+q)%3]:gold
   shard(p,X+w*cos(angle),Y+.769*w*sin(angle)+f*.161,Z-f*.683,.037+.061*g.j,angle,g.th+3.576*f,heat>.417?amber:c,honey,glimmer(f)*(.357+.641*brighten))
  }
 }
 p.al=old
}
// Stern drum and two banks of sweeps. Both musical cues and water
// entry share the same clock. An early or late stroke gets no crest.
export function oars(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const j=b.j||0,dt=j<3?psalm(70,j)-t:4
 const tap=b.strikeAt==null?4:t-b.strikeAt,chain=b.chain||0
 const wash=1-smooth(tap,.139,.839+.125*chain),prepare=1-smooth(abs(dt),.077,.69)
 const ready=1-smooth(abs(dt),.131,aperture(70))
 const seed=p.pose?.phase||0
 p.pose=null;p.fold=0
 if(b.fired&&wash<.017)return
 const u=clamp(tap/.612),splash=sin(u*PI),steady=clamp(t/.69)
 const head=p.socket(a,0,1.301,1.881,0)
 if(!p.visor){
  const z=head.z-.034
  glint(p,head.x,head.y,z,.161+.46*wash+.139*ready,honey,.797+.193*prepare)
  if(prepare>.041||wash>.07){
   const r=.34+.327*(1-prepare)+wash*u*.749
   p.ring(head.x,head.y,z,r,r,.057,gold,.436+.559*max(wash,prepare),.312,0,t*2.036,5.89,14,24,true)
   p.ring(head.x,head.y,z-.049,.353,.357,.019,ivory,.977,.317,0,t*1.67,5.729,2,23,true)
  }
 }
 for(let k of sides){
  const h=origin(p,a,k,1.063,.417,.429)
  const r=.973+.156*chain*wash
  const y=.249+.271*prepare+.167*wash
  stroke(p,h.x,h.y,h.z,k*(1.253+.173*prepare),y,-2.487,k*(1.773+.643*splash),.087,-3.913,.284,tide,crest,.78,7)
  stroke(p,k*.779,.189,1.441,k*(1.464+.132*prepare),.073,-1.391,k*(1.584+.738*splash),.089,-4.676,.174,deep,gold,.71,12)
  for(let i=0;i<4;i++){
   const core=origin(p,a,k,1.079,.351,(i-1.5)*.287)
   const on=clamp((tap-.037*i)*1.984)
   const x=k*(1.643+.103*i+.344*prepare+.371*wash*sin(PI*on))
   const z=.981-.886*i-1.311*on*wash
   const Y=.293+.484*prepare-.131*wash+.053*sin(6.13*t+.8*i)
   p.path([[core.x,core.y,core.z,.021],[x*.91,Y+.052,z+.259,.046],[x,Y,z,.096],[x+k*.076,Y-.038,z-.137,.012]],i%2?mid:rim,.826,11)
   p.ring(x,.089,z,.411+.365*wash,.746+.527*wash,.071,crest,.58+.34*wash,flat,.066*k,4.131+k*.64,3.69,7,13,true)
   if(!p.low&&wash>.072){
    stroke(p,x,Y,z,x+k*.541,.714*wash,z-.876,x+k*.824,.181,z-1.313,.127,mint,crest,.887*wash,7)
    glint(p,x+.173*k,Y+.043,z-.264,.337,honey,wash,.41*k)
   }
  }
  // The dragon whiskers trail out of the two long wave crests.
  const x=k*(1.477+.731*splash+.174*wash),z=-2.516+.81*k*wash
  for(let i=0;i<(p.low?1:3);i++){
   const y=.777+.189*i+.061*cos(t*6.37+i)
   const q=max(prepare,1-smooth(t,.041,.621),wash)
   stroke(p,h.x,h.y,h.z,k*(1.722+.71*wash),.031,-3.016,x+.319*k*i,y,z,.243-.067*i,i===0?deep:i===1?mint:red,i%2?ivory:honey,q,14)
   curl(p,x+.317*k*i+.199*k,y+.147,z,.337,.209,k,4.199,6.17,.046,i===0?mid:gold,q,2,14)
  }
  for(let i=0;i<(p.low?6:34);i++){
   const g=grain(192+k,i),v=cycle(t*(1.43+.62*g.i)+g.m+seed)
   const dx=k*(1.081+v*(.58+1.368*g.l+wash*.793)),dy=.129+sin(v*PI)*(.281+.411*g.w+wash*(g.d+.671))*r
   const dz=-3.481*v+.973*g.cs
   mica(p,dx,dy,dz,.022+.039*g.i,1.73*k,2.461-5.325*v,i%3?mint:tide,glimmer(v)*(.383+.613*max(wash,ready)),milk)
  }
 }
}
export function clepsydra(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al,spill=t-(b.spilledAt??-12),release=t-(b.flowAt??-12)
 const pour=1-smooth(release,.127,1.179),loss=1-smooth(spill,.038,.617)
 if(b.fired&&pour<.017)return
 const n=b.fired?b.stored:b.count
 const v=b.fired?n*pour:b.water
 const phase=p.pose?.phase||0
 p.pose=null;p.fold=0
 if(b.fired)p.al*=pour
 // Three levels, three physical bowls; the spent measure leaves a gap.
 for(let j=0;j<3;j++){
  const x=.465*(j-1),y=1.604-.249*j,z=1.259+.271*j
  const socket=p.socket(a,x,y,z,j)
  const amount=clamp(v-j),full=n>j
  if(!p.visor){
   const dribble=cycle(t/1.586-j*.027+3)
   if(n===j&&!b.fired){
    droplet(p,socket.x,socket.y+.81*(1-dribble**2),socket.z-.134,.092+.036*dribble,0,1.26,paleblue,.961)
   }
   p.ring(socket.x,socket.y+.011,socket.z,.239,.218,.021+.012*amount,full?honey:mint,.974,flat-.066,0,2.126*t,tau*max(.039,amount),2,17)
   if(full)glint(p,socket.x,socket.y+.063,socket.z-.193,.216,honey,.931,.136)
  }
 }
 for(let k of sides){
  const core=origin(p,a,k,.465,1.406-.257*k,1.531+.264*k)
  const x=k*(1.584+.32*pour),z=-2.231
  const r=.281+v*.318
  stroke(p,core.x,core.y,core.z,k*1.317,1.448+.41*k,z,x,.266,z,.114+.229*pour,tide,crest,.861,7)
  for(let i=0;i<3;i++){
   const f=clamp(v-i)
   if(!f&&i>n)continue
   const y=.316+i*.459
   const X=x+k*(.047*i+.216*sin(i*1.329+t*2))
   p.ring(X,y,z,.327,.393,.037,rim,.81,1.132,k*.128,.264*i,5.99,6,16,true)
   if(f>.006){
    p.oval(X,y+.014,z,.296,.321*f,mint,.93,.073,1.168,7,12)
    p.ring(X,y+.024,z,.327,.343,.052,ivory,.926,1.12,.068,t*3.1,tau*f,2,13,true)
    glint(p,X+.187*k,y+.07,z-.174,.117+.113*f,ivory,.892,.36*k)
   }
  }
  if(r>.312){
   const lift=.378+.677*v
   stroke(p,x,.227,z,x+.664*k,.938,z-.827,x+.39*k,lift,z-.261,.087+.174*pour,deep,crest,.82,7)
   curl(p,x+.413*k,lift+.072,z-.272,.213,.265,k,-.113,6.1,.062,gold,.881,6,13)
  }
  for(let i=0;i<(p.low?5:19);i++){
   const g=grain(128+k,i),u=cycle(t*(1.023+.37*g.l)+g.w+phase)
   const Y=.168+r*1.31*u+.632*sin(PI*u)*g.l
   const h=max(pour,loss),amt=loss>.02?1-u:u
   const X=x+k*(.619*g.sn+.8*h*u)
   mica(p,X,loss>.02?Y*(1-u):Y,z-.571*u-1.41*pour*g.v,.022+.031*g.d,g.sn,loss>.02?-3.417:1.71,i%3?mint:honey,glimmer(u)*(.61+.31*h),ivory)
  }
 }
 p.al=old
}
// The moving end is tied to the actual pouring tip. Its direction
// hints which side can be woven next, without an arrow over the track.
export function caramel(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const age=t-b.stamp,flight=1-smooth(age,.178,.813)
 const dir=b.fired?-b.side0:b.side0,seed=p.pose?.phase||0
 p.pose=null;p.fold=0
 if(b.fired&&age>.813)return
 for(let k of sides){
  const h=origin(p,a,k,1.055,1.059,2.387),active=k===-dir&&!b.fired
  const w=active?b.charge:flight
  const r=.271+.221*w
  const f=emerge(min(age*1.461,1)),off=.149*sin(5.23*t+k)
  const x=k*(1.407+.397*f+.191*w),y=.954+.263*w+off,z=-2.523
  const amp=.27+.724*max(w,active?.471:0)
  stroke(p,h.x,h.y,h.z,k*1.598,.071,z-.184,x,y,z,.067+.071*w,mid,honey,amp,7)
  curl(p,x+k*r,y,z-.01,r,r*1.144,k,3.067,8.164,.064,rim,amp,7,18)
  curl(p,x+k*r,y+.017,z-.036,r*.939,r*1.144,k,3.067,7.638,.019,ivory,amp,2,18)
  if(w>.042)glint(p,x+k*r,y,z-.061,.147+.219*w,honey,amp,.417*k)
  if(k===dir&&flight>.051&&!p.low){
   const v=f*.91
   spunHare(p,k*(.487+f*1.283),.897+sin(PI*v)*.631,-1.949-f*1.407,-k,.647,v,flight)
  }
  for(let j=0;j<(p.low?6:15);j++){
   const g=grain(255+k,j),u=cycle(t*(.933+.317*g.l)+g.d+seed)
   const X=x+k*(u*.619+.529*g.sn),Y=.172+y*(1-u*u)+u*g.l*.277
   droplet(p,X,Y,z-.781*u,.031+.051*g.w,u*k*.353,1.274,j%3?amber:gold,glimmer(u)*amp,honey)
  }
 }
}
export function sugarLine(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,k=m.side,X=m.w,Y=.497+.081*sin(3.497*t)
 // Each landing on the candy strand bends it down and sends a ripple out.
 // Tuck into the glint at the end before changing the direction of the hop.
 const travel=t*.764+(p.inkTail?.grain||0)
 const jump=cycle(travel),dir=Math.floor(travel)%2?k:-k
 const extent=min(1.094,X*.707)
 const s=-extent*dir*cos(PI*jump)
 const rise=sin(PI*jump),lift=smooth(rise,0,.313),settle=1-lift
 const spin=dir*(.523+.477*lift)
 for(let a of sides){
  const x=a*X
  p.curve(x,.094,-m.len,x*.843,.157,-.177,x,.091,m.len,.122,mid,.824,14,1)
  p.curve(x*.84,.119,-m.len*.819,x*.914,.121,.379,x,.092,m.len,.034,honey,.97,2,1)
  curl(p,x,.361,0,.248,.284,a,1.281,8.29,.068,rim,.996,7,14)
  p.path([[x,.184,0,.037],[x,Y+.176,0,.056]],mid,.984,7)
  glint(p,x,Y+.161,-.04,.311,honey,.853,.186*k)
 }
 const n=p.low?12:23
 for(let j=0;j<(p.low?2:4);j++)for(let i=0;i<=n;i++){
  const u=i/n,v=2*u-1,q=1-v*v
  const wave=settle*max(0,1-5.637*abs(v-s/X))
  const dx=X*v,dy=Y+.192-.364*q+q*(.144*sin(t*5+v*4+j)+j*.047)-.161*wave
  p.edge(dx,dy,j*.071+.313*cos(PI*v)*q,0,j%2?.023:.074,0,j%2?ivory:mid,.968,u,j%2?2:7,!i)
 }
 if(settle>.015){
  glint(p,s,.834,-.14,.361+.326*settle,honey,settle,.98*t)
  for(let j=0;j<5;j++){
   const a=j*1.283+t*.638
   const d=.254+.137*lift
   droplet(p,s+.503*cos(a),.579+abs(sin(a))*d,-.27,.057,.182,1.179,amber,settle,honey)
  }
 }
 spunHare(p,s,.608+.942*rise,.317*rise-.237,spin,.556+.225*lift,jump,.28+.72*lift)
 for(let i=0;i<(p.low?4:13);i++){
  const g=grain(112,i),u=cycle(t*.716+g.l)
  const x=(2*u-1)*X*k
  mica(p,x,Y+.163-.191*sin(PI*u)+.264*g.sn,-.34*g.v,.022+.034*g.m,1.47*k,.32,amber,glimmer(u),honey)
 }
}
export function petalsOfLight(p,x,y,z,r,angle,c,amp){
 const n=p.low?24:64
 for(let j=0;j<(p.low?1:3);j++){
  for(let i=0;i<=n;i++){
   const th=i/n*tau,ct=cos(th+angle),st=sin(th+angle)
   const R=r*(.827+.173*sqrt(.501+.499*cos(th*8))-.047*j)
   const w=r*(j===0?.052:.019)
   p.edge(x+R*ct,y+.904*R*st,z+.364*R*st-.039*j,w*ct,w*st,.37*w*st,j===0?c:j===1?honey:mint,amp,i/n*4,j===0?6:2,!i)
  }
 }
}
export function mirror(p,a,b,t){
 if(!b.coating)return
 const [dark,deep,mid,pale,rim]=p.w
 const flash=b.reflect>t?1:0,phase=b.raised?clamp((t-b.stamp)/.381):0
 const turn=t*.097+.244*phase
 const bright=.616+.381*cos(2.241*t)
 p.pose=null;p.fold=0
 const center=p.socket(a,0,1.491,1.643,1),X=center.x,Y=center.y,Z=center.z
 const size=.677+.233*emerge(t*2.964)+flash*phase*.548
 if(!p.visor){
  petalsOfLight(p,X,Y,Z,size,turn,rim,.916)
  p.ring(X,Y,Z-.084,.482,.496,.019,mint,.889,.568,0,t*3.34,tau*.83,2,21,true)
  if(flash)light(p,X,Y,Z-.137,1.497,ivory,.631)
  const dx=.389*cos(2.962*t)
  glint(p,X+dx,Y+.136+dx*.361,Z-.183,.27+.228*bright+.46*flash,honey,.924,.43)
 }
 for(let k of sides){
  const o=origin(p,a,k,.317,1.449,1.624)
  const facing=k===a.evasive||!a.omen
  const x=k*(1.771+.287*flash+.148*sin(t*2.631))
  const y=1.317+.316*cos(2.13*t+k),z=-1.79
  p.curve(o.x,o.y,o.z,k*1.41,.215,-2.717,x,y,z,.123+.146*flash,mid,.876,10)
  p.curve(o.x,o.y,o.z-.071,k*1.327,.167,-2.822,x,y,z-.076,.027,gold,.881,2)
  if(flash||facing){
   const r=.41+.166*flash+.178*bright
   p.ring(x,y,z,r,r,.056,mint,.826,.327*k,.182*k,turn-.424*k,4.877,10,16,true)
   if(flash)petalsOfLight(p,x,y,z,.61,turn+k*phase,gold,.951)
   glint(p,x+k*r*.819,y+.107,z-.13,.242+.351*flash,honey,.943,.04)
  }
  for(let j=0;j<(p.low?4:15);j++){
   const g=grain(213+k,j),u=cycle(g.w+t*(.71+.412*g.j)),th=t*.827+g.th
   const r=1.118+u*.986+.517*flash
   shard(p,k*(.812+r*abs(cos(th))),.367+sin(u*PI)*r,-1.672-.831*g.d,.051+.117*g.l,th,8.17*u,j%3?mint:gold,milk,glimmer(u)*(.614+.373*flash))
  }
 }
}

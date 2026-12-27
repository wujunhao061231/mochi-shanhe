import {TAU} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {gold,honey,ivory,milk,ink,sides,cinnabar,smalt} from './paper.js'
import {light,glint,rise,envelope,curl,droplet,sparkDust} from './filaments.js'
import {slip,bud,tassel,petal,sprig} from './ornament.js'
const {PI,sin,cos,abs,sqrt,max,min}=Math
const blush=[.961,.587,.727],jade=[.519,.849,.716],jasper=[.19,.608,.567],plum=[.669,.209,.347]
const yellow=[1,.826,.338],sun=[1,.497,.184],charcoal=[.106,.154,.186],celadon=[.867,.962,.875]
const floor=PI*.5

// 青丘. A complete fan contains 4 + 1 + 4 tails. Pressure travels from
// the root to the tip. Pull each strand off at a different point so the
// outer contour reads as a split brush rather than a row of triangles.
export function tail(p,x,y,z,cx,cy,cz,tx,ty,tz,ex,ey,ez,r,side,lit,shadow=false){
 const [dark,deep,mid,pale,rim]=p.w
 const n=p.low?7:shadow?10:14,layers=p.low?2:shadow?3:5
 for(let j=0;j<layers;j++){
  const accent=j>=2,length=j===3?.937:j===4?.88:1
  const off=j===2?.311:j===3?-.546:j===4?.726:0
  const m=j===4?.04:j===3?.117:j===2?.173:j?.817:1
  for(let i=0;i<=n;i++){
   const u=i/n*length,v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u
   let px=x*a+cx*b+tx*c+ex*d
   let py=y*a+cy*b+ty*c+ey*d
   let pz=z*a+cz*b+tz*c+ez*d-.017*j
   let dx=(cx-x)*v*v+2*(tx-cx)*u*v+(ex-tx)*u*u
   let dy=(cy-y)*v*v+2*(ty-cy)*u*v+(ey-ty)*u*u
   let g=r*(.071*v+sin(PI*u)*(.616+.682*u))/sqrt(dx*dx+dy*dy+.00001)
   let nx=-side*dy*g,ny=side*dx*g
   let colour=j===0?u<.37?dark:deep:j===1?u<.21?mid:u<.661?lit?pale:blush:u<.897?mid:plum:j===2?u<.31?rim:ivory:j===3?mid:honey
   p.edge(px+nx*off,py+ny*off,pz,nx*m,ny*m,0,colour,(j?.976:.847)*(1-smooth(u,.884,1)),u*1.678,
    accent?2:j===0?0:11,i===0)
  }
 }
}
export function fox(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim]=p.w
 const pulse=smooth(b.glow||0,0,.591)
 const after=b.fired?1-pulse:0
 if(after>.998)return
 const old=p.al
 const wide=.708+.188*a.drift+.189*pulse+.041*b.count
 const slide=clamp(a.slideDir||a.steer||0,-1,1)*a.drift
 const grain=p.pose?.phase||0
 const fan=rise(t,0,.39)
 p.al=old*(1-after*.849)
 for(let j=0;j<9;j++){
  const k=j%2?-1:1
  const i=j===0?0:(j+1)>>1,v=i*.25
  const phase=t*4.448-1.316*i+.651*k+grain
  const lean=-slide*.419+.118*sin(phase)
  const delay=i*.031+(k===p.pose?.k?.041:0)
  const open=rise(t,delay,.314)
  const x0=i?k*(.661+.051*i):0,y0=i?.538:1.021,z0=-1.651+.093*i
  const x1=i?k*(.891+1.867*v*wide)*open:.273*cos(phase)
  const y1=.32+.293*(1-v)+.117*sin(phase)
  const x2=i?k*(.84+(1.913*v+.131*sin(phase))*wide+lean*.431):.331*sin(phase)
  const y2=1.439+.315*(1-v)+.178*cos(phase)
  const ex=i?k*(.737+(2.273*v+.148*cos(phase))*wide)+lean:.274*cos(phase-.62)
  const ey=1.338+(.729-.896*v)*open+.251*sin(phase+.613)+pulse*.146
  const ez=-1.846-.846*v+.371*cos(phase+1.133)-after*2.453
  const x=mix(x0,ex,open),y=mix(y0,ey,open),z=mix(z0,ez,open)
  tail(p,x0,y0,z0,x1,y1,-2.637,x2+.238*k,y2,-2.288+.264*v,x,y,z,
   (.266+.033*sin(phase))*(.34+.66*fan),k,i===0||i%2===0||b.count>0)
  if(!p.low&&i!==0){
   const u=(t*1.237+j*.471+.093*grain)%1
   light(p,x,y,z,.491,blush,.359*sin(PI*u))
   if(i<=b.count+1)glint(p,x+.151*k*u,y+.238*u,z-.332*u,.126+.096*u,honey,sin(PI*u),-.617*k)
  }
 }
 if(b.fired)for(let k of sides)for(let i=0;i<(p.low?4:12);i++){
  const f=clamp(after*1.26-.021*i)
  if(f<=0||f>=1)continue
  const x=k*(.783+.11*i+f*.84),y=.491+sin(i*2.39+grain)*.441+1.338*sin(f*PI)
  petal(p,x,y,-2.089-2.19*f,.211*(1-f*.416),k*(f*4.291+i),i%3?mid:honey,4,1.167)
 }
 p.al=old
}
export function foxPrint(p,m,t,d){
 const [dark,deep,mid,pale,rim]=p.w
 const w=m.w,age=rise(t,0,.159)
 const phase=p.inkTail?.phase||0
 p.oval(0,.078,0,w,w*.761,deep,.841,0,floor,0,13)
 p.ring(0,.116,0,w,w*.991,.058,mid,.963,floor,0,phase+t*.981,5.991,7,23,true)
 if(!p.low)p.ring(0,.139,0,w*.967,w*.951,.018,gold,.943,floor,0,-phase-t*.788,4.641,2,17,true)
 for(let i=-2;i<=2;i++){
  const k=i<0?-1:1,f=abs(i)*.5,theta=phase+2.144*t+i*1.441
  const x=w*(i*.357+.093*cos(theta)),y=(2.121-.841*f+.128*sin(theta))*age
  tail(p,k*.128,.177,.391,k*.711*f,.323,.703,x+.228*sin(theta),.647*y,.486,x,y,.09,.236,k,i%2===0,true)
 }
 for(let k of sides){
  p.path([[0,.301,-.143,.073],[k*.343,.716,-.116,.371],[k*.633,1.381,-.083,.014]],pale,.978,11)
  p.path([[k*.252,.863,-.178,.034],[k*.479,1.018,-.137,.118],[k*.594,1.323,-.148,.016]],mid,.979,7)
  p.curve(k*.082,.548,-.197,k*.281,.526,-.218,k*.478,.757,-.219,.056,deep,.991,1,0,.473,.094,6)
  p.oval(k*.311,.601,-.227,.032,.049,rim,.996,k*.156,.21,2,5)
 }
 p.oval(0,.316,-.221,.082,.039,dark,.964,0,0,1,6)
}

// 玄甲. Each plate is made of six hand-coloured scutes around an umbo.
// The snake crosses a plate only while that charge really remains.
function scute(p,x,y,z,k,r,tilt,t,heat,spin){
 const [dark,deep,mid,pale,rim]=p.w
 const turn=tilt+PI/6
 const ct=cos(spin),st=sin(spin)
 for(let i=0;i<6;i++){
  const a=i*TAU/6+turn,b=a+TAU/6
  const u=(cos(a)+cos(b))*.5,v=(sin(a)+sin(b))*.5
  const dx=(cos(a)-cos(b))*.5*r,dy=(sin(a)-sin(b))*.5*r
  for(let j=0;j<5;j++){
   const f=j===0?.013:j===1?.395:j===2?.484:j===3?.863:1
   const h=(1-f*f)*r*.381,rad=r*u*f
   const c=j===2?dark:j===4?deep:(i===1||i===2)?mid:i===0||i===3?deep:dark
   p.edge(x+rad*ct,y+v*f*r,z+rad*st-h,dx*f*ct,dy*f,dx*f*st,c,.975,f,6,j===0)
  }
  if(!p.low){
   const rr=.86*r,c=cos(a)*rr
   p.path([[x+c*.32*ct,y+sin(a)*rr*.32,z+.32*c*st-.343*r,.02],[x+c*.63*ct,y+sin(a)*rr*.63,z+.63*c*st-.26*r,.014],
    [x+c*ct,y+sin(a)*rr,z+c*st-.118*r,.019]],i%2?rim:jade,.812,2)
  }
 }
 for(let j=0;j<3;j++){
  const radius=r*(j===0?1:j===1?.907:.372),w=j===0?.049:j===1?.015:.03
  for(let i=0;i<=6;i++){
   let g=turn+i*PI/3,u=cos(g),v=sin(g)
   const dx=radius*u
   p.edge(x+dx*ct,y+v*radius,z+st*dx-(j===2?.362:.078)*r,
    w*u*ct,w*v,w*u*st,j===2?rim:j?jade:dark,.964,i*.313,6,!i)
  }
 }
 const dy=y+r*.071
 p.oval(x,dy,z-r*.356,r*.197*abs(ct),r*.197,rim,.863,0,.179,7,8)
 glint(p,x,dy,z-r*.416,.136+.286*heat,honey,.49+.451*heat,.368*k)
}
function snake(p,k,x,y,z,r,t){
 const [dark,deep,mid,pale,rim]=p.w
 const n=p.low?9:19,ph=t*1.412
 let ex,ey,ez
 for(let j=0;j<(p.low?1:3);j++){
  let offset=j===2?-.012:0
  for(let i=0;i<=n;i++){
   const u=i/n,v=.26+u*4.789+.37*sin(ph),q=.966+.19*sin(u*9.279+ph*2)
   const cx=r*q*k*cos(v),cy=r*q*sin(v)
   ex=x+cx;ey=y+cy;ez=z-.071+.227*cos(v*1.316)
   let w=(j===0?.072:j===1?.05:.013)*(.124+.876*u)
   p.edge(ex+offset,ey-offset,ez-.021*j,w*cos(v),w*k*sin(v),.14*w,j===0?dark:j===1?mid:pale,.988,u*1.676,j<2?7:2,!i)
  }
 }
 p.oval(ex,ey,ez-.086,.133,.084,mid,.963,k*.653,.119,7,8)
 p.oval(ex+.043*k,ey+.027,ez-.134,.024,.021,honey,.99,0,0,2,5)
}
export function shell(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al
 const manual=b.fired,age=manual?.59-(b.glow||0):.64-(b.glow||0)
 for(let j=0;j<3;j++){
  const k=j===0?-1:1,centre=j===2
  const spent=j>=b.count,depart=manual?j<b.stored:spent&&j===b.count
  const lag=manual?.068*(centre?2:j):0
  if(spent&&(!depart||age>.587))continue
  const u=spent?rise(age,lag,.469):0
  const pulse=spent?1-smooth(age,.193,.564):.06+.19*sin(t*2.109+j)**2
  const growth=rise(t,j*.044,.263),rad=(centre?.464:.617)*(.31+.689*growth)
  const x0=centre?0:k*(1.293+.311*growth)
  const x=x0+u*(centre?.117:k)*(manual?1.316:.593)
  const y=(centre?.506:.856+.044*sin(t*4.14+k))+u*(centre?-.149:.746)
  const z=(centre?-2.453:-1.671)-u*(centre?1.631:1.268)
  const spin=(centre?.17:k*.377)+u*k*1.86
  p.al=old*(1-.389*u)*(spent?1-smooth(age,.198,.565):1)
  scute(p,x,y,z,k,rad,(centre?0:-k*.189)+u*1.116,t,pulse,spin)
  if(!spent&&!centre)snake(p,k,x,y,z,rad,t)
  if(spent){
   light(p,x,y,z-.217,rad*1.913,jade,pulse*.593)
   if(!centre)p.curve(x0,.657,-1.844,x-.259*k,y+.043,z+.54,x,y,z,.136,mid,.861,7,0,.019,.433)
   for(let i=0;i<(p.low?4:10);i++){
    const angle=2.3999*i+k
    const r=rad*(.715+u*(.529+.633*cos(angle*.57)**2)),d=.074*(1.2-u*.58)
    p.oval(x+r*cos(angle),y+r*sin(angle)*.745,z-.21*u,d,d*1.781,i%3?pale:gold,.918,angle,angle*u,6,4)
   }
  }
 }
 p.al=old
}

// Five irregular mineral fragments. Each follows the same repaired seam
// for the last instant of its descent and seals the seam with gold.
const minerals=[jasper,[.851,.247,.181],yellow,celadon,charcoal]
const gleams=[jade,[1,.642,.453],ivory,milk,[.378,.555,.633]]
function mineral(p,x,y,z,r,turn,index,l){
 const tint=minerals[index],shine=gleams[index]
 for(let j=0;j<7;j++){
  const a=turn+j*TAU/7,b=turn+(j+1)*TAU/7
  const d=r*(.864+.139*sin(j*2.731+index)),e=r*(.864+.139*sin((j+1)%7*2.731+index))
  const ax=d*cos(a),ay=d*sin(a)*.86,bx=e*cos(b),by=e*sin(b)*.86
  const h=(ax+bx)*.5,v=(ay+by)*.5,f=(bx-ax)*.5,g=(by-ay)*.5
  p.edge(x-.126*r,y+.089*r,z-r*.576,0,0,0,tint,.99,0,7,true)
  p.edge(x+h*.691,y+v*.693,z-r*.351,f*.711,g*.711,0,v>r*.19?shine:tint,.969,.691,7,false)
  p.edge(x+h,y+v,z,f,g,0,v>.043?tint:charcoal,.984,1,7,false)
  if(!p.low)p.path([[x+ax*.993,y+ay*.993,z-.056,.013],[x+bx*.99,y+by*.99,z-.056,.011]],v>0?honey:shine,.923,2)
 }
 if(!p.low)p.curve(x-.61*r,y-.56*r,z-.488*r,x-.162*r,y+.21*r,z-.58*r,x+.534*r,y+.534*r,z-.312*r,r*.053,ivory,.937,2,0,.19,.061,6)
 glint(p,x-.46*r,y+.531*r,z-.431*r,.491*r+.233*l,shine,.681+l*.253,.394)
}
export function repair(p,a,b,t){
 const age=.59-(b.glow||0)
 const n=b.count,old=p.al
 if(n>=5&&age>.581)return
 for(let j=0;j<5;j++){
  const left=j+1-t,done=j<n,arrive=done&&n===j+1
  if(done&&!arrive||arrive&&age>.527)continue
  const v=done?1:1-smooth(left,0,.396)
  const l=done?1-smooth(age,.014,.524):smooth(v,0,.987)
  const ph=(t-v*.196)*1.178+2.5133*j
  const u=rise(t,.021*j,.287),r=.276+.052*cos(ph*2.26)
  const dx=2.163*cos(ph)*u,dy=1.34+.358*sin(ph)+.176*cos(ph*2.27)
  const x=mix(dx,(j-2)*.214,v),y=mix(dy,1.15,v)+.532*sin(v*PI),z=mix(-1.699+1.132*sin(ph),-.569,v)
  p.al=old*(done?l:1)
  if(!done){
   const arc=p.low?7:12
   for(let i=0;i<=arc;i++){
    const f=i/arc,theta=ph-.734*(1-f),height=1.34+.358*sin(theta)+.176*cos(theta*2.27)
    p.edge(mix(2.163*cos(theta)*u,x,v*f),mix(height,y,v*f),mix(-1.699+1.132*sin(theta),z,v*f),
     .039*f*sin(theta),.069*f,.041*f*cos(theta),i<arc-2?minerals[j]:gleams[j],.978*f,f,10,i===0)
   }
   light(p,x,y,z,r*2.318,gleams[j],.376+l*.326)
   mineral(p,x,y,z,r*u,.671*t+j*1.71,j,l)
  }
  if(l>.032){
   glint(p,x,y,z-.276,.495,ivory,l,.148)
   for(let k of sides){
    const end=k*(.671+.84*rise(age,-.051,.517))
    const hx=x+.476*k,hz=z-.771
    p.path([[x,y,z,.052],[hx,1.17,hz,.043],[hx-.051*k,.846,hz-.172,.022],[end,.601,-1.899,.011]],gold,.972*l,2)
    if(!p.low)for(let g=0;g<5;g++){
     let u=(t*1.49+.197*g)%1
     sparkDust(p,g,hx,1.007,hz,u,.179+.091*g,.213+.066*g,g%2?honey:gleams[j],l,k)
    }
   }
  }
 }
 p.al=old
 if(n===5){
  let v=rise(age,0,.513)
  for(let i=0;i<5;i++){
   p.ring(0,.218+v*(.263+.173*i),-.182,1.421+.491*v,2.485,.069*(1-v*.66),gleams[i],1-v*.835,1.396,i*.047,i*TAU/5+v*2.73,2.913,10,13,true)
  }
 }
}
// 指南车. A suspended ladle gives a stable reading between bends.
// Three copper studs on the rim remember three correct predictions.
export function south(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const dir=b.side0,q=b.charge||0,age=.59-(b.glow||0),n=b.count
 const won=n>=3
 if(won&&age>.575)return
 const old=p.al
 if(won)p.al*=1-smooth(age,.097,.558)
 const h=.266+.049*sin(t*3.288),v=rise(t,.016,.359)
 const reading=-dir*1.151
 const x=1.598*dir*v,y=1.722+.141*sin(3.86*t)+.147*q,z=-1.841
 const pulse=1-smooth(age,.041,.574)
 for(let k of sides){
  const r=1.95+.129*pulse
  p.ring(0,h,.12,r,2.39,.048,k===dir?gold:mid,.938,floor,.017,t*.386+(k<0?0:PI),3.03,6,18,true)
  for(let j=0;j<(p.low?4:9);j++){
   const theta=PI*(.07+j*.111),dx=k*r*sin(theta),dz=2.39*cos(theta)
   const len=j%2?1.056:1.13
   p.path([[dx,h,dz,.019],[dx*len,h+.027,dz*len,.013]],j%2?pale:rim,.949,2,1)
  }
 }
 const e=cos(reading+PI*.5),f=sin(reading+PI*.5),bowl=-.274
 const dx=x+bowl*e,dy=y+bowl*f
 light(p,dx,dy,z,.566,honey,.364+.363*pulse)
 p.oval(dx,dy,z,.231,.204,deep,.972,reading,.362,6,11)
 p.ring(dx,dy,z-.036,.225,.201,.037,gold,.943,.341,reading,0,TAU,6,13)
 p.oval(dx-.024,dy+.023,z-.083,.158,.144,rim,.967,reading,.318,7)
 const ex=x+.557*e,ey=y+.557*f
 p.curve(dx,dy,z-.042,x-.111*f,y+.111*e,z-.078,ex,ey,z-.052,.064,mid,.993,6,0,.556,.581,8)
 p.curve(dx,dy+.029,z-.087,x-.118*f,y+.167*e,z-.117,ex,ey+.029,z-.108,.029,honey,.978,2,0,.18,.72,8)
 for(let k of sides){
  p.curve(ex-.269*e+.141*f*k,ey-.269*f-.141*e*k,z-.087,ex-.061*e+.052*f*k,ey-.063*f-.076*e*k,z-.122,ex+.086*e,ey+.086*f,z-.149,.071,k===1?gold:rim,.978,6,0,.137,.051,6)
 }
 glint(p,ex,ey,z-.156,.136+.311*q,honey,.734,.463)
 for(let j=-1;j<=1;j++){
  const lit=j+1<n
  let px=j*.281,py=1.411-.031*abs(j),pz=-2.069
  p.ring(px,py,pz,.086,.076,.02,lit?gold:mid,.974,.082,0,0,TAU,6,9)
  p.oval(px,py,pz-.034,.061,.057,lit?honey:deep,.991,0,.227,6,6)
  if(lit)glint(p,px-.043,py+.036,pz-.051,.116+.161*pulse,ivory,.917,.14)
 }
 const side=dir||1
 p.curve(dx,dy,z+.01,x-.694*side,dy-.223,z+.331,.718*side,.627,-1.883,.027,rim,.861,2,0,.139,.018,9)
 if(dir)for(let j=0;j<2;j++){
  const u=(t*.916+.521*j)%1
  const x0=dir*(1.112+u*.416)
  p.curve(x0,.117,-2.013,x0+dir*.921,.147,-.159,x0+dir*(.718+q*.32),.147,2.319,.141,j?honey:rim,sin(u*PI)*.938,7,1,.027,.021,12)
 }
 p.al=old
}

// 蜃市. Stagger the painted banks in depth. Lanterns wink in the gaps
// between the storeys, and keep the upper edges sharp above the mist.
function eaves(p,x,y,z,r,t,far){
 const [dark,deep,mid,pale,rim]=p.w
 for(let k of sides){
  const e=x+r*k,h=y+r*.189
  p.path([[x,y+r*.372,z,.028],[x+.331*r*k,y+r*.12,z,.164*r],[x+r*.786*k,y+.082*r,z,.087*r],[e,h,z,.011]],far?mid:deep,.994,1)
  p.curve(x,y+.121*r,z-.03,x+.83*r*k,y-.164*r,z-.06,e,h,z-.037,.03*r,far?pale:rim,.989,2,0,.36,.31,7)
  if(!p.low&&!far){
   p.curve(x,y+.457*r,z-.01,x+.627*r*k,y-.073*r,z-.067,e,h+.013,z-.041,.0154,honey,.896,2,0,.121,.178,5)
   const lamp=x+k*.786*r
   p.path([[lamp,y+.064*r,z,.009],[lamp,y-.118*r,z,.009]],rim,.986)
   p.oval(lamp,y-.161*r,z-.048,.041*r,.077*r,honey,.972,k*.067,.136,2,5)
   light(p,lamp,y-.153*r,z-.108,.188*r,yellow,.551+.196*sin(t*5.12+k))
  }
 }
}
function mirage(p,x,h,z,d,n,t,far){
 const [dark,deep,mid,pale,rim]=p.w
 if(d<.053)return
 const dep=d*.493
 slip(p,x,h+.041,z,1.519*d,.142*d,deep,.968)
 for(let j=0;j<n;j++){
  const r=d*(1-j*.134),y=h+dep*(1+j)
  const ink=j===0&&!far?deep:mid
  slip(p,x,y-.229*d,z,.961*r,.52*d,ink,.901)
  for(let i=-1;i<=1;i++){
   let pos=x+i*.263*r
   slip(p,pos,y-.243*d,z-.018,.129*r,.216*d,
    Math.sin(t*.764+j*2.73+i*2.198)>.27&&!far?honey:pale,far?.489:.813)
  }
  if(!p.low&&!far)for(let k of sides){
   p.path([[x+.514*k*r,y-.497*d,z-.051,.017],[x+.468*k*r,y-.04*d,z-.041,.014]],rim,.939,6)
  }
  eaves(p,x,y,z-.077,r,t+j,far||j>0)
 }
 const spire=h+dep*n+.16*d
 p.path([[x,spire-.091*d,z,.034*d],[x,spire+.534*d,z,.011]],rim,.912,6)
 p.oval(x,spire+.494*d,z-.044,.047*d,.096*d,gold,.984,0,.192,2,6)
 if(n===3&&!far&&!p.low)glint(p,x,spire+.489*d,z-.041,.19,honey,.53+.341*sin(t*2.54),.19)
}
export function city(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const fade=b.count?1-smooth(b.glow||0,.018,.59):0
 if(fade>.994)return
 const grain=p.pose?.phase||0
 const old=p.al,lift=rise(t,0,.69)
 for(let k of sides){
  const dx=fade*k*.604,dz=-2.014*fade
  for(let j=p.low?1:3;j>=0;j--){
   const depth=j===3?2:j===1?1.014:0
   const parallax=cos(t*(.41+.11*j)+j*1.75+grain+k)
   const px=dx+k*([1.427,2.16,2.674,1.699][j]+.14*parallax)
   const py=.58+.117*sin(t*1.912+j+grain+k)+.191*depth+.631*fade
   const z=-1.769+1.047*depth+dz
   const r=[.459,.646,.339,.398][j]*rise(t,.05*j,.491)*(1-.468*fade)
   p.al=old*(1-fade)*(j%2===1?.849:.951)*(1-.176*depth)
   mirage(p,px,py,z,r,[2,3,1,3][j],t+j,j===3||j===2)
   if(j===1&&!p.low){
    p.curve(px-.634,py+.074,z-.163,px+.26,py-.14,z-.204,px+.914,py+.02,z-.089,.091,pale,.917,8,0,.161,.224)
    for(let i=-2;i<=2;i++){
     const r0=1.086+.079*i,span=.876+.12*sin(i*13.31+t*.696)
     p.curve(px-.621*r0,.142,z-.126*i,px,.146,z-.126*i,px+span,.14,z-.219*i,
      .111,i%2?mid:pale,.312,8,1,.036,.019,6)
    }
   }
  }
  p.al=old*(1-fade)
  for(let i=0;i<(p.low?2:6);i++){
   const f=(t*(.351+.04*(i%3))+.193*i+grain)%1
   const r=.47+sin(f*PI)*.611
   const x=k*(1.12+1.574*f)+dx,y=.322+.12*(i%3)+.354*f+.267*fade,z=-1.528-.148*i+dz
   p.oval(x,y,z,r,.456*r,pale,.632*sin(PI*f),.077*k,.139,8,10)
   if(i%2)curl(p,x,y,z-.019,r*.77,r*.268,k,.216,6.994,.073,pale,.896*sin(PI*f),8,13)
  }
  if(fade>.012&&!p.low)for(let i=0;i<10;i++){
   const u=clamp(fade*1.236-.026*i)
   droplet(p,k*(1.221+1.447*u+.079*i),.486+(.263+.131*i)*sin(u*PI),-1.674-u*2.123,.047,
    -k*1.364,2.084,i%2?pale:honey,sin(PI*u))
  }
  p.curve(k*.91,.357,-1.186,k*1.739,.056,-2.493,k*(1.241+1.784*lift),.519,-2.684,.135,pale,.871,8,0,.419,.084)
 }
 p.al=old
}

// 灵芝. A kidney-shaped cap with a soft notch and mineral growth
// rings. Raise the youngest branch with the driver's recovered speed.
function cap(p,x,y,z,k,d,turn,t,pulse){
 const [dark,deep,mid,pale,rim]=p.w
 const ca=cos(turn),sa=sin(turn),n=p.low?12:22
 for(let layer=0;layer<(p.low?3:6);layer++){
  const area=layer===0,v=area?.547:layer===1?.964:layer===2?.327:layer===3?.781:layer===4?.622:.461
  const w=area?.518:layer===1?.063:layer===3?.031:.026
  for(let j=0;j<=n;j++){
   const angle=j*TAU/n
   const a=cos(angle),b=sin(angle)
   const g=1+.038*cos(angle*7+t*.67)+.064*sin(angle*5+.61)
   let px=k*a*g*d,py=b*g*(.674-.579*max(0,-b)**7)*d
   const u=px*ca-py*sa,r=py*ca+px*sa
   const shade=area?b>0?mid:deep:layer===1?ivory:layer%2?gold:deep
   p.edge(x+v*u,y+v*r,z-layer*.013+.24*py,u*w,r*w,py*w*.24,shade,.961,j*1.88/n,area?7:layer===1?11:2,j===0)
  }
 }
 glint(p,x-.5*d,y+.37*d,z-.164,d*.641,honey,.377+pulse*.581,turn*.7)
}
export function fungus(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const al=p.al,age=.59-(b.glow||0)
 const healing=b.count>0,q=healing?1:b.charge||0
 if(healing&&age>.586)return
 const v=healing?smooth(age,.196,.589):0,g=rise(t,0,.493)
 const phase=p.pose?.phase||0
 p.al=al*(1-v)
 for(let k of sides){
  const x=k*(1.319+.431*g+.217*q),z=-1.899-.144*sin(t*2.196+k)+.613*v
  const y=.952+.081*sin(3.19*t+k+phase)-.296*(b.triggered?1-q:0)
  p.curve(k*.68,.356,-1.153,x+.517*k,.181,z-.158,x,y,z,.111,deep,.985,7,0,.289,.712)
  p.curve(k*.681,.392,-1.261,x+.483*k,.251,z-.297,x,y+.041,z-.051,.048,gold,.985,2,0,.271,.51)
  for(let j=0;j<3;j++){
   const m=j?-1:1
   let slide=j===2?-.127:j===1?.401:-.291
   let u=x+k*slide,h=y+.193*j+.092*sin(j+phase+t*2.29)
   let r=(.471-j*.061)*g
   if(j===2){h+=q*.436;r*=.49+.63*q}
   p.curve(x-k*.134,.562,z-.161,u-k*m*.381,h-.241,z+.054,u,h,z,.061,mid,.97,7,0,.917,.464)
   cap(p,u,h,z-j*.056,k,r,k*(.379*m+.096*cos(3.741*t+phase)),t,q)
  }
  curl(p,x+k*.423,y-.31,z-.221,.372,.266,k,2.454,7.193,.046,pale,.966,6,17,0,gold)
  if(!p.low)tassel(p,x+.183*k,y-.091,z-.234,.387,t,rim)
  for(let j=0;j<(p.low?3:10);j++){
   const f=(t*.74+j*.176+phase)%1,w=.018+.011*(j%3)
   const xx=x+.477*cos(j*3.711+f*4.627),yy=y-.117+1.196*f+.328*q
   p.oval(xx,yy,z-.356,w,w*1.236,j%2?honey:rim,sin(f*PI)*(.57+.413*q),f*2,.266,2,5)
   if(q>.52&&j%3===1)glint(p,xx,yy,z-.416,w*5.319,ivory,sin(PI*f),f*.356)
  }
 }
 p.al=al
}
// 百草. The left vine blooms on a bend and the right on a straight.
// At the second press the two strands meet at the neck of the gourd.
export function herbs(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al,age=.59-(b.glow||0),brew=b.fired?rise(age,0,.471):0
 const phase=p.pose?.phase||0
 if(b.fired&&age>.586)return
 for(let k of sides){
  const ripe=!!(b.flags&(k<0?1:2))
  const pulse=ripe?1-smooth(age,.038,.563):0
  const g=rise(t,k<0?.02:.111,.439)
  const x=k*(1.428+.379*g-.984*brew),y=.801+.167*sin(4.287*t+k)+.61*brew,z=-1.981+.102*cos(t*3.193+k)
  p.al=old*(ripe?.971:.686)*(b.fired?1-smooth(age,.196,.563):1)
  const ox=x+k*.116
  p.curve(k*.654,.241,-2.118,k*2.629,.036,z-.22,ox,y+.614,z+.034,.059,deep,.983,7,0,.485,.206)
  p.curve(k*.658,.274,-2.236,k*2.722,.131,z-.329,ox,y+.654,z-.051,.019,rim,.964,2,0,.31,.149)
  for(let j=0;j<(p.low?3:6);j++){
   const v=(j+1)/8,dx=(.739+1.458*sin(v*1.993))*k,dy=.207+.291*v*v
   const theta=k>0?.31:PI-.31
   bud(p,dx,dy,z+.126,(.29+.191*v)*g,theta+k*(j%2?.947:-.289)+.148*sin(t*3.613+j),
    j%2?mid:deep,.963,.228,j%2?pale:jade,.018)
  }
  const colour=ripe?honey:mid
  for(let j=0;j<2;j++){
   const r=(j?.251:.343)*g,l=j?.486:0,u=x+.068*j*k
   p.oval(u,y+l,z,r,r*1.078,j?deep:mid,.978,-.141*k,.137,7,12)
   p.oval(u-.009*k,y+l+.069,z-.047,r*.913,r*.934,colour,.901,.413,.06,7,11)
   p.ring(u,y+l,z-.077,r,r*1.071,.018,ripe?rim:pale,.898,.088,0,-.496,5.974,6,17,true)
   if(!p.low)p.ring(u-.023,y+l+.036,z-.113,r*.79,r*.84,.013,ivory,.936,.125,.036,1.664,1.739,2,9,true)
  }
  p.oval(x+.041*k,y+.306,z-.124,.218,.052,rim,.992,k*.076,.219,11,8)
  p.curve(x+.032*k,y+.307,z-.164,x-.487*k,y+.304,z-.322,x-.386*k,y+.116,z-.363,.039,rim,.928,11)
  p.curve(x+.034*k,y+.687,z,ox+.244*k,y+.981,z-.12,ox+.387*k,y+.984,z-.172,.039,deep,.956,1,0,.64,.124)
  bud(p,ox+.134*k,y+.806,z-.048,.478,k<0?2.68:.462,mid,.994,.224,honey)
  if(ripe){
   light(p,ox,y+.816,z-.117,.714,ivory,.279+pulse*.194)
   petal(p,ox+.299*k,y+.817,z-.182,.213+.041*pulse,.227*t+k*PI,pale,5,.106,.941)
   glint(p,ox+.271*k,y+.825,z-.241,.193,honey,.713+.248*pulse,.573*k)
   if(!p.low)curl(p,ox-.176*k,y+.934,z+.117,.239,.233,k,.086,6.978,.022,mid,.918,1,14)
  }
  if(b.fired){
   p.al=old
   for(let j=0;j<(p.low?2:6);j++){
    const f=clamp((age-j*.042)*2.762)
    const px=k*(1.249-2.387*f),py=1.487+.487*sin(f*PI)+.153*cos(j*2.88)
    droplet(p,px,py,z-.533*f,.086,k*(1.171+f*1.262),1.768,j%2?jade:gold,sin(PI*f))
   }
  }
 }
 p.al=old
}

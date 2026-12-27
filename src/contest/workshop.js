import {clamp,mix,smooth} from '../data.js'
import {TAU} from '../util.js'
import {ink,gold,honey,ivory,milk,cinnabar,sides} from './paper.js'
import {halves,slip,tassel} from './ornament.js'
import {rise,light,curl,droplet,glint,envelope,sparkDust} from './filaments.js'
const {sin,cos,min,max,abs,sqrt,PI}=Math
const jade=[.417,.884,.761],paleBlue=[.733,.867,.909]
const silk=[.934,.237,.116],ember=[1,.437,.119],flame=[1,.853,.537]
const floor=PI*.5
// 阴阳鱼. The head carries a spot of the opposite pigment. A single
// loaded brush rolls around the eye and splits to form the fins. The
// long, dry stroke returns inside it like the tail of a real ink fish.
function fish(p,k,x,y,z,d,angle,tail,shade,bright,twist){
 const n=p.low?15:32
 const turn=.41*sin(tail*4.821+k)
 for(let j=0;j<(p.low?2:5);j++){
  const col=j===0?shade:j===1?bright:j===2?ink:j===3?gold:shade
  for(let i=0;i<=n;i++){
   const u=i/n,phi=u*4.337+.147*turn*u
   const f=sin(PI*u),r=sin(PI*u**.518)**.659
   const a=angle-phi,kick=sin(tail*9.313-phi)*u**2
   const dx=k*cos(a),dy=sin(a),dist=d*(.703+.184*u+.174*kick)
   const w=d*(j===0?.403:j===1?.042:j===2?.026:j===3?.011:.187)*r*(1-.517*u)
   const edge=d*(j===0?0:j===1?.266:j===2?-.226:j===3?.177:.214)*r
   p.edge(x+dx*(dist+edge),y+dy*(dist+edge),z-.173*f+twist*dy*d-.013*j,
    dx*w,dy*w,twist*dy*w,col,j===1?.848:j===4?.616:.982,u*1.97-.146*tail,j===0?1:j===4?0:2,!i)
  }
 }
 const ear=angle-.791
 const ex=x+k*cos(ear)*d*.768,ey=y+sin(ear)*d*.768
 p.oval(ex,ey,z-.163+twist*sin(ear)*d,d*.123,d*.117,bright,.998)
 p.oval(ex-.021,ey+.013,z-.196+twist*sin(ear)*d,d*.058,d*.056,shade,.999)
 p.oval(ex-.014,ey+.027,z-.226+twist*sin(ear)*d,d*.033,d*.023,honey,.996)
 for(let j of sides){
  const wave=.29*turn+j*.396,u=angle-3.874
  const fx=x+k*d*.834*cos(u),fy=y+d*.834*sin(u)
  const tx=fx-k*d*.51*sin(-u+wave),ty=fy-d*.71*cos(u+wave)
  p.curve(fx,fy,z,fx+k*d*.481*cos(u-.513+j*.521),fy+d*.439*sin(u-.417+j*.637),z-.149,
   tx,ty,z+.073,d*.123,shade,.991,0,0,.428,.018,9)
  p.curve(fx,fy,z-.031,fx+k*d*.521*cos(u-.531+j*.391),fy+d*.516*sin(u-.46+j*.731),z-.197,
   tx,ty,z+.021,d*.021,j<0?honey:bright,.938,2)
 }
}
export function balance(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w,q=clamp(b.charge)
 const launch=b.fired?1-smooth(b.glow,0,.59):0
 if(launch===1)return
 const absorbed=b.count&&!b.fired?smooth(b.glow,0,.611):0
 const rise0=rise(t,0,.346)
 const r=(1.313+.445*rise0+.19*q)*(1-.58*launch)
 const old=p.al
 p.al*=1-smooth(launch,.371,.948)
 for(let k of sides){
  const shade=k>0?ivory:dark,bright=k>0?dark:ivory
  const phase=(k<0?PI:0)+t*1.93+q*.674
  const theta=t*1.624+.448*sin(t*2.966)+k*floor
  const h=1.057+.24*sin(2.13*t+k)+.263*q+launch*.53
  const x=k*r,z=-1.426+.274*cos(3.516*t+k)+launch*2.137
  const d=(.489+.25*q+.241*rise0)*(.977-.376*launch)
  light(p,x,h,z,d*1.81,k<0?mid:pale,.51+.413*absorbed)
  p.ring(0,.137,-.24,r*1.154,2.749,.217,shade,.894,floor,.046,phase,3.134,0,25,true)
  p.ring(0,.152,-.263,r*1.219,2.836,.029,k<0?gold:rim,.965,floor,.047,phase+.217,2.78,2,19,true)
  p.curve(k*.217,.176,-2.137,k*2.123,.103,z-.91,x+k*.117,h+.114,z,.151,shade,.879,0,0,.027,.388)
  p.curve(k*.313,.243,-2.217,k*2.334,.193,z-.97,x+.114*k,h+.216,z,.031,honey,.957,2)
  fish(p,k,x,h,z,d,theta,t,shade,bright,sin(t*2.18)*.271)
  if(q>.167){
   const w=d*(1.116+.18*absorbed)
   p.ring(x,h,z-.113,w,w,.071*max(q,.21),k>0?mid:rim,.989,.171,k*.411,theta,TAU*q,0,26,true)
   p.ring(x,h,z-.119,w+.047,w+.048,.025,honey,.935,.17,k*.411,theta,TAU*q,2,23,true)
  }
  if(!p.low)for(let j=0;j<11;j++){
   const v=(t*1.164+.219*j+.189*k+2)%1
   const s=1.717+4.131*v+theta
   const r=d*(1.116+.278*sin(s*.69+j))
   const w=sin(PI*v)
   p.oval(x+k*r*cos(s),h+r*sin(s),z-.481*v,.037,.071,j%3?shade:gold,w,-k*s,.56,1,5)
  }
  if(absorbed>.043)glint(p,x,h,z-.391,.687,gold,absorbed,k*.64)
 }
 p.al=old
}
export function yang(p,m,d,t){
 const w=m.width
 const reach=clamp(.34+t*.919)
 for(let k of sides){
  const tone=k<0?ink:ivory
  const x=k*(w*.514)
  fish(p,k,x,.937,.117,min(w*.354,.827),k*floor+2.712*t,t,tone,k>0?ink:ivory,.243)
  p.curve(0,.781,.284,k*w*.672,.48,-.478,k*w,.427,-1.39,.278*reach,tone,.961,0,0,.164,0)
  p.curve(0,.73,.307,k*w*.771,.486,-.492,k*w,.437,-1.41,.042,honey,.946,2)
 }
 halves(p,0,.841,.11,.526*reach,t*3.377,.211)
}

// 筒车. The bamboo buckets ride the same axle through the turn. As
// the leading bucket tips, a continuous column becomes a beaded stream
// and a small, elliptical splash is left at its foot.
export function wheels(p,a,b,t){
 const [dark,deep,mid,pale,rim,ice]=p.w,g=p.pose
 const beat=smooth(b.glow,0,.544),q=b.charge||0
 const travel=b.count+q,phase=TAU*travel/4
 const fall=t-(b.dropAt??-8)
 if(b.count===4&&fall>=1.113)return
 const opening=rise(t,0,.438)
 const n=p.low?8:12
 const old=p.al
 if(b.count===4)p.al*=1-smooth(fall,.711,1.113)
 for(let k of sides){
  const x=k*(1.217+.473*opening+.081*sin(2.12*t+g.phase))
  const y=.929+.066*sin(t*3.418+k+g.phase)
  const z=-1.387+.298*cos(t*2.819+k)
  const r=.743*opening
  const turn=-phase*k+floor
  const tilt=.273+.017*sin(g.phase)
  const dy=cos(tilt),dz=sin(tilt)
  p.curve(k*.671,.417,-.691,x*.937,.711,z+.617,x,y,z,.128,deep,.958,7,0,.731,1)
  p.oval(x,y,z,r*.817,r*.817,deep,.209,.841,tilt,8)
  for(let i=0;i<n;i++){
   const angle=turn+TAU*i/n,u=cos(angle),v=sin(angle)
   const ex=x+u*r,ey=y+v*r*dy,ez=z+v*r*dz
   const wet=smooth(v,-.06,.95)
   p.curve(x,y,z,ex*.53+x*.47,ey*.53+y*.47,z+.129*dz,ex,ey,ez,.043,
    i%2?mid:deep,.986,1,0,.69,.913,5)
   // Four buckets are higher and wider, marking each delivery.
   const big=i%(p.low?2:3)===0
   if(!big&&p.low)continue
   const s=big?.209:.127
   const angleB=angle-floor+.941*wet*k
   const hx=ex+u*.083,hy=ey+v*.062
   const dx=s*cos(angleB),dh=s*sin(angleB)
   p.curve(hx-dx,hy-dh,ez,hx,hy,ez-.019,hx+dx,hy+dh,ez,
    big?.118:.083,i%2?deep:mid,.964,7,0,.931,.967,5)
   p.curve(hx-dx,hy-dh+.027,ez-.06,hx,hy+.029,ez-.084,hx+dx,hy+dh+.016,ez-.078,
    .022,big?honey:rim,.916,2,0,1,.741,4)
   p.oval(hx+dx,hy+dh,ez-.041,big?.083:.066,.119,dark,.994,angleB,.137,1,7)
   p.oval(hx+dx,hy+dh,ez-.077,big?.061:.041,.071,wet>.26?ice:rim,.896,angleB,.137,1,6)
   if(wet>.637&&big){
    let lit=(wet-.637)*2.72
    glint(p,hx+dx,hy+dh,ez-.096,.216,honey,lit)
   }
  }
  p.ring(x,y,z-.079,r,r,.058,deep,.979,tilt,0,phase,TAU,7,23)
  p.ring(x,y,z-.105,r*.973,r*.973,.023,honey,.893,tilt,0,phase,TAU,2,23)
  p.ring(x,y,z-.089,r*.846,r*.846,.034,rim,.946,tilt,0,phase,TAU,2,23)
  p.oval(x,y,z-.15,.167,.164,deep,.984,turn,tilt,7)
  p.ring(x,y,z-.18,.151,.148,.027,honey,.917,tilt,0,turn,5.691)
  p.oval(x,y,z-.176,.073,.072,ice)
  // Flight through the pour has a delay: the foot of the cascade lags
  // the rotating bucket, then stays attached to the passing road.
  // Follow the particular bucket passing the top, including the
  // tangential velocity it had as the water left the lip. The phase
  // represents exactly one 65-metre turn between consecutive buckets.
  const since=q>.824?q-1:q
  if((b.count>0||since<0)&&since>=-.109&&(since<.794||fall<.968)){
   const seconds=clamp(65/max(a.v,15),.784,3.67)
   const elapsed=since<0?since*seconds:fall
   const upper=min(.591,elapsed+.085),lower=max(0,elapsed-.246)
   if(upper>lower){
    const N=p.low?10:18
    for(let j=0;j<(p.low?2:5);j++){
     const c=j===0?rim:j===1?ice:j===2?ivory:j===3?pale:jade
     const side=j%2?1:-1
     for(let i=0;i<=N;i++){
      const u=i/N,f=mix(lower,upper,u),at=(elapsed-f)/seconds
      const arc=floor-at*k*floor
      const dx=cos(arc),dy0=sin(arc),wet=smooth(dy0,-.06,.95)
      const tip=arc-floor+.941*wet*k
      const ox=x+dx*(r+.083)+.209*cos(tip)
      const oy=y+dy0*r*dy+.062*dy0+.209*sin(tip)
      const tx=k*(1.413+dy0*r*floor/seconds)+.119*side
      const chain=envelope(elapsed-f,-.085,-.013,.134,.246)
      const xx=ox+tx*f
      const yy=oy+.461*f-6.524*f*f
      const zz=z+dy0*r*dz-.047-2.973*f*f-.066*j
      const strength=(.41+chain*.641)*smooth(yy,-.137,.104)
      const w=(j===0?.221:j===1?.133:j===2?.036:.028)*strength*(.989+.174*sin(38*f-t*16+j))
      p.edge(xx,max(.041,yy),zz,k*w*min(1,3*f),w*(1.039-1.623*f),w*.362,c,
       strength*(j===0?.581:.938),u*1.47-t*.37,j===0?8:j===1?7:j===2?0:2,!i)
     }
    }
   }
   const splash=envelope(elapsed,.392,.539,.734,.966)
   if(splash>.012){
    const foot=x+k*(.964+r*.66/seconds)
    p.ring(foot,.092,z-.996,.581,.73,.076,rim,.931*splash,floor,.11,t*3.783,5.916,0,21,true)
    for(let j=0;j<(p.low?5:17);j++){
     let f=(2.016*t+j*.3719+g.grain)%1,w=sin(PI*f),v=g.levels[j%12]
     droplet(p,foot+.71*f*v,.162+.481*w*(.68+.517*v),z-.827-1.139*f,.036+.027*w,
      v*1.371,1.573,j%3?ice:ivory,w*splash)
    }
   }
  }
  if(beat>.021)glint(p,x,y,z-.231,.617,ice,beat)
 }
 p.al=old
}

// 驿传. The dispatch crosses to the next post on a painted trail.
// Thin cloth turns around a cord; the leading edge remains attached.
function pennant(p,k,x,y,z,s,t,letter,bright){
 const [dark,deep,mid,pale,rim]=p.w
 const N=p.low?8:16
 const phase=t*6.316+.716*k
 p.curve(x-.047*k,y-.792*s,z,x,y-.026,z,x+.038*k,y+.881*s,z,.031*s,dark,.974,1,0,.971,1.14)
 p.curve(x-.032*k,y-.748*s,z-.016,x+.016,y-.221,z-.024,x+.048*k,y+.914*s,z-.017,.012*s,honey,.876,2)
 p.oval(x+.039*k,y+.879*s,z-.021,.071*s,.093*s,gold)
 for(let j=0;j<(p.low?2:4);j++){
  for(let i=0;i<=N;i++){
   const u=i/N,a=TAU*u*.897+phase
   const h=(.316*(1-.873*u)+.029*sin(u*4))*s
   const yy=y+s*(.419+.117*sin(a)*u+.073*sin(1.13*a)*u)
   const dz=s*(-u*.593+.187*cos(a)*u)
   const xx=x+k*(.036+s*(u*.973-.064*u*sin(a)))
   const amp=j===0?h:j===3?.039:.023
   p.edge(xx,yy+(j===0?0:j===3?.013:j===1?h:-h),z+dz-.014*j,
    .007*k,amp,-.264*amp*cos(a),j===0?(bright?silk:deep):j===3?rim:honey,
    j===0?.942:.889,u*1.7,j===0?11:j===3?0:2,!i)
  }
 }
 const tx=x+.267*k*s,ty=y+.417*s
 p.oval(tx,ty,z-.207*s,.121*s,.156*s,bright?gold:pale,.962,-.21*k,.178,2)
 p.path([[tx-.058*s*k,ty-.031*s,z-.244*s,.016],[tx+.006*s*k,ty+.067*s,z-.263*s,.037],[tx+.088*s*k,ty-.043*s,z-.23*s,.011]],deep,.993)
 if(letter)glint(p,x,y+.841*s,z-.091,s*.31,gold,letter,.431*k)
}
function documentSlip(p,k,x,y,z,t,phase,fire){
 const [dark,deep,mid,pale,rim,accent]=p.w
 const tilt=sin(phase+6.821*t)*.097+.147*k
 const dx=cos(tilt),dy=sin(tilt)
 light(p,x,y,z,.821,gold,.49+.391*fire,tilt)
 p.edge(x-dx*.438,y-dy*.438,z,.271*-dy,.271*dx,.071,pale,.99,0,1,true)
 p.edge(x+dx*.438,y+dy*.438,z,.271*-dy,.271*dx,.071,pale,.99,1,1)
 for(let j of sides){
  p.curve(x+dx*.438*j-dy*.271,y+dy*.438*j+dx*.271,z+.034,x+dx*.237*j,y+.047,z-.21,x,y-.059,z-.26,.024,deep,.988,1,0,1,1)
  p.path([[x+dx*.438*j-dy*.277,y+dy*.438*j+dx*.277,z+.026,.037],[x+dx*.438*j+dy*.277,y+dy*.438*j-dx*.277,z-.078,.037]],mid,.963,1)
 }
 p.oval(x,y-.036,z-.271,.093,.087,cinnabar,.976,.319)
 p.ring(x,y-.036,z-.287,.069,.069,.013,gold,.937,.216,.17,0,TAU,2,12)
 for(let i=0;i<2;i++){
  const f=t*5.411+i+phase
  p.curve(x-k*.297,y-.139,z-.063,x-k*.661,y-.416+.188*sin(f),z-.243,x-k*(1.261+.163*i),y-.178+.243*cos(f),z-.881,
   .067,i?deep:mid,.953,11,0,.66,.009)
 }
}
export function courier(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w,g=p.pose
 const q=clamp(b.charge),pulse=smooth(b.glow,0,.572)
 const n=b.count,up=rise(t,0,.417)
 if(n===2&&pulse<.031)return
 const old=p.al,active=(n%2?1:-1)*g.k
 if(n===2)p.al*=pulse
 for(let k of sides){
  const lit=k===active,u=sin(t*2.778+k+g.phase)
  const y=.799+.147*u,x=k*(1.287+.453*up),z=-1.218+.081*u
  p.curve(k*.547,.686,-.457,k*1.387,.114,-2.691,x+k*.973,y+.181,z-.836,.178,deep,.971,0)
  p.curve(k*.833,.553,-.671,k*1.13,.143,-2.857,x+k*1.019,y+.229,z-.778,.036,gold,.991,2)
  pennant(p,k,x,y,z,.849+.084*up,t+g.grain,lit?0:pulse,lit)
  if(!p.low){
   for(let j=0;j<13;j++){
    const v=(.131*j+t*.941+g.grain)%1
    const f=sin(PI*v),h=y+.087+.17*cos(j*2.736)-.136*v
    p.oval(x+k*(.217+v*.846+f*.261),h,z-1.941*v,.023+.063*f,.026,
     j%3?pale:mid,f,cos(4.361*v+j),.18,2,4)
   }
  }
 }
 const f=smooth(q,.047,.941)
 const x=active*mix(1.279+f*1.036,-2.311,pulse)
 const y=.528+1.083*mix(f,1,pulse)+.126*sin(g.phase+t*4.713)
 const z=-2.157+.601*mix(f,1,pulse)-.781*sin(PI*pulse)
 documentSlip(p,active,x,y,z,t,g.phase,pulse)
 if(pulse>.023){
  const k=-active,depart=1-pulse
  p.curve(k*1.041,.624,-1.316,k*2.14,1.476,-2.191,k*2.616,1.986,-1.617+depart*3.287,.167* pulse,ivory,.82,0)
  glint(p,k*1.841,1.216,-1.679,.863,gold,pulse,-.336*k)
 }
 p.al=old
}

// 木风箱. Holding boost draws a cool draught into each pleat. The
// pressure stroke is fast, then sparks outrun the long flame on release.
const draught=[.683,.895,.813],iron=[.244,.144,.168],ash=[.475,.216,.212]
export function bellows(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const pressure=b.charge||0,age=.59-(b.glow||0),done=b.count===3
 const punch=envelope(age,-.03,.075,.221,.59)
 const bright=punch+(1-punch)*(done?.63:pressure*.47)
 const lift=rise(t,0,.294),reach=(done?.77:.19)+.87*punch
 const seed=p.pose?.phase||0
 for(let k of sides){
  const j=k<0?0:1,x=k*(1.19+.341*lift),y=.474+.047*sin(t*4.7+k),z=-2.026
  const open=(.25+.691*pressure)*(1-.817*punch)*lift
  const dx=.042+.076*open
  for(let i=0;i<5;i++){
   const u=i/4,cx=x+k*(i-2)*dx,cy=y+.179*sin(PI*u)
   const h=.213+.062*sin(PI*u)
   p.path([[cx-k*dx,cy-h*.67,z+.24,.016],[cx,cy+h,z,.072+dx*.13],[cx+k*dx,cy-.212,z-.023,.024]],i%2?deep:ash,.974,11)
   p.curve(cx-k*dx,cy-h*.67,z+.226,cx,cy+.39,z-.066,cx+k*dx,cy-h*.93,z-.042,.029,
    i%2?rim:pale,.79,2,0,.279,.264,5)
   p.oval(cx,cy+.051,z-.052,.021,.133,gold,.46+.461*bright,.05,.47,2,4)
  }
  const lip=z-.252
  p.oval(x,y,lip,.264,.211,iron,.989,0,.124,1,12)
  p.ring(x,y,lip-.015,.269,.211,.031,mid,.924,.124,0,0,TAU,6,16)
  p.ring(x,y,lip-.029,.244,.189,.016,honey,.98,.124,0,.094,2.7,2,11,true)
  if(pressure>.01&&!done){
   for(let i=0;i<(p.low?1:4);i++){
    let u=(t*1.958+i*.238+seed)%1,v=1-u,d=sin(i*2.4+t*1.3)
    let ex=x+k*v*(.704+.582*d),ey=y+v*v*(.48+.284*i)
    p.curve(ex+k*.24*v,ey+.36*v,z+.477,ex,ey+.01,z,ex-k*.48*v,ey-.61*v,lip,.037,
     i%2?draught:milk,.754*sin(PI*u)*lift,2,0,.01,.19,6)
   }
  }
  light(p,x,y,lip-.038,.7+.629*bright,ember,.348+.498*bright)
  const tongues=p.low?2:4
  for(let i=0;i<tongues;i++){
   let phase=seed*.63+4.3*i+t*(7.42-i*.32)+j*.61
   let sway=sin(phase),r=i%2?-1:1
   let size=(.628+reach)*(1-.183*i)*(.957+.093*cos(phase*1.41))
   const w=(.181+.09*bright)*(1-.151*i)
   for(let h=0;h<=(p.low?6:13);h++){
    let u=h/(p.low?6:13),v=u*u
    const d=(sin(phase-u*5.77)+.517*sway)*(.045+.113*u),f=sin(PI*(u*.831+.169))
    const cx=x+k*(d*u+.364*v*size+i*r*.082*(u+.47))
    const cy=y+size*(.176*u+v*(.386+.224*sway+.12*i))+.12*u*cos(phase+4.7*u)
    const dz=lip-.062-i*.019-size*(.742*u+.44*v)
    const g=w*(.342+.813*f)*(1-v)
    p.edge(cx,cy,dz,.698*g*(.471-u)*k,g,.023*g,i===0?rim:i===1?ember:i===2?flame:ivory,(.889-.22*u)*lift,u*1.48,7,!h)
   }
  }
  p.oval(x,y,lip-.153,.128+.06*bright,.081+.062*bright,ivory,.986,0,.17,2,8)
  if(!p.low){
   const v=rise(age,0,.381)
   if(punch>.013)p.ring(x+.236*k*v,y+.14*v,lip-.97*v,.237+.564*v,.218+.279*v,.041*punch,flame,.857*punch,.271,k*.143,0,5.874,2,20,true)
   glint(p,x,y+.05,lip-.181,.143+punch*.34,honey,.472+punch*.482,.283*k)
   for(let i=0;i<12;i++){
    const f=(t*(1.64+.153*(i%4))+i*.471+k*.189+seed)%1
    const lag=sin(i*46.5+seed),h=(.695+reach)*f*(1+.36*lag)
    const r=.013+.017*(.5+.5*lag)+.019*punch
    p.oval(x+k*h*(.14+.479*lag),y+(.06+.361*f)*h+.141*sin(PI*f),lip-h*1.275,
     r,r*(2+.934*lag),i%3?flame:ember,sin(PI*f)*lift,-k*(.18+lag*.697),-.516,2,4)
   }
  }
 }
}

import {clamp,mix,smooth} from '../data.js'
import {TAU} from '../util.js'
import {ink,gold,honey,ivory,milk,sides} from './paper.js'
import {tassel,tally,knot,slip,bud} from './ornament.js'
import {light,glint,droplet,rise,envelope,curl,sparkDust} from './filaments.js'
const {sin,cos,abs,PI,min,max,sqrt}=Math
const ash=[.337,.53,.579],pearl=[.594,.889,.961],paleGold=[1,.934,.739]
const floor=PI*.5
const bear=[[-.88,.269],[-.51,.489],[-.162,.342],[.064,.064],[.618,.184],[.741,-.268],[.229,-.471]]
// 星轨. Three linked gimbals follow a different inclination. Riding
// the centreline carries a single bright bead around each band. Once
// caught, the corresponding part of the dipper remains visible.
function gimbals(p,a,b,t){
 const [dark,deep,mid,pale,rim,accent]=p.w
 const n=b.count,g=p.pose,pulse=smooth(b.glow,0,.491),q=b.charge
 const begin=rise(t,0,.414),join=n===3?1-pulse:0
 if(join===1)return
 const old=p.al
 p.al*=1-smooth(join,.441,1)
 const angle=t*.637+g.phase
 const n0=p.low?24:45
 for(let j=0;j<3;j++){
  const hit=j<n,next=j===n
  const r=(1.34+.519*begin+.23*j)*(1-.34*join),rz=1.873+.214*j
  const tilt=.596+.433*sin(angle+2.09*j),proj=.443*sin(1.371*angle+2.09*j)
  const dt=sin(tilt),ct=cos(tilt),dr=cos(proj),up=sin(proj)
  const travel=(n===j?q:hit?1:0)
  const start=angle*.47+j*2.094
  const front=start+TAU*travel,baseY=.971+.134*join
  const riseScale=min(1,.841/sqrt((r*up)**2+(rz*ct*.579*dr)**2))
  const c=hit?honey:next?pearl:ash
  // Line one is the bronze band, two is a continuous bead of light.
  for(let k=0;k<(p.low?1:3);k++){
   if(k===2&&!travel)continue
   for(let i=0;i<=n0;i++){
    const u=i/n0,v=start+TAU*u*(k===2?travel:1)
    const co=cos(v),si=sin(v),depth=si*rz
    const rx=r*co,dy=depth*ct*.579
    const x=rx*dr-dy*up,y=baseY+(rx*up+dy*dr)*riseScale
    const z=-.546+depth*(.562+.438*dt)
    const w=k===0?.079:k===1?.017:.048
    p.edge(x,y,z-.036*k,w*(co*dr-si*up),w*(co*up+si*dr),w*dt*si,
     k===0?deep:k===1?c:hit?gold:ivory,(k===0?.714:.948)*smooth(y,-.139,.16),
     u*3.38,k===0?7:2,!i)
   }
  }
  const dx=r*cos(front),dy=rz*sin(front)*ct*.579
  const x=dx*dr-dy*up,y=baseY+(dx*up+dy*dr)*riseScale,z=-.682+rz*sin(front)*(.562+.438*dt)
  if(y>.047){
   const d=(hit?.16:.112)*(1+.18*sin(t*5.639+j))
   p.oval(x,y,z,d*1.36,d*1.381,dark,.96,.1,0,7)
   p.oval(x,y,z-.021,d,d,c,.954,0,.14,10)
   glint(p,x,y,z-.071,d*(next?3.67:2.28),ivory,.713+.28*hit,proj)
  }
 }
 let prevX,prevY
 for(let j=0;j<bear.length;j++){
  let [dx,h]=bear[j]
  let x=dx*1.881,y=1.782+.617*h+.117*sin(1.47*t+g.phase)+.113*pulse,z=-1.226+.173*j
  const lit=j<1+n*2,open=n===3
  if(j)p.curve(prevX,prevY,z-.173,x*.51+prevX*.49,y*.41+prevY*.59,z-.096,x,y,z,.019,lit?gold:accent,lit?.923:.409,2,0,.623,.776,4)
  const w=lit?.159:.076
  light(p,x,y,z,w*3.51,lit?gold:pearl,.38)
  p.oval(x,y,z-.027,w*.432,w*.531,lit?honey:pale,.923,0,.142,2,6)
  if(lit)glint(p,x,y,z-.054,w*(1+.419*pulse),ivory,.774+.16*sin(3.718*t+j),.237)
  prevX=x;prevY=y
 }
 p.al=old
}
// 斗拱. A new eave rolls out from the bracket instead of floating
// up as an entire roof. The tiles climb along the curve near the end.
function eaves(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w,old=p.al
 const turn=clamp(a.steer,-1,1)
 for(let k of sides)for(let j=0;j<3;j++){
  const stage=j<b.count,lit=stage&&j===b.count-1?smooth(b.glow,0,.569):0
  const start=rise(t,.081*j,.413)
  const draw=stage?start:(1-smooth(t,.614,1.258))*.53
  if(draw<.059)continue
  const root=.766,dx=(1.921-.367*j)*draw,h=.927+.477*j+.107*lit
  const z=-1.08-.216*j
  p.al=old*(stage?.934:.171)
  const edge=t=>h-.349*sin(2.627*t)+.482*t**5
  const n=p.low?9:16
  for(let side=0;side<(p.low?2:4);side++){
   for(let i=0;i<=n;i++){
    const u=i/n,v=u+.011*sin(i*1.63)
    const x=k*(root+dx*u),y=edge(u)
    const w=side===0?.226-.14*u:side===1?.066:side===2?.031:.023
    const offset=side===0?.079:side===1?-.128:side===2?-.165:.103-.109*v
    p.edge(x,y+offset,z-.509*u-.107*side,0,w,w*.76,side===0?deep:side===1?mid:side===2?rim:honey,.982,u*2.417,
     side===0?7:side===1?1:2,!i)
   }
  }
  if(!p.low)for(let m=0;m<12;m++){
   const u=m/12,x=k*(root+dx*u),y=edge(u)
   p.curve(x,.198+y,z-.436*u,x+k*.067,y+.116,z-.53*u,x+k*.121,y-.079,z-.529*u-.196,.023,rim,.726,2,0,.914,.611,5)
   p.oval(x+.041*k,y-.136,z-.21-.51*u,.043,.048,dark,.929,0,0,1,5)
  }
  const tip=k*(root+dx),ty=edge(1),sw=sin(3.18*t+k+j)
  curl(p,tip-.117*k,ty+.021,z-.639,.171,.132,k,-1.659,5.346,.046,rim,.983,2,13)
  for(let m=0;m<3;m++){
   const u=k*(.913+.267*m),w=.231-.051*m,v=h-.417+.097*m
   p.curve(u-w,v,z-.383,u,v-.131,z-.452,u+w,v,z-.398,.077,mid,.971,1,0,.839,.689,7)
   slip(p,u,v-.077,z-.399,w*.561,.168,m%2?deep:rim)
  }
  const x=tip+.083*k*sw-.094*turn
  p.curve(tip,ty-.087,z-.624,x,ty-.173,z-.673,x,ty-.29,z-.695,.021,gold,1,2,0,1,1)
  p.oval(x,ty-.318,z-.692,.093,.136,mid,.982,k*.171,0,7)
  p.ring(x,ty-.324,z-.746,.102,.141,.017,gold,.978,0,.031*sw,0,TAU,2,14)
  tassel(p,x,ty-.417,z-.694,.291+.047*k*sw,t,rim)
  if(lit>.036)glint(p,x,ty-.276,z-.761,.398,gold,lit,.29*sw)
  if(lit>.119&&!p.low)for(let i=0;i<6;i++)sparkDust(p,i,tip,ty,z-.427,(1-lit+i*.096)%1,.142+.526*cos(i),.27+i*.082,pale,lit,k)
 }
 p.al=old
}
export function relics(p,a,b,t,burst){
 switch(a.id){
  case 24:return gimbals(p,a,b,t)
  case 25:return eaves(p,a,b,t)
  case 26:return rain(p,a,b,t)
  case 27:return tiger(p,a,b,t)
  case 28:return fan(p,a,b,t)
  case 30:return ocarina(p,a,b,t)
  case 31:return endless(p,a,b,t)
 }
}

// 蓑衣. A sheet of rain slides off the eaves of the hat. In a coast
// the lines bow inwards and accumulate. Reapplying the throttle tears
// a channel through the two falling curtains.
function rain(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const g=p.pose,q=b.charge,phase=g.phase
 const thump=smooth(b.glow,0,.541),wave=sin(3.711*t+phase)
 const held=rise(t,0,.377)
 const wind=clamp(a.vx/13,-.7,.7)
 if(b.count>1&&thump===0)return
 for(let k of sides){
  const x0=k*.831,h0=1.047+.071*wave,z0=-.616
  const reach=held*(.939+.357*thump-.34*q)+.08*k*wind
  const z=-1.731+.227*k*wave
  const N=p.low?13:32
  for(let j=0;j<(p.low?2:5);j++){
   for(let i=0;i<=N;i++){
    const u=i/N,f=sin(PI*u),w=(.33+.143*q)*(.291+.79*f)
    const X=.8+reach*(.119+u*1.924+.41*f)+j*f*.093
    const y=.168+.777*exp(-u*7)+u*u*(.249+.997*q+.34*thump)+.041*sin(3*u+3.197*t+j)
    const size=w*(j===0?1.18:j===1?.767:j===2?.526:.103)*smooth(u,.024,.177)
    const h=z0-u*(2.729+.24*thump)-f*.571
    p.edge(X*k-wind*u,y+.102*j*f,h-j*.116,k*size,.417*size*u,size*.41,
     j===0?dark:j===1?ash:j===2?pearl:j===3?pale:honey,j===0?.469:.962,u*1.373-t*.591,j===0?8:j<3?7:2,!i)
   }
  }
  for(let j=0;j<(p.low?11:34);j++){
   const R=g.levels[j%12]
   const f=(t*(1.417+.361*R)+j*.3819+g.grain+.213*k)%1
   const h=(1-clamp(f*1.247))*2.693
   const x=k*(1.169+(.61+.513*R)*reach+.619*sin(t*.963+2.391*j)*.462+.476*f)-wind*f*.813
   const vz=z+.711*sin(j*1.77)-f*1.49
   const a=sin(PI*clamp(f*1.227))
   const c=j%7===1?gold:j%3?pearl:pale
   p.curve(x+wind*.69+.138-.14*k,h+.511,vz+.771,x-.041*k+wind*.364+.061,h+.27,vz+.349,x,h+.063,vz,.018+.008*R,c,a,1,0,.061,.334,5)
   if(!p.low&&j%3===1){
    p.curve(x-.17+wind*.37,h+.447,vz+.569,x-.191,h+.19,vz+.22,x-.223,h+.09,vz,
     .047,c,.49*a,8,0,.141,.083,4)
   }
   if(j%2)continue
   if(f<.771)droplet(p,x,h+.113,vz,.038+.016*R,-k*.36,1.716,c,a)
   const slip=clamp((f-.696)/.304)
   if(slip>0){
    let y=sin(PI*slip),r=.413*slip
    p.ring(x,.044,vz,r,r*1.417,.037*(1-slip),ivory,y,floor,.191,phase+j,5.884,2,11,true)
    light(p,x,.079,vz,.419,pearl,.493*y,0,.236)
   }
  }
  if(q+thump>.048){
   const surge=max(q,thump),x=k*(1.741-.214*q+thump*.731)
   p.curve(x0,h0,z0,x,.096,-2,x+k*.337,.67+thump*.491,-3.74,.393,pearl,.889*surge,8)
   p.curve(x0,h0-.128,z0,x,.037,-2.153,x+.377*k,.397+surge,-3.782,.043,ivory,.917*surge,2)
   glint(p,x,.561,-2.894,.522,honey,surge,k*.329)
  }
 }
}
const {exp}=Math
// Tiger tallies. The metal ink separates on the first beat. The seam
// flashes on the return while the true hit volume travels in road space.
function tiger(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const g=p.pose,old=p.al,open=rise(t,0,.416),meet=smooth(t,.567,1.149)
 const pulse=sin(PI*smooth(t,.9,1.523))
 if(t>=2.118)return
 p.al*=1-smooth(t,1.29,2.118)
 for(let k of sides){
  const x=k*(1.274+open*.638-.681*meet+.067*k*g.k)
  const y=.787+.487*sin(PI*clamp(t/1.141))+.08*cos(2.936*t+k+g.phase)
  const z=-1.351-.716*meet+.267*k*g.lead
  const d=(.716+.277*open)*(1-.103*meet)
  for(let j=0;j<4;j++){
   let phi=t*3.481+g.phase+j*.367+k
   const u=x+.71*k
   let x0=u+k*(.726+.227*cos(phi))
   let h=y-.731+.237*j+.361*sin(phi)
   const size=.043+.041*(j%2)
   p.curve(u,y+.087*j,z,x+.741*k,y+.764*cos(phi),z-.421,x0,h,z-1.075,
    size,j===2?gold:j%2?mid:deep,.982,j===2?2:0)
   if(!p.low&&j%2)curl(p,x0,h,z-1.086,.201,.14,k,.41,4.671,.036,honey,.873,2,12)
  }
  light(p,x,y,z,1.286,lightBlue,.376+.346*pulse)
  tally(p,k,x,y,z,d,t)
  glint(p,x-k*.679*d,y+.224*d,z-.109,.226,gold,.686+.301*sin(t*5.881+k),.136*k)
  for(let j=0;j<3;j++){
   let u=x+k*(j*.214-.171)
   p.curve(u,y-.217,z,u-k*.279,.147,z-.18,u+k*.733,.278,z-1.569,.069+(.078*pulse),j%2?gold:deep,.794,0)
   if(pulse>.036){
    const h=1.341+.621*j,v=2.614*pulse+.211*j
    p.curve(k*.23,.36,z,k*v,1.093,z-.91,k*(v+.122),h-.28,z-.671,.063,lightBlue,pulse,2)
   }
  }
  if(pulse>.031){
   glint(p,x*.649,y+.141,z-.241,.793,honey,pulse,-.318*k)
   for(let j=0;j<(p.low?5:17);j++){
    const u=clamp((t-1.042)*1.966+.127*g.levels[j%12])
    sparkDust(p,j,k*.587,.664,z,u,.862+.475*cos(j),.747+.571*sin(j),j%2?gold:lightBlue,pulse,k)
   }
  }
 }
 p.al=old
}

function fan(p,a,b,t){
 // The real eighteen-fold tail is the fan. Its two margins now unroll
 // a shanshui painting on the wind. The ribs survive only as gilt
 // strokes in the retreating wash, never as a second pair of fans.
 const [dark,deep,mid,pale,rim]=p.w,q=clamp(b.charge)
 const launch=envelope(t,0,.31,.51,1.082),clap=smooth(b.glow,0,.552)
 if(b.count===2&&!clap)return
 const pressure=b.yieldAt==null?0:sin(PI*smooth(t-b.yieldAt,0,.316))
 const open=.19+.71*q+.347*launch
 const fade=b.count===2?clap:1
 const old=p.al
 for(let k of sides){
  const sway=k*clamp(a.steer,-1,1)
  const load=b.yieldSide===k?pressure:0
  const dx=1.056+open*.754+.473*sway+.371*clap-.182*load
  const dy=.531+.438*open-.321*sway+.197*clap
  const x=.872+.186*q,y=.978+.19*q,z=-1.761
  const n=p.low?12:29
  p.al=old*fade
  const chill=1-.24*load
  for(let layer=0;layer<(p.low?2:3);layer++){
   let color=layer===0?pale:layer===1?mid:deep
   const amp=.172+.41*open+.216*clap
   for(let j=0;j<=n;j++){
    let v=j/n,ph=3.217*v+layer-t*.681
    let arch=sin(v*PI),lug=sin(v*9.3+k*.62+layer*.954+q*.649)+.31*cos(23*v-layer*2.387)+.21*sin(j*2.817)
    let distance=k*(x+dx*v*(1.073-layer*.066))
    const lower=y-.51*arch-.414*v+dy*v**4+.096*layer*arch
    const upper=lower+arch*(.619*amp*(1.701-.454*layer+lug*.56)+.193*sin(ph))
    let w=(upper-lower)*.5
    p.edge(distance,lower+w,z+.17-.091*layer-.341*arch,0,w,-.068*arch,color,(.36+layer*.16+q*.097)*chill,
     v*1.107,layer?0:8,!j)
   }
  }
  for(let j=0;j<3;j++){
   const m=.947+dx*(.33+.171*j)
   const h=y-.451-.026*j+.125*q,v=.258+.211*q+.071*sin(t*2+j)
   const pz=z-.401+.017*j
   p.curve(m*k,h,pz,k*(m-.07),h+v*.636,pz-.043,(m+.033)*k,h+v,pz,.021,dark,.901,0,0,.83,.021,6)
   for(let s=0;s<4;s++)p.oval(k*(m-.028+.051*cos(j*4+s)),h+(.61+.132*s)*v,pz-.013,.16-.018*s,.052-.003*s,s%2?deep:mid,.784,k*.142,0,0,7)
  }
  for(let m=0;m<(p.low?2:5);m++){
   const v=m*.25,phi=t*3.437+k+v
   const ex=k*(x+dx*(1.123-.187*v))
   const ey=y-.518+dy+(.173+.41*q)*v+.13*sin(phi)+load*.34
   const h=.112+.184*v+sin(phi)*.17
   const width=m===0?.119:m===1?.04:m===4?.061:.016
   p.curve(k*x,y+.364*v,z-.211,k*(x+.807*dx),h,z-.896,ex,ey,z+.29*v-.284,width,m===1?honey:m===0?deep:m===4?pale:rim,.883,m===0?14:m===4?12:2,0,.364,0,15)
   if(m===0||m===3)curl(p,ex,ey,z-.326,.22+.101*v,.211,k,-1.591,6.883,.036,m===0?honey:ivory,.929,12,14)
   if(q>.883&&m===1)glint(p,ex,ey,z-.317,.241,honey,.988,k*.349)
  }
  if(clap>.013&&!pressure){
   const u=1-clap
   for(let j=0;j<3;j++){
    const r=(1.372+.413*q)*(1+.637*u)-.134*j
    p.ring(k*x,.38,z-u*1.281,r,r,(j===1?.03:.089)*clap,j===1?honey:j%2?pale:mid,.866*clap,.129*k,0,
     (k<0?PI-.687:.687)-.71,1.421,j===1?2:12,18,true)
   }
  }
 }
 p.al=old
}
// 陶埙. Draw the body as a fired clay taper, then fit each hole and
// the outgoing breath to the curved face. Three peals leave the mouth.
function ocarina(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const g=p.pose,n=b.count
 const q=n>=3?0:clamp(b.charge)
 const push=smooth(b.glow,0,.569),grow=rise(t,0,.36)
 const reach=1+.126*(a.air||a.drift>.46?1:0)
 if(n===3&&push<=0)return
 for(let k of sides){
  const u=sin(t*3.12+g.phase+k),x=k*(1.289+.478*grow+.171*push+.069*u)
  const y=.811+.148*sin(t*2.414+k)+.231*grow
  const z=-1.73+.247*u
  const d=(.507+.127*q+.102*push)*grow
  const X=x+.141*k,Y=y+.727*d
  const power=q*.396+.324+push*.237
  const phase=g.phase+k
  light(p,x,y,z,d*2.18,lightBlue,power)
  for(let i=0;i<=15;i++){
   const f=i/15
   const h=sin(PI*f)**.593*d*(.872-.386*f)
   p.edge(x+k*f*f*.194,y+d*(2*f-1),z,h,-h*k*f*.11,.083*h,i<7?deep:mid,.976,f*1.23,7,i===0)
  }
  for(let j=0;j<3;j++){
   const a1=j*2.094+t*.347
   const xx=x+cos(a1)*d*.396,h=y+.457*sin(a1)*d
   const r=.154*d
   p.oval(xx,h,z-.104,r*1.172,r*1.273,dark,.99,-k*.469,0,1,9)
   p.ring(xx,h,z-.116,r*1.162,r*1.25,.021,j<n?gold:pale,.899,0,-k*.476,0,TAU,2,11)
   if(j<n)glint(p,xx,h,z-.144,.161,gold,.931)
  }
  p.oval(X,Y,z-.072,.149,.063,dark,.986,-k*.116)
  p.ring(X,Y,z-.102,.141,.081,.019,honey,.931,.114,-k*.177,0,TAU,2,13)
  for(let j=0;j<(p.low?2:5);j++){
   const u=(t*.747+j*.203+g.grain)%1,weight=sin(PI*u)
   let x0=X+k*(.241+.539*u)
   let y0=Y+.281*u+.391*sin(u*PI+phase)+.392*q
   let z0=z+.489-u*.444
   p.curve(X,Y,z-.116,X+.14*k,Y+.57+q*.386,z+.14,x0,y0,z0,.117,j%2?lightBlue:pale,.911*weight,8)
   curl(p,x0,y0,z0,.319,.227,k,-.633,5.318,.036,pale,.816*weight,2,13,.319,rim)
  }
  for(let j=0;j<3;j++){
   const u=(t*.882+.313*j+g.grain)%1,v=sin(PI*u)
   const radius=.497+(u*.52+.438*push)*reach
   p.ring(x,y,z-.217-u*.776,radius,radius*.917,.088*v,j===0?gold:lightBlue,.874*v,.419,-k*.166,t*1.641+j,5.171,j===0?2:0,23,true)
  }
  if(push>.01)glint(p,X,Y,z-.237,.636,honey,push,k*.561)
 }
}

// 盘长. Let the crossing strand lead the loose end, then tighten the
// opposite side of the knot after a successful change of lane.
function endless(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const g=p.pose,turn=clamp(a.vx*.093,-1,1),snap=smooth(b.glow,0,.535)
 const settle=rise(t,0,.453)
 if(b.count===3&&snap===0)return
 for(let k of sides){
  const follows=b.side0===-k,tilt=sin(t*3.651+g.phase+k)
  const pull=(follows?.273:0)+k*turn*.22
  const x=k*(1.158+.587*settle+.127*tilt+pull)-turn*.266
  const h=.863+.279*settle+.251*tilt+.137*snap
  const z=-1.367+.277*tilt-.176*k+.343*pull+snap*.582
  const d=(.691+.237*settle)*(follows?1.094:.94)
  const ang=.762*k+.294*turn-.178*tilt
  const seq=t*.84+g.phase
  light(p,x,h,z,d*1.346,mid,.472+.37*snap)
  for(let j=0;j<2;j++){
   const D=j===0?1:-1
   const x1=.281*k+.137*D,sw=sin(t*4.81+k)
   for(let l=0;l<3;l++){
    const ty=j*.177+.09
    const n=p.low?8:19
    for(let i=0;i<=n;i++){
     const u=i/n,q=sin(PI*u)
     const v=cos(seq+u*TAU+D*.746)*q*.213
     const X=mix(x1,x,u)+k*(.691*q+.313*v)+q*turn*.367
     const Y=mix(.719+ty,h-.297,u)+q*(.196*D+v-.446)
     const Z=mix(-.787,z,u)-q*1.293+v*.385
     const w=(l===0?.078:l===1?.048:.012)*(.816+.239*q)
     p.edge(X,Y+(l===2?.029:0),Z-.026*l,-k*u*w,w*(1-u),.13*w,l===0?dark:l===1?mid:honey,.963,u*1.446-t*.371,l===2?2:1,!i)
    }
   }
   const rx=x+.331*D*d,ry=h-.473*d
   p.curve(rx,ry,z,x+.16*D*d,h-.527,z+.043,x-.051*turn,h-.619,z-.033,.044,deep,.972,1,0,.839,1)
  }
  knot(p,x,h,z,d,t,ang+.739)
  tassel(p,x-.051*turn,h-.561*d,z-.029,.53+.084*tilt,t+g.grain,mid)
  if(follows||snap>.021)glint(p,x,h,z-.192,.266+.317*snap,honey,.591+snap*.37,ang)
  if(snap>.01){
   for(let j=0;j<3;j++){
    let u=clamp((1-snap)*1.516-j*.252)
    p.curve(x,h,z,x+k*(.737+.27*j),h+.279*u,z+.574,x*.691,h+.437,z+1.29+u*3.467,
      (.116-.021*j)*sin(PI*u),j===1?gold:mid,.914,11,2)
   }
  }
 }
}

import {TAU} from '../util.js'
import {smooth,clamp,mix} from '../data.js'
import {sides,ink,ivory,gold,honey,milk,cinnabar} from './paper.js'
import {loong,totem,eye,swell,bud,slip,petal,ribbon,wing,moth,carp,tassel} from './ornament.js'
import {rise,glint,light,curl,droplet,sparkDust,envelope} from './filaments.js'
import {backtrack} from './tracery.js'
const {sin,cos,abs,min,max,PI,sqrt}=Math
const floor=PI*.5
const glaze=[.629,.916,.978],cobalt=[.094,.321,.669],azurite=[.224,.659,.893]
const lacquer=[.824,.171,.076],cochineal=[.579,.121,.168],orange=[1,.457,.128],peach=[1,.667,.432]
const malachite=[.294,.718,.664],fog=[.876,.977,.963],jade=[.578,.821,.684]
// 青花. Three different scales of water — the dark load-bearing
// curl, the thin band of white glaze and drops carried off the crest.
function pearl(p,k,x,y,z,d,t,turn){
 const a=sin(5.189*t+turn),v=.084+.023*a,u=.39*d
 p.curve(x,y,z,x-.317*k*d,y+.138*d,z-.057,x-u*k,y-.14*d,z-.156,.029*d,glaze,.974,2,0,.083,.124)
 const px=x-u*k,py=y-.141*d
 light(p,px,py,z-.22,d*.346,azurite,.872)
 p.oval(px,py,z-.233,v*d,v*d,ivory,.993,.09,.07,7,9)
 glint(p,px,py,z-.251,d*(.173+.073*a),milk,.951,.41*k)
}
export function river(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim,bright]=p.w
 const ph=p.pose?.phase||0,good=p.pose?.k||1,old=p.al
 const beat=1-smooth(t,.311,.946)
 for(let k of sides){
  const g=rise(t,k===good?0:.014,.132)
  const dive=smooth(t,k===good?.184:.199,k===good?.258:.273)
  const phase=ph*.49+3.76*t+k*.617
  const drift=.13*sin(phase)+.041*sin(2*phase)
  const x=k*(1.18+g*(.746+.178*beat+drift)-.479*dive),y=.216+g*(.651+.676*beat+.197*cos(phase))*(1-.773*dive),z=-1.679+.237*cos(phase+.32)+1.883*dive
  const neck=.54+.36*beat
  const n=p.low?12:23
  p.al=old*(.574+.426*beat)
  for(let j=0;j<(p.low?3:6)&&dive<.985;j++){
   const h=j===0?1:j===1?.773:j===2?.128:j===3?.282:j===4?.04:.062
   const off=j===2?.733:j===3?-.381:j===4?-.767:j===5?.112:0
   const c=j===0?dark:j===1?cobalt:j===2?pale:j===3?mid:j===4?honey:glaze
   for(let i=0;i<=n;i++){
    const u=i/n,v=1-u,w=sin(u*PI),f=smooth(u,.442,1)
    const cx=mix(k*.711,x,u)+k*(.273+.483*g)*w*w
    const cy=.249+.106*w+y*f-.237*u+.054*sin(phase+5*u)*w
    const cz=mix(-1.739,z,u)-1.024*w+.189*sin(phase-6*u)*w
    const r=(.091+.189*g)*(w*.57+.643*u+.088)
    const dx=r*k*f,dy=r*(1-f)*.681
    p.edge(cx+dx*off,cy+dy*off,cz-.018*j,dx*h,dy*h,.013*h,c,.951*(1-dive*.874),
     u*1.58,j===0?0:j>3?2:7,!i)
   }
  }
  const curlX=k*(1.684+.191*cos(phase+.53)),cx=.481+.114*sin(phase),h=.404+.076*sin(phase); 
  const active=envelope(t,.162,.317,.481,.93)
  for(let j=0;j<(p.low?2:4);j++){
   const s=.371+j*.129
   const w=s*(.243+.737*beat)
   p.curve(k*(.674+.097*j),.129,.948,k*(1.779+.441*active),.114,-1.359,curlX+.049*k*j,.157,-3.041-.084*j,
    w*(j?j===2?.054:.149:.406),j===0?deep:j===1?mid:j===2?milk:glaze,.84,j?7:0,1,.299,.016,13)
  }
  for(let j=0;j<(p.low?2:4);j++){
   const mult=1-(j%2)*.097
   const w=(j===0?.163:j===1?.084:j===2?.023:.027)*(.553+.553*beat)
   const r=.671+.329*beat
   curl(p,curlX+k*(j<2?0:.071),cx+(j===3?-.042:.012*j),-2.48-.029*j,
    (.517+.164*active)*r*mult,h*r*mult,k,-2.228-.229*active,8.411+.508*sin(phase*1.147),w,
    j===0?cobalt:j===1?mid:j===2?pale:azurite,.884,j===0?0:j===1?7:2,32,-.432)
  }
  if(!p.low){
   for(let i=0;i<5;i++){
    const u=(t*1.536+i*.173+.074*ph)%1,px=mix(curlX+k*.141,k*1.176,u),py=.238+sin(PI*u)*(.716+.083*i+.391*active)
    const v=.058*(1-u*.686)
    p.oval(px,py,-2.427-.143*i,v,v*1.487,i%2?ivory:glaze,sin(PI*u),-k*(.491+u*1.28),.291,7,6)
    if(active&&i%2)glint(p,px,py,-2.481-.143*i,v*4,honey,sin(PI*u)*active,.244*k)
   }
  }
  // The base of the horn and the pupils catch the light separately.
  const d=g*(.691+.332*beat)*(1-dive)
  if(d>.042){
  light(p,x,y,z,.926*d,azurite,.425)
  loong(p,k,x,y,z,d,t+.18*ph)
  if(!p.low){
   glint(p,x-.17*k*d,y+.166*d,z-.186,.092*d,honey,.991,k*.176)
   pearl(p,k,x-.704*k*d,y-.065*d,z-.231,d,t,ph)
  }
  }
  for(let j=0;j<(p.low?4:16);j++){
   const u=(t*(.871+.113*(j%4))+j*.445+phase*.064)%1
   const angle=3.714*j+ph,h=1.172+.694*sin(angle)
   const r=(.021+.029*cos(j*6.723)**2)*(1.22-u*.434)
   const px=k*(1.374+u*(.942+.555*cos(angle))+.36*beat)
   const py=.221+h*sin(u*PI)*neck
   droplet(p,px,py,z-.417-u*1.232,r,-k*(.047+u*1.728),2.08,j%3?glaze:bright,sin(PI*u))
  }
 }
 p.al=old
}

// Follow the actual guided crossing. The collision remains on the head,
// so the tail is launched thin and quickly loses opacity.
export function procession(p,m,t){
 const [dark,deep,mid,pale,rim,bright]=p.w
 const k=m.side,ph=p.inkTail?.phase||0
 const n=p.low?10:21,line=backtrack(p,m,12.753,n)
 const turn=ph+.81*t+.34*k
 const grow=rise(t,0,.149),surface=rise(t,.057,.121)
 const y=.186+(.926+.219*cos(2.917*t+turn))*surface
 for(let j=0;j<(p.low?3:6);j++){
  const weight=j===0?1:j===1?.827:j===2?.203:j===3?.246:j===4?.06:.085
  const off=j===0?0:j===1?.026:j===2?.652:j===3?-.383:j===4?-.711:.209
  const tone=j===0?deep:j===1?mid:j===2?glaze:j===3?cobalt:j===4?honey:pale
  for(let i=0;i<=n;i++){
   const u=i/n,v=1-u,idx=i*3
   const shaft=Math.max(.02,(.433-.232*u)*(1-u*u))
   const py=line[idx+1]+max(shaft+.157,y+.463*sin(TAU*u-turn)*sin(PI*u)-.331*u)
   const l=max(0,idx-3),r=min(n*3,idx+3)
   const dx=line[r]-line[l],dy=line[r+1]-line[l+1]+.358*(line[r+2]-line[l+2])
   const gain=shaft/sqrt(dx*dx+dy*dy+.00061)
   const nx=-dy*gain,ny=dx*gain
   p.edge(line[idx]+nx*off,py+ny*off,line[idx+2]-.009*j,nx*weight,ny*weight,0,
    tone,(.73+.25*v)*grow*(1-smooth(u,.442,1)),u*2.716,j===0?0:j<4?7:2,!i)
  }
 }
 if(!p.low&&m.distance>3.52)for(let i=1;i<17;i+=2){
  const j=i*3,u=i/n
  const v=max((.433-.232*u)*(1-u*u)+.157,y+.463*sin(TAU*u-turn)*sin(PI*u)-.331*u)
  const size=.194*(1-u*.54)
  p.ring(line[j],line[j+1]+v,line[j+2]-.146,size,size*1.36,.018,i%3?glaze:honey,.881*(1-u),.247,k*u,PI*.19,2.949,2,8,true)
  droplet(p,line[j]+k*.161,line[j+1]+v+.471*abs(cos(turn+u*3.71)),line[j+2],.068,-k*1.144,2.317,glaze,1-u)
 }
 const d=(1.123+.139*grow)*surface
 if(d>.041){
 light(p,0,y+.033,0,.87*surface,azurite,.583)
 loong(p,k,0,y,.012,d,t+.191*turn)
 glint(p,-k*.184,y+.188,-.168,.211,honey,.998,k*.143)
 }
 p.oval(0,.067,0,m.w*.777,m.w*.817,deep,.933,0,floor,0,10)
 p.ring(0,.106,0,m.w,.888*m.w,.061,glaze,.78,floor,0,turn,5.89,7,14,true)
}

// 朱雀. Long primaries turn over in sequence; small coverts ripple
// along the shoulder. Every dropped fire feather starts at the real root.
function pinion(p,x,y,z,k,dx,dy,dz,r,ang,c,border,rib,tip,haze=false){
 const n=p.low?6:11,w=sqrt(dx*dx+dy*dy)+.00001
 const sx=-dy*k/w,sy=dx*k/w
 for(let layer=0;layer<(p.low?2:3);layer++){
  const span=layer===0?1:layer===1?.812:.097,off=layer===1?.11:layer===2?-.174:0
  for(let j=0;j<=n;j++){
   const u=j/n,f=sin(PI*u)
   const px=x+dx*u+sx*ang*f,py=y+dy*u+sy*ang*f,pz=z+dz*u-.19*f-.019*layer
   const radius=r*(f*(1.332-.657*u)+.118*(1-u))
   const tone=layer===2?rib:layer===0?border:u>.761?tip:c
   p.edge(px+sx*off*radius,py+sy*off*radius,pz,sx*span*radius,sy*span*radius,
    -.15*span*radius,tone,(haze?.816:.984)*(1-smooth(u,.921,1)),u*1.46,layer===2?2:layer===0?0:11,!j)
  }
 }
}
export function vermilion(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.pose?.phase||0,old=p.al
 const fire=b.count?.183+(b.count-1)*1.355:-1
 for(let k of sides){
  const plume=(b.count===2?1:-1)===k?envelope(t-fire,-.031,.112,.297,.68):0
  let lift=rise(t,k===p.pose?.k?.034:0,.287)
  let x=.738*k,y=.716+.077*sin(t*4.27+k),z=-1.321
  const phase=4.517*t+ph*.451+k*.317
  const h=.691+.322*bloom+.17*plume
  p.al=old*(.873+.127*bloom)
  light(p,x*2,y,z,.946,orange,.258+plume*.46)
  for(let j=p.low?5:8;j>=0;j--){
   const u=j/(p.low?5:8)
   const flap=sin(phase-u*1.214)
   const angle=(-.119+.993*u+.19*flap)*lift
   const d=(1.041+u*1.347+.117*sin(1.824*j+ph))*h*lift
   const root=k*(.069+.536*u)
   const dx=d*k*cos(angle),dy=d*sin(angle)
   const dz=-.362-.774*u-.49*flap
   pinion(p,x+root,y-.121+.39*u,z-.381*u,k,dx,dy,dz,.151+.051*u,
    -.196+.084*sin(phase+u),j%2?mid:lacquer,deep,j%3?peach:honey,j%3?orange:rim)
   if(!p.low&&j%2===1){
    const age=(t*1.83+u+ph)%1
    let ex=x+root+dx,ey=y-.117+.39*u+dy
    glint(p,ex,ey,z+dz-.373*u,.132+.097*plume,honey,sin(PI*age)*(.651+plume*.34),k*angle)
   }
  }
  for(let j=0;j<(p.low?2:5);j++){
   const d=j*.211
   pinion(p,x,y-.134+.197*d,z-.16,k,k*(.816+.527*d)*lift,(.119+.682*d)*lift,-.651,.146,-.081,rim,deep,ivory,mid)
  }
  curl(p,x+k*.383,y+.171,z-.68,.49,.304,k,3.864,-7.817,.058,orange,.962,6,18,0,honey)
  if(plume>.007){
   let u=rise(t-fire,0,.626)
   const d=(1-u*.7)
   pinion(p,k*1.073,.663-.372*u,-2.063-2.32*u,k,k*.634*d,-.331*d,-1.32*d,.249*d,.17*d,mid,deep,honey,orange)
  }
  if(!p.low)for(let j=0;j<14;j++){
   let f=(t*1.312+j*.117+ph)%1,dx=.798+f*(.629+.117*j)
   let r=.024+.028*(j%3===1)
   const dy=.238+(.141+.096*j)*sin(PI*f)
   p.oval(k*dx,dy,-1.636-f*(1.713+.234*plume),r,r*(2.1+plume),j%2?orange:honey,sin(PI*f),-k*(.251+1.117*f),f*.74,2,5)
  }
 }
 p.al=old
}
export function fireFeather(p,m,t){
 const [dark,deep,mid,pale,rim]=p.w
 const k=m.side||1,w=m.w,ph=p.inkTail?.phase||0
 const fall=1-rise(t,0,.188)
 const x0=-k*w*.587,y0=.087+fall*.374
 p.oval(0,.057,0,w*.918,1.781,deep,.664,k*.331,floor,0,13)
 p.ring(0,.098,0,w,w*.986,.064,mid,.843,floor,0,ph+t,5.897,0,19,true)
 for(let i=0;i<=16;i++){
  const u=i/16,f=sin(PI*u)
  const width=w*.489*(1.398-u*.694)*f
  const x=mix(x0,k*w*.591,u)+.261*k*f
  p.edge(x,y0+.143*f,-1.312+u*2.916,width,.048*width,-width*k*.636,i<14?mid:orange,.978,u*2.21,11,i===0)
 }
 p.curve(x0,y0+.03,-1.512,k*.337,y0+.314,.338,k*w*.591,y0+.031,1.612,.056,honey,.959,2,1,.446,.01,13)
 for(let j=1;j<8;j++){
  const u=.114*j,f=sin(PI*u),dx=mix(x0,k*w*.591,u)+.261*k*f
  const h=y0+.171*f,z=-1.312+u*2.916
  for(let i of sides){
   p.curve(dx,h,z,dx+i*w*.271,h+.358*abs(cos(j+t*4.617)),z+.041,
    dx+i*.491*w*f,h+.161,z+.626,.062,j%2?orange:gold,.934,7,0,.281,.11,6)
  }
 }
 light(p,0,.194,0,w*.962,orange,.438)
}

// A turned square fret: the shell of the bronze ding is assembled
// from opposing halves. On the first guard the ears spring outwards.
function fret(p,x,y,z,k,d,c,w){
 p.path([[x,y,z,w],[x+k*d,y,z,w],[x+k*d,y+d,z,w],[x+k*d*.267,y+d,z,w],
  [x+k*d*.267,y+.316*d,z,w],[x+k*.681*d,y+.316*d,z,w],[x+k*.681*d,y+.63*d,z,w*.867]],c,.98,6)
}
export function mask(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const l=rise(t,.034,.294),v=b.retort?smooth(b.glow||0,.021,.553):0
 const swing=v*sin(PI*v),y=.981+.056*cos(t*3.188),z=-1.823
 for(let k of sides){
  const x=k*(1.124+.547*l+.397*swing)
  const scale=.844*l+.097*v,r=.724*scale
  // A single beast split along the central flange of the vessel.
  // Work from the recessed field outwards, gilding only the raised lip.
  const u=scale,xx=x-.137*k*u,h=y-.036
  const px=xx+k*.834*u,py=h+.046+.43*swing
  const line=(points,colour,a=1,style=6,depth=.08)=>{
   for(let i=0;i<points.length;i++){
    const [dx,dy,width]=points[i],back=points[Math.max(i-1,0)],next=points[Math.min(i+1,points.length-1)]
    let vx=(next[0]-back[0])*k,vy=next[1]-back[1]
    let d=width*u/sqrt(vx*vx+vy*vy+.00001)
    p.edge(xx+dx*k*u,h+dy*u,z-depth+.263*dx*dx*u,-vy*d,vx*d,.12*d,colour,a,i*.359,style,!i)
   }
  }
  p.oval(xx+.126*k*u,h+.029,z-.013,.744*u,.547*u,deep,.987,.277*k,.279,6,14)
  line([[-.691,-.411,.127],[-.491,.086,.264],[-.21,.246,.327],[.143,.177,.367],[.497,.23,.306],[.733,.52,.228],[.391,.899,.143],[.092,.923,.019]],dark)
  line([[-.641,-.376,.012],[-.497,.117,.091],[-.147,.383,.106],[.23,.286,.118],[.543,.441,.116],[.547,.677,.103],[.242,.893,.148],[.073,.923,.002]],mid,.989,6,.172)
  line([[-.636,-.364,.016],[-.494,.122,.026],[-.148,.424,.024],[.273,.341,.023],[.57,.48,.023],[.594,.703,.013],[.232,.964,.027],[.074,.921,.009]],gold,.969,2,.225)
  line([[.131,.347,.02],[.322,.612,.085],[.193,.733,.034],[.029,.561,.029],[.139,.509,.021],[.207,.599,.014]],rim,.889,6,.239)
  line([[-.587,-.434,.043],[-.298,-.578,.118],[.181,-.438,.104],[.438,-.497,.038],[.446,-.611,.017]],mid,.997,6,.137)
  line([[-.601,-.421,.019],[-.312,-.552,.031],[.192,-.392,.024],[.462,-.431,.009]],honey,.947,6,.185)
  line([[-.176,-.529,.037],[-.237,-.736,.039],[-.063,-.653,.007]],gold,.971,6,.217)
  line([[-.677,-.427,.026],[-.633,-.206,.079],[-.397,-.146,.041],[-.419,-.269,.027],[-.511,-.276,.017]],rim,.972,6,.201)
  // Stalked eye under a long ridge, with the gilded pupil recessed.
  line([[-.411,.021,.026],[-.181,.174,.077],[.063,.047,.124],[.371,.104,.12],[.712,.329,.011]],dark,.987,6,.216)
  p.oval(xx+.041*k*u,h+.018,z-.29,u*.211,u*.223,mid,.992,.19*k,.097,6,12)
  p.ring(xx+.042*k*u,h+.021,z-.359,u*.209,u*.193,.021,gold,.989,.141,.181*k,0,TAU,6,14)
  p.oval(xx+.039*k*u,h+.021,z-.388,u*.118,u*.132,dark,.994,0,.223,7,11)
  p.oval(xx+.033*k*u,h+.018,z-.409,u*.061,u*.077,rim,.998,0,.124,6,9)
  glint(p,xx-.019*k*u,h+.089,z-.46,.129+v*.293,honey,.769+.228*v,.174*k)
  line([[-.388,.129,.013],[-.137,.302,.049],[.149,.186,.039],[.368,.221,.031],[.592,.378,.009]],pale,.998,2,.364)
  line([[.192,-.228,.014],[.483,-.162,.067],[.772,.17,.039],[.971,.082,.012]],mid,.992,6,.29)
  line([[.219,-.167,.009],[.522,-.089,.019],[.771,.21,.024],[.998,.131,.011]],gold,.975,2,.317)
  fret(p,px,py-.189,z-.02,k,.326+.224*swing,mid,.063)
  if(!p.low){
   fret(p,px-.027*k,py-.173,z-.088,k,.327+.223*swing,honey,.013)
   fret(p,xx+.419*k*u,h-.444,z-.304,k,.222,malachite,.023)
   p.curve(xx-.312*k,h-.351,z-.19,xx-.782*k,h-.359,z-.409,k*.691,.617,-2.353,.074,mid,.963,6,0,.547,.026)
   p.curve(xx-.278*k,h-.329,z-.226,xx-.746*k,h-.293,z-.435,k*.621,.648,-2.371,.021,honey,.877,2)
  }
  if(v>.01){
   const w=1-v
   p.curve(k*.49,.197,-2.549,k*(2.711+w),.489,-3.197,k*(2.481+w),1.813,1.427,.21,malachite,v,7)
   for(let i=0;i<(p.low?4:13);i++){
    const f=clamp(1.343*w-.042*i)
    sparkDust(p,i,x,.581,z,f,.591+.09*i,.714+.087*i,i%2?honey:pale,v,k)
   }
  }
 }
}
// Feitian silk. Each band flips through a quarter turn over the jump
// and is subsequently drawn out across the landing shock.
function band(p,k,x,y,z,t,span,q,len,c,edge,offset,flat=false){
 const n=p.low?10:23
 for(let j=0;j<(p.low?1:3);j++){
  let v=j===0?0:j===1?.846:-.846,w=j===0?.153:.014
  for(let i=0;i<=n;i++){
   const u=i/n,a=3.816*u+t+offset
   const twist=2.118*u+1.736*sin(a)+offset+q*.46
   const width=(.633+.393*sin(PI*u))*(1-u**6)
   const dx=k*width*cos(twist),dy=width*sin(twist)
   const px=x+k*(u*span+cos(a)*.619*sin(PI*u))
   const py=y+sin(a)*(.121+.537*u)*(flat?.35:1)+q*.417*u+.209*offset
   const pz=z-u*len+sin(a*1.33)*.388*u
   p.edge(px+dx*.151*v,py+dy*.151*v,pz-.014*j,dx*w,dy*w,w*.26,j?edge:c,.961*(1-u**7),u*2.417,j?2:11,!i)
  }
 }
}
export function deer(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const q=smooth(a.air,0,.442),l=rise(t,0,.38)
 const age=.598-(b.glow||0)
 const wave=b.fired?1-smooth(age,.064,.561):0,phase=p.pose?.phase||0
 const old=p.al
 if(b.fired&&age>.596)return
 for(let k of sides){
  p.al=old*(b.fired?wave:.981)
  const x=k*(.916+.291*q+.631*(b.fired?1-wave:0)),y=.761+.177*q
  for(let j=0;j<(p.low?2:4);j++){
   const i=j-1
   const h=y+.117*i
   const tone=[mid,rim,malachite,peach][j]
   band(p,k,x+.118*i*k,h,-.916+.254*i,t*3.19+.761*k+phase,
    l*(1.161+.272*i+.69*q+.284*wave),q,3.342+.161*i,tone,j%2?gold:pale,.614*i)
  }
  p.curve(x,.496,-1.633,x+.211*k,1.771,-1.924,x+.777*k,1.902+q*.284,-1.967,.046,gold,.912,6,0,.836,.081)
  for(let j=0;j<3;j++){
   const dx=x+k*(.119+.147*j),dy=1+.269*j
   p.curve(dx,dy,-1.781,dx-.158*k,dy+.196,-1.994,dx-.097*k,dy+.421,-2.013,.039,honey,.923,6,0,.716,.053,6)
   if(!p.low)glint(p,dx-.097*k,dy+.421,-2.023,.118+.059*q,honey,.876,k*.716)
  }
  if(!p.low)for(let i=0;i<8;i++){
   const g=(t*1.117+i*.118+phase)%1
   const r=.021+.021*(i%2)
   p.oval(x+k*(.139+g*(.78+.194*i)),.19+.319*(i%4)+.749*sin(PI*g),-1.316-g*2.606,r*1.17,r*2.417,i%3?ivory:gold,sin(PI*g),k*(.281+g),g,2,5)
  }
 }
 p.al=old
}
export function landingSilk(p,m,t,k){
 const [dark,deep,mid,pale,rim]=p.w
 const a=t/m.life
 const ph=p.inkTail?.phase||0
 for(let j=0;j<(p.low?1:3);j++){
  const off=.314*j
  band(p,k,-k*.813,.652+.213*j,2.238,ph+4.611*t,1.258,1-a,4.184,j===0?mid:j===1?malachite:rim,honey,off,true)
 }
 for(let j=0;j<6;j++){
  const f=(a+.167*j)%1,x=k*(1.317-.363*f),z=2.26-j*.944
  sparkDust(p,j,x,.293,z,f,.296+.781*sin(j*3.57)**2,.481,j%2?gold:pale,1,k)
 }
}

// 疏梅. Branches bend under the snow and release a few petals when
// the drift finishes. Only the stationary bough across the road trips
// the following driver.
const branches=[
 [[0,0,.068],[.224,.236,.063],[.635,.183,.067],[.91,.268,.066],[1.291,.541,.052],[1.524,.579,.041],[1.892,.954,.016],[2.174,1.045,.004]],
 [[.603,.201,.062],[.879,.745,.039],[.816,.987,.031],[1.038,1.281,.02],[1.327,1.347,.004]],
 [[1.234,.499,.026],[1.433,.903,.017],[1.671,.981,.004]],
 [[1.518,.581,.031],[1.941,.417,.017],[2.063,.544,.004]],
 [[.899,.816,.027],[.612,1.053,.009],[.563,1.231,.001]]
]
const blossom=[[.573,1.191,.127],[.986,1.244,.177],[1.272,1.337,.09],[1.417,.852,.14],[1.737,.841,.158],[2.017,1.032,.124],[1.888,.437,.206],[.803,.598,.194],[1.291,.497,.097]]
const pinkWhite=[1,.781,.763],carmine=[.823,.156,.217],rose=[.962,.47,.521]
export function plum(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const phase=p.pose?.phase||0,charge=a.drift||0
 const flurry=smooth(b.glow||0,0,.531)
 for(let k of sides){
  const x=k*.798,y=.372,h=rise(t,.041,.378),z=-1.526
  const d=(.669+.183*charge+.137*h+.119*flurry)*h
  const wave=cos(t*3.216+.928*k+phase)*.036+.076*charge*k*a.slideDir
  const drop=(1-h)*.214+.317*flurry
  for(let j=0;j<(p.low?3:5);j++){
   const line=branches[j]
   for(let r=0;r<(p.low?1:2);r++){
    for(let i=0;i<line.length;i++){
     const [u,v,w]=line[i],prev=line[max(0,i-1)],next=line[min(line.length-1,i+1)]
     let dx=k*(next[0]-prev[0]),dy=next[1]-prev[1],g=(r?.31:1)*w/sqrt(dx*dx+dy*dy)
     const px=x+k*(u+wave*v)*d,py=y+v*h-drop*u*.36
     p.edge(px,py+r*w*.719,z-d*u*.21-.018*r,g*dy,g*-dx,.024*w,r?ivory:dark,.976,i*.317,r?1:0,i===0)
    }
   }
  }
  for(let j=0;j<(p.low?4:blossom.length);j++){
   const [u,v,w]=blossom[j],q=.146*sin(t*2.416+j+phase)
   let ex=x+k*(u+wave*v)*d,ey=y+v*h-drop*u*.36,ez=z-d*u*.21-.061
   const f=rise(t,.018*j,.374)
   petal(p,ex,ey,ez,w*f,k*(q+j*.62),j%3?rim:pinkWhite,5,q+.191,.962)
   if(!p.low&&j%2===1){
    p.oval(ex,ey,ez-.071,.041,.031,carmine,.95)
    p.oval(ex+.029,ey+.025,ez-.091,.021,.019,honey,.989)
   }
  }
  const count=p.low?4:11
  for(let i=0;i<count;i++){
   const u=(i*.237+t*(.436+.053*(i%3))+phase)%1
   const px=x+k*(1.198+sin(i*7.89)*.481)+.471*sin(u*4.117+phase+i)+k*flurry*u
   const py=.147+(1-u)*1.49+.327*sin(u*PI)*flurry,pz=z-.841-1.347*u
   const angle=.837*i+t*6.263
   p.oval(px,py,pz,.063,.099,i%2?rose:ivory,.913*sin(u*PI),angle,angle*.719,11,6)
  }
  p.curve(k*1.089,.166,-.48,k*(1.286+.497*charge),.133,-1.934,k*1.846,.096,-3.844,.119,ivory,.769*charge+.181,0,1)
 }
}
export function snowTrace(p,m,d,t){
 const [dark,deep,mid,pale,rim]=p.w
 const k=m.side||1,w=m.w
 const phase=p.inkTail?.phase||0
 p.oval(0,.097,0,w,w*1.41,pale,.685,.139*k,floor,0,15)
 p.curve(-k*w,.116,1.747,-k*.451,.112,-.694,k*w,.132,-1.621,.123,dark,.994,0,1,.616,.031,12)
 p.curve(-k*w*.823,.128,.643,-k*.763,.151,-.211,-k*w*.773,.116,-1.853,.078,dark,.946,1,1)
 p.ring(0,.133,0,w,m.len*.54,.037,rose,.931,floor,-.14,t*.931,5.242,1,19,true)
 for(let j=0;j<(p.low?3:7);j++){
  const a=phase+2.39*j+t*.282
  const f=(j*.171+t*.468)%1
  const x=w*.721*cos(a),y=.17+.671*sin(PI*f)**2,z=m.len*.391*sin(a)
  petal(p,x,y,z,.279+.131*cos(a*4.112),a,j%2?rim:rose,5,1.257-f)
  if(!p.low)droplet(p,x+.18,y+.139,z-.114,.061,a,1.341,j%2?ivory:rose,sin(PI*f))
 }
}
// The sun is mostly an empty aperture, open in the direction of travel.
// Three feet are picked out at the lower rim, with gold leaf breaking
// away and burning out behind each primary.
export function crow(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim]=p.w
 const g=rise(t,.013,.39),ph=p.pose?.phase||0
 const y=.729+.056*sin(t*4.217),r=(1.563+.471*bloom)*g,z=-.462
 for(let j=0;j<3;j++){
  const h=y+.073*j,span=r-.139*j
  p.ring(0,h,z,span,.786*span,[.093,.042,.016][j],j===0?deep:j===1?rim:honey,.934,.196,.051,0,TAU,j?2:0,p.low?17:33)
 }
 for(let i=0;i<(p.low?9:25);i++){
  let m=i/(p.low?9:25),a=TAU*m+.214*ph+t*.429
  const x=cos(a)*r,v=y+sin(a)*r*.796
  if(v<.17)continue
  const q=.746+.241*sin(t*7.736+i)
  p.path([[x*.961,v,z,.018],[x*q*.31+x,y+(v-y)*(1.171+q*.128),z-.113,.003]],i%2?gold:rim,.91,2)
  if(!p.low&&i%5===1)glint(p,x,v,z-.181,.286,ivory,.426+.437*q,a)
 }
 for(let k of sides){
  const dx=k*(1.124+.156*cos(t*3.427)),d=(.588+.198*bloom)*g
  for(let j=0;j<(p.low?4:7);j++){
   const u=j*.146
   const phase=3.371*t+k+.634*u
   const angle=(.099+1.377*u+.261*cos(phase))
   const a=dx+k*u*.136,h=.566+.417*u
   const w=d*(.817+.648*u)
   pinion(p,a,h,-2.138+.137*u,k,k*w*cos(angle),w*sin(angle),-.517,.143,.131,mid,dark,rim,deep)
  }
  const f=.611+.331*sin(t*3.177+k)
  p.curve(dx,.57,-2.078,dx*2.184,.28,-2.633,dx*(1.236+.431*f),.227,-4.309,.186,deep,.864,0,1,.181,.031,11)
  p.curve(dx,.511,-2.113,dx*2.04,.175,-2.693,dx*1.594,.162,-4.339,.062,gold,.909,2,1)
  for(let j=0;j<(p.low?4:12);j++){
   const f=(t*1.218+j*.174+ph)%1,u=.174+j*.131
   sparkDust(p,j,dx,.248,-1.917-f,f,.233+u*(1-f),.337+.423*u,j%2?rim:honey,.891,k)
  }
 }
 for(let j=-1;j<=1;j++){
  const u=.284*j,ex=.487*j
  p.path([[u,.631,-2.189,.087],[u+.126,.441,-2.461,.051],[ex,.187,-2.62,.033],[ex-.187,.133,-2.843,.001]],deep,.982,6)
  p.path([[u+.137,.457,-2.532,.027],[ex+.016,.193,-2.697,.023],[ex+.221,.147,-2.771,.001]],honey,.962,2)
 }
}

import {TAU} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {gold,honey,ivory,milk,ink,sides,cinnabar} from './paper.js'
import {light,glint,rise,envelope,curl,droplet,sparkDust} from './filaments.js'
import {slip,tassel,bud,sprig} from './ornament.js'
const {PI,sin,cos,abs,sqrt,min,max}=Math
const floor=PI*.5,sage=[.497,.766,.734],mallow=[.985,.516,.397],jet=[.082,.122,.165],jade=[.871,.964,.87]
const fawn=[.843,.609,.351],vermilion=[.943,.261,.182],blue=[.439,.676,.827],ochre=[.626,.379,.184]
// 围棋. The shine sits a little above the equator. The leading stone
// grows as the car approaches its next 60 m beat.
export function stone(p,x,y,z,r,k,u,ground){
 const h=ground?.387:.597,n=p.low?8:16
 const face=k>0?ivory:jet
 p.oval(x,y-r*.111,z,r,r*h,ink,.969,0,.281,1,n)
 p.oval(x,y,z-.033,r,r*h,face,.994,.033,.197,k>0?11:7,n)
 p.ring(x,y,z-.062,r*.991,r*h,r*.029,k<0?gold:fawn,.95,.244,0,.08,5.98,2,n,true)
 p.ring(x-r*.038,y+r*.037,z-.069,r*.87,r*h*.74,r*.023,k<0?sage:milk,.864,.191,0,.26,2.17,2,n,true)
 if(!p.low){
  p.oval(x-r*.364,y+r*.293*h,z-.087,r*.221,r*.112,milk,k<0?.563:.96,.369,.028,9,7)
  glint(p,x-r*.484,y+r*.673*h,z-.099,r*(.329+.271*u),ivory,.48+.516*u,.442)
 }
}
function grid(p,x,y,z,r,k,focus=1){
 for(let j=-2;j<=2;j++){
  const l=j*.398*r,v=(j===0?.026:.015)*r
  p.curve(x-r,y+.29*l,z+l,x,y+.29*l,z+l,x+r,y+.29*l,z+l,v,k<0?gold:ivory,focus,1,1,.451,.23,4)
  p.curve(x+l,y-.292*r,z-r,x+l,y,z,x+l,y+.292*r,z+r,v,k<0?fawn:jet,focus,1,1,.42,.121,4)
 }
}
export function go(p,a,b,t){
 const n=b.count,age=.59-(b.glow||0),q=b.charge||0
 const phase=p.pose?.phase||0
 for(let k of sides){
  const next=n<4&&k===(n%2?1:-1),last=k===(n%2?-1:1)
  const hop=last?envelope(age,0,.061,.109,.59):0
  const x=(1.681+.248*hop)*k,z=-2.161+.117*sin(t*3.31+k),h=.303
  const rad=.718+.126*hop
  grid(p,x,h,z,rad,k,.695+.283*hop)
  const fall=next?smooth(q,.724,.996):last?1:0
  const v=next?.31+q*.677:hop
  const y=h+.233+(next?.354+.172*sin(PI*q):.148)*(1-fall)+.051*cos(t*4.743+k)
  const r=.312+.146*v
  if(next)light(p,x,y,z,r*1.93,k>0?fawn:sage,.613)
  p.oval(x,h+.015,z,r*1.266,r,jet,.518,0,1.243,9,8)
  if(hop>.04)for(let j=0;j<2;j++){
   let d=rise(age,j*.071,.463)
   p.ring(x,h+.08+j*.042,z,r*(.613+1.467*d),r*(.542+1.646*d),.041-.014*j,j?gold:ivory,.943*hop,1.219,.031,k*1.3+d*1.151,5.861,2,16,true)
  }
  stone(p,x,y,z,r,k,v,0)
  if(!p.low){
   for(let j=0;j<4;j++){
    const f=(t*.819+j*.25+phase)%1,u=1-f
    const h0=cos(j*2.47+phase),pos=sin(j*2.47+phase)
    const w=.027+.022*hop
    p.oval(x+r*h0*1.667,.498+u*(.358+v*.73),z+pos*r,w,w*(1.36+v),j%2?ivory:gold,.867*sin(PI*f),k*.248,.281,2,5)
   }
  }
 }
}
export function stoneHazard(p,m,t){
 const r=m.w,k=m.side,u=rise(t,.006,.096),q=1-smooth(t,.183,.636)
 for(let j=-1;j<=1;j++){
  const l=j*r*.68
  p.path([[-r,.067,l,.016],[0,.069,l,.041],[r,.067,l,.013]],k>0?ink:gold,.839,1,1)
  p.path([[l,.069,-r,.015],[l,.069,0,.047],[l,.071,r,.019]],k<0?fawn:ink,.83,1,1)
 }
 stone(p,0,.291+(1-u)*1.29,0,r*.784,k,q,true)
 const d=r*(.72+.28*u)
 p.ring(0,.145,0,d,d,.074,k>0?jet:honey,.871,floor,0,t*.87,6.164,0,p.low?10:24,true)
 if(q&&!p.low){
  p.ring(0,.162,0,d*.923,d*.923,.042,ivory,q,floor,0,-t*5.34,5.981,2,22,true)
  for(let j=0;j<8;j++){
   const g=j*2.4,v=1-q,dx=cos(g),dz=sin(g),h=.148+.941*sin(v*PI)
   p.curve(dx*r*.497,.096,dz*r*.497,dx*r*.891,h*.687,dz*r*.891,dx*d,h,dz*d,.082,j%3?ink:gold,q,0,0,.126,.043,6)
  }
 }
}
// 九连环. Overlap is built from alternating half-rings. The near half
// of the previous link passes in front of its neighbour.
export function links(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const age=.59-(b.glow||0),step=b.count*3,q=b.charge||0
 const phase=p.pose?.phase||0
 for(let k of sides){
  const size=k===1?5:4
  for(let j=size-1;j>=0;j--){
   const order=k>0?j+4:j
   const time=age-.072*(order%3)
   const away=order<step
   const e=away?order<step-3?1:rise(time,0,.457):0
   const layer=1-smooth(e,.713,1)
   if(layer<.012)continue
   const shake=cos(t*3.349+phase+j*.67),wave=sin(t*2.481+k+j*.71)
   const bank=j%2===0?-1:1,th=bank*(.63+wave*.269)+k*e*1.483
   const active=!away&&order<step+3
   const lift=active?q*(.125+.184*shake):0
   const x=k*(1.089+j*.367+e*(.542+.183*(order%3)))
   const y=.513+.172*j+lift+wave*.083+e*(.463+.18*(order%3)),z=-2.263+j*.149-.721*e
   const angle=k*(.328+.083*shake+.691*e)
   const high=active||away?rim:pale,twist=bank*.157+wave*.141
   for(let f=0;f<2;f++){
    const turn=f*PI+twist,r=.318+.018*e
    let offset=f?.041:0
    p.ring(x,y,z-offset,r,r,.066,f?deep:dark,.993*layer,th,angle,turn,PI+.148,6,9)
    p.ring(x,y+.014,z-.047-offset,r,r,.03,high,.994*layer,th,angle,turn+.029,PI+.08,10,9)
    if(!p.low)p.ring(x,y+.021,z-.062-offset,r*.963,r*.967,.014,f?honey:milk,.961*layer,th,angle,turn+.317,1.633,2,7,true)
   }
   if(active||away){
    const u=active?.16+q*.68:1
    glint(p,x-.22*k,y+.172,z-.17,.121+.211*u,honey,u*layer,-.28*k)
    if(e>.185&&!p.low){
     p.curve(x-k*.786*e,y-.274*e,z+.619,x-k*.49*e,y-.087,z+.279,x,y,z,.047,ivory,layer,2,0,.019,.34,8)
    }
   }
  }
  const end=k*(2.78+sin(t*3.19)*.033)
  p.curve(k*.835,.356,-2.248,k*1.736,.529,-2.113,end,1.293,-1.313,.044,mid,(1-step*.096)*.913,6,0,.191,.322,8)
 }
}

// 钤朱留白. Carved white "山川" strokes share the negative spaces
// of the stamp. No UI text, no font atlas or square halo.
const slopes=[
 [[-.801,.549],[-.773,.381],[-.776,-.659],[-.259,-.641],[-.247,.533]],
 [[-.511,.781],[-.524,-.599]],
 [[.199,.74],[.161,-.426],[.137,-.591],[.048,-.734]],
 [[.497,.632],[.468,-.261],[.49,-.583]],
 [[.798,.759],[.778,.59],[.79,-.728]]
]
function sealCut(p,x,y,z,w,h,deck,fade){
 for(let n=0;n<slopes.length;n++){
  let v=slopes[n]
  for(let i=0;i<v.length;i++){
   const [u,l]=v[i],prev=v[max(0,i-1)],next=v[min(i+1,v.length-1)]
   const dx=(next[0]-prev[0])*w,dy=(next[1]-prev[1])*h
   const r=(i===0?.074:i===v.length-1?.061:.074)*min(h,w)/sqrt(dx*dx+dy*dy)
   p.edge(x+u*w,y+(deck?0:l*h),z+(deck?l*h:0),dy*r,deck?0:-dx*r,deck?-dx*r:0,ivory,fade,i*.533,1,i===0)
  }
 }
}
export function impression(p,m,t,d){
 const w=m.w,g=smooth(t,.016,.046)*(1-smooth(d,.77,.994)),h=w*.924
 for(let i=0;i<=8;i++){
  let u=i/8
  const x=(u-.5)*2*w
  p.edge(x,.101,0,0,0,h*(.982+.018*cos(i*1.884)),i%2?vermilion:cinnabar,g*.974,u,0,i===0)
 }
 const b=w*.956
 p.path([[-b,.12,-h,.036*w],[-b,.12,h,.06*w],[b,.12,h,.049*w],[b,.12,-h,.059*w],[-b,.12,-h,.05*w]],cinnabar,g,1,1)
 if(!p.low)p.path([[-b*.897,.14,-h*.897,.021*w],[-b*.897,.14,h*.897,.021*w],[b*.897,.14,h*.897,.021*w],[b*.897,.14,-h*.897,.021*w],[-b*.897,.14,-h*.897,.02*w]],ivory,g*.891,1,1)
 sealCut(p,0,.164,0,w*.919,h*.961,1,g)
 if(t>.018&&t<.661)for(let i=0;i<(p.low?5:19);i++){
  const f=clamp((t-.018)/.642),a=TAU*i/(p.low?5:19)+(p.inkTail?.phase||0),l=w/max(abs(cos(a)),abs(sin(a)))
  const r=l*(.879+f*(.661+.56*cos(34*i))),h=.093+(.43+.586*sin(i*3.749)**2)*sin(f*PI)
  droplet(p,r*cos(a),h,r*sin(a),.089*(1-.776*f),-cos(a)*f*1.527,1.897,i%3?vermilion:gold,.982*(1-f))
 }
}
export function seal(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const down=b.count>0,age=.59-(b.glow||0),riseAir=clamp(a.h/2.6)
 const stamp=down?rise(age,0,.046):0
 if(down&&age>.199)return
 const al=p.al
 if(down)p.al*=1-smooth(age,.039,.178)
 const lift=rise(t,0,.427),anticipate=smooth(b.heave||0,.005,.149)
 const h=mix(1.316+.292*lift+.386*riseAir+.212*anticipate+.047*sin(t*4.87),.338+.243*smooth(age,.049,.161),stamp)
 const z=-1.144-.387*anticipate-(1.239-.387*anticipate)*stamp-(down?max(0,age-.029)*min(a.v,25):0),dx=.564+.129*riseAir
 const base=h-.194
 for(let k of sides){
  const x=k*(dx*.802+.044*anticipate)
  p.curve(x,h+.184,z,k*(1.361+stamp*.291),h+.073,z-.263,k*(1.46-.211*anticipate),.464,z-1.238,.054,k>0?mid:cinnabar,.946,11,0,.629,.193)
  p.curve(x,h+.205,z-.041,k*(1.412+stamp*.311),h+.164,z-.306,k*1.61,.399,z-1.377,.021,honey,.921,2)
  if(!p.low)for(let i=0;i<5;i++)sparkDust(p,i,k*1.173,.27,-2.19,(t*.816+i*.236+.16*k)%1,.483+anticipate*.518,.281+.083*i,i%2?mallow:gold,.887,k)
 }
 light(p,0,base,z,1.138,vermilion,.553,.019,.691)
 slip(p,.042,h+.047,z+.053,dx*2.17,.437,deep,.981)
 slip(p,0,h,z,dx*2,.417,cinnabar,.996)
 slip(p,-.034,h+.024,z-.013,dx*1.837,.357,mid,.936)
 for(let k of sides){
  p.path([[-dx,h+k*.184,z-.062,.018],[-.03,h+k*.197,z-.08,.019],[dx,h+k*.183,z-.063,.017]],honey)
  p.path([[k*dx,h-.237,z-.069,.036],[k*dx,h+.201,z-.046,.036]],vermilion)
 }
 sealCut(p,0,h,z-.16,.33,.213,0,.88)
 p.oval(0,h+.221,z,.427,.072,dark,.893,0,.261)
 p.oval(0,h+.249,z-.033,.427,.066,rim,.924,0,.267,10)
 // Pair of curled chilong forming a handle, one chasing the other.
 for(let k of sides){
  let x=.368*k
  p.curve(-x*.416,h+.228,z,x*1.548,h+.351,z,x*.48,h+.652,z-.043,.116,deep,.981,6,0,.731,.648,9)
  p.curve(-x*.417,h+.274,z-.049,x*1.354,h+.379,z-.11,x*.48,h+.677,z-.082,.048,gold,.936,6,0,.687,.317,9)
  curl(p,x,h+.518,z-.163,.233,.201,k,2.753,-6.313,.062,mid,.986,1,13)
  p.oval(x*.417,h+.646,z-.146,.11,.062,mid,.99,k*.473,0,1,7)
  if(!p.low)p.oval(k*.173,h+.674,z-.177,.027,.02,ivory,.947)
 }
 glint(p,-dx*.954,h-.149,z-.111,.212+.264*anticipate,honey,.694+.156*sin(t*6.267),.123)
 p.al=al
}

// 活字. Recessed face, continuous shoulder lit from above. Keep the
// reading direction and the original target lanes even when posing.
function typeBlock(p,x,y,z,d,glyph,ready,print){
 const [dark,deep,mid,pale,rim]=p.w
 const a=.475*d,h=.545*d,l=.089*d,q=.22*d
 const c=ready?gold:mid
 for(let k of sides){
  const m=x+a*k
  p.path([[m,y-h,z,l],[m+l,y+h*.26,z+q,l],[m+l,y+h+l,z+q,l]],k<0?mid:dark,.967,6)
 }
 p.path([[x-a,y+h+l*.83,z+q,l],[x+a+l,y+h+l*.84,z+q,l]],c,.934,1)
 slip(p,x,y,z,a*2,h*2,ready?dark:deep,.981)
 const r=a*.89,g=h*.894
 p.path([[x-r,y+g,z-.013,l*.218],[x+r,y+g,z-.013,l*.184],[x+r,y-g,z-.016,l*.173],[x-r,y-g,z-.017,l*.209],[x-r,y+g,z-.014,l*.16]],ready?honey:rim,.956,2)
 if(!p.low){
  for(let k of sides)p.path([[x+k*r*.989,y-g,z-.044,l*.413],[x+k*r*.73,y-g,z-.044,l*.358]],c,.902,6)
 }
 p.glyph(x+.021*d,y-.021*d,z-.039,glyph,d*.86,mid,.738)
 p.glyph(x,y,z-.061,glyph,d*.86,ready?honey:pale,ready?.995:.52)
 if(print>.01){
  light(p,x,y,z-.067,.72*d,honey,print*.317)
  glint(p,x-r,y+g,z-.106,.474*d,honey,print,.237)
 }
}
export function type(p,a,b,t){
 const age=.59-(b.glow||0),n=b.count,j=b.j
 for(let order=0;order<4;order++){
  const side=order<2?-1:1
  const gap=abs(order-1.5)-.5
  const when=t-b.stamp+.125*(j-order)
  const dealt=order<j,flight=dealt?rise(when,0,.237):0
  if(flight>.993)continue
  const lift=rise(t,.042*(p.pose?.k===1?order:3-order),.358)
  const print=order===n-1?1-smooth(age,.014,.41):0
  const h=.488+.169*lift+.446*gap+.076*sin(t*3.12+gap+side)+.452*print+.348*flight
  const x=side*(1.298+gap*.672+.21*(1-lift)-.662*flight)
  const z=-2.069-.152*gap-.187*print+4.589*flight
  const r=(.647+.051*print)*(.643+.357*lift)*(1-.189*flight)
  const al=p.al
  p.al*=1-smooth(flight,.286,1)
  p.curve(.879*side,.263,-1.373,1.22*side,.193,-2.453,x,h-.296,z,.045,order<n?gold:sage,.931,11,0,.174,.91,7)
  typeBlock(p,x,h,z,r,order,order<n,print)
  p.al=al
 }
}
export function flyingType(p,m,t,d){
 const k=m.side<0?-1:1
 const y=1.234+.181*cos(t*9.619+m.i*1.389)
 const r=1.353-.147*sin(PI*d)
 const [dark,deep,mid,pale,rim]=p.w
 for(let s of sides){
  const x=s*r*.483
  p.curve(x,y-.456,.127,.33*s-.815*k,y-1.18,-2.76,-k*1.56+s*.361,.202,-6.329,.118,s<0?deep:rim,.857,0,0,.831,.011,10)
  p.curve(x,y-.531,.122,.41*s-.811*k,y-.928,-2.61,-k*1.584+s*.449,.212,-5.892,.041,honey,.917,2,0,.741,.019,9)
 }
 typeBlock(p,0,y,0,r,m.i,true,1-smooth(t,.023,.318))
 if(!p.low)for(let i=0;i<7;i++){
  let f=(t*2.23+i*.153)%1
  p.oval((i%2?-1:1)*(.53+.48*f)-k*.63*f,y+.47*sin(i*2.76+t*6.49),-f*4.92,.033,.114,i%2?honey:ivory,sin(PI*f),k*.69,1.21,2,4)
 }
}

// 算盘. Two heaven beads above the beam, five below. A carry is
// staggered from the outside towards the car, rods left visible.
function counter(p,x,y,z,r,c,al=1,tilt=.13,large=false){
 const h=r*.495,k=large?12:7
 p.oval(x,y,z,r,h,c,al,0,tilt,7,k)
 if(!p.low||large){
  p.oval(x-r*.12,y+h*.378,z-.018,r*.831,h*.381,large?gold:honey,.688*al,.114,tilt,6,k)
  if(large){
   p.ring(x,y,z-.024,r*.963,h*.944,.017,gold,.96*al,tilt,0,.723,4.518,2,14,true)
   p.oval(x,y+h*.419,z-.033,r*.191,h*.193,jet,.933*al,.064,tilt,1,7)
   glint(p,x-r*.621,y+.554*h,z-.061,r*.639,ivory,al*.724,.212)
  }
 }
}
export function abacus(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const q=b.charge||0,ago=.59-(b.glow||0),pulse=b.count>0?ago:t
 const f=rise(t,.014,.298)
 const start=p.pose
 p.pose=null
 for(let k of sides){
  // A charge follows the nine rods of the mounted frame. Only the
  // stream of borrowed light lifts off the lacquer onto the road.
  const socket=p.socket(a,k*.782,1.432,1.947,0)
  const sx=p.visor?k*1.419:socket.x,sy=p.visor?.814:socket.y,sz=p.visor?1.187:socket.z
  const fire=envelope(pulse,.007,.098,.173,.495)
  const tooth=.677+.299*sin(t*4.13+k)
  const leak=1-smooth(t,1.018,1.67)
  const fully=.19+.529*max(fire,q,leak)
  if(!p.visor&&p.rigs)for(let j=k<0?1:0;j<5;j++){
   const node=p.socket(a,k*j*.164,1.138,2.049,1)
   const shine=smooth(q,.225*j,.21+.198*j)
   const gate=envelope(pulse-j*.038,.018,.102,.154,.361)
   p.oval(node.x,node.y,node.z,.046,.014,j===0?honey:rim,.167+.817*max(gate,shine),0,0,2,6)
   if(!p.low&&gate>.051)glint(p,node.x,node.y,node.z,.136,honey,gate,k*.147)
  }
  const x=sx+k*(.389+f*.615),y=sy-.36+tooth*.156,z=sz+1.467
  const edge=sz-.433
  p.curve(sx,sy,sz,x,sy+.067,edge,x,y-.143,z,.044+.059*fire,deep,fully,14,0,.094,.06,12)
  p.curve(sx,sy,sz-.01,x,sy+.106,edge-.012,x,y-.078,z,.018,honey,fully+.18,2,0,.096,.038,12)
  if(!p.low)for(let j=0;j<9;j++){
   const u=(t*(1.213+fire*.391)+j*.149)%1,v=1-u
   const fade=sin(PI*u)*fully
   const b=sx*v*v+x*(1-v*v)
   const h=sy*v*v+(y-.164)*u*u+2*(sy+.166)*v*u
   const d=sz*v*v+z*u*u+2*edge*v*u
   const w=.016+.037*sin(PI*u)*fire
   p.oval(b,h,d-.019,w,w*1.611,j%3===1?rim:j%3===2?honey:ivory,fade,k*u*2.37,0,2,5)
  }
 }
 p.pose=start
}
export function abacusShot(p,m,t,d){
 const [dark,deep,mid,pale,rim]=p.w
 const phase=(p.inkTail?.phase||0)+t*8.32
 const h=1.044+cos(t*9.42)*.16
 for(let j=0;j<3;j++){
  const a=phase+j*TAU/3
  const x=.482*cos(a),y=h+.434*sin(a),z=-j*.531
  const r=.329+.094*cos(a*.726)
  if(!p.low)p.curve(x,y,z,x+.92*sin(a),y+.737*cos(a),z-2.288,.16*cos(a),y-.631*sin(a*1.06),z-4.316,.119,j===0?rim:j===1?gold:deep,.881,11,0,.617,.032,11)
  counter(p,x,y,z,r,j===1?mid:deep,1,.342*sin(phase+j),true)
 }
 light(p,0,h,-.067,.989,honey,.214)
 if(!p.low)for(let i=0;i<8;i++){
  const f=(i*.126+t*2.26)%1,a=phase-3.671*f
  p.oval(.628*cos(a),h+.531*sin(a),-.712-3.178*f,.042,.102,i%2?ivory:rim,sin(PI*f),-.824*cos(a),.469,2,5)
 }
}

// 兼毫. Pressure adds width at the belly. The split hairs follow
// an unloaded tip before their ink becomes the moving sweep.
export function brush(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const q=b.charge||0,u=b.ready?1:.128,age=.59-(b.glow||0),st=b.side0||1
 const strike=b.count?envelope(age,-.012,.091,.192,.585):0
 const grain=p.pose?.phase||0
 for(let k of sides){
  const outer=st===k,hit=strike*(outer?1:.326),m=outer?q:q*.3
  const x=k*(1.612+.056*sin(3.89*t+k)+.293*hit)
  const y=1.124+.077*cos(t*3.513+k)-.189*m+.263*hit,z=-1.941+.867*hit
  const top=x+k*(.342+.138*m-.24*hit),dd=.764+.319*hit
  p.path([[top,y+dd,z+.419,.063],[x,y,z,.084]],deep,.981,6)
  p.path([[top-.021,y+dd,z+.386,.019],[x-.025,y,z-.062,.027]],pale,.876,2)
  for(let j=0;j<3;j++){
   const r=.091+j*.014
   p.oval(x+k*.024*j,y+.041*j,z-.064,.127-j*.013,r*.412,j===1?honey:rim,.986,-k*.369,.126,6,7)
  }
  p.ring(top,y+dd+.042,z+.417,.054,.087,.019,mid,.961,.23,-k*.342,0,TAU,1,8)
  const end=x+k*(.193+.278*sin(t*2.684+k)+.781*hit),v=.142+.39*hit+.159*(1-u)
  const face=z-.683+.731*hit
  const thick=.179+.091*m
  p.path([[x,y,z-.013,.096],[x-k*.139,y-.277,z-.187,thick],[mix(x,end,.488),mix(y,v,.623),z-.438,thick*.941],[end,v,face,.018]],pale,.979,11)
  p.path([[x-.07*k,y-.236,z-.216,.021],[mix(x,end,.216),mix(y,v,.547),z-.41,.131+.061*m],[mix(x,end,.67),mix(y,v,.792),face+.066,.147+.046*m],[end,v,face-.026,.021]],dark,.981,7)
  if(!p.low)for(let i=-3;i<=3;i++){
   let offset=i*.034
   p.curve(x+offset*.691,y-.032,z-.146,x-k*.223+offset*1.811,y-.631,z-.51,end+.353*offset,v-.01,face-.096,
    .01,i%2?deep:milk,.934,2,0,.101,.046,7)
  }
  const w=.389*(.399+.601*u)+.287*m
  light(p,end,v,face,w*1.319,blue,.327+.296*q)
  p.oval(end,v-.026,face,w,w*1.167,deep,.932,0,floor,7,9)
  const count=p.low?2:6
  for(let i=0;i<count;i++){
   let j=sin(i*7.33+grain)
   const dist=.248*i,line=i>1
   p.curve(end+.083*j,v,face,end+k*(.593+dist+.163*sin(t*3.781)),.07,face-1.235,
    k*(.871+.418*i+1.287*hit),.11,face-(1.646+.496*sin(i*1.766)+1.451*u+.826*m),
    (line?.042:.219)*(.59+.653*u+.219*m),i===1?deep:i===2?rim:i===5?ivory:dark,line?.816:.901,
    line?i%2?0:2:i===0?7:0,1,line?.075:.634,.011,9)
  }
  if(!p.low)for(let i=0;i<10;i++){
   let f=(.186*i+t*(1.356+.067*(i%5))+.341*k+grain)%1
   let a=.283+.078*i,c=cos(i*4.91+grain)
   droplet(p,end+k*f*(a+.753*hit),v+.764*sin(PI*f)*(.37+.63*u)*a,face-f*(1.81+.537*c),
    .019+.046*(1-f),-k*(.34+.811*f),2.549,i%2?deep:i%3?mid:ivory,(.29+.71*u)*sin(f*PI))
  }
  if(outer&&strike>.018)glint(p,end,v+.104,face,.646,honey,.913*strike,-.312*k)
 }
}
export function wetArc(p,m,t,d){
 const [dark,deep,mid,pale,rim]=p.w
 const k=m.side||1,w=m.w,f=p.inkTail
 const phase=f?.phase||0
 const n=p.low?10:19
 for(let j=0;j<(p.low?3:7);j++){
  let slit=j>2
  const off=slit?(f?.levels[j]||cos(3.8*j))*.21:0
  for(let i=0;i<=n;i++){
   const u=i/n,v=1-u,spine=sin(u*PI)
   const x=k*w*(.762-1.72*u+.073*sin(4.2*u)+off)
   const y=.213+(.681+.253*j)*(.387+.614*spine)+.107*cos(phase+t*6.419+u*4)+off
   const z=-(.176+5.77*u*u+.123*j)
   let width=(slit?.021:j===2?.138:.378)*(.029+.871*spine+.147*v)*min(w*.77,1.438)
   p.edge(x,y,z,.391*width*k,width,width*.141,j===1?deep:j===2?mid:j===4?ivory:j===6?rim:dark,
    .68+.283*v,1.875*u,slit?2:j?0:7,i===0)
  }
 }
 if(!p.low)for(let j=0;j<15;j++){
  const u=(t*1.18+j*.199+phase)%1,g=(j*1.173)%1
  const x=k*w*(.829-u*1.741),y=.151+g*.476+1.917*sin(PI*u)*g
  droplet(p,x,y,-5.974*u,.033+.084*g*(1-u),k*(.34+u*1.871),2.041,j%3?deep:mid,sin(PI*u),pale)
 }
}

// 杆秤. Suspend the pan from three threads and counter it with a
// sliding bronze weight. Only the beam rotates, gravity keeps both
// leads hanging down. A bright star passes along the real balance arm.
export function steelyard(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const rise0=rise(t,0,.336)
 const y=1.624+.062*cos(t*3.72),z=-1.641,th=.323*b.heave
 const angle=Math.atan(th),go=envelope(.59-(b.glow||0),-.03,.051,.174,.583)*(b.count>0?1:0)
 const m=1.943-.543*abs(b.heave)-.153*go
 const lx=-1.827,ly=y+lx*th,ry=y+m*th
 const drop=.731*rise0,off=.136*b.heave+.056*sin(t*6.318)
 p.curve(-.19,y,z,-.053,y+.621,z,.167,y,z,.047,rim,.964,11,0,.51,.423)
 p.path([[-2.18,y-2.18*th,z,.064],[.07,y+.07*th,z,.058],[2.419,y+2.419*th,z,.049]],deep,1,6)
 p.path([[-2.181,y+.037-2.18*th,z-.061,.012],[.04,y+.039,z-.061,.014],[2.414,y+.031+2.41*th,z-.061,.01]],pale,.978,2)
 for(let j=-10;j<=11;j++){
  const x=j*.211,h=y+x*th,active=Math.max(0,1-abs(m-x)*2.92)
  const r=(j%3?.019:.036)+.011*active
  p.oval(x,h,z-.07,r,r*1.026,j%3?honey:pale,.997,angle,.16,2,5)
  if(j%3===0&&!p.low)p.path([[x,h-.034,z-.053,.013],[x,h-.093,z-.053,.009]],gold)
 }
 for(let x of [lx,0,m]){
  let h=y+x*th
  p.ring(x,h,z-.069,.094,.107,.021,gold,.999,.17,angle,0,TAU,6,12)
  if(!p.low)p.oval(x-.064,h+.046,z-.078,.026,.021,ivory,.968)
 }
 // Pan and its object
 const x=lx+off,v=ly-drop
 for(let k of [-1,0,1]){
  p.path([[lx,ly-.092,z,.014],[x+.476*k,v-.127,z+(k?-.068:.176),.016]],k===0?mid:gold,.983,6)
 }
 p.oval(x,v-.138,z,.519,.162,deep,.976,.019,.278,6,14)
 p.oval(x,v-.091,z-.031,.518,.119,mid,.976,.018,.278,6,14)
 p.ring(x,v-.091,z-.07,.512,.116,.02,pale,.954,.258,.017,0,TAU,2,16)
 const item=.167+.104*abs(b.heave)
 p.oval(x,v-.016+item*.53,z-.035,item,item*.791,dark,.986,.073,.163,7,10)
 p.ring(x,v+.024+item*.416,z-.052,item*.759,item*.61,.014,sage,.944,.16,.094,.721,1.833,2,8,true)
 // Cast metal counterweight
 const u=m+off*.762,w=ry-drop*.721
 p.path([[m,ry-.071,z,.016],[u,w+.14,z,.017]],gold)
 p.ring(u,w+.146,z,.087,.121,.024,mid,.985,.197,.082,0,TAU,6,12)
 for(let j=0;j<=6;j++){
  const f=j/6,k=.133+.108*f
  p.edge(u,w+.131-.451*f,z,k,0,0,j<2?deep:mid,.993,f,6,j===0)
 }
 p.path([[u-.251,w-.245,z-.032,.048],[u+.249,w-.245,z-.037,.046]],rim,.986,6)
 p.oval(u,w-.317,z,.251,.049,deep,.966,.034,.041,1,9)
 if(!p.low)curl(p,u,w-.061,z-.061,.157,.145,1,-.539,8.511,.018,honey,.919,2,14)
 glint(p,u-.168,w-.246,z-.087,.188+go*.171,honey,.741,.239)
 if(go>.005){
  const span=rise(.59-b.glow,0,.361)
  for(let k of sides){
   const dx=k*2.417*span
   p.curve(0,y,z-.193,dx*.43,y+.093,z-.171,dx,y,z-.118,.046,ivory,.923*go,2)
   glint(p,dx,y,z-.247,.519,honey,go,k*.153)
  }
 }
}
// 太湖石. Open edges and mineral striations grow around three pores.
// There is no opaque quad in any opening. The maple can be seen through
// the side of the largest pore as the vehicle turns.
function pore(p,x,y,z,k,rx,ry,bias,seed,w,t){
 const [dark,deep,mid,pale,rim]=p.w
 const steps=p.low?11:19,ct=cos(bias),st=sin(bias)
 for(let j=0;j<(p.low?2:5);j++){
  const cut=j>=3
  for(let i=0;i<=steps;i++){
   const u=i/steps,th=TAU*u,dx=cos(th),dy=sin(th)
   const f=sin(3*th+seed)*.106+.063*cos(7*th+seed)+.029*sin(5*th+.478*t)
   const d=1+f+(j===3?.176:j===4?-.151:0)
   const q=(rx*dx*ct-ry*dy*st)*k,v=ry*dy*ct+rx*dx*st
   const width=w*(1+.353*cos(4*th+seed))*(cut?.167:j===1?.786:j===2?.346:1)
   const c=j===0?dark:j===1?dy>.09?mid:deep:j===2?dy+.167*dx<0?mid:pale:j===4?deep:ivory
   p.edge(x+d*q-j*k*.009,y+d*v+j*.014,z-j*.063+dy*.123,width*k*(dx*ct-dy*st),
    width*(dy*ct+dx*st),width*.123,c,cut?.674:.916,1.318*u,j===1?7:j===2||cut?0:1,i===0)
  }
 }
}
export function rock(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const charge=b.charge||0,v=b.count?1-smooth(.59-(b.glow||0),.155,.58):0
 const phase=p.pose?.phase||0
 const al=p.al
 for(let k of sides){
  const side=b.side0===k,q=side?charge:.071*charge
  const x=k*(1.675+.124*sin(t*1.95+k)+.372*v),z=-1.762-.169*q,y=.603+.036*cos(t*4.12)
  const h=.746+.263*q
  const leaf=x+k*.57,yy=y+h*.97
  p.al=al*(b.count?.614+.365*v:.971)
  p.curve(x-k*.147,y-.487,z-.317,x-k*.15,yy+.251,z+.549,leaf,yy,z+.243,.047,deep,.964,1,0,.914,.112)
  if(!p.low)pore(p,x+k*.412,y+.12,z+.084,k,.207,.251,-.687,2.716,.132,t)
  pore(p,x,y,z,k,.341+.131*q,.327+.074*v,-.671,4.182,.156,t)
  pore(p,x+.234*k,y+h,z+.112,k,.378,.339+.144*q,.837,1.361,.166,t)
  // Arching branch and small five-fingered maple leaves
  p.curve(x+.046*k,y+.411,z-.289,x+.693*k,yy+.728,z-.16,leaf+.464*k,yy+.431,z-.133,.039,dark,.971,1,0,.856,.164)
  for(let j=0;j<(p.low?2:4);j++){
   let u=j/3,dx=leaf+k*(u*.59-.191),dy=yy+.327+.101*u+.091*sin(u*PI)
   const s=k*(.129+.111*sin(4.466*t+u*6.1+phase))
   for(let i=-2;i<=2;i++)bud(p,dx,dy,z-.216,(.23+.069*cos(j*3.2))*(1-.246*abs(i)),1.329+s+i*.46,j%2?rim:vermilion,.946,.174,null,.015)
  }
  if(side||v){
   const f=1+.21*q
   light(p,x,y,z,.835*f,sage,.362*q)
   for(let i=0;i<(p.low?3:9);i++){
    const u=(t*1.073+i*.228+phase)%1,d=sin(PI*u),l=.24+.51*q+v*.661
    const px=x+k*l*cos(u*6.128),py=y+1.468*u-.216
    p.oval(px,py,z+.489*sin(TAU*u),.032,.064,i%2?honey:ivory,d*q,-k*2.337*u,.428,2,5)
   }
  }
 }
 p.al=al
}

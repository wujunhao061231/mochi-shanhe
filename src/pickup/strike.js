import {smooth,clamp,mix,rng} from '../data.js'
import {PI,TAU} from '../util.js'
import {gold,honey,ivory,ink,milk,cinnabar,sides,rgb} from '../contest/paper.js'
import {bud,knot,wing} from '../contest/ornament.js'
import {GROVE,DRAGON,FAN,CLOUD,BELL,WIND} from './catalog.js'
import {cloudHead,azure,lake,reed,cyan,dark,lilac,night,violet,silkWake} from './flow.js'
const {sin,cos,sqrt,min,max,abs,atan2}=Math
const black=rgb('#0c2233'),sea=rgb('#264378'),blue=rgb('#529ac9'),foam=rgb('#c5eee9')
const jade=rgb('#206249'),soft=rgb('#8cbd47'),lichen=rgb('#b0d86a'),stem=rgb('#19362c')
const vermilion=rgb('#de3b24'),red=rgb('#8c202b'),amber=rgb('#f18936'),flame=rgb('#ffd99b')
const pigments=[
 [dark,lake,reed,cyan],[night,violet,lilac,milk],[red,amber,gold,ivory],
 [black,sea,blue,foam],[stem,jade,soft,lichen],[red,vermilion,amber,flame]
]
const R=rng(84392)
const fall=Array.from({length:91},(_,i)=>({t:TAU*R(),u:R(),v:R(),l:R(),y:R(),speed:R()}))
function leaf(p,x,y,z,len,theta,pigment,d,kind,alpha){
 const c=cos(theta),s=sin(theta),m=.278*d
 let r=len*(kind===GROVE?.097:.167)
 p.curve(x,y,z,x+len*(.647*c-m*s),y+len*(.647*s+m*c),z+.257*len,x+len*c,y+len*s,z-.214*len,r,pigment,alpha,1,0,.271,.013,6)
 if(!p.low)p.curve(x,y,z-.021,x+len*(.617*c-m*s),y+len*(.617*s+m*c),z+.206*len,x+len*c*.88,y+len*s*.88,z-.183*len,.163*r,kind===GROVE?lichen:honey,alpha*.894,2,0,.153,.062,5)
}
export function chrysalis(p,m,now){
 // Match the oscillation of the solid sculpted dragon. Its slipstream
 // is painted independently, and is narrower than its damaging reach.
 const t=m.age,w=smooth(t,0,.143),j=now*13.74
 const y=1+.145*sin(j)
 const old=p.al
 p.ring(0,.075,0,m.radius,1.372,.163,black,.931,PI/2,0,now,TAU,0,19,true)
 p.ring(0,.09,0,m.radius*1.024,1.319,.046,foam,.839,PI/2,0,now*2.19,5.11,2,21,true)
 for(let k of sides){
  let n=p.low?13:27
  for(let i=0;i<(p.low?2:5);i++){
   for(let l=0;l<=n;l++){
    const u=l/n
    const z=-.17-u*(6.14+w*(3.84+i*.719)),phase=now*13.27
    const a=x=>sin(x*2.13+phase)*(.113+.507*smooth(u,0,.58))
    const rad=(.47+.081*i)*(1-.536*u)
    const theta=u*6.144-now*5.13+.61*i
    const x=-a(z)+k*rad*cos(theta)
    const h=y+rad*sin(theta)*k+.318*u*cos(z*2.12+phase)
    const size=(.054+sin(PI*u**.614))*(i===0?.341:i===1?.152:i===2?.067:.021)
    const c=i===0?black:i===1?sea:i===2?blue:i===3?foam:honey
    p.edge(x,h,z,size*.27*k,size,.021*size,c,1-smooth(u,.625,1),2.34*u,i>2?2:0,!l)
   }
  }
  for(let l=0;l<(p.low?7:24);l++){
   const q=fall[l],s=(t*(1.3+q.v)+q.u)%1
   const z=1-s*9.481,x=k*(.343+.427*q.y+.546*s)+.313*sin(2.31*z+now*13.1)
   const h=.42+y*q.l+.33*cos(phaseOf(q,t)+s)
   p.oval(x,h,z,.014+.056*q.y,.023+.129*q.v,l%4===0?gold:l%2===0?black:foam,sin(s*PI),.57*k,1.043,2,4)
  }
  if(!p.low){
   cloudHead(p,k,k*.692,.214,-2.162,.448,.372,blue,foam,sea,.518)
   p.curve(.911*k,.217,.421,k*1.127,.239,-.192,k*.241,.273,-4.875,.073,honey,.946,2,1)
  }
 }
 p.al=old
}
function phaseOf(q,t){return 7.243*t+q.t}
export function bamboo(p,m,t){
 const s=smooth(m.age,0,.169)
 const radius=m.radius
 for(let j=0;j<3;j++){
  let h=TAU/3*j+.381*t
  p.ring(0,.061+.017*j,0,radius*(1-.041*j),1.114,.084,j===2?lichen:j===1?honey:stem,.955,PI/2,0,h,2.928,2,17,true)
 }
 for(let i=0;i<(p.low?9:23);i++){
  let q=fall[i],u=(m.age*(.43+.397*q.y)+q.u)%1,d=i%2?-1:1
  let x=radius*(.38+q.l*.62)*cos(q.t+u*2.99),z=.751*sin(q.t+u*2.99)
  let y=s*(.167+1.196*u+.186*sin(q.t+u*5.31))
  let th=q.y*PI+u*4.91
  leaf(p,x,y,z,.153+.329*q.v,th,i%3?soft:lichen,d,GROVE,sin(u*PI))
 }
 // A pale bent stalk on each side defines the edge of the actual trap.
 for(let d of sides){
  let x=(radius-.196)*d
  p.curve(x,.055,.021,x-.373*d,s*.761,.138,x+.078*d,s*1.526,.047,.058,stem,.97,1,0,.997,.23,11)
  for(let j=0;j<4;j++){
   const h=(1.167-.263*j)*s
   let angle=(d===1?0:PI)+d*(.991-.357*j+.076*cos(t*4.68+j))
   leaf(p,x-.174*d,h,.109,.61-.067*j,angle,j%3?jade:soft,d,GROVE,.92)
   p.oval(x-.159*d,h+.021,.113,.064,.018,ivory,.861,-.156*d,.082,2,5)
  }
 }
}
// The leading edge has the same width as the physical fan. Two concave
// waves and curling split leaves trail it. Keep a translucent centre.
export function gustFront(p,m,t){
 const r=m.radius,age=m.age
 for(let k of sides){
  for(let i=0;i<(p.low?3:7);i++){
   let n=p.low?16:27
   for(let j=0;j<=n;j++){
    const u=j/n,a=PI*u,sw=sin(a),f=cos(4.911*u-7.48*age+i*.719)
    const high=1.173+(i-3)*.141
    const y=.296+high*sw**.72+.217*f*sw+.672*u**3
    const z=-2.836*u*u-.246*i+.116*f
    const w=(.063+sw**.671)*(i===0?.593:i===1?.344:i<4?.126:.043)
    const c=[red,vermilion,amber,flame,honey,red,ivory][i]
    p.edge(k*r*u,y,z,.133*k*w,w,-w*.371,c,.349+.424*u+.12*sw,u*1.87,i===0?3:i<3?0:i>3?2:1,!j)
   }
  }
  // Delicate ribs spring into the wake, underlining the wind direction.
  for(let j=0;j<(p.low?6:14);j++){
   let f=(j+.16)/(p.low?6:14),x=k*r*f
   let h=.157+.422*f+.476*sin(f*PI),z=-1.91*f*f-.749
   p.curve(x,h,z,x-.12*k,h+.44,z-.571,x+k*.197,h+.277,z-2.131,.051,honey,.794,2,2,.41,.037,7)
  }
  let a=r*.933*k,h=1.104+.144*sin(10.6*age)
  cloudHead(p,k,a,h,-3.156,.75,age*.58,amber,ivory,red,.674)
  for(let i=0;i<(p.low?8:25);i++){
   const q=fall[i+(k>0?0:25)],m=(q.u+age*(1.02+q.v))%1,f=sin(m*PI)
   let x=k*r*(.118+.86*q.l)*(.921+.117*f),y=.297+f*(.547+1.291*q.y)
   leaf(p,x,y,-.371-m*3.911,.178+.371*q.y,q.t+m*3.914,[vermilion,amber,flame][i%3],k,FAN,f)
  }
 }
 p.ring(0,.079,-1.453,r,1.761,.064,flame,.889,PI/2,0,.114,PI-.228,2,25,true)
}

// Two splayed banana leaves spring from a curved handle. The outline
// has small natural splits, fine secondary veins and a gilded midrib.
function palm(p,k,f){
 const t=f*Math.PI,open=.529+.541*sin(t)
 const alpha=p.al
 const P=(u,v)=>{
  const ang=.57+.519*f+.047*cos(8.64*u+f*7.15)
  let a=2.342*u*open,r=(.071+.847*sin(PI*u)**.79)*(1.179-.538*u)*v*open
  return [k*(1.044+cos(ang)*a-sin(ang)*r),.381+sin(ang)*a+cos(ang)*r,
    -1.876+3.361*f+1.259*u+.126*sin(PI*u*4.129)*v+.47*r*r]
 }
 for(let j of sides)for(let i=0;i<(p.low?6:12);i++){
  let n=p.low?6:12,l=i/n,h=(i+1)/n
  for(let m=0;m<=6;m++){
   let v=m/6,u=v**1.516
   let x=P(l+u*(1-l)*.109+u*.007,j*v),y=P(h+u*(1-h)*.109-u*.007,j*v)
   let c=i%4===0?red:i%3===0?amber:vermilion
   p.edge((x[0]+y[0])/2,(x[1]+y[1])/2,(x[2]+y[2])/2,(x[0]-y[0])/2,(x[1]-y[1])/2,(x[2]-y[2])/2,
     m<=1?flame:m===6?amber:c,.812+.11*cos(i*2.673),v,6,m===0)
  }
  if(!p.low){
   const b=(h+l)*.5
   p.path([[...P(b,0),.014],[...P(b+.036*(1-b),j*.462),.012],[...P(b+.093*(1-b),j*.97),.002]],honey,.879,2)
  }
 }
 const edge=Array.from({length:19},(_,n)=>[...P(n/18,0),.043-.039*n/18])
 p.path(edge,honey,.947,2)
 p.curve(k*.573,.157,-2.429,k*.829,.234,-2.193,...P(0,0),.042,gold,.978,1,0,.516,.874)
 p.al=alpha
}
export function release(p,type,t,q){
 const [base,mid,pale,white]=pigments[type]
 const u=clamp(t),f=1-(1-u)**2.379
 const v=sin(PI*u**.81)
 const old=p.al
 p.al*=smooth(u,0,.132)*(1-smooth(u,.586,1))
 for(const k of sides){
  if(type===FAN){
   palm(p,k,f*.822)
   p.curve(k*.612,.421,-2.04,3.673*k,.612,-2.87,2.73*k,2.19,.62+f*2.79,.168,pale,.852,0)
   p.curve(k*.689,.451,-2.141,k*4.06,.384,-2.77,k*2.279,2.283,.18+f*3.52,.047,honey,.819,2)
  }else if(type===DRAGON){
   silkWake(p,k,blue,black,foam,u*.721,.246,5.87,.836*k,.613,.061)
   cloudHead(p,k,k*(1.451+.829*f),.732+.436*v,-1.614+3.081*f,.736*v,-.417*k+f,sea,foam,black,-.234)
   p.curve(k*.436,.18,-2.27,2.81*k,1.634,-2.771,k*.169,1.18,3.18+6.26*f,.115,honey,v,2,2)
  }else if(type===GROVE){
   p.curve(k*1.064,.166,.811,k*(1.148+.41*v),.43,-1.712,k*2.63,1.679,-3.7,.046,soft,.932,1,0,.621,.1,13)
   for(let i=0;i<5;i++){
    let a=i/4,dir=k*(i%2?1:-1)
    let theta=(dir===1?0:PI)+dir*(.919-.271*a)
    let x=k*(1.079+.316*v+a*a*1.057),y=.324+a*a*1.221
    leaf(p,x,y,.113-a*3.59,.72*v,theta,i%2?jade:soft,k,GROVE,1)
   }
  }
 }
 p.al=old
}
export function scatter(p,q,angle=0){
 const kind=q.type,[base,mid,pale,white]=pigments[kind]
 const v=q.age/q.life,caught=q.style==='ring',take=q.style==='take'
 const soft=caught||take,root=take?1.45:1,drive=1-(1-v)**2.441,press=smooth(v,0,.073)*(1-smooth(v,.463,.999))
 const r=take?2.547-1.749*drive:1.186+drive*(caught?2.361:2.193)
 const old=p.al
 p.al*=press
 for(let k of sides){
  let a=k===1?.04:PI+.04
  const z=-.164-1.24*drive
  p.ring(0,.078+.17*(1-v),-.394,r,r*1.104,take?.117:.211,mid,.904,PI/2,0,a+drive*1.371,2.98,0,16,true)
  p.ring(0,.095+.17*(1-v),-.394,r+.107,r*1.16,take?.042:.063,take?white:honey,.899,PI/2,0,a+drive*1.158,2.88,2,17,true)
 }
 if(!soft&&kind===DRAGON){
  for(let k of sides)for(let j=0;j<3;j++){
   const x=k*(1.114+j*.313)
   p.curve(.891*k,.437,-1.138,x*1.67,.247,-2.819,x*1.63,.641+drive*(.712+j*.278),-3.61-.282*j,.184+.082*j,j===1?base:mid,.867,0)
  }
 }
 const n=p.low?15:take?27:53
 for(let i=0;i<n;i++){
  const z=fall[(q.id*17+i)%fall.length]
  const t=(v-.176*z.y)/(.694+.167*z.l)
  if(t<0||t>1)continue
  const d=i%2?-1:1,f=sin(t*PI),e=take?1-t:t*(2-t)
  const x=d*(.647+e*(1.067+1.891*z.u)),y=.16+f*(.336+1.636*z.l)*(take?.716:1)
  const back=(z.v-.61)*4.926-t*1.87
  const c=i%4===0?white:i%3===0?pale:i%2===0?mid:base
  if(!soft&&(kind===GROVE||kind===FAN)){
   leaf(p,x,y,back,(.217+.377*z.speed)*(.41+f*.59),z.t+3.672*t,c,d,kind,f)
  }else if(kind===DRAGON&&!soft){
   const size=.026+z.speed**2*.171
   p.oval(x,y,back,size*1.116,size*.731,c,.971*f,z.t+3.4*t,.176,0,6)
   if(i%3===0)p.oval(x,y,back,size*.576,size*.332,white,.816*f,z.t,.113,1,5)
  }else{
   let l=.119+.241*z.l
   p.curve(x-d*l,y+(t-.5)*.61,back+.288,x,y,back,x+d*l*.211,y+.041,back-.177,.017+.041*z.speed,c,f,2,0,.016,.379,4)
  }
 }
 p.al=old
}

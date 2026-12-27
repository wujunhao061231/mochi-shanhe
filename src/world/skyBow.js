import {rng,clamp,smooth,mix} from '../data.js'
import {raptor} from './snowEagle.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {piece} from './fabrication.js'
import {buildPart} from './movingPart.js'
import {beam,chain,jewel,carved,ovalArc} from './toolkit.js'
import {icicle} from './hoarfrost.js'
import {fabric} from './windSleeves.js'

const {abs,sin,cos,hypot,sqrt,max,min}=Math
const red='#9d352c',carmine='#b44326',cedar='#6b392d',umber='#4c2c2a',ebony='#302328'
const gilt='#bf7c37',gold='#e7b666',honey='#ffdb94',pearl='#ffe6bb',pine='#286366',leaf='#47a19b'
const ink='#1c2e46',wall='#5c708b',slate='#344964',blue='#839cbe',cold='#bcd8f0',snow='#edf7ff',iron='#60565d'
const twin=[-1,1]
const here=p=>({x:p[0],y:p[1],z:p[2]})
function rib(b,points,tone,r,n=5,layer=0){
 for(let i=1;i<points.length;i++)beam(b,points[i-1],points[i],r,tone,r,n,layer)
}
function lamps(o,b,p,scale=1){
 const [x,y,z]=p
 b.lantern(x,y,z,'#ff904b',scale)
 b.pole(x,z,y-1.065*scale,.318*scale,.067*scale,red,.022*scale,5)
 o.lights.push({x,y,z})
}
// Each span follows both the curved guide and the cant of the planks.
// Under the crossing the arch is tucked up above the main carriageway.
function crossing(o,s0,s1,spring,gap=false){
 const {t}=o
 const n=2*Math.ceil((s1-s0)/10.3),nodes=[]
 const R=rng(Math.floor(s1*119))
 for(let i=0;i<=n;i++){
  const u=i/n,s=mix(s0,s1,u),p=t.sample(s,0,0,{},2)
  const foot=spring*(1-4*u*(1-u))
  const at=(k,h,d=0)=>{
   const x=k*(p.width+d)-(k===-1&&s<2300?-1.46*(1-smooth(s,2286,2300)):0)
   return [p.x+x*p.right,p.y+x*p.bank-h,p.z+x*p.sin]
  }
  const bow=(k,h=0,d=0)=>at(k,3.308+foot+h,d-.612)
  nodes.push({at,bow})
 }
 piece(o,'featherSpan_'+Math.round(s0),b=>{
  for(let i=0;i<=n;i++){
   const a=nodes[i],z=nodes[i+1]
   let x=a.at(-1,2.1,.65),y=a.at(1,2.1,.65)
   beam(b,x,y,.37,ebony,.37,8,skin.wood)
   if(i%2===0)beam(b,a.bow(-1),a.bow(1),.289,cedar,.289,7,skin.wood)
   for(let k of twin){
    const tile=(q,hi,lo,d,D,c,C,layer=skin.wood)=>{
     const p=q.at(k,hi,d),r=q.at(k,lo,d)
     if(z)b.quad(p,z.at(k,hi,D),z.at(k,lo,D),r,c,C,layer,[0,0,1,0,1,1,0,1])
    }
    tile(a,.128,1.396,.079,.079,pine,.923,skin.lintel)
    tile(a,1.396,1.977,.079,.079,umber,1)
    if(z){
     beam(b,a.at(k,.59,.144),z.at(k,.59,.144),.086,gold,.086,5)
     beam(b,a.at(k,1.543,.106),z.at(k,1.543,.106),.112,carmine,.112,5)
     beam(b,a.at(k,.234,.138),z.at(k,.234,.138),.168,cold,.168,6)
     beam(b,a.bow(k),z.bow(k),.643,cedar,.643,8,skin.wood)
     beam(b,a.bow(k,-.414,.514),z.bow(k,-.414,.514),.144,red,.144,5)
     beam(b,a.bow(k,-.563,.508),z.bow(k,-.563,.508),.093,snow,.093,6)
     beam(b,a.bow(k,.493,.452),z.bow(k,.493,.452),.138,gilt,.138,5)
     if(abs(i+.5-n/2)>n*.133){
      const m=i<n/2
      beam(b,m?a.bow(k):a.at(k,2.172,-.573),m?z.at(k,2.172,-.573):z.bow(k),.215,red,.209,6,skin.wood)
     }
    }
    beam(b,a.at(k,2.1,-.529),a.bow(k),.299,cedar,.283,7,skin.wood)
    if(i%2===0){
     jewel(b,...a.bow(k,0,.664),.248,.241,.242,gold,6,4)
     let tip=a.at(k,2.128,.597)
     if(i&&i<n&&i%4===2&&gap)lamps(o,b,[tip[0],tip[1]-1.065,tip[2]],1.318)
     else if(i&&i<n&&R()>.24)icicle(b,tip[0],tip[1]-.21,tip[2],.18+.141*R(),.646+R()*1.304,.072*R(),.092*R(),false,true)
    }
   }
  }
 })
}
// Tapered masonry cutwaters and tiers of projecting wooden arms.
function abutment(o,s,depth,short=false){
 const {t,terrain}=o
 const p=t.sample(s,0,0,{},2),r=p.width
 const upper=p.y-depth-3.26
 const corners=twin.flatMap(k=>twin.map(h=>t.sample(s+k*3.77,h*(r+.268),0,{},2)))
 const ground=min(...corners.map(q=>terrain.at(q.x,q.z)),upper-6)-4
 const base=upper-ground,w=short?5.373:2*r-.72,l=short?4.314:6.187
 const a=buildPart(o,'fletching_'+Math.round(s),b=>{
  b.clad(skin.brick,0,-base,0,w*1.184,base,l*1.184,wall,.913,1/1.184)
  b.clad(skin.rail,0,-2.491,0,w+.162,1.113,l+.163,slate)
  b.prism(0,-1.514,0,w+.391,.275,l+.396,blue)
  b.clad(skin.wall,0,-.61,0,w+.512,.722,l+.501,slate)
  b.prism(0,.039,0,w+.574,.146,l+.581,cold)
  for(let k of twin){
   for(let d of twin){
    const x=k*w*.314,z=d*l*.252
    b.pole(x,z,.046,depth+.897,.445,red,.401,8,skin.wood)
    for(let j=0;j<4;j++){
     const top=depth-.76+j*.369
     b.clad(skin.wood,x,top,z,j%2?.81:2+j*.787,.42,j%2?2+j*.542:1.164,j===3?pine:cedar)
     if(j%2===0)b.prism(x,top+.21,z,1.981+j*.844,.072,1.23,gilt)
    }
    b.pole(x,z,.17,.177,.628,ebony,.527,8)
    b.pole(x,z,.347,.334,.516,slate,.462,8)
    b.pole(x,z,.681,.185,.455,gold,.446,8)
    if(depth>3.2)beam(b,[x,.966,z],[k*(r-.91),depth+.145,1.759*z],.252,umber,.18,7,skin.wood)
   }
   b.clad(skin.lintel,0,depth+.547,k*l*.248,1.995*r+.72,.615,1.39,ebony)
  }
 },o.wood,579)
 o.at(a,{x:p.x,y:upper,z:p.z},-p.heading)
}
function trestle(o,f,w){
 const first=[f.s+.534,2299,2331,w.s-4.73]
 const second=[w.e+3.956,2547,2607,2669,2722,2764,f.e-.677]
 for(let [part,run] of [first,second].entries()){
  for(let i=0;i<run.length;i++){
   let r=run[i],a=part?7.247:4.081
   if(i<run.length-1)crossing(o,i?r:part?w.e:r,i===run.length-2&&!part?w.s:run[i+1],a,!part&&i===2)
   if(part&&i===run.length-1||!part&&!i)continue
   abutment(o,r,a,!part&&i<=2||part&&i>=5)
  }
 }
}

export function skyBow(o){
 const f=o.t.forks[1],w=f.feature
 trestle(o,f,w)
 const flags=stream(o,[marker(o,2361.33,10.57),marker(o,w.e+5.513,7.434,true)])
 const eagle=raptor(o)
 return (r,quality)=>{let s=r.me.s%o.t.L;flags(s>1977&&s<2731,r.t);eagle(r,quality)}
}

// A horn rising from a wing case. Each vane has a shaft and two folded
// edges. Keep the moving silk outside the bronze nocks, clear of the gap.
function vanes(b,k,x,y,z,c,d,size=1){
 const n=6
 for(let j=0;j<n;j++){
  const v=j/(n-1),length=(4.11+1.87*v+.579*sin(PI*v))*size
  const a=(.047+.884*v)*.92
  const blade=(t,u=0,raised=0)=>{
   let w=(.217+.266*sin(PI*v))*size
   let h=(.315+.697*sin(t*PI))*(1-.812*t**3)*w*u
   let run=length*t,flap=.378*t*t*size
   return [x+k*(run*cos(a)-h*sin(a)),y+run*sin(a)+h*cos(a)+1.852*flap+v*.216,z+.101*v-flap+size*(raised-.114*abs(u))]
  }
  for(let side of twin)for(let i=0;i<7;i++){
   let u=i/7,v=(i+1)/7
   b.quad(blade(u),blade(v),blade(v,side),blade(u,side),side>0?(j%2?d:c):j%2?pine:slate,.73+.271*i/7)
   let r=side>0?.031:.022
   if(side>0){
    beam(b,blade(u,1),blade(v,1),r,gold,r,4)
    beam(b,blade(u,0,.018),blade(v,0,.018),.038,snow,.021,4)
   }
   if(i>2&&i<6){
    beam(b,blade(u,0,.012),blade(v,side,.016),.013,honey,.007,3)
   }
  }
  const p=blade(1)
  jewel(b,...p,.1,.113,.115,gold,5,3)
 }
}
function marker(o,s,h,rear=false){
 const p=o.t.sample(s,0,0,{},2),wide=p.width+2.048,tag=rear?'Fletch':'Nock'
 const art=buildPart(o,'horn'+tag,b=>{
  let footed=rear?-.749:-.609
  for(let k of twin){
   let x=k*wide,y=footed
   for(let [d,l,w,c] of [[-1.506,1.095,3.27,slate],[-.43,.434,3.611,ink],[-.075,.164,3.694,cold]]){
    b.clad(skin.brick,x,y+d,0,w,l,3.75,c)
   }
   beam(b,[x,y-1.84,.06],[k*(wide-2.812),y-4.156,.06],.646,cedar,.496,8,skin.wood)
   b.clad(skin.rail,x,y-.623,0,3.704,.346,4.003,ebony)
   b.clad(skin.rail,x,y+.155,0,2.731,1.631,2.64,red,1,.782)
   b.prism(x,y+1.644,0,2.479,.141,2.454,gold)
   b.prism(x,y+1.751,0,2.532,.174,2.529,snow)
   for(let v of [-1,1]){
    let z=v*.638
    b.pole(x,z,y+1.742,h-2.296,.478,carmine,.331,9,skin.wood)
    for(let off of [2.03,2.267,h-2.022,h-1.46,h-.813]){
     b.pole(x,z,y+off,.135,.493,off===2.267?ink:gilt,.466,9)
    }
   }
   const a=y+h-1.33
   for(let j=0;j<=3;j++){
    let w=1.162+j*.751
    b.clad(skin.lintel,x,a+.358*j,0,w,.417,2.486,j%2?pine:umber)
    b.prism(x,a+.358*j+.313,0,w+.024,.073,2.502,j%2?honey:gold)
   }
   b.prism(x,a+1.438,0,3.841,.094,2.684,snow)
   for(let v of twin){
    let q=.83*v
    // Pale wood and black lacquer around the bronze core.
    let curve=[[.132,-1.758,.142],[.33,.36,.372],[.14,2.317,.347],[.746,4.275,.31],[1.975,5.62,.244],[3.69,6.724,.159],[4.316,7.537,.053]]
    for(let [z,t,col] of [[0,1,ebony],[.062,.752,carmine],[.132,.421,gold]]){
     carved(b,curve.map(([d,r,w])=>[x+k*d,a+1.21+r*.741,q+z,w*t]),col,.21,7,3)
    }
    let tip=[x+4.216*k,a+6.731,q]
    beam(b,[x,a-.61,q],tip,.028,pearl,.022,4)
    jewel(b,...tip,.164,.187,.142,honey,6,4)
   }
   vanes(b,k,x+k*.26,a+1.26,1.395,rear?'#e4d0a5':cold,rear?'#a5583d':leaf,rear?1:.736)
   for(let j of [-1,1]){
    // Pierced solar boss.
    let z=j*1.418
    jewel(b,x,a+.376,z,.911,.924,.31,ebony,12,5)
    ovalArc(b,x,a+.376,z+j*.21,.854,.863,gold,.096,0,TAU,21)
    jewel(b,x,a+.376,z+j*.344,.457,.458,.179,red,10,5)
    ovalArc(b,x,a+.376,z+j*.423,.423,.423,honey,.044,0,TAU,16)
    for(let v=0;v<12;v++){
     let theta=v*TAU/12
     beam(b,[x+.462*cos(theta),a+.376+.462*sin(theta),z+j*.356],[x+.736*cos(theta+.177),a+.376+.736*sin(theta+.177),z+j*.319],.057,gilt,.039,4)
    }
   }
   let core=x-1.674*k
   b.pole(core,.16,a-.85,.89,.036,gold,.033,5)
   b.lantern(core,a-1.093,.16,'#ff8a36',1.161)
   b.pole(core,.16,a-2.451,.871,.042,red,.089,7)
   let xp=x+1.097*k
   b.pole(xp,.797,y+1.279,3.691,.071,ink,.05,6)
   b.pole(xp,.797,y+4.892,.496,.133,gold,.015,6)
  }
  if(!rear){
   // A paired arrow rest above the point where the bridge changes
   // grade. Nothing is slung over the landing.
   const high=h+1.22
   for(let d of twin){
    const rib=[]
    for(let i=0;i<=12;i++){
     const u=i/6-1
     rib.push([wide*u,high-2.172*u*u,d*.687,.338-.108*abs(u)])
    }
    carved(b,rib,red,.183,7,2,skin.wood)
    carved(b,rib.map(q=>[q[0],q[1]+q[3],q[2],.079]),cold,.12,6,2)
    for(let k of twin)beam(b,[0,high-.71,.683*d],[k*wide,high-2.053,.683*d],.045,honey,.036,5)
   }
  }
 },o.wood,387)
 o.at(art,p,-p.heading)
 for(let k of twin)o.lights.push(local(p,k*(wide-1.674),h-3.08,.16))
 return p
}
function stream(o,points){
 const loom=fabric(o),winds=[]
 for(let [j,p] of points.entries())for(let k of twin){
  for(let i=0;i<2;i++){
   const len=(i?7.63:10.17)*(j?.94:1),n=i?16:23
   const strip=loom.cut(n,i?.145:.43,i?'#ffc877':'#de4423',i?'#f9ebe4':'#9e2335',len,false,i?1:0)
   winds.push({k,p,strip,x:k*(p.width+3.145),i,len})
  }
 }
 loom.build()
 return (yes,time)=>{
  if(yes)for(let {k,p,strip,x,i,len} of winds){
   for(let j=0;j<=strip.count;j++){
    const u=j/strip.count
    let age=6.241*time+1.371*i-12.547*u+k*.914
    let turn=1.281+.496*cos(age*.529)+.55*u*sin(age+.541)
    const q=local(p,x+k*(len*u*(.59+i*.174)+u*.331*cos(age)),4.114-i*.464+u*(.137+.648*sin(age*.731)+.311*cos(age)),.797-len*u*(.712-.156*i)+.418*u*cos(age))
    strip.section(j,q,(.814+.079*cos(age))*(1-.25*u),turn)
   }
  }
  loom.refresh(yes)
 }
}

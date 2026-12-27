import {CARS,clamp,mix,smooth,mod} from './data.js'
import {passWidth} from './winterCrest.js'

// One metre along the wall, a quarter across. Rolling resistance, the
// drawn grooves and what a rival sees all come from this race's snow.
export const foot=8736,crest=9600,cols=161,rows=1+crest-foot
export const falls=[
 {s:9051,k:1,r:79,reach:219,lapse:1.71,duration:1.784},
 {s:9383,k:-1,r:94,reach:206,lapse:1.563,duration:1.643}
]
const fade=s=>smooth(s,foot,foot+82)*(1-smooth(s,crest-103,crest))
const contact=car=>1.021*car.width/1.058-.13
export const patrol=s=>.61*Math.sin(s*.0371)+.36*Math.sin(s*.016)+4.23*smooth(s,8746,8822)-9.86*smooth(s,8815,8995)+11.44*smooth(s,9112,9333)-9.86*smooth(s,9410,9568)
const cell=(i,j)=>4*(i*cols+j)
function press(data,i,x,load,scrub){
 const c=x*4+80
 for(let j=Math.max(0,Math.ceil(c-6));j<=Math.min(cols-1,c+6);j++){
  const p=cell(i,j)
  const d=.25*Math.abs(j-c)
  const bite=1-smooth(d,.218+.216*scrub,1.341)
  const groove=1-smooth(d,.083+.079*scrub,.345+.191*scrub)
  const berm=(1-smooth(Math.abs(d-.413-.198*scrub),.014,.254))*(1-groove)
  data[p]+=Math.round((255-data[p])*bite*load)
  data[p+1]+=Math.round((255-data[p+1])*groove*load)
  data[p+3]=Math.round((1-groove*load)*Math.max(data[p+3],255*berm*load))
 }
}
// The crest spills out of a splayed gully. Stagger the two flanks of
// each tongue, and leave a continuous passable strip along the far wall.
export function contour(g,s){
 const v=(s-g.s)/g.r
 const d=Math.abs(v),w=passWidth(s)
 const rib=.48*Math.sin(s*.186)+.39*Math.cos(s*.119)+.15*Math.cos(.631*s)
 const a=1-smooth(d,.053,1)
 return {s,w,a,last:20,to:w-(w+4.12+1.46*rib)*a,arrive:g.lapse+.328*d+.359*v*v-.22*v-.071*rib,span:g.duration*(.86-.241*d+.178*v+.078*rib)}
}
export function headAt(row,age){
 const u=clamp((age-row.arrive)/row.span)
 return mix(row.w+.91,row.to,1-(1-u)**1.69)
}
function drop(b,q,age){
 const g=q.g
 for(let row of q.lines){
  if(age<row.arrive||row.last<=row.to)continue
  let head=headAt(row,age),i=row.s-foot
  const from=Math.floor((row.last+20)*4),to=Math.ceil((head+20)*4)
  for(let j=from;j>=to;j--){
   const x=.25*j-20
   if(x>=row.last)continue
   const p=cell(i,g.k>0?j:160-j)
   const d=Math.min(1,(.513+.365*row.a+.011*(x-row.to)+.084*Math.sin(.832*x+.276*row.s))*smooth(x-row.to,0,3.62)*smooth(row.a,.013,.35))
   // Only the moving leading edge can cover an old print. Passing cars
   // can cut the new deposit again, even before the plume settles.
   b.data[p+2]=Math.max(b.data[p+2],Math.round(255*d))
   b.data[p]=Math.round(b.data[p]*(1-.981*d))
   b.data[p+1]=Math.round(b.data[p+1]*(1-d))
   b.data[p+3]=Math.round(b.data[p+3]*(1-d))
  }
  row.last=head
 }
 b.version++
}
function reading(data,i,c,offset){
 const j=Math.floor(c),p=cell(i,j)+offset
 return mix(data[p],data[p+4],c-j)
}
function read(data,i,c,offset,u){
 return mix(reading(data,i,c,offset),reading(data,i+1,c,offset),u)/255
}
export function shelf(data,s,x){
 if(s<=foot||s>=crest||s<8968||s>9486)return 0
 const y=s-foot,i=Math.floor(y)
 return .167*read(data,i,clamp(4*x+80,0,159.9999),2,y-i)
}
function furrow(data,s,x,half){
 const y=s-foot,i=Math.floor(y)
 const l=clamp(4*(x-half)+80,0,159.9999),r=clamp(4*(x+half)+80,0,159.9999)
 return .5*(read(data,i,l,0,y-i)+read(data,i,r,0,y-i))
}
export function snowBelt(base,r){
 const map=Object.create(base)
 map.chart=base
 const data=new Uint8Array(rows*cols*4)
 r.belt={data,version:1,caps:falls.map(g=>({g,lap:-1,at:-90,lines:Array.from({length:2*g.r-1},(_,i)=>contour(g,g.s-g.r+1+i))}))}
 for(let i=0;i<rows;i++){
  let s=i+foot,x=patrol(s)
  let weight=.492+.076*Math.sin(s*.263)+.053*Math.sin(.803*s)
  for(let a of [-.867,.867])press(data,i,x+a,weight,0)
 }
 r.stats.rut=0;r.stats.ploughed=0
 map.sample=(s,x=0,h=0,out={},route=0)=>{
  const p=base.sample(s,x,h,out,route)
  p.rut=p.spill=p.flurry=0
  if(route||p.snow<=0)return p
  const d=mod(s,base.L)
  if(d<=foot||d>=crest)return p
  const f=fade(d)
  const packed=furrow(r.belt.data,d,x,.881)
  p.rut=f*packed
  let mound=shelf(r.belt.data,d,x)
  p.y+=mound
  p.spill=mound/.167
  p.flurry=f*(1-.892*packed)*(.797+.167*smooth(Math.abs(x)/p.width,.38,.96)+1.647*p.spill)
  p.grip*=1+.059*p.rut-.092*p.flurry
  return p
 }
 return map
}
export function snowTick(r,dt){
 const b=r.belt,L=r.map.L
 // The river wakes at most once per lap. Its flight continues under
 // its own momentum even if the driver lifts or backs up under the arch.
 const a=r.me,seal=a.icePulse
 const lap=Math.floor(a.s/L),station=a.s-lap*L
 if(a.route===2&&station>=2286.12&&station<2410&&a.v>5&&(!r.aerie||r.aerie.lap<lap)){
  r.aerie={lap,when:r.t}
 }
 if(seal?.clean&&seal.lap===Math.floor(a.s/L)&&seal.breath==null&&a.s>=L*seal.lap+10266&&a.s<L*seal.lap+10292&&a.v>0){
  seal.breath=r.t
  seal.rate=clamp(a.v/71.5,.71,1.237)
 }
 for(const q of b.caps){
  const g=q.g
  for(let a of r.actors){
   if(a.done||a.out||a.route)continue
   const lap=Math.floor(a.s/L),s=a.s-lap*L
   if(lap<=q.lap||s<g.s-g.reach||s>g.s+g.r+12)continue
   q.at=r.t-(s-(g.s-g.reach))/58;q.lap=lap
   for(const row of q.lines)row.last=20
  }
  let age=r.t-q.at
  if(age>=g.lapse-.24&&age<g.lapse+g.duration+1.54)drop(b,q,age)
 }
 for(const a of r.actors){
  const s=mod(a.s,L)
  if(a.route||a.out||a.done||a.scatter||a.air||a.h>.12||s<foot-4||s>crest+4){
   a.boot=null
   continue
  }
  const c=CARS[a.id],u=.5*c.wheelbase,dx=contact(c)
  const si=Math.sin(a.yaw),co=Math.cos(a.yaw)
  const z=s-u*co-foot,x=a.x-u*si
  if(a===r.me&&a.v>0){
   const p=r.map.sample(s,a.x)
   r.stats.rut+=smooth(p.rut,.228,.447)*a.v*dt
   r.stats.ploughed+=p.spill*(1-p.rut)*a.v*dt
  }
  if(!a.boot)a.boot={j:[0,0],x:[0,0],first:true}
  const prev=a.boot
  for(let k=0;k<2;k++){
   const sign=k*2-1
   const end=z-sign*dx*si,to=x+sign*dx*co
   const start=prev.j[k],from=prev.x[k]
   if(!prev.first&&Math.abs(end-start)<2.6&&Math.abs(to-from)<1.667&&Math.abs(a.v)>.16){
    const dir=end>=start?1:-1
    let i=dir>0?Math.floor(start)+1:Math.ceil(start)-1
    for(;dir*(end-i)>=0;i+=dir){
     if(i<0||i>=rows)continue
     const v=mix(from,to,(i-start)/(end-start))
     press(b.data,i,v,clamp(.652+c.mass*.169,.661,.937),a.tireSlip)
     b.version++
    }
   }
   prev.j[k]=end;prev.x[k]=to
  }
  prev.first=false
 }
}
// Look for a contiguous pair of ruts. A short lane change costs less
// than breaking through the fan. Avoidance of neighbours still wins.
export function snowLine(r,a,u,s,lane){
 if(a.route||s<=foot-43||s>=crest-16||a.air)return lane
 if(u.ploughAt==null||r.t-u.ploughAt>.123){
  const b=r.belt
  const look=clamp(.246*a.v,6.4,19.5)
  let best=1e5,x0=lane
  for(let i=-17;i<=17;i++){
   let x=.5*i+u.bias*.281
   let v=Math.abs(lane-x)*.079+Math.abs(a.x-x)*.142+Math.abs(x-(u.sled??a.x))*.083
   for(let m=1;m<=4;m++){
    const d=s+look*m
    if(d<=foot||d>=crest)continue
    const packed=furrow(b.data,d,x,.881)
    let bank=shelf(b.data,d,x)/.167
    if(bank<.016)for(const q of b.caps){
     if(Math.abs(q.g.s-d)>q.g.r-1||q.lap<0)continue
     let row=q.lines[Math.round(d-q.g.s)+q.g.r-1]
     bank=Math.max(bank,smooth(q.g.k*x-headAt(row,r.t-q.at+.183*m),0,3.6)*row.a)
    }
    v+=(bank*2.33*(1-.623*packed)-packed*(.643+.214*u.skill))*fade(d)*(1-.172*m)
   }
   if(v<best){best=v;x0=x}
  }
  u.sled=x0;u.ploughAt=r.t
 }
 return mix(lane,u.sled,smooth(s,foot-43,foot+38)*(1-smooth(s,crest-89,crest-16))*(.58+.383*u.skill))
}

// The west screen hands a spark to three pearls. Its gift is a finite
// distance through fresh fall. Reversing, melting away or flying never
// spends it, and grip on bare ice stays unchanged.
export function reachEye(a,item,lap){
 if(item.route||item.kind!=='drop'||item.s<8626||item.s>=8650||a.eyeLap!==lap)return false
 // The chain gains a little reach with each consecutive catch. The
 // first pearl stays on the ordinary pickup envelope.
 return Math.abs(a.x-item.x)<2.5+a.pearlSight*.394
}
export function watchEye(r,a,item){
 if(item.route)return
 const lap=Math.floor(a.s/r.map.L)
 if(item.kind==='pad'&&Math.abs(item.s-8450)<2){
  a.eyeLap=lap;a.lightEye=r.t;a.pearlSight=0;a.cloudSteps=0
 }else if(item.kind==='drop'&&item.s>=8626&&item.s<8650&&a.eyeLap===lap&&a.pearlSight<3){
  a.pearlSight++
  if(a.pearlSight===3){
   a.cloudSteps=83;a.stepAt=r.t
   r.stats.wish=(r.stats.wish||0)+1
  }
 }
}
export function stepCloud(r,a,p,dt){
 if(!a.cloudSteps)return
 if(a.eyeLap!==Math.floor(a.s/r.map.L)||mod(a.s,r.map.L)>crest){
  a.cloudSteps=0
  return
 }
 if(p.spill<=.071||p.rut>.884||a.air||a.v<=.1)return
 const ds=a.v*dt,cost=Math.min(a.cloudSteps,ds*smooth(p.spill,.071,.58)*(1-.81*p.rut))
 const u=cost/ds
 a.cloudSteps-=cost
 a.melt=r.t
 r.stats.melt=(r.stats.melt||0)+cost
 p.grip*=1+.121*u
 p.flurry*=1-.862*u
}
export function takePearls(a,u,d,lane){
 if(a.route||d<8355||d>8719)return lane
 if(d<8452)return mix(lane,u.bias*2.3,smooth(d,8355,8433)*(.663+.262*u.skill))
 if(a.lightEye==null||u.skill<.248)return lane
 const reach=smooth(d,8524,8604)*(1-smooth(d,8649,8719))
 return mix(lane,3.821+.981*u.bias,reach*(.794+.14*u.skill))
}

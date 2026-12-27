// 青碓渠 · 同一根水轮轴、同一个相位。碓头落进路外石臼，溅散的白釉铺上木桥。
// 伺服时钟只读比赛秒数。重试、变帧率和回放不改变凸轮、落粉和碾痕的对应关系。
import {mix,mod,smooth,clamp} from '../data.js'
import {TAU} from '../util.js'
const {min,max,abs,round,sin,cos,floor,sqrt,asin,atan2,hypot}=Math
export const CHUTE=5
export const cams=[
 {id:0,d:96.351,dir:1,period:2.687,offset:.823,radius:32.14},
 {id:1,d:198.823,dir:-1,period:2.49,offset:2.043,radius:34.71},
 {id:2,d:302.659,dir:1,period:2.864,offset:1.289,radius:33.49}
]
export const trip={rise:1.469,cam:2.836,pivot:6.124,above:4.247,beam:.314,rod:.222,head:6.747,fall:.491}
const {cam,pivot,head,fall,rise}=trip
const stop=Math.atan2(cam-rise,pivot)
const slope=TAU/3
const highest=sin(stop)*head
export function clockArm(c,t,out={}){
 const phase=(t+c.offset)/c.period
 const a=phase+fall/c.period
 // 轮缘每圈三个拨头。滚子推动后臂，越过端头后脱离，杵头按重力下落。
 const next=1-(a-floor(a)),u=next*slope,passed=(1-next)*c.period
 const y=cam*cos(u)-rise,z=pivot-cam*sin(u)
 const stroke=passed<fall?asin(clamp(highest*(1-(passed/fall)**2)/head)):max(0,atan2(y,z))
 out.pressed=passed>=fall&&y>0
 out.spin=-slope*a
 out.lift=stroke
 out.impact=(phase-floor(phase))*c.period
 out.number=floor(phase)
 out.height=head*sin(stroke)
 return out
}
// 釉粉受侧风带出一条渐窄的弧。最先落在近岸，再横向铺向对面，下一杵重新补粉。
export const jar={nx:49,nz:84,half:6.41,fade:1.813,toss:1.36,filmMin:.071,grainMin:.914,load:3.89,grip:.139}
const {nx,nz,half}=jar
export function slipField(c,d,x,t){
 const y=(d-c.d)/c.radius,k=abs(y)
 if(k>=1)return 0
 const w=.529+.471*cos(y*Math.PI)
 const across=(half-c.dir*x)/(2*half)
 const pulse=t+c.offset-(.133+1.017*across+k*.481)
 const age=pulse-floor(pulse/c.period)*c.period
 const q=age/c.period
 let edge=1-.871*smooth(across,.427+.14*cos(5*y),.836+.05*sin(2*y))
 let flood=smooth(q,0,.136)*(1-smooth(q,.334,.998))
 const b=.143*cos(7.36*y+3.712*across+4.921*q)
 return clamp((.36+.729*edge*max(.34,1+b))*(.171+.89*flood)*sqrt(w))
}
export const cell=(x,d)=>clamp(round((.5+.5*x/half)*(nx-1)),0,nx-1)+nx*clamp(round((d*.5+.5)*(nz-1)),0,nz-1)
export function film(z,t,d,x,base){
 if(!z)return base
 const c=z.c,idx=cell(x,(d-c.d)/c.radius)
 return base*(1-.891*(1-smooth(t-z.trail[idx],.749,jar.fade)))
}
function plate(c){
 let trail=new Float32Array(nx*nz)
 trail.fill(-12)
 return {c,trail,fresh:-8,stamp:-8}
}
export function newPestles(r){
 r.mill=cams.map(plate)
 r.stats.ceramicCuts=r.stats.dryWake=r.stats.whitePool=0
 for(let a of r.actors)a.flour={value:0,live:false,carve:0,mark:0,swept:0,lap:-1,high:-1,last:-18,dry:0,paint:-7,
  index:-1,clean:0,widest:0,contact:0,push:0,glide:0,minX:0,maxX:0,pre:-77,motion:0}
}
// 用跨过的击数判断落臼，同一击不会因跳帧漏响或重放。高架只听见远处的闷响。
function strikeSound(r,dt,f){
 const s=mod(r.me.s,r.map.L)
 if(s<f.s-40||s>f.e+41)return
 for(let c of cams){
  if(floor((r.t+c.offset)/c.period)===floor((r.t-dt+c.offset)/c.period))continue
  const d=abs((s-f.s)*f.scale-c.d)
  const k=(1-smooth(d,12.779,84.91))*(r.me.route===CHUTE?1:.443)
  if(k>.054)r.events.push({type:'turnWork',key:'clayWheel',stage:'thump',i:c.id,loud:k})
 }
}
function sweep(z,t,d,x,w){
 const c=z.c,u=(d-c.d)/c.radius
 if(abs(u)>1.001)return
 const lo=cell(x-w,u),hi=cell(x+w,u)
 z.trail.fill(t,lo,hi+1)
 z.fresh=t
}
// 读完整个车阵再写。两辆并排车同一步过碓时，不让数组在前者独得干地优势。
export function laySlip(r,dt){
 const sheet=r.mill
 if(!sheet)return
 const f=r.map.forks[CHUTE-1]
 strikeSound(r,dt,f)
 let cut=false
 for(let a of r.actors){
  const q=a.flour
  if(!q)continue
  q.live=false;q.value=q.push=0
  if(a.route!==CHUTE||a.scatter||a.out||a.done||a.air||a.h>.082||a.v<.71){q.pre=-88;continue}
  const lap=floor(a.s/r.map.L),s=a.s-lap*r.map.L,d=(s-f.s)*f.scale
  const i=d<151?0:d<252?1:2,c=cams[i],z=sheet[i]
  if(abs(c.d-d)>=c.radius){q.pre=-88;continue}
  if(q.lap>lap)continue
  if(lap>q.lap){q.high=-1;q.lap=lap;q.mark=q.swept=0;q.pre=-88;q.index=-1}
  const fd=d-q.high,dx=a.x-q.old
  const carry=r.t-q.pre<dt*1.6&&q.index===i&&fd>0&&fd<1.761&&abs(dx)<1.6
  if(!carry){
   q.minX=q.maxX=a.x;q.carve=q.motion=q.glide=0;q.high=max(d,q.high);q.contact=0
  }
  q.pre=r.t;q.index=i;q.d=d;q.old=a.x
  const base=slipField(c,d,a.x,r.t)
  // 在前轴采湿度，后轴排粉。高速每步跨过一个以上格子时按半格间距补点。
  let wet=film(z,r.t,d,a.x,base)
  if(carry){
   const surface=wet*fd,dry=(base-wet)*fd
   q.dry+=dry;q.contact+=surface
   if(!a.bot){r.stats.dryWake+=dry;r.stats.whitePool+=surface}
   // 松漂后外摆还在继续，带着原方向的侧速甩完惯性这一小段。撞击、刹停及换侧均中断。
   if(a.driftTime>.034){q.glide=.171;q.turn=a.slideDir||Math.sign(a.vx)}
   else q.glide=max(0,q.glide-dt)
   if(a.hit||a.wall||a.rubbing||a.v<=17||a.vx*q.turn<1.13&&!a.driftTime)q.glide=0
   if(q.glide>0&&wet>jar.filmMin){
    q.minX=min(q.minX,a.x)
    q.maxX=max(q.maxX,a.x)
    q.motion+=dt
    q.carve=max(q.carve,q.maxX-q.minX)
    q.widest=max(q.widest,q.carve)
    if(!(q.mark&1<<i)&&q.carve>jar.toss&&q.motion>.164&&q.contact>jar.grainMin){
     q.mark|=1<<i;q.swept++;q.last=r.t
     a.nitro=min(100,a.nitro+9)
     if(!a.bot){r.stats.ceramicCuts++;r.events.push({type:'turnWork',key:'clayWheel',stage:'wash',i,n:q.swept})}
    }
   }else if(!q.glide){
    q.minX=q.maxX=a.x;q.carve=q.motion=0
   }
   q.high=d
  }
  // 仍在车轮扬起的粉幕内时降低阻力，但不从浆池中凭空获得驱动力。
  q.live=true;q.value=wet;q.paint=r.t
  q.x=a.x;q.span=.655+.921*smooth(abs(a.vx),2.12,9.13)*a.drift
  q.push=jar.load*wet*(1-.744*smooth(q.carve,.37,1.788))
  cut=true
 }
 if(!cut)return
 for(let a of r.actors){
  const q=a.flour
  if(!q?.live||a.v<3.72)continue
  const z=sheet[q.index]
  // 在车身后方留一段窄的净路。一晃四个车身过去，釉浆会慢慢流回沟槽。
  for(let k=0;k<4;k++)sweep(z,r.t,q.d-1.636-k*.396,q.x-(1.636+k*.396)*a.vx/max(9,a.v),q.span)
 }
}
export function seekSlip(r,a,u,s,line){
 if(!r.mill||a.route!==CHUTE||u.blocked||u.skill<.371)return line
 const f=r.map.forks[CHUTE-1],now=(s-f.s)*f.scale
 const d=now+min(20,a.v*.312)
 const c=cams[d<151?0:d<252?1:2],z=r.mill[c.id]
 if(abs(c.d-d)>=c.radius+5)return line
 let best=10,x=line
 for(let a0=-2.91;a0<3.1;a0+=.621){
  const t=r.t+.292,base=slipField(c,d,a0,t)
  let cost=film(z,t,d,a0,base)+.051*abs(a0-line)+.043*abs(a0-a.x)
  if(cost<best){best=cost;x=a0}
 }
 return mix(line,x,(.152+.506*u.skill)*(1-smooth(abs(d-c.d),c.radius*.78,c.radius+5)))
}


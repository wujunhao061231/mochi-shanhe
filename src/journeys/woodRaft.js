// 柴筏渡。三排木筏由横索连在一起，先压低一舷，再从对面的翘头借浪。
// d 是支路实际弧长。赛道测绘表不变，载荷、回弹和抛起的水头只属于本局。
import {clamp,smooth,mix,mod} from '../data.js'
import {flight,RAFT_FLIGHT} from '../grade.js'
const {abs,floor,sin,cos,max,min,tanh,sqrt,sign}=Math
export const LOGS=6,SPRING_JUMP=RAFT_FLIGHT
export const knot={
 start:48,steady:105,far:193,end:262,head:154.18,nose:161.3,base:127.31,foot:198.37,
 first:70.126,seal:113.82,grip:1.297,support:6.481,lip:1.16,
 hold:1.849,linger:.741,throw:5.796,resist:8.293,carry:6.932
}
const k=knot,dirs=[-1,1]
export const harbourWeight=d=>smooth(d,k.start,k.steady)*(1-smooth(d,k.far,k.end))
const zone=(d,i)=>{
 let m=smooth(d,88,153),n=smooth(d,155,227)
 return i===0?1-m:i===1?m-n:n
}
export const joint=d=>smooth(d,k.base,k.nose)*(1-smooth(d,k.nose,k.foot))
const zero=()=>({h:0,w:0,y:0,v:0,ax:0,aw:0,load:0,offset:0})
const slack=()=>({at:-18,owner:-1,height:0,drift:0,ready:0,rest:0,run:0,speed:0})
const limb=()=>({lap:-1,pre:-70,high:-1,total:0,arm:0,side:0,win:false,who:-1,stamp:-20,paid:false,oldX:0,on:0,ridden:0,lift:0,byOther:false,lip:0,begin:-50,startX:0})
function init(f){
 return {f,nodes:[zero(),zero(),zero()],wings:[slack(),null,slack()],until:-50,spindrift:[]}
}
// 同时读取所有车的轴荷，再积分三个筏面的升沉与横摇。没有根据车号先后改变棋局。
function press(r,a,board,d,lap,dt){
 const grip=harbourWeight(d)
 if(a.out||a.done||a.air||a.h>.073||a.scatter||!grip)return
 const q=a.raft??=limb()
 const g=clamp(a.normal??1,.24,1.47)
 const weight=grip*(.61+.39*g)
 for(let i=0;i<3;i++){
  const p=board.nodes[i],n=zone(d,i)*weight
  p.load+=n;p.offset+=n*clamp((a.x+.017*a.vx)/4.471,-1,1)
 }
 board.until=r.t+3.195
 if(q.lap>lap)return
 if(lap!==q.lap){Object.assign(q,limb());q.lap=lap}
 const fresh=d-q.high
 const moving=a.v>=17&&a.gas&&!a.brake&&!a.wall&&!a.hit&&!a.rubbing
 const continuous=r.t-q.pre<1.38*dt&&abs(q.oldX-a.x)<1.441&&fresh>0&&fresh<=1.718&&moving
 q.pre=r.t;q.oldX=a.x;q.high=max(q.high,d)
 if(!continuous){q.total=0;q.on=0;return}
 if(q.arm||d<k.first||d>=k.seal||abs(a.x)<k.grip){
  q.total=q.on=0;return
 }
 const dir=sign(a.x)
 if(dir!==q.side){q.side=dir;q.total=q.on=0}
 q.total+=fresh*(.631+.438*smooth(abs(a.x),k.grip,3.251))
 q.on+=dt
 if(q.total<k.support||q.on<.069)return
 q.arm=-dir;q.begin=r.t;q.startX=a.x
 const l=board.wings[1-dir]
 // 两车同一步踩中同一侧，承认同时压舷。后车可乘浪，不能叠加抬升高度。
 l.rest=l.height/.793
 l.owner=l.at===r.t?-2:a.id;l.at=r.t
 if(a===r.me){
  r.stats.tethers++
  r.events.push({type:'turnWork',key:'lash',stage:'tied',side:q.arm})
 }
}
export function releaseLocks(r,dt){
 const b=r.works.raft
 if(!b)return
 for(let i=0;i<3;i++){let node=b.nodes[i];node.load=node.offset=0}
 for(let a of r.actors){
  if(a.route!==LOGS)continue
  let lap=floor(a.s/r.map.L),d=(a.s-lap*r.map.L-b.f.s)*b.f.scale
  press(r,a,b,d,lap,dt)
 }
 if(r.t>b.until)return
 for(let j=0;j<3;j++){
  const a=b.nodes[j]
  const target=-.213*tanh(a.load*.691)
  const tilt=-.078*tanh(a.offset*.977)
  a.ax=(target-a.h)*92-a.v*11.6
  a.aw=(tilt-a.y)*128-a.w*11.67
  a.v+=dt*a.ax;a.w+=dt*a.aw
  a.h+=a.v*dt;a.y+=a.w*dt
 }
 for(let dir of dirs){
  const l=b.wings[1+dir],age=r.t-l.at
  const weight=1-smooth(age,k.hold,k.hold+k.linger)
  const open=mix(l.rest,1,smooth(age,.014,.296))*weight
  // 一榫松开，同时放顺流排。压舷一侧的排木顺水滑行，另一侧由同一根绳索牵起。
  // 跟车再压只延长开门时间，原有的速度、位移和翘起高度连续。
  const current=k.carry*min(1,max(l.rest,smooth(age,.078,.481)))*(1-smooth(age,1.59,2.46))
  l.speed+=clamp(current-l.speed,-dt*13.7,dt*19.7)
  l.run+=l.speed*dt
  // 等车队离开后再复位。后车晚到、连圈或从主道望向筏面都不重播上一轮的滑移。
  if(age>3.126&&l.speed===0&&b.nodes.every(p=>p.load===0))l.run=0
  const fresh=.793*open
  l.drift=(fresh-l.height)/dt;l.height=fresh
  l.ready=smooth(open,.16,.931)
 }
}
// 约束在弹性范围内。筏面抬升的姿态与绘制栈桥共用这组系数。
// 边缘处约 0.8 m 拱起，板中保持可直过的平路，方向控制完全留给车手。
export function heave(b,d,t,z={}){
 const w=harbourWeight(d)
 z.y=z.bank=z.up=z.rate=z.acc=z.turn=z.left=z.right=z.uv=z.vr=0
 if(!w)return z
 let phase=.071*d-1.81*t
 z.y=.041*sin(phase);z.up=-.041*1.81*cos(phase);z.acc=-.041*1.81*1.81*sin(phase)
 for(let j=0;j<3;j++){
  const p=b.nodes[j],f=zone(d,j)
  z.y+=f*p.h;z.bank+=f*p.y
  z.up+=f*p.v;z.rate+=f*p.w;z.acc+=f*p.ax;z.turn+=f*p.aw
 }
 z.y*=w;z.up*=w;z.bank*=w;z.rate*=w;z.acc*=w;z.turn*=w
 const gain=joint(d)
 z.left=gain*b.wings[0].height;z.right=gain*b.wings[2].height
 z.uv=gain*b.wings[0].drift;z.vr=gain*b.wings[2].drift
 return z
}
const rim=x=>smooth(abs(x),.087,5.72)
export const boardHeight=(p,x)=>p.y+p.bank*x+rim(x)*(x>0?p.right:p.left)
const rise=(p,x)=>p.up+p.rate*x+rim(x)*(x>0?p.vr:p.uv)
const slope=(p,x)=>p.bank+(x>0?p.right:p.left)*(rim(x+.046)-rim(x-.046))/.092
export function fasten(map,r){
 const track=Object.create(map),f=map.forks[LOGS-1]
 track.chart=map
 const b=r.works.raft=init(f)
 r.stats.tethers=r.stats.springLeft=r.stats.springRight=r.stats.borrowWave=0
 const q={},n={},m={}
 track.sample=(s,x=0,h=0,out={},lane=0)=>{
  const p=map.sample(s,x,h,out,lane)
  p.deckV=p.deckSlope=p.flex=p.flexX=p.flexV=p.flexA=p.flexTurn=0
  p.woodSink=p.foamRun=p.ferry=0
  if(lane!==LOGS)return p
  const d=(mod(s,map.L)-f.s)*f.scale
  if(d<=k.start||d>=k.end)return p
  const w=1.637
  heave(b,d,r.t,q)
  heave(b,d+w,r.t,n);heave(b,d-w,r.t,m)
  const k1=boardHeight(q,x),a=boardHeight(n,x),z=boardHeight(m,x)
  const across=slope(q,x),b1=(slope(n,x)-slope(m,x))/(2*w)
  p.y+=k1;p.bank+=across
  p.twist+=b1;p.pitch+=Math.atan((a-z)/(2*w)-x*b1)
  p.vertical+=(z-2*k1+a)/(w*w)
  p.flex=k1;p.flexV=(rise(q,x+.077)-rise(q,x-.077))/.154
  p.flexTurn=b1;p.flexX=(slope(q,x+.083)-slope(q,x-.083))/.166
  p.flexA=q.acc+q.turn*x;p.deckV=rise(q,x);p.deckSlope=(rise(n,x)-rise(m,x))/(2*w)
  p.woodSink=harbourWeight(d)*smooth(-p.y,1.51,2.11)
  p.foamRun=(k.resist+1.563*p.woodSink)*smooth(d,73,116)*(1-smooth(d,193,229))
  const runner=b.wings[x<0?2:0]
  p.ferry=runner.speed*smooth(abs(x),.67,2.094)*smooth(d,98,127)*(1-smooth(d,183,215))
  p.grip*=1-.077*p.woodSink
  return p
 }
 return track
}
// 只有车轮经过筏头时才离水。按住 W 从中央直走，没碰到翘板仍按平路行驶。
// 离水后沿用每辆车原本的重力、空中边界、落地音效与氮气计量。
export function surf(r,a,before){
 const b=r.works.raft
 if(!b||a.route!==LOGS||!a.raft)return
 const q=a.raft,lap=floor(a.s/r.map.L),s=lap*r.map.L+b.f.s+k.head/b.f.scale
 if(q.lap!==lap||q.paid||before>=s||a.s<s)return
 q.paid=true
 if(a.s-before>2.169||a.v<31.31||!a.gas||a.brake||a.wall||a.hit||a.rubbing||a.air||a.h>.078||a.scatter||a.out||a.done||a.fall>.027)return
 const dir=sign(a.x)
 if(abs(a.x)<k.lip||!dir)return
 const l=b.wings[1+dir]
 if(l.ready<.297||r.t-l.at>k.hold+k.linger)return
 const p=r.map.sample(a.s,a.x,0,{},LOGS)
 const impulse=(.727+.273*smooth(abs(a.x),k.lip,3.41))*(.71+.29*l.ready)
 const transfer=k.throw*impulse*(.61+.39*smooth(a.v,27,62))
 flight(a,p,transfer,SPRING_JUMP)
 q.stamp=r.t;q.win=true;q.who=l.owner;q.lift=transfer;q.lip=a.x
 q.byOther=q.arm!==dir||r.t-q.begin>k.hold+k.linger
 // 尾浪记录压在同一块筏面，后车仍能看到。大幅撞击和原地重复过线没有奖励。
 b.spindrift.push({s:a.s,x:a.x,t:r.t,k:dir,id:a.id,v:a.v})
 if(b.spindrift.length>8)b.spindrift.shift()
 if(a===r.me){
  if(q.byOther)r.stats.borrowWave++
  if(dir>0)r.stats.springRight++;else r.stats.springLeft++
  r.events.push({type:'turnWork',key:'lash',stage:'crest',side:dir,other:q.byOther})
 }
}
export function chooseLog(r,a,u,s,x){
 const b=r.works.raft
 if(!b||u.blocked||a.route!==LOGS||a.air||u.skill<.312)return x
 const f=b.f,d=(s-f.s)*f.scale,pick=d+min(23,a.v*.263)
 // 看见前车打开的金浪才跟。无人带头时，熟练车手先外切再回身压浪。
 if(pick<35||pick>185)return x
 const q=a.raft,own=q?.lap===floor(a.s/r.map.L)&&q.arm
 let dir=own
 const after=r.t+max(0,k.head-d)/max(31,a.v)
 if(!dir){
  for(let i of dirs)if(after-b.wings[i+1].at<k.hold+.36&&(a.x*i>-.931||pick<118))dir=i
 }
 const gain=clamp((u.skill-.324)*1.59)*smooth(pick,36,73)*(1-smooth(pick,148,184))
 const bias=u.offset<0?-1:1
 let goal=dir?dir*2.651:bias*(2.632-5.089*smooth(pick,97,141))
 return mix(x,goal,gain)
}

